import {
  startCamera,
  stopCamera,
  captureFrame,
  readFile,
  isCameraSupported,
  isCameraActive,
} from './camera.js';
import { cutoutFromDataUrl, extractDominantColors } from './cutout.js';
import { recognizeFromColors } from './recognize.js';
import { addMeal, SLOTS } from './store.js';

const params = new URLSearchParams(location.search);
const targetDate = params.get('date') || new Date().toISOString().slice(0, 10);
const targetSlot = params.get('slot') || 'lunch';
const slotLabel = SLOTS.find((s) => s.id === targetSlot)?.label || '午餐';

const el = {
  subtitle: document.getElementById('capture-subtitle'),
  video: document.getElementById('video'),
  result: document.getElementById('result'),
  guide: document.getElementById('guide'),
  hint: document.getElementById('hint'),
  busy: document.getElementById('busy'),
  busyText: document.getElementById('busy-text'),
  card: document.getElementById('card'),
  foodName: document.getElementById('food-name'),
  foodMeta: document.getElementById('food-meta'),
  foodPrice: document.getElementById('food-price'),
  confFill: document.getElementById('conf-fill'),
  confText: document.getElementById('conf-text'),
  alts: document.getElementById('alts'),
  msg: document.getElementById('msg'),
  btnShoot: document.getElementById('btn-shoot'),
  btnPick: document.getElementById('btn-pick'),
  btnOpenCamera: document.getElementById('btn-open-camera'),
  btnCloseCamera: document.getElementById('btn-close-camera'),
  btnSave: document.getElementById('btn-save'),
  btnAgain: document.getElementById('btn-again'),
  fileCapture: document.getElementById('file-capture'),
  filePick: document.getElementById('file-pick'),
};

let mode = 'idle';
let cameraOn = false;
let pending = null;

el.subtitle.textContent = `${targetDate} · ${slotLabel.toUpperCase()}`;

function setBusy(on, text = '处理中…') {
  el.busy.classList.toggle('hidden', !on);
  el.busyText.textContent = text;
  el.btnShoot.disabled = on;
  el.btnPick.disabled = on;
  el.btnOpenCamera.disabled = on;
}

function setMsg(text) {
  el.msg.textContent = text;
}

function updateCameraUI() {
  const preview = cameraOn && mode === 'idle';
  el.video.classList.toggle('hidden', !preview);
  el.guide.classList.toggle('hidden', preview);
  el.hint.classList.toggle('hidden', preview);
  el.btnCloseCamera.classList.toggle('hidden', !preview);
  el.btnOpenCamera.classList.toggle('hidden', preview || !isCameraSupported());

  if (preview) {
    el.hint.textContent = '把食物放进方框，背景越干净识别越准';
  } else if (mode === 'idle') {
    el.hint.textContent = '拍一张或从相册选，背景越干净识别越准';
  }
}

async function openCamera() {
  if (!isCameraSupported() || cameraOn || mode !== 'idle') return;
  try {
    await startCamera(el.video);
    cameraOn = true;
    updateCameraUI();
    setMsg('');
  } catch {
    cameraOn = false;
    updateCameraUI();
    setMsg('CAM DENIED · USE ALBUM');
  }
}

function closeCamera() {
  stopCamera();
  cameraOn = false;
  el.video.srcObject = null;
  if (mode === 'idle') updateCameraUI();
}

function showResultView(cutoutUrl) {
  mode = 'result';
  closeCamera();
  el.guide.classList.add('hidden');
  el.hint.classList.add('hidden');
  el.btnCloseCamera.classList.add('hidden');
  el.result.src = cutoutUrl;
  el.result.classList.remove('hidden');
  el.btnShoot.classList.add('hidden');
  el.btnPick.classList.add('hidden');
  el.btnOpenCamera.classList.add('hidden');
  el.btnSave.classList.remove('hidden');
  el.btnAgain.classList.remove('hidden');
}

function resetToIdle() {
  mode = 'idle';
  pending = null;
  el.result.classList.add('hidden');
  el.result.src = '';
  el.card.classList.add('hidden');
  el.btnShoot.classList.remove('hidden');
  el.btnPick.classList.remove('hidden');
  el.btnSave.classList.add('hidden');
  el.btnAgain.classList.add('hidden');
  el.foodName.textContent = '';
  el.foodMeta.textContent = '';
  el.foodPrice.textContent = '';
  el.confFill.style.width = '0%';
  el.confText.textContent = '';
  el.alts.innerHTML = '';
  setMsg('');
  updateCameraUI();
}

function renderRecognition(result) {
  el.card.classList.remove('hidden');
  el.foodName.textContent = result.name;
  el.foodMeta.textContent = result.meta;
  el.foodPrice.textContent = result.price !== '' ? `CNY ${result.price}` : '—';
  el.confFill.style.width = `${Math.round(result.confidence * 100)}%`;
  el.confText.textContent = result.confidence > 0 ? `${Math.round(result.confidence * 100)}%` : '';

  pending = {
    name: result.name,
    meta: result.meta,
    price: result.price,
  };

  el.alts.innerHTML = '';
  result.alternatives.forEach((alt) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'alt-chip';
    chip.textContent = alt.name;
    chip.addEventListener('click', () => {
      el.foodName.textContent = alt.name;
      el.foodMeta.textContent = alt.meta;
      el.foodPrice.textContent = `CNY ${alt.price}`;
      el.confFill.style.width = `${Math.round(alt.confidence * 100)}%`;
      el.confText.textContent = `${Math.round(alt.confidence * 100)}%`;
      pending = { name: alt.name, meta: alt.meta, price: alt.price };
    });
    el.alts.appendChild(chip);
  });
}

async function processImage(dataUrl) {
  setBusy(true, '抠图中…');
  try {
    const cutoutUrl = await cutoutFromDataUrl(dataUrl);
    showResultView(cutoutUrl.url);

    setBusy(true, '识别中…');
    const colors = await extractDominantColors(cutoutUrl.url);
    const recognition = recognizeFromColors(colors);
    renderRecognition(recognition);

    pending = {
      ...pending,
      image: cutoutUrl.url,
      isCutout: cutoutUrl.isCutout,
      name: recognition.name,
      meta: recognition.meta,
      price: recognition.price,
    };

    setMsg(recognition.confidence > 0.25 ? 'CONFIRM · POST TO LEDGER' : 'LOW CONF · MANUAL POST OK');
  } catch (err) {
    console.error(err);
    setMsg('PROCESS FAILED · RETRY');
  } finally {
    setBusy(false);
  }
}

async function handleShoot() {
  if (mode !== 'idle') return;
  if (cameraOn && isCameraActive()) {
    try {
      await processImage(captureFrame(el.video));
    } catch {
      setMsg('CAPTURE FAILED · USE ALBUM');
    }
    return;
  }
  el.fileCapture.click();
}

async function handleFile(file) {
  if (!file) return;
  try {
    await processImage(await readFile(file));
  } catch {
    setMsg('READ FAILED');
  }
}

function saveMeal() {
  if (!pending?.image) return;

  const priceText = el.foodPrice.textContent.replace(/[^\d.]/g, '');
  const metaParts = (el.foodMeta.textContent || '').split('·').map((s) => s.trim());

  addMeal({
    date: targetDate,
    slot: targetSlot,
    name: el.foodName.textContent.trim() || '未命名',
    place: metaParts[0] || '',
    city: metaParts[1] || '',
    price: Number(priceText) || Number(pending.price) || 0,
    image: pending.image,
  });

  location.href = `./index.html?date=${targetDate}`;
}

el.btnShoot.addEventListener('click', handleShoot);
el.btnPick.addEventListener('click', () => mode === 'idle' && el.filePick.click());
el.btnOpenCamera.addEventListener('click', openCamera);
el.btnCloseCamera.addEventListener('click', closeCamera);
el.btnAgain.addEventListener('click', resetToIdle);
el.btnSave.addEventListener('click', saveMeal);
el.fileCapture.addEventListener('change', (e) => {
  handleFile(e.target.files?.[0]);
  el.fileCapture.value = '';
});
el.filePick.addEventListener('change', (e) => {
  handleFile(e.target.files?.[0]);
  el.filePick.value = '';
});

window.addEventListener('pagehide', closeCamera);
updateCameraUI();
if (!isCameraSupported()) el.btnOpenCamera.classList.add('hidden');
