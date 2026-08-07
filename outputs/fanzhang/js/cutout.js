/**
 * 抠图：本地 dev 优先 rembg API；线上 / 无 API 时用浏览器端 ONNX（免费、本地跑）。
 */

const API_COLD_TIMEOUT_MS = 45000;
const API_WARM_TIMEOUT_MS = 1000;
const PREP_MAX_SIZE = 1024;
const CLIENT_PREP_MAX_SIZE = 640;
const IMGLY_MODULE_URL = 'https://cdn.jsdelivr.net/npm/@imgly/background-removal@1.4.5/+esm';

let cutoutApiAvailable;
let cutoutApiWarm = false;
let imglyModulePromise = null;

function dataUrlToBlob(dataUrl) {
  const [header, base64] = dataUrl.split(',');
  const mime = /data:([^;]+);/.exec(header)?.[1] || 'image/jpeg';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('BLOB_READ_FAILED'));
    reader.readAsDataURL(blob);
  });
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('IMAGE_LOAD_FAILED'));
    img.src = src;
  });
}

/** 校正手机相册 EXIF 方向，避免 canvas 导出后照片横竖/倾斜错乱 */
export async function normalizeOrientation(dataUrl) {
  if (!dataUrl?.startsWith('data:')) return dataUrl;

  try {
    if (typeof createImageBitmap !== 'function') return dataUrl;
    const blob = dataUrlToBlob(dataUrl);
    const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
    const canvas = document.createElement('canvas');
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;
    canvas.getContext('2d').drawImage(bitmap, 0, 0);
    bitmap.close?.();
    return canvas.toDataURL('image/jpeg', 0.92);
  } catch {
    return dataUrl;
  }
}

async function prepareDataUrl(dataUrl, { maxSize = PREP_MAX_SIZE } = {}) {
  const img = await loadImage(dataUrl);
  let w = img.naturalWidth;
  let h = img.naturalHeight;
  const scale = Math.min(1, maxSize / Math.max(w, h));
  w = Math.max(1, Math.round(w * scale));
  h = Math.max(1, Math.round(h * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  canvas.getContext('2d').drawImage(img, 0, 0, w, h);
  return canvas.toDataURL('image/jpeg', 0.9);
}

async function hasCutoutApi() {
  if (cutoutApiAvailable !== undefined) return cutoutApiAvailable;
  try {
    const signal = typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(1500) : undefined;
    const res = await fetch('/api/config', { method: 'GET', signal });
    const payload = await res.json().catch(() => ({}));
    cutoutApiAvailable = res.ok && payload.cutout === true;
  } catch {
    cutoutApiAvailable = false;
  }
  return cutoutApiAvailable;
}

async function cutoutViaApi(dataUrl, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch('/api/cutout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image: dataUrl }),
      signal: controller.signal,
    });
    const payload = await res.json().catch(() => ({}));
    if (!res.ok || !payload.image) {
      throw new Error(payload.error || 'CUTOUT_API_FAILED');
    }
    return payload.image;
  } finally {
    clearTimeout(timer);
  }
}

async function loadClientCutoutModule() {
  if (!imglyModulePromise) {
    imglyModulePromise = import(/* webpackIgnore: true */ IMGLY_MODULE_URL);
  }
  return imglyModulePromise;
}

function reportClientProgress(onProgress, key, current, total) {
  if (!onProgress || !total) return;
  const pct = Math.min(100, Math.round((current / total) * 100));
  const downloading = /fetch|download|wasm|model|onnx/i.test(key);
  onProgress({
    phase: downloading ? 'download' : 'inference',
    key,
    current,
    total,
    pct,
  });
}

async function cutoutViaClient(dataUrl, { onProgress, maxSize = CLIENT_PREP_MAX_SIZE } = {}) {
  const prepared = maxSize ? await prepareDataUrl(dataUrl, { maxSize }) : dataUrl;
  const mod = await loadClientCutoutModule();
  const removeBackground = mod.default || mod.removeBackground;
  if (typeof removeBackground !== 'function') {
    throw new Error('CLIENT_CUTOUT_MODULE_INVALID');
  }

  onProgress?.({ phase: 'download', pct: 0 });

  const blob = await removeBackground(prepared, {
    model: 'small',
    proxyToWorker: false,
    output: { format: 'image/png', quality: 0.92 },
    progress: (key, current, total) => reportClientProgress(onProgress, key, current, total),
  });

  onProgress?.({ phase: 'inference', pct: 100 });
  return blobToDataUrl(blob);
}

/** @returns {{ url: string, isCutout: boolean }} */
export async function cutoutFromDataUrl(dataUrl, options = {}) {
  const { onProgress } = options;
  const oriented = await normalizeOrientation(dataUrl);
  const prepared = await prepareDataUrl(oriented, options);

  if (await hasCutoutApi()) {
    const timeout = cutoutApiWarm ? API_WARM_TIMEOUT_MS : API_COLD_TIMEOUT_MS;
    try {
      const result = await cutoutViaApi(prepared, timeout);
      cutoutApiWarm = true;
      return { url: result, isCutout: true };
    } catch (err) {
      console.warn('[cutout] server skipped, falling back to client', err);
    }
  }

  try {
    const result = await cutoutViaClient(prepared, { onProgress });
    return { url: result, isCutout: true };
  } catch (err) {
    console.warn('[cutout] client failed, using original image', err);
    return { url: prepared, isCutout: false };
  }
}

/** 缩小图片体积；抠图保留 PNG 透明通道 */
export async function shrinkCutout(dataUrl, { maxSize = 480, quality = 0.82, asPng = false } = {}) {
  const img = await loadImage(dataUrl);
  let w = img.naturalWidth;
  let h = img.naturalHeight;
  const scale = Math.min(1, maxSize / Math.max(w, h));
  w = Math.max(1, Math.round(w * scale));
  h = Math.max(1, Math.round(h * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (!asPng) {
    ctx.fillStyle = '#efefeb';
    ctx.fillRect(0, 0, w, h);
  }

  ctx.drawImage(img, 0, 0, w, h);
  return asPng ? canvas.toDataURL('image/png') : canvas.toDataURL('image/jpeg', quality);
}

/** 从抠图结果提取主色，供识别参考 */
export function extractDominantColors(dataUrl) {
  return loadImage(dataUrl).then((img) => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);

    const buckets = {};
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 128) continue;
      const key = `${Math.round(data[i] / 32)},${Math.round(data[i + 1] / 32)},${Math.round(data[i + 2] / 32)}`;
      buckets[key] = (buckets[key] || 0) + 1;
    }

    return Object.entries(buckets)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([k]) => k.split(',').map(Number));
  });
}

export function mealShowsTilt(meal) {
  if (meal?.isCutout === true) return true;
  if (meal?.isCutout === false) return false;
  const src = meal?.image || '';
  return src.includes('image/png') || src.endsWith('.png');
}
