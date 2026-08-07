import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.8';

const BUCKET = 'meal-images';

let client = null;
let userId = null;
let ready = false;

function dataUrlToBlob(dataUrl) {
  const [header, base64] = dataUrl.split(',');
  const mime = /data:([^;]+);/.exec(header)?.[1] || 'image/jpeg';
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

function extFromDataUrl(dataUrl) {
  if (dataUrl.startsWith('data:image/png')) return 'png';
  if (dataUrl.startsWith('data:image/webp')) return 'webp';
  return 'jpg';
}

export function isCloudReady() {
  return ready;
}

export function getCloudUserId() {
  return userId;
}

export function onAuthStateChange(callback) {
  if (!client) return () => {};
  const { data } = client.auth.onAuthStateChange((_event, session) => {
    userId = session?.user?.id || userId;
    callback(_event, session);
  });
  return () => data.subscription.unsubscribe();
}

export async function getAuthSummary() {
  if (!client) return { mode: 'none' };

  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) return { mode: 'none' };
  if (user.is_anonymous) return { mode: 'anonymous' };

  const apple = user.identities?.find((item) => item.provider === 'apple');
  return {
    mode: 'signed-in',
    provider: apple ? 'apple' : 'other',
    email: user.email || '',
  };
}

export async function signInWithApple() {
  if (!client) throw new Error('CLOUD_NOT_READY');

  const redirectTo = `${window.location.origin}${window.location.pathname}`;
  const { data: { user } } = await client.auth.getUser();

  if (user?.is_anonymous) {
    const { error } = await client.auth.linkIdentity({
      provider: 'apple',
      options: { redirectTo },
    });
    if (error) throw error;
    return;
  }

  const { error } = await client.auth.signInWithOAuth({
    provider: 'apple',
    options: { redirectTo },
  });
  if (error) throw error;
}

export async function signOutAndReset() {
  if (!client) throw new Error('CLOUD_NOT_READY');
  await client.auth.signOut();
  const { data, error } = await client.auth.signInAnonymously();
  if (error) throw error;
  userId = data.user?.id || null;
}

function publicImageUrl(path) {
  if (!path || !client) return '';
  const { data } = client.storage.from(BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

function rowToMeal(row) {
  return {
    id: row.id,
    date: row.date,
    slot: row.slot,
    name: row.name,
    place: row.place || '',
    city: row.city || '',
    price: Number(row.price) || 0,
    image: row.image_path ? publicImageUrl(row.image_path) : '',
    image_path: row.image_path || '',
    isCutout: row.is_cutout === true,
  };
}

export async function initCloud(config) {
  if (!config?.url || !config?.anonKey) return false;

  client = createClient(config.url, config.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
      flowType: 'pkce',
    },
  });

  if (window.location.search.includes('code=')) {
    const { error } = await client.auth.exchangeCodeForSession(window.location.search);
    if (error) console.warn('[auth] code exchange failed', error);
  }

  const { data: sessionData } = await client.auth.getSession();
  if (!sessionData.session) {
    const { data, error } = await client.auth.signInAnonymously();
    if (error) throw error;
    userId = data.user?.id || null;
  } else {
    userId = sessionData.session.user.id;
  }

  if (!userId) throw new Error('CLOUD_AUTH_FAILED');

  ready = true;
  return true;
}

const MEAL_COLUMNS_FULL = 'id, date, slot, name, place, city, price, image_path, is_cutout, created_at';
const MEAL_COLUMNS_LEGACY = 'id, date, slot, name, place, city, price, image_path, created_at';

async function queryMeals(columns) {
  return client
    .from('meals')
    .select(columns)
    .order('date', { ascending: true })
    .order('slot', { ascending: true });
}

export async function fetchCloudMeals() {
  if (!ready) return [];

  let { data, error } = await queryMeals(MEAL_COLUMNS_FULL);
  if (error && /is_cutout|column/.test(error.message || '')) {
    ({ data, error } = await queryMeals(MEAL_COLUMNS_LEGACY));
  }
  if (error) throw error;
  return (data || []).map(rowToMeal);
}

async function uploadMealImage(mealId, dataUrl) {
  if (!dataUrl?.startsWith('data:')) return null;

  const ext = extFromDataUrl(dataUrl);
  const path = `${userId}/${mealId}.${ext}`;
  const blob = dataUrlToBlob(dataUrl);

  const { error } = await client.storage.from(BUCKET).upload(path, blob, {
    contentType: blob.type,
    upsert: true,
  });
  if (error) throw error;
  return path;
}

export async function insertCloudMeal(meal) {
  if (!ready) throw new Error('CLOUD_NOT_READY');

  const id = meal.id;
  let imagePath = meal.image_path || null;

  if (meal.image?.startsWith('data:')) {
    imagePath = await uploadMealImage(id, meal.image);
  }

  const payload = {
    id,
    user_id: userId,
    date: meal.date,
    slot: meal.slot,
    name: meal.name,
    place: meal.place || '',
    city: meal.city || '',
    price: meal.price ?? 0,
    image_path: imagePath,
    is_cutout: meal.isCutout === true,
  };

  let { data, error } = await client
    .from('meals')
    .insert(payload)
    .select('id, date, slot, name, place, city, price, image_path, is_cutout')
    .single();

  if (error && /is_cutout|column/.test(error.message || '')) {
    const { is_cutout: _drop, ...legacyPayload } = payload;
    ({ data, error } = await client
      .from('meals')
      .insert(legacyPayload)
      .select('id, date, slot, name, place, city, price, image_path')
      .single());
  }

  if (error) throw error;
  return rowToMeal(data);
}

export async function deleteCloudMeal(meal) {
  if (!ready) throw new Error('CLOUD_NOT_READY');

  if (meal.image_path) {
    await client.storage.from(BUCKET).remove([meal.image_path]);
  }

  const { error } = await client
    .from('meals')
    .delete()
    .eq('id', meal.id)
    .eq('user_id', userId);

  if (error) throw error;
}

export async function fetchAppConfig() {
  try {
    const res = await fetch('/api/config', { method: 'GET' });
    if (res.ok) return res.json();
  } catch {
    /* static dev without api route */
  }

  if (globalThis.__FANZHANG_CONFIG__) return globalThis.__FANZHANG_CONFIG__;

  return { ok: true, cutout: false, supabase: null };
}
