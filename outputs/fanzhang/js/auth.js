import {
  isCloudReady,
  getAuthSummary,
  signInWithApple,
  signOutAndReset,
  onAuthStateChange,
} from './cloud.js';
import { reloadStore, getStoreMode } from './store.js';

const el = {
  bar: document.getElementById('auth-bar'),
  btnApple: document.getElementById('btn-apple-signin'),
  signedIn: document.getElementById('auth-signed-in'),
  label: document.getElementById('auth-label'),
  btnSignOut: document.getElementById('btn-sign-out'),
};

function cleanOAuthUrl() {
  const { search, hash, pathname } = window.location;
  if (search.includes('code=') || hash.includes('access_token=')) {
    window.history.replaceState(null, '', pathname);
  }
}

function isWeChatShell() {
  const fromMp = new URLSearchParams(window.location.search).get('from') === 'mp';
  return fromMp || /MicroMessenger/i.test(navigator.userAgent || '');
}

async function renderAuthUi() {
  if (!el.bar) return;

  if (isWeChatShell()) {
    el.bar.classList.add('hidden');
    return;
  }

  if (!isCloudReady() || getStoreMode() !== 'cloud') {
    el.bar.classList.add('hidden');
    return;
  }

  el.bar.classList.remove('hidden');
  const summary = await getAuthSummary();

  if (summary.mode === 'signed-in' && summary.provider === 'apple') {
    el.btnApple.classList.add('hidden');
    el.signedIn.classList.remove('hidden');
    el.label.textContent = summary.email
      ? `Apple 已登录 · ${summary.email}`
      : 'Apple 已登录 · 饭票已同步';
    return;
  }

  el.signedIn.classList.add('hidden');
  el.btnApple.classList.remove('hidden');
}

async function handleAppleSignIn(setMsg) {
  el.btnApple.disabled = true;

  try {
    setMsg('跳转 Apple 登录…');
    await signInWithApple();
  } catch (err) {
    console.error(err);
    setMsg('Apple 登录失败，请重试');
    el.btnApple.disabled = false;
  }
}

async function handleSignOut(setMsg, onRefresh) {
  if (!window.confirm('退出后将切换为临时账号，换设备需重新用 Apple 登录找回数据。确定退出？')) {
    return;
  }

  el.btnSignOut.disabled = true;
  try {
    await signOutAndReset();
    await reloadStore();
    onRefresh?.();
    setMsg('已退出');
    await renderAuthUi();
  } catch (err) {
    console.error(err);
    setMsg('退出失败');
  } finally {
    el.btnSignOut.disabled = false;
  }
}

export function initAuthUi({ onRefresh, setMsg }) {
  if (!el.bar) return;

  cleanOAuthUrl();

  el.btnApple?.addEventListener('click', () => handleAppleSignIn(setMsg));
  el.btnSignOut?.addEventListener('click', () => handleSignOut(setMsg, onRefresh));

  onAuthStateChange(async (event) => {
    if (event === 'SIGNED_IN' || event === 'USER_UPDATED' || event === 'TOKEN_REFRESHED') {
      cleanOAuthUrl();
      await reloadStore();
      onRefresh?.();
      setMsg('Apple 登录成功 · 饭票已同步');
      await renderAuthUi();
      return;
    }

    if (event === 'SIGNED_OUT') {
      await renderAuthUi();
    }
  });

  renderAuthUi();
}
