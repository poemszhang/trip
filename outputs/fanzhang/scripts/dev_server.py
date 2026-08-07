#!/usr/bin/env python3
"""饭票开发服务器：静态文件 + 本地 rembg 抠图 API（模型常驻内存）。"""

from __future__ import annotations

import base64
import io
import json
import os
import re
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_PORT = 8799
MAX_INPUT = 1024

_session = None
_session_lock = threading.Lock()


def get_rembg_session():
    global _session
    with _session_lock:
        if _session is None:
            from rembg import new_session

            print("[cutout] loading rembg model (first run may take ~30s)…", flush=True)
            _session = new_session("isnet-general-use")
            print("[cutout] model ready", flush=True)
        return _session


def decode_data_url(data_url: str) -> bytes:
    match = re.match(r"^data:([^;]+);base64,(.+)$", data_url, re.DOTALL)
    if not match:
        raise ValueError("INVALID_DATA_URL")
    return base64.b64decode(match.group(2))


def encode_data_url(raw: bytes, mime: str = "image/png") -> str:
    encoded = base64.b64encode(raw).decode("ascii")
    return f"data:{mime};base64,{encoded}"


def run_local_cutout(image_bytes: bytes) -> bytes:
    import numpy as np
    from PIL import Image
    from rembg import remove

    try:
        import cv2
    except ImportError as err:
        raise RuntimeError("OPENCV_MISSING") from err

    img = Image.open(io.BytesIO(image_bytes)).convert("RGBA")
    w, h = img.size
    scale = min(1.0, MAX_INPUT / max(w, h))
    if scale < 1.0:
        img = img.resize((max(1, round(w * scale)), max(1, round(h * scale))), Image.Resampling.LANCZOS)

    session = get_rembg_session()
    mask_img = remove(
        img,
        session=session,
        only_mask=True,
        alpha_matting=True,
        alpha_matting_foreground_threshold=240,
        alpha_matting_background_threshold=10,
        alpha_matting_erase_size=10,
    )
    mask_arr = np.array(mask_img)

    binary = (mask_arr > 16).astype("uint8") * 255
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    closed = cv2.morphologyEx(binary, cv2.MORPH_CLOSE, kernel, iterations=2)
    opened = cv2.morphologyEx(closed, cv2.MORPH_OPEN, kernel, iterations=1)

    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(opened, connectivity=8)
    final_alpha = np.zeros_like(opened)
    if num_labels > 1:
        areas = stats[1:, cv2.CC_STAT_AREA]
        biggest = 1 + int(np.argmax(areas))
        final_alpha[labels == biggest] = 255
    final_alpha = cv2.GaussianBlur(final_alpha, (5, 5), 0)

    rgba = np.dstack([np.array(img)[..., :3], final_alpha])
    out = Image.fromarray(rgba, mode="RGBA")
    buf = io.BytesIO()
    out.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


class FanzhangHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self) -> None:
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        super().end_headers()

    def do_OPTIONS(self) -> None:
        self.send_response(204)
        self.end_headers()

    def do_GET(self) -> None:
        if self.path in ("/api/health", "/api/config"):
            supabase_url = os.environ.get("SUPABASE_URL", "")
            supabase_key = os.environ.get("SUPABASE_ANON_KEY", "")
            cutout = self.path == "/api/health" or True
            body = json.dumps(
                {
                    "ok": True,
                    "cutout": cutout,
                    "supabase": (
                        {"url": supabase_url, "anonKey": supabase_key}
                        if supabase_url and supabase_key
                        else None
                    ),
                }
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        super().do_GET()

    def do_POST(self) -> None:
        if self.path != "/api/cutout":
            self.send_error(404)
            return

        length = int(self.headers.get("Content-Length", "0"))
        body = self.rfile.read(length)
        try:
            payload = json.loads(body.decode("utf-8"))
            data_url = payload.get("image")
            if not data_url:
                raise ValueError("MISSING_IMAGE")
            raw = decode_data_url(data_url)
            sys.stderr.write(f"[cutout] input {len(raw) // 1024}KB\n")
            cutout = run_local_cutout(raw)
            sys.stderr.write(f"[cutout] output {len(cutout) // 1024}KB\n")
            response = json.dumps({"image": encode_data_url(cutout)}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(response)))
            self.end_headers()
            self.wfile.write(response)
        except Exception as err:  # noqa: BLE001
            message = str(err) or "CUTOUT_FAILED"
            sys.stderr.write(f"[cutout] error: {message}\n")
            response = json.dumps({"error": message}).encode("utf-8")
            self.send_response(500)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(response)))
            self.end_headers()
            self.wfile.write(response)

    def log_message(self, format: str, *args) -> None:  # noqa: A003
        if args and str(args[0]).startswith(("POST /api/cutout", "GET /api/health")):
            return
        super().log_message(format, *args)


def main() -> int:
    port = int(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_PORT
    venv_python = Path.home() / ".workbuddy/binaries/python/envs/rembg/bin/python"
    if sys.executable != str(venv_python) and venv_python.exists():
        print(f"提示: 请用 rembg 环境启动 → {venv_python} scripts/dev_server.py")
    server = ThreadingHTTPServer(("0.0.0.0", port), FanzhangHandler)
    print(f"饭票 dev server → http://127.0.0.1:{port}")
    print(f"抠图 API → POST http://127.0.0.1:{port}/api/cutout")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nstopped")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
