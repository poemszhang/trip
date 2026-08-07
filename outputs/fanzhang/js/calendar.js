import {
  SLOTS,
  dateKey,
  parseDate,
  getMealsForDate,
  dayTotal,
  addMeal,
  deleteMeal,
  mealsThrough,
  totalThrough,
  monthCutoffDate,
  initStore,
  getStoreMode,
  clearAllMeals,
} from './store.js';
import {
  startCamera,
  stopCamera,
  captureFrame,
  readFile,
  isCameraSupported,
} from './camera.js';
import { cutoutFromDataUrl, extractDominantColors, shrinkCutout, mealShowsTilt } from './cutout.js';
import { recognizeFromColors } from './recognize.js';
import { initAuthUi } from './auth.js';
import {
  buildDayReceipt,
  buildMonthReceipt,
  openReceiptModal,
  closeReceiptModal,
  exportReceiptScreenshot,
} from './receipt.js';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

const el = {
  sysMsg: document.getElementById('sys-msg'),
  monthLabel: document.getElementById('month-label'),
  calGrid: document.getElementById('cal-grid'),
  calSection: document.getElementById('cal-section'),
  calBody: document.getElementById('cal-body'),
  btnCalToggle: document.getElementById('btn-cal-toggle'),
  btnPrevMonth: document.getElementById('btn-prev-month'),
  btnNextMonth: document.getElementById('btn-next-month'),
  footEntries: document.getElementById('foot-entries'),
  footTotal: document.getElementById('foot-total'),
  dayPanelTitle: document.getElementById('day-panel-title'),
  dayPanelCurrency: document.getElementById('day-panel-currency'),
  dayMealList: document.getElementById('day-meal-list'),
  dayEmpty: document.getElementById('day-empty'),
  btnDayShoot: document.getElementById('btn-day-shoot'),
  btnPrintDay: document.getElementById('btn-print-day'),
  btnPrintMonth: document.getElementById('btn-print-month'),
  fileUpload: document.getElementById('file-upload'),
  fileAlbum: document.getElementById('file-album'),
  cameraSheet: document.getElementById('camera-sheet'),
  cameraBackdrop: document.getElementById('camera-backdrop'),
  cameraTitle: document.getElementById('camera-title'),
  cameraVideo: document.getElementById('camera-video'),
  cameraHint: document.getElementById('camera-hint'),
  btnCameraClose: document.getElementById('btn-camera-close'),
  btnCameraShoot: document.getElementById('btn-camera-shoot'),
  btnCameraAlbum: document.getElementById('btn-camera-album'),
  uploadSheet: document.getElementById('upload-sheet'),
  uploadPanel: document.querySelector('#upload-sheet .sheet-panel'),
  sheetBackdrop: document.getElementById('sheet-backdrop'),
  uploadPreview: document.getElementById('upload-preview'),
  uploadName: document.getElementById('upload-name'),
  uploadSlot: document.getElementById('upload-slot'),
  uploadPrice: document.getElementById('upload-price'),
  btnUploadCancel: document.getElementById('btn-upload-cancel'),
  btnUploadSave: document.getElementById('btn-upload-save'),
  uploadMsg: document.getElementById('upload-msg'),
  uploadBusy: document.getElementById('upload-busy'),
  uploadBusyText: document.getElementById('upload-busy-text'),
  receiptModal: document.getElementById('receipt-modal'),
  receiptContent: document.getElementById('receipt-content'),
  receiptBackdrop: document.getElementById('receipt-backdrop'),
  btnReceiptClose: document.getElementById('btn-receipt-close'),
  btnReceiptPrint: document.getElementById('btn-receipt-print'),
  screenshotWrap: document.getElementById('screenshot-wrap'),
  screenshotImg: document.getElementById('screenshot-img'),
};

let viewMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedDate = new Date();
let uploadTargetDate = dateKey(new Date());
let pendingUpload = null;
let uploadInFlight = false;
let cameraOn = false;

SLOTS.forEach(({ id, label }) => {
  const opt = document.createElement('option');
  opt.value = id;
  opt.textContent = label;
  el.uploadSlot.appendChild(opt);
});

function mondayOffset(y, m) {
  const dow = new Date(y, m, 1).getDay();
  return dow === 0 ? 6 : dow - 1;
}

function isFutureDay(d) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const cmp = new Date(d);
  cmp.setHours(0, 0, 0, 0);
  return cmp > today;
}

function formatDateStamp(d) {
  return dateKey(d).replace(/-/g, '.');
}

function formatDayTitle(d) {
  const stamp = formatDateStamp(d);
  return isToday(d) ? `TODAY · ${stamp}` : stamp;
}

function formatPrice(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return '0';
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(2).replace(/\.?0+$/, '');
}

function guessSlot() {
  const h = new Date().getHours();
  if (h < 10) return 'breakfast';
  if (h < 15) return 'lunch';
  if (h < 21) return 'dinner';
  return 'extra';
}

function toggleCalendar() {
  const collapsed = el.calSection.classList.toggle('cal-ios--collapsed');
  el.btnCalToggle.setAttribute('aria-expanded', String(!collapsed));
}

function setMsg(text) {
  el.sysMsg.textContent = text;
}

function setUploadMsg(text) {
  el.uploadMsg.textContent = text;
}

function isUploadBusy() {
  return !el.uploadBusy.classList.contains('hidden');
}

function isToday(d) {
  return dateKey(d) === dateKey(new Date());
}

function setUploadBusy(on, text = '抠图中…') {
  el.uploadBusy.classList.toggle('hidden', !on);
  el.uploadBusyText.textContent = text;
}

function stopLiveCamera() {
  stopCamera();
  cameraOn = false;
  el.cameraVideo.srcObject = null;
}

function hideCameraSheet() {
  stopLiveCamera();
  el.cameraSheet.classList.add('hidden');
}

async function openCameraForDate(d) {
  if (isFutureDay(d)) return;

  uploadTargetDate = dateKey(d);
  selectedDate = d;
  el.cameraTitle.textContent = `${formatDateStamp(d)} · CAPTURE`;
  el.cameraSheet.classList.remove('hidden');
  el.cameraHint.textContent = '把食物放进框内，背景越干净越好';

  if (!isCameraSupported()) {
    el.cameraHint.textContent = '当前环境无法打开摄像头，请从相册选择';
    return;
  }

  try {
    await startCamera(el.cameraVideo);
    cameraOn = true;
  } catch {
    cameraOn = false;
    el.cameraHint.textContent = '摄像头未授权，请从相册选择';
  }
}

function hideUploadSheet() {
  pendingUpload = null;
  el.uploadSheet.classList.add('hidden');
  el.uploadPreview.src = '';
  el.uploadPreview.classList.remove('is-cutout');
  el.uploadName.value = '';
  el.uploadName.placeholder = '食物名称';
  el.uploadPrice.value = '';
  el.uploadMsg.textContent = '';
  resetUploadPanelLayout();
}

function resetUploadPanelLayout() {
  el.uploadPanel?.classList.remove('sheet-panel--compact');
  if (el.uploadPanel) el.uploadPanel.style.paddingBottom = '';
}

function syncUploadPanelForKeyboard() {
  if (el.uploadSheet.classList.contains('hidden')) return;

  const vv = window.visualViewport;
  const keyboardGap = vv ? Math.max(0, window.innerHeight - vv.height - vv.offsetTop) : 0;

  if (keyboardGap > 80) {
    el.uploadPanel?.classList.add('sheet-panel--compact');
    if (el.uploadPanel) {
      el.uploadPanel.style.paddingBottom = `calc(${keyboardGap}px + env(safe-area-inset-bottom) + 12px)`;
    }
  } else {
    resetUploadPanelLayout();
  }
}

function focusUploadField(field) {
  el.uploadPanel?.classList.add('sheet-panel--compact');
  syncUploadPanelForKeyboard();
  window.setTimeout(() => {
    field.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, 280);
}

function setupUploadSheetInputs() {
  [el.uploadName, el.uploadPrice].forEach((field) => {
    field.addEventListener('focus', () => focusUploadField(field));
  });

  el.uploadName.addEventListener('blur', syncUploadPanelForKeyboard);
  el.uploadPrice.addEventListener('blur', syncUploadPanelForKeyboard);

  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncUploadPanelForKeyboard);
    window.visualViewport.addEventListener('scroll', syncUploadPanelForKeyboard);
  }
}

function selectDay(d) {
  selectedDate = d;
  renderJournal();
  renderDayPanel();
}

let openSwipeRow = null;
const SWIPE_DELETE_WIDTH = 72;

function slotLabel(id) {
  return SLOTS.find((s) => s.id === id)?.label || id;
}

function closeOpenSwipeRow() {
  if (!openSwipeRow) return;
  const item = openSwipeRow.querySelector('.day-meal-item');
  openSwipeRow.classList.remove('is-open');
  if (item) item.style.setProperty('--swipe-x', '0px');
  openSwipeRow = null;
}

async function handleDeleteMeal(meal) {
  await deleteMeal(meal.id);
  closeOpenSwipeRow();
  renderJournal();
  setMsg('已删除');
}

function attachSwipeRow(row, meal) {
  const item = row.querySelector('.day-meal-item');
  const deleteBtn = row.querySelector('.day-meal-delete');
  let startX = 0;
  let startOffset = 0;
  let dragging = false;

  function readOffset() {
    const raw = getComputedStyle(item).getPropertyValue('--swipe-x').trim();
    return Number.parseFloat(raw) || 0;
  }

  function setOffset(px, animate = false) {
    const x = Math.max(-SWIPE_DELETE_WIDTH, Math.min(0, px));
    item.style.transition = animate ? 'transform 0.2s ease' : 'none';
    item.style.setProperty('--swipe-x', `${x}px`);
    row.classList.toggle('is-open', x <= -SWIPE_DELETE_WIDTH / 2);
    if (row.classList.contains('is-open')) {
      if (openSwipeRow && openSwipeRow !== row) closeOpenSwipeRow();
      openSwipeRow = row;
    } else if (openSwipeRow === row) {
      openSwipeRow = null;
    }
  }

  item.addEventListener('touchstart', (e) => {
    if (openSwipeRow && openSwipeRow !== row) closeOpenSwipeRow();
    startX = e.touches[0].clientX;
    startOffset = readOffset();
    dragging = true;
    row.classList.add('is-dragging');
  }, { passive: true });

  item.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    setOffset(startOffset + e.touches[0].clientX - startX);
  }, { passive: true });

  item.addEventListener('touchend', () => {
    dragging = false;
    row.classList.remove('is-dragging');
    const offset = readOffset();
    setOffset(offset < -SWIPE_DELETE_WIDTH / 3 ? -SWIPE_DELETE_WIDTH : 0, true);
  });

  deleteBtn.addEventListener('click', async () => {
    deleteBtn.disabled = true;
    try {
      await handleDeleteMeal(meal);
    } catch (err) {
      console.error(err);
      setMsg('删除失败');
      deleteBtn.disabled = false;
    }
  });
}

function renderDayPanel() {
  const key = dateKey(selectedDate);
  const meals = getMealsForDate(key);
  const future = isFutureDay(selectedDate);

  el.dayPanelTitle.textContent = formatDayTitle(selectedDate);
  el.dayMealList.innerHTML = '';
  closeOpenSwipeRow();
  el.dayEmpty.classList.toggle('hidden', meals.length > 0);
  el.btnDayShoot.disabled = future;
  el.btnDayShoot.textContent = future ? '尚未到来' : '拍照记一笔';

  meals.forEach((meal) => {
    const li = document.createElement('li');
    li.className = 'day-meal-swipe';

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'day-meal-delete';
    deleteBtn.textContent = '删除';
    deleteBtn.setAttribute('aria-label', `删除 ${meal.name || '记录'}`);

    const item = document.createElement('div');
    item.className = 'day-meal-item';

    const thumb = document.createElement('div');
    thumb.className = 'day-meal-thumb';
    if (meal.image) {
      const img = document.createElement('img');
      img.src = meal.image;
      img.alt = '';
      thumb.appendChild(img);
    } else {
      thumb.innerHTML = '<img class="day-meal-fallback" src="./assets/meal-apple.svg" alt="">';
    }

    const meta = document.createElement('div');
    meta.className = 'day-meal-meta';
    const name = document.createElement('p');
    name.className = 'day-meal-name';
    name.textContent = meal.name || '未命名';
    const slot = document.createElement('p');
    slot.className = 'day-meal-slot';
    slot.textContent = slotLabel(meal.slot);
    meta.appendChild(name);
    meta.appendChild(slot);

    const price = document.createElement('span');
    price.className = 'day-meal-price';
    price.textContent = formatPrice(meal.price ?? 0);

    item.appendChild(thumb);
    item.appendChild(meta);
    item.appendChild(price);
    li.appendChild(deleteBtn);
    li.appendChild(item);
    el.dayMealList.appendChild(li);
    attachSwipeRow(li, meal);
  });
}

function renderPadCell() {
  const cell = document.createElement('div');
  cell.className = 'cal-cell cal-cell--pad';
  cell.setAttribute('aria-hidden', 'true');
  el.calGrid.appendChild(cell);
}

function buildMealStack(photoMeals) {
  const stack = document.createElement('div');
  stack.className = 'cal-frame-stack';

  const layers = [
    { x: -5, y: 2, r: -7, s: 1.02 },
    { x: -2, y: 1, r: -4, s: 1.03 },
    { x: 3, y: -1, r: 3, s: 1.04 },
    { x: 5, y: -2, r: 5, s: 1.05 },
  ];

  const visible = photoMeals.slice(-4);
  const layerStart = layers.length - visible.length;

  visible.forEach((meal, i) => {
    const layer = layers[layerStart + i];
    const item = document.createElement('span');
    item.className = 'cal-frame-item';
    item.style.zIndex = String(i + 1);
    item.style.setProperty('--tx', `${layer.x}px`);
    item.style.setProperty('--ty', `${layer.y}px`);
    item.style.setProperty('--rot', mealShowsTilt(meal) ? `${layer.r}deg` : '0deg');
    item.style.setProperty('--scale', mealShowsTilt(meal) ? String(layer.s) : '1');

    item.innerHTML = `<img src="${meal.image}" alt="">`;
    stack.appendChild(item);
  });

  return stack;
}

function renderCalendarCell(d) {
  const key = dateKey(d);
  const dayMeals = getMealsForDate(key);
  const photoMeals = dayMeals.filter((meal) => meal.image);
  const total = dayTotal(key);
  const dayNum = d.getDate();
  const future = isFutureDay(d);

  const cell = document.createElement('button');
  cell.type = 'button';
  cell.className = 'cal-cell';
  if (isToday(d)) cell.classList.add('cal-cell--today');
  if (key === dateKey(selectedDate)) cell.classList.add('is-selected');
  if (future) cell.classList.add('cal-cell--future');
  if (!dayMeals.length) cell.classList.add('cal-cell--empty');

  const num = document.createElement('span');
  num.className = 'cal-num';
  num.textContent = String(dayNum);
  cell.appendChild(num);

  if (photoMeals.length) {
    cell.classList.add('cal-cell--has-meal');

    const frame = document.createElement('div');
    frame.className = 'cal-frame';
    frame.appendChild(buildMealStack(photoMeals));
    cell.appendChild(frame);
  }

  if (dayMeals.length) {
    cell.setAttribute('aria-label', `${dayNum}日，${dayMeals.length} 条，共 ${formatPrice(total)} 元`);
  } else if (future) {
    cell.disabled = true;
    cell.setAttribute('aria-label', `${dayNum}日`);
  } else {
    cell.setAttribute('aria-label', `${dayNum}日`);
  }

  if (!future) {
    cell.addEventListener('click', () => selectDay(d));
  }

  el.calGrid.appendChild(cell);
}

function renderJournal() {
  const y = viewMonth.getFullYear();
  const m = viewMonth.getMonth();
  el.monthLabel.textContent = `${MONTHS[m]} ${y}`;

  const cutoff = monthCutoffDate(y, m);
  const meals = mealsThrough(y, m, cutoff);
  const monthTotalVal = totalThrough(y, m, cutoff);
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const offset = mondayOffset(y, m);
  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;

  el.calGrid.innerHTML = '';

  for (let i = 0; i < totalCells; i += 1) {
    const dayNum = i - offset + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      renderPadCell();
    } else {
      renderCalendarCell(new Date(y, m, dayNum));
    }
  }

  el.footEntries.innerHTML = `<span class="stat-k">ENTRIES</span><span class="stat-v">${meals.length}</span>`;
  el.footTotal.innerHTML = `<span class="stat-k">总计</span><span class="stat-v">${formatPrice(monthTotalVal)}</span>`;
  renderDayPanel();
}

async function processImageData(dataUrl) {
  if (uploadInFlight) return;
  uploadInFlight = true;

  hideCameraSheet();
  hideUploadSheet();
  setUploadBusy(true, '准备图片…');
  setUploadMsg('');

  try {
    const { url: cutoutUrl, isCutout } = await cutoutFromDataUrl(dataUrl, {
      onProgress: ({ phase, pct }) => {
        if (phase === 'download') {
          setUploadBusy(true, pct ? `加载抠图模型 ${pct}%…` : '加载抠图模型…');
        } else {
          setUploadBusy(true, '抠图中…');
        }
      },
    });
    setUploadBusy(true, '压缩中…');
    const compactUrl = await shrinkCutout(cutoutUrl, { asPng: isCutout });
    setUploadBusy(true, '识别中…');
    const colors = await extractDominantColors(compactUrl);
    const recognition = recognizeFromColors(colors);

    pendingUpload = {
      image: compactUrl,
      isCutout,
      suggestedName: recognition.name || '',
      name: recognition.name || '',
      price: recognition.price || '',
      meta: recognition.meta || '',
    };

    el.uploadPreview.src = compactUrl;
    el.uploadPreview.classList.toggle('is-cutout', isCutout);
    el.uploadName.value = '';
    el.uploadName.placeholder = pendingUpload.suggestedName
      ? `识别：${pendingUpload.suggestedName}`
      : '食物名称';
    el.uploadSlot.value = guessSlot();
    el.uploadPrice.value = pendingUpload.price !== '' ? String(pendingUpload.price) : '';
    setUploadBusy(false);
    el.uploadSheet.classList.remove('hidden');
    el.uploadSheet.scrollIntoView({ block: 'end', behavior: 'smooth' });
  } catch (err) {
    console.error(err);
    setUploadMsg('处理失败，请重试');
  } finally {
    setUploadBusy(false);
    uploadInFlight = false;
  }
}

function saveUpload() {
  if (isUploadBusy()) {
    setUploadMsg('抠图还在进行，请稍候…');
    return;
  }

  if (!pendingUpload?.image) {
    setUploadMsg('请先完成拍照抠图');
    return;
  }

  const typedName = el.uploadName.value.trim();
  const name = typedName || pendingUpload.suggestedName || '未命名';
  const price = Number(el.uploadPrice.value.replace(/[^\d.]/g, '')) || 0;
  const metaParts = (pendingUpload.meta || '').split('·').map((s) => s.trim());

  return (async () => {
    el.btnUploadSave.disabled = true;
    const prevLabel = el.btnUploadSave.textContent;
    el.btnUploadSave.textContent = '保存中…';

    try {
      await addMeal({
        date: uploadTargetDate,
        slot: el.uploadSlot.value,
        name,
        place: metaParts[0] || '',
        city: metaParts[1] || '',
        price,
        image: pendingUpload.image,
        isCutout: pendingUpload.isCutout === true,
      });

      selectedDate = parseDate(uploadTargetDate);
      hideUploadSheet();
      setMsg(getStoreMode() === 'cloud' ? '已保存到云端' : '已保存');
      renderJournal();
    } catch (err) {
      console.error(err);
      if (err?.message === 'STORAGE_FULL') {
        setUploadMsg('存储空间已满，请删除旧记录后重试');
      } else {
        setUploadMsg('保存失败，请重试');
      }
    } finally {
      el.btnUploadSave.disabled = false;
      el.btnUploadSave.textContent = prevLabel;
    }
  })();
}

function handleSaveUpload(event) {
  event.preventDefault();
  if (handleSaveUpload.locked) return;
  handleSaveUpload.locked = true;
  window.setTimeout(() => {
    handleSaveUpload.locked = false;
  }, 400);

  el.uploadName.blur();
  el.uploadPrice.blur();
  saveUpload();
}

async function handleImageFile(file) {
  if (!file) return;
  try {
    const dataUrl = await readFile(file);
    await processImageData(dataUrl);
  } catch (err) {
    console.error(err);
    setMsg('读取图片失败');
  }
}

async function shootFromCamera() {
  if (!cameraOn) {
    el.fileUpload.click();
    return;
  }

  try {
    const dataUrl = captureFrame(el.cameraVideo);
    await processImageData(dataUrl);
  } catch (err) {
    console.error(err);
    setMsg('拍照失败，请重试');
  }
}

function showDayReceipt() {
  openReceiptModal(el.receiptContent, buildDayReceipt(selectedDate), el.screenshotWrap);
  el.receiptModal.dataset.exportName = `eatreceipt-day-${dateKey(selectedDate)}.png`;
}

function showMonthReceipt() {
  const y = viewMonth.getFullYear();
  const m = viewMonth.getMonth();
  openReceiptModal(el.receiptContent, buildMonthReceipt(y, m), el.screenshotWrap);
  el.receiptModal.dataset.exportName = `eatreceipt-month-${y}-${String(m + 1).padStart(2, '0')}.png`;
}

async function saveReceiptPng() {
  const filename = el.receiptModal.dataset.exportName || 'eatreceipt-receipt.png';
  el.btnReceiptPrint.disabled = true;
  const prev = el.btnReceiptPrint.textContent;
  el.btnReceiptPrint.textContent = 'CAPTURING…';

  try {
    await exportReceiptScreenshot(el.receiptContent, {
      filename,
      screenshotImg: el.screenshotImg,
      screenshotWrap: el.screenshotWrap,
    });
    setMsg('小票已导出');
  } catch (err) {
    console.error(err);
    setMsg('导出失败');
  } finally {
    el.btnReceiptPrint.disabled = false;
    el.btnReceiptPrint.textContent = prev;
  }
}

el.btnPrevMonth.addEventListener('click', () => {
  viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() - 1, 1);
  renderJournal();
});
el.btnNextMonth.addEventListener('click', () => {
  viewMonth = new Date(viewMonth.getFullYear(), viewMonth.getMonth() + 1, 1);
  renderJournal();
});
el.btnCalToggle.addEventListener('click', toggleCalendar);
el.btnPrintDay.addEventListener('click', showDayReceipt);
el.btnPrintMonth.addEventListener('click', showMonthReceipt);
el.btnReceiptClose.addEventListener('click', () => closeReceiptModal(el.receiptModal, el.screenshotWrap));
el.receiptBackdrop.addEventListener('click', () => closeReceiptModal(el.receiptModal, el.screenshotWrap));
el.btnReceiptPrint.addEventListener('click', saveReceiptPng);

el.btnDayShoot.addEventListener('click', () => openCameraForDate(selectedDate));
el.btnCameraClose.addEventListener('click', hideCameraSheet);
el.cameraBackdrop.addEventListener('click', hideCameraSheet);
el.btnCameraShoot.addEventListener('click', shootFromCamera);
el.btnCameraAlbum.addEventListener('click', () => el.fileAlbum.click());

el.fileUpload.addEventListener('change', (e) => {
  handleImageFile(e.target.files?.[0]);
  el.fileUpload.value = '';
});
el.fileAlbum.addEventListener('change', (e) => {
  handleImageFile(e.target.files?.[0]);
  el.fileAlbum.value = '';
});

el.btnUploadCancel.addEventListener('click', hideUploadSheet);
el.btnUploadSave.addEventListener('click', handleSaveUpload);
el.btnUploadSave.addEventListener('touchend', handleSaveUpload, { passive: false });
el.sheetBackdrop.addEventListener('click', hideUploadSheet);

setupUploadSheetInputs();

document.addEventListener('touchstart', (e) => {
  if (!openSwipeRow) return;
  if (!openSwipeRow.contains(e.target)) closeOpenSwipeRow();
}, { passive: true });

async function bootstrap() {
  setMsg('同步中…');
  el.btnDayShoot.disabled = true;
  const params = new URLSearchParams(location.search);
  const shouldReset = params.get('reset') === '1';

  try {
    const result = await initStore();
    if (shouldReset) {
      const removed = await clearAllMeals();
      history.replaceState({}, '', location.pathname);
      setMsg(removed ? `已清空 ${removed} 条测试记录` : '没有可清空的记录');
    } else {
      setMsg(result.mode === 'cloud' ? '已连接云端' : '本地模式');
    }
  } catch (err) {
    console.error(err);
    setMsg(shouldReset ? '清空失败，请刷新重试' : '加载失败，请刷新');
  }
  el.btnDayShoot.disabled = false;
  initAuthUi({ onRefresh: renderJournal, setMsg });
  renderJournal();
}

bootstrap();
