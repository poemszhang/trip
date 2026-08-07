import {
  initCloud,
  isCloudReady,
  fetchCloudMeals,
  insertCloudMeal,
  deleteCloudMeal,
  fetchAppConfig,
} from './cloud.js';

const KEY = 'fanzhang-meals';
const CACHE_KEY = 'fanzhang-meals-cache';
const MIGRATED_KEY = 'fanzhang-cloud-migrated';

let mealsCache = [];
let storeReady = false;
let storeMode = 'local';
let initPromise = null;

export function waitForStore() {
  if (storeReady) return Promise.resolve();
  if (initPromise) return initPromise;
  return Promise.resolve();
}

async function syncFromCloud() {
  const meals = await fetchCloudMeals();
  setMealsCache(meals);
  return meals;
}

export function newMealId() {
  if (globalThis.crypto?.randomUUID) {
    try {
      return crypto.randomUUID();
    } catch {
      /* fall through */
    }
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export const SLOTS = [
  { id: 'breakfast', label: '早餐' },
  { id: 'lunch', label: '午餐' },
  { id: 'dinner', label: '晚餐' },
  { id: 'extra', label: '加餐' },
];

export function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function parseDate(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function loadMealsLocal() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

function saveMealsLocal(meals) {
  try {
    localStorage.setItem(KEY, JSON.stringify(meals));
    return true;
  } catch (err) {
    if (err?.name === 'QuotaExceededError') {
      throw new Error('STORAGE_FULL');
    }
    throw err;
  }
}

function saveCache(meals) {
  try {
    const slim = meals.map(({ id, date, slot, name, place, city, price, image, image_path, isCutout }) => ({
      id,
      date,
      slot,
      name,
      place,
      city,
      price,
      image,
      image_path,
      isCutout,
    }));
    localStorage.setItem(CACHE_KEY, JSON.stringify(slim));
  } catch {
    /* cache is best-effort */
  }
}

function setMealsCache(meals) {
  mealsCache = meals;
  saveCache(meals);
}

export function loadMeals() {
  return mealsCache;
}

export function getStoreMode() {
  return storeMode;
}

export function isStoreReady() {
  return storeReady;
}

export function getMealsForDate(key) {
  return loadMeals().filter((m) => m.date === key);
}

export async function deleteMeal(id) {
  await waitForStore();
  const meal = mealsCache.find((m) => m.id === id);
  if (!meal) return false;

  if (storeMode === 'cloud') {
    await deleteCloudMeal(meal);
    await syncFromCloud();
  } else {
    const meals = loadMealsLocal().filter((m) => m.id !== id);
    saveMealsLocal(meals);
    setMealsCache(meals);
  }

  return true;
}

export async function clearAllMeals() {
  await waitForStore();
  const meals = [...mealsCache];

  if (storeMode === 'cloud') {
    for (const meal of meals) {
      await deleteCloudMeal(meal);
    }
    await syncFromCloud();
  } else {
    saveMealsLocal([]);
    setMealsCache([]);
  }

  localStorage.removeItem(KEY);
  localStorage.removeItem(CACHE_KEY);

  return meals.length;
}

export async function addMeal(meal) {
  await waitForStore();
  const record = { id: newMealId(), ...meal };

  if (storeMode === 'cloud') {
    await insertCloudMeal(record);
    const meals = await syncFromCloud();
    return meals.find((m) => m.id === record.id) || record;
  }

  const meals = loadMealsLocal();
  meals.push(record);
  saveMealsLocal(meals);
  setMealsCache(meals);
  return record;
}

export function dayTotal(key) {
  return getMealsForDate(key).reduce((sum, m) => sum + (Number(m.price) || 0), 0);
}

export function monthPrefix(y, m) {
  return `${y}-${String(m + 1).padStart(2, '0')}`;
}

export function mealsThrough(y, m, cutoffDate) {
  const cutoff = dateKey(cutoffDate);
  const prefix = monthPrefix(y, m);
  return loadMeals()
    .filter((meal) => meal.date.startsWith(prefix) && meal.date <= cutoff)
    .sort((a, b) => a.date.localeCompare(b.date) || a.slot.localeCompare(b.slot));
}

export function totalThrough(y, m, cutoffDate) {
  return mealsThrough(y, m, cutoffDate).reduce((sum, m) => sum + (Number(m.price) || 0), 0);
}

export function monthCutoffDate(y, m) {
  const now = new Date();
  const lastDay = new Date(y, m + 1, 0);
  if (y === now.getFullYear() && m === now.getMonth()) return now;
  return lastDay;
}

export async function reloadStore() {
  await waitForStore();
  if (storeMode === 'cloud' && isCloudReady()) {
    return syncFromCloud();
  }
  return mealsCache;
}

export async function initStore() {
  if (initPromise) return initPromise;
  initPromise = doInitStore();
  return initPromise;
}

async function doInitStore() {
  try {
    const config = await fetchAppConfig();
    if (config?.supabase?.url && config?.supabase?.anonKey) {
      await initCloud(config.supabase);
      if (isCloudReady()) {
        storeMode = 'cloud';

        const localMeals = loadMealsLocal();
        if (localMeals.length && localStorage.getItem(MIGRATED_KEY) !== '1') {
          for (const meal of localMeals) {
            await insertCloudMeal({ ...meal, id: newMealId() });
          }
          localStorage.setItem(MIGRATED_KEY, '1');
          localStorage.removeItem(KEY);
        }

        await syncFromCloud();
        storeReady = true;
        return { mode: 'cloud', meals: mealsCache.length };
      }
    }
  } catch (err) {
    console.warn('[store] cloud init failed, using local storage', err);
  }

  storeMode = 'local';
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || '[]');
    setMealsCache(Array.isArray(cached) ? cached : []);
  } catch {
    setMealsCache([]);
  }

  storeReady = true;
  return { mode: 'local', meals: mealsCache.length };
}
