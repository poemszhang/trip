#!/usr/bin/env python3
"""Build harness-engineering deck from reference PPT template (real layout, not JSON overlay)."""

from __future__ import annotations

import shutil
from copy import deepcopy
from pathlib import Path

from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE
from pptx.util import Emu

REF = Path("/Users/zhangpeishi1/Desktop/参考的ppt蓝色风格  -  已修复.pptx")
WORK = Path(__file__).resolve().parent
IMAGES = WORK / "images"
OUT = WORK.parent / "harness-engineering.pptx"
DESKTOP = Path("/Users/zhangpeishi1/Desktop/harness-engineering.pptx")

# template slide indices in reference deck (0-based)
T_COVER = 0
T_TOC = 7      # slide 8: title + multi blocks + right strip
T_CONTENT = 7
T_SECTION = 6  # slide 7: section divider


def duplicate_slide(pres: Presentation, index: int):
    source = pres.slides[index]
    dest = pres.slides.add_slide(pres.slide_layouts[0])
    for shp in source.shapes:
        newel = deepcopy(shp.element)
        dest.shapes._spTree.insert_element_before(newel, "p:extLst")
    return dest


def delete_slide(pres: Presentation, index: int) -> None:
    slide_id = pres.slides._sldIdLst[index]
    rId = slide_id.rId
    pres.part.drop_rel(rId)
    del pres.slides._sldIdLst[index]


def text_shapes(slide):
    out = []
    for sh in slide.shapes:
        if sh.has_text_frame:
            out.append(sh)
    return out


def sorted_by_top(shapes):
    return sorted(shapes, key=lambda s: (s.top, s.left))


def sorted_by_area_desc(shapes):
    return sorted(shapes, key=lambda s: -(s.width * s.height))


def set_shape_text(shape, text: str) -> None:
    tf = shape.text_frame
    if not tf.paragraphs:
        return
    tf.paragraphs[0].text = text
    for p in tf.paragraphs[1:]:
        p.text = ""


def replace_right_picture(slide, img_path: Path | None) -> None:
    if not img_path or not img_path.is_file():
        return
    pics = [s for s in slide.shapes if s.shape_type == MSO_SHAPE_TYPE.PICTURE]
    if not pics:
        return
    # prefer tall strip on the right
    pics.sort(key=lambda s: (-s.left, -(s.height)))
    pic = pics[0]
    x, y, w, h = pic.left, pic.top, pic.width, pic.height
    sp = pic._element
    sp.getparent().remove(sp)
    slide.shapes.add_picture(str(img_path), x, y, w, h)


def clear_placeholders(slide) -> None:
    junk = {"Short description", "Subheadline", "Title", "LIST ITEM", "Overview", "Dates", "Length",
            "A 10-Day Journey Across the Island State", "Summer in Sri Lanka"}
    for sh in text_shapes(slide):
        t = sh.text_frame.text.strip()
        if t in junk or (t.isdigit() and len(t) <= 2):
            set_shape_text(sh, "")


def fill_cover(slide) -> None:
    clear_placeholders(slide)
    right = [s for s in text_shapes(slide) if s.left > Emu(3200000)]
    big = sorted([s for s in right if s.height > Emu(180000)], key=lambda s: s.top)
    if big:
        set_shape_text(big[0], "Harness Engineering")
    if len(big) > 1:
        set_shape_text(big[1], "发展与业界共识和分歧\nOpenAI · Anthropic · Kimi ｜ 28 条一手来源")
    if len(big) > 2:
        set_shape_text(big[2], "模型决定上限，Harness 决定兑现率")
    bottom = sorted([s for s in right if s.top > Emu(4600000)], key=lambda s: s.left)
    for s, t in zip(bottom[:4], ["2026-07", "3 家", "6 共识", "4 分歧"]):
        set_shape_text(s, t)
    # clear leftover travel labels on left/bottom
    for sh in text_shapes(slide):
        if sh.text_frame.text.strip() in ("Sri Lanka", "14.2417° N", "40.3169° E", "July - August 2028"):
            set_shape_text(sh, "")


def pick_title_shape(shapes):
    top_band = [s for s in shapes if s.top < Emu(900000)]
    if top_band:
        return max(top_band, key=lambda s: s.width * s.height)
    return max(shapes, key=lambda s: s.width * s.height)


def fill_toc(slide) -> None:
    clear_placeholders(slide)
    items = [
        ("01 引言", "SWE-agent 控制变量 · 1947 驾驶舱类比"),
        ("02 定义与发展", "Harness 六组件 · 三阶段演进"),
        ("03 Anthropic", "长时交接 · Sprint Contract"),
        ("04 OpenAI", "0 行手写代码 · Agent Loop"),
        ("05 Kimi", "K2 Thinking · 训进模型"),
        ("06 业界共识", "六条跨公司一致判断"),
        ("07 业界分歧", "多 Agent · 编排 vs 内化"),
        ("08 产品启示", "AI 万能解析 · 六组件分层"),
    ]
    shapes = sorted_by_top(text_shapes(slide))
    title_shape = pick_title_shape(shapes)
    set_shape_text(title_shape, "目录")
    body = [s for s in shapes if s is not title_shape]
    body = sorted(body, key=lambda s: (s.top, s.left))
    for s, (t, sub) in zip(body[: len(items)], items):
        set_shape_text(s, f"{t}\n{sub}")


def fill_content(slide, title: str, blocks: list[tuple[str, str]], body: str = "", chart: str | None = None) -> None:
    clear_placeholders(slide)
    shapes = sorted_by_top(text_shapes(slide))
    title_shape = pick_title_shape(shapes)
    set_shape_text(title_shape, title)
    rest = [s for s in shapes if s is not title_shape]
    rest = sorted(rest, key=lambda s: (s.top, s.left))

    idx = 0
    for head, desc in blocks:
        if idx >= len(rest):
            break
        set_shape_text(rest[idx], f"{head}\n{desc}")
        idx += 1

    if body and idx < len(rest):
        # use widest remaining box for long body
        remaining = rest[idx:]
        target = max(remaining, key=lambda s: s.width * s.height)
        set_shape_text(target, body)
        for s in remaining:
            if s is not target and s.text_frame.text:
                set_shape_text(s, "")

    if chart:
        replace_right_picture(slide, IMAGES / chart)
    clear_placeholders(slide)


def fill_closing(slide) -> None:
    clear_placeholders(slide)
    right = [s for s in text_shapes(slide) if s.left > Emu(2800000)]
    big = sorted([s for s in right if s.height > Emu(180000)], key=lambda s: s.top)
    if big:
        set_shape_text(big[0], "模型决定能力的天花板\nHarness 决定兑现率")
    if len(big) > 1:
        set_shape_text(big[1], "1947：重新设计驾驶舱\n2026：在 AI 身上再次应验")
    if len(big) > 2:
        set_shape_text(big[2], "来源：harness-engineering-final.md · 28 条引用 · 2026-07")
    for sh in text_shapes(slide):
        t = sh.text_frame.text.strip()
        if any(x in t for x in ("Sri Lanka", "Journey", "Summer", "14.2417", "40.3169", "August 2028")):
            set_shape_text(sh, "")


def build() -> None:
    if not REF.is_file():
        raise SystemExit(f"reference not found: {REF}")

    shutil.copy(REF, OUT)
    prs = Presentation(str(OUT))
    n = len(prs.slides)

    # stash templates at end (indices n .. n+3)
    duplicate_slide(prs, T_COVER)
    duplicate_slide(prs, T_TOC)
    duplicate_slide(prs, T_CONTENT)
    duplicate_slide(prs, T_SECTION)

    # remove originals; stashed templates become slides 0..3
    for _ in range(n):
        delete_slide(prs, 0)

    TMPL = {"cover": 0, "toc": 1, "content": 2, "section": 3}

    slides_plan = [
        ("cover", "cover", None),
        ("toc", "toc", None),
        ("content", "content", "intro"),
        ("content", "content", "definition"),
        ("content", "content", "evolution"),
        ("content", "content", "anthropic"),
        ("content", "content", "openai"),
        ("content", "content", "kimi"),
        ("content", "content", "consensus"),
        ("content", "content", "disagreements"),
        ("content", "content", "implications"),
        ("cover", "cover", "closing"),
    ]

    for kind, tmpl_key, key in slides_plan:
        slide = duplicate_slide(prs, TMPL[tmpl_key])
        if kind == "cover" and key != "closing":
            fill_cover(slide)
        elif kind == "toc":
            fill_toc(slide)
        elif key == "closing":
            fill_closing(slide)
        elif key == "intro":
            fill_content(
                slide,
                "一个控制变量实验",
                [
                    ("SWE-agent", "GPT-4 锁死，只 redesign 接口"),
                    ("SWE-bench", "3.8% → 12.5%，当时 SOTA"),
                    ("1947 类比", "别训练更好的飞行员\n重新设计驾驶舱"),
                ],
                body="受限搜索 · 有状态文件查看器 · 语法检查 · 上下文压缩",
                chart="chart_swe_bench.png",
            )
        elif key == "definition":
            fill_content(
                slide,
                "什么是 Harness？",
                [
                    ("观察接口", "模型每一步看到什么"),
                    ("上下文管理", "稀缺注意力主动编排"),
                    ("控制循环", "prompt→推理→工具→回喂"),
                    ("动作/工具", "能做什么"),
                    ("状态存储", "任务状态外置工件"),
                    ("验证器", "结果如何被验收"),
                ],
                body="类比：模型是发动机，Harness 是让发动机跑长途的整车工程",
            )
        elif key == "evolution":
            fill_content(
                slide,
                "三阶段演进",
                [
                    ("Prompt", "2022-24 · 单次调用输入"),
                    ("Context", "2025 · 每步看到什么"),
                    ("Harness", "2026 · 整个运行时系统"),
                    ("ReAct", "推理-行动循环"),
                ],
                body="动力：模型变强后，单点优化已不够用",
                chart="chart_evolution.png",
            )
        elif key == "anthropic":
            fill_content(
                slide,
                "Anthropic：系统性最强",
                [
                    ("长时交接", "200+ 验收清单 JSON\n清单只改状态不删条目"),
                    ("Sprint Contract", "Planner / Generator / Evaluator\n单 Agent $9 vs Harness $200"),
                    ("Harness 保质期", "模型升级后机制变负债\nOpus 后砍掉 context anxiety 重启"),
                    ("脑手分离", "Session / Harness / Sandbox 三接口"),
                ],
                chart="chart_roi.png",
            )
        elif key == "openai":
            fill_content(
                slide,
                "OpenAI：生产系统化",
                [
                    ("0 行手写代码", "~100 万行 Codex 生成\nHumans steer. Agents execute."),
                    ("Agent Loop", "每轮 prompt 单调变长\nagent = harness"),
                    ("Codex App Server", "JSON-RPC 统一多端\nHarness 平台化"),
                ],
            )
        elif key == "kimi":
            fill_content(
                slide,
                "Kimi：把 Harness 训进模型",
                [
                    ("K2 Thinking", "200-300 次串行工具调用\n256K 上下文 · INT4 提速 2x"),
                    ("Benchmarks", "SWE-bench 71.3% · HLE 44.9%"),
                    ("接口契约", "保留 reasoning_content\nmax_tokens ≥ 16000"),
                ],
                body="分工转变：从「外壳迁就模型」→「模型对外壳提要求」",
                chart="chart_companies.png",
            )
        elif key == "consensus":
            fill_content(
                slide,
                "业界共识（六条）",
                [
                    ("① 外壳首要", "收益可大于模型升级"),
                    ("② 上下文稀缺", "主动管理非一味加长"),
                    ("③ 状态外置", "工件而非对话历史"),
                    ("④ 验证器一等", "真实用户行为验收"),
                    ("⑤ 先简后繁", "单 Agent 配好工具先"),
                    ("⑥ 有保质期", "随模型升级适应性简化"),
                ],
                body="工具格式优化 6.7%→68.3%，超过同期任何模型升级",
            )
        elif key == "disagreements":
            fill_content(
                slide,
                "业界分歧（四场）",
                [
                    ("多 Agent", "Anthropic orchestrator-worker\nCognition: 别建 Multi-Agents"),
                    ("编排 vs 内化", "workflow 可控 vs 端到端 RL"),
                    ("平台 vs 定制", "接口稳定 vs 深度绑仓库"),
                    ("归因难题", "Harness Coupling Problem\n须报告 Harness 配置"),
                ],
            )
        elif key == "implications":
            fill_content(
                slide,
                "对 AI 万能解析产品线的启示",
                [
                    ("六组件分层", "观察接口 · 状态存储 · 验证器"),
                    ("POI 清单", "只许改状态不许删条目"),
                    ("Bad Case 巡查", "Verification 层 · 测量仪器标准"),
                    ("固定 Harness", "引述成功率须说明配置"),
                    ("模型升级复核", "重试/兜底/reset 逐条审查"),
                    ("K2 适配", "保留 reasoning · 200+ 步预算"),
                ],
            )

    # drop template stash (first 4 slides)
    for _ in range(4):
        delete_slide(prs, 0)

    prs.save(str(OUT))
    shutil.copy(OUT, DESKTOP)
    print(f"saved: {OUT}")
    print(f"copied: {DESKTOP}")
    print(f"slides: {len(prs.slides)}")


if __name__ == "__main__":
    build()
