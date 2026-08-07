import { SLOTS, dateKey, getMealsForDate, dayTotal, mealsThrough, totalThrough, monthCutoffDate } from './store.js';

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function slotLabel(id) {
  return SLOTS.find((s) => s.id === id)?.label?.toUpperCase() || id.toUpperCase();
}

function nowStamp() {
  const d = new Date();
  return `${dateKey(d).replace(/-/g, '.')} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function receiptShell({ type, period, rowsHtml, total, count }) {
  return `
    <article class="print-receipt">
      <div class="sprockets" aria-hidden="true"></div>
      <div class="receipt-body">
        <div class="meta-grid">
          <div class="meta-pair"><span class="meta-k">SYSTEM</span><span class="meta-v">EATRECEIPT</span></div>
          <div class="meta-pair meta-pair--right"><span class="meta-k">DOC</span><span class="meta-v">EXPENSE</span></div>
          <div class="meta-pair"><span class="meta-k">TYPE</span><span class="meta-v">${esc(type)}</span></div>
          <div class="meta-pair meta-pair--right"><span class="meta-k">PRINTED</span><span class="meta-v">${nowStamp()}</span></div>
        </div>
        <div class="rule rule--solid"></div>
        <div class="title-block">
          <h2 class="receipt-title">饭票</h2>
          <p class="receipt-sub">EATRECEIPT</p>
        </div>
        <div class="rule rule--dashed"></div>
        <div class="kv-row"><span class="kv-k">PERIOD</span><span class="kv-v">${esc(period)}</span></div>
        <div class="kv-row"><span class="kv-k">ENTRIES</span><span class="kv-v">${count}</span></div>
        <div class="rule rule--dotted"></div>
        <div class="print-table-head"><span>ITEM</span><span>AMT</span></div>
        ${rowsHtml}
        <div class="rule rule--solid"></div>
        <div class="kv-row kv-row--total"><span class="kv-k">总计</span><span class="kv-v">${formatPrice(total)}</span></div>
        <div class="rule rule--solid"></div>
        <p class="end-mark">[ END OF RECEIPT ]</p>
        <div class="foot-grid">
          <p class="fine-print">THIS RECEIPT IS GENERATED FROM LOCAL MEAL LOG DATA. FOR PERSONAL RECORD ONLY.</p>
          <div class="barcode" aria-hidden="true"></div>
        </div>
      </div>
    </article>
  `;
}

function formatPrice(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return '0';
  if (Number.isInteger(n)) return String(n);
  return n.toFixed(2).replace(/\.?0+$/, '');
}

function mealThumb(meal) {
  if (meal.image) {
    return `<img class="print-thumb" src="${meal.image}" alt="" crossorigin="anonymous">`;
  }
  return '<img class="print-thumb print-thumb--fallback" src="./assets/meal-apple.svg" alt="" crossorigin="anonymous">';
}

function mealRow(meal, { showDate = false } = {}) {
  const label = showDate
    ? `${meal.date.replace(/-/g, '.')} · ${slotLabel(meal.slot)}`
    : slotLabel(meal.slot);
  const name = meal.name || 'UNNAMED';
  return `
    <div class="print-row">
      <div class="print-row-main">
        ${mealThumb(meal)}
        <div class="print-row-text">
          <span class="print-row-slot">${esc(label)}</span>
          <span class="print-row-name">${esc(name)}</span>
        </div>
      </div>
      <span class="print-row-amt">${formatPrice(meal.price ?? 0)}</span>
    </div>
  `;
}

export function buildDayReceipt(date) {
  const key = dateKey(date);
  const meals = getMealsForDate(key);
  const total = dayTotal(key);
  const rowsHtml = meals.length
    ? meals.map((m) => mealRow(m)).join('')
    : '<p class="print-empty">NO ENTRY</p>';

  return receiptShell({
    type: 'DAILY SUMMARY',
    period: key.replace(/-/g, '.'),
    rowsHtml,
    total,
    count: meals.length,
  });
}

export function buildMonthReceipt(y, m) {
  const cutoff = monthCutoffDate(y, m);
  const meals = mealsThrough(y, m, cutoff);
  const total = totalThrough(y, m, cutoff);
  const start = `${y}.${String(m + 1).padStart(2, '0')}.01`;
  const end = dateKey(cutoff).replace(/-/g, '.');

  const rowsHtml = meals.length
    ? meals.map((meal) => mealRow(meal, { showDate: true })).join('')
    : '<p class="print-empty">NO ENTRY</p>';

  return receiptShell({
    type: 'MONTH-TO-DATE',
    period: `${start} — ${end}`,
    rowsHtml,
    total,
    count: meals.length,
  });
}

export function openReceiptModal(container, html, screenshotWrap) {
  container.innerHTML = html;
  screenshotWrap?.classList.add('hidden');
  container.closest('.receipt-modal')?.classList.remove('hidden');
}

export function closeReceiptModal(modal, screenshotWrap) {
  modal.classList.add('hidden');
  screenshotWrap?.classList.add('hidden');
}

let html2canvasPromise = null;

function getHtml2Canvas() {
  if (!html2canvasPromise) {
    html2canvasPromise = import('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/+esm')
      .then((m) => m.default);
  }
  return html2canvasPromise;
}

function downloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.rel = 'noopener';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export async function exportReceiptScreenshot(contentEl, { filename, screenshotImg, screenshotWrap }) {
  const target = contentEl.querySelector('.print-receipt');
  if (!target) throw new Error('NO_RECEIPT');

  const html2canvas = await getHtml2Canvas();
  const canvas = await html2canvas(target, {
    backgroundColor: '#dcdcd4',
    scale: Math.min(2, window.devicePixelRatio || 2),
    useCORS: true,
    logging: false,
  });

  const dataUrl = canvas.toDataURL('image/png');
  downloadDataUrl(dataUrl, filename);

  if (screenshotImg && screenshotWrap) {
    screenshotImg.src = dataUrl;
    screenshotWrap.classList.remove('hidden');
    screenshotWrap.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  return dataUrl;
}
