const STORAGE_KEY = 'fli_pinnacle_local_auth_v1';
export const DEFAULT_COMMON_PIN = '1234';

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { accounts: {}, session: null };
    const parsed = JSON.parse(raw);
    return {
      accounts: parsed && typeof parsed.accounts === 'object' ? parsed.accounts : {},
      session: parsed && parsed.session ? parsed.session : null
    };
  } catch {
    return { accounts: {}, session: null };
  }
}

function saveState(state) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function normalizeUserKey(identifier) {
  return String(identifier || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._@-]/g, '');
}

export function getLocalUserRecord(identifier, fallbackName = '') {
  const key = normalizeUserKey(identifier);
  if (!key) return null;
  const state = loadState();
  if (!state.accounts[key]) {
    state.accounts[key] = {
      id: key,
      name: (fallbackName || String(identifier || '').trim() || key),
      email: key.includes('@') ? key : `${key}@fli.lk`,
      password: DEFAULT_COMMON_PIN,
      mustChangePassword: true,
      updatedAt: new Date().toISOString()
    };
    saveState(state);
  }
  return state.accounts[key];
}

export function verifyLocalLogin(identifier, password) {
  const key = normalizeUserKey(identifier);
  if (!key || !password) {
    return { ok: false, error: 'Employee ID / email and password are required.' };
  }
  const record = getLocalUserRecord(key, identifier);
  if (!record) {
    return { ok: false, error: 'Account could not be initialized.' };
  }
  const entered = String(password);
  const matchesCurrent = entered === String(record.password);
  const matchesCommonPin = entered === DEFAULT_COMMON_PIN && record.password === DEFAULT_COMMON_PIN;

  if (!matchesCurrent && !matchesCommonPin) {
    return { ok: false, error: 'Invalid password or PIN.' };
  }

  const mustChange = Boolean(record.mustChangePassword) || record.password === DEFAULT_COMMON_PIN;
  const state = loadState();
  state.session = {
    id: record.id,
    name: record.name,
    email: record.email,
    mustChangePassword: mustChange,
    signedInAt: new Date().toISOString()
  };
  saveState(state);

  return {
    ok: true,
    mustChangePassword: mustChange,
    user: {
      id: record.id,
      name: record.name,
      email: record.email,
      mustChangePassword: mustChange
    }
  };
}

export function changeLocalPassword(identifier, newPassword) {
  const key = normalizeUserKey(identifier);
  const nextPass = String(newPassword || '').trim();
  if (!key || nextPass.length < 4) {
    return { ok: false, error: 'New password must be at least 4 characters.' };
  }
  if (nextPass === DEFAULT_COMMON_PIN) {
    return { ok: false, error: 'Please choose a new password different from 1234.' };
  }
  const state = loadState();
  const current = state.accounts[key] || getLocalUserRecord(key, identifier);
  state.accounts[key] = {
    ...current,
    password: nextPass,
    mustChangePassword: false,
    updatedAt: new Date().toISOString()
  };
  if (state.session && state.session.id === key) {
    state.session = {
      ...state.session,
      mustChangePassword: false
    };
  }
  saveState(state);
  return { ok: true, user: state.accounts[key] };
}

export function resetUserPasswordBySuperuser(targetIdentifier, resetPin = DEFAULT_COMMON_PIN) {
  const key = normalizeUserKey(targetIdentifier);
  if (!key) {
    return { ok: false, error: 'Target user is required.' };
  }
  const pinToUse = String(resetPin || DEFAULT_COMMON_PIN).trim() || DEFAULT_COMMON_PIN;
  const state = loadState();
  const existing = state.accounts[key] || {
    id: key,
    name: targetIdentifier,
    email: key.includes('@') ? key : `${key}@fli.lk`
  };
  state.accounts[key] = {
    ...existing,
    password: pinToUse,
    mustChangePassword: true,
    resetAt: new Date().toISOString()
  };
  if (state.session && state.session.id === key) {
    state.session = {
      ...state.session,
      mustChangePassword: true
    };
  }
  saveState(state);
  return { ok: true, account: state.accounts[key] };
}

export function getSavedLocalSession() {
  const state = loadState();
  return state.session || null;
}

export function clearLocalSession() {
  const state = loadState();
  state.session = null;
  saveState(state);
}
