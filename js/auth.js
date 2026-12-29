// ============================================================
//  MARACAJU - AUTENTICAÇÃO, SENHAS & BIOMETRIA DO CELULAR
//  Uso exclusivo de Matheus e Scarlet
// ============================================================

import { APP_CONFIG, AUTHORIZED_USERS_LIST } from './config.js';

const AUTH_STORAGE_KEY = 'MARACAJU_AUTH_USER_v2';
const CREDENTIALS_STORAGE_KEY = 'MARACAJU_CREDENTIALS_v2';
const LOGIN_LIMIT_STORAGE_KEY = 'MARACAJU_LOGIN_LIMIT_v1';
const LEGACY_STORAGE_KEYS = [
  'MARACAJU_AUTH_USER_v1',
  'MARACAJU88_AUTH_USER_v1',
  'MARACAJU_AUTH_USER',
  'MARACAJU88_AUTH_USER'
];
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_LOCKOUT_MS = 5 * 60 * 1000;

export function normalizeEmail(email) {
  if (!email || typeof email !== 'string') return '';
  return email.trim().toLowerCase();
}

function legacyDjb2Hash_(str) {
  let hash = 5381;
  const s = String(str || '') + '_maracaju_salt_2026';
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) + hash) + s.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

// SHA-256 síncrono (FIPS 180-4) — funciona de forma determinística em navegador e Node.js
function sha256Hex_(input) {
  const utf8 = unescape(encodeURIComponent(String(input == null ? '' : input)));
  const bytes = [];
  for (let i = 0; i < utf8.length; i++) bytes.push(utf8.charCodeAt(i) & 0xff);

  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  const hiLen = Math.floor(bitLen / 0x100000000);
  const loLen = bitLen >>> 0;
  bytes.push((hiLen >>> 24) & 0xff, (hiLen >>> 16) & 0xff, (hiLen >>> 8) & 0xff, hiLen & 0xff);
  bytes.push((loLen >>> 24) & 0xff, (loLen >>> 16) & 0xff, (loLen >>> 8) & 0xff, loLen & 0xff);

  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
  ];
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  const W = new Array(64);

  for (let offset = 0; offset < bytes.length; offset += 64) {
    for (let t = 0; t < 16; t++) {
      const idx = offset + t * 4;
      W[t] = ((bytes[idx] << 24) | (bytes[idx + 1] << 16) | (bytes[idx + 2] << 8) | bytes[idx + 3]) >>> 0;
    }
    for (let t = 16; t < 64; t++) {
      const s0 = (rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3)) >>> 0;
      const s1 = (rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10)) >>> 0;
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = (rotr(6, e) ^ rotr(11, e) ^ rotr(25, e)) >>> 0;
      const ch = ((e & f) ^ ((~e) & g)) >>> 0;
      const temp1 = (h + S1 + ch + K[t] + W[t]) >>> 0;
      const S0 = (rotr(2, a) ^ rotr(13, a) ^ rotr(22, a)) >>> 0;
      const maj = ((a & b) ^ (a & c) ^ (b & c)) >>> 0;
      const temp2 = (S0 + maj) >>> 0;

      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }

  return H.map(v => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

function generateSalt_() {
  try {
    const c = (typeof globalThis !== 'undefined' && globalThis.crypto) || null;
    if (c && typeof c.getRandomValues === 'function') {
      const buf = new Uint8Array(16);
      c.getRandomValues(buf);
      return Array.from(buf, b => b.toString(16).padStart(2, '0')).join('');
    }
  } catch (_) {}
  return sha256Hex_(String(Date.now()) + ':' + Math.random()).slice(0, 32);
}

function constantTimeEqual_(a, b) {
  const s1 = String(a == null ? '' : a);
  const s2 = String(b == null ? '' : b);
  let diff = s1.length ^ s2.length;
  const n = Math.max(s1.length, s2.length);
  for (let i = 0; i < n; i++) {
    const c1 = i < s1.length ? s1.charCodeAt(i) : 0;
    const c2 = i < s2.length ? s2.charCodeAt(i) : 0;
    diff |= (c1 ^ c2);
  }
  return diff === 0 && s2.length > 0;
}

export function syncHash(str, salt = '_maracaju_salt_2026') {
  return sha256Hex_(String(salt || '') + ':' + String(str || ''));
}

let inMemoryCreds = null;
let inMemorySession = null;
let inMemoryLoginLimits = {};

function getLoginLimits_() {
  try {
    if (typeof localStorage === 'undefined') return inMemoryLoginLimits;
    const raw = localStorage.getItem(LOGIN_LIMIT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : inMemoryLoginLimits;
  } catch (_) {
    return inMemoryLoginLimits;
  }
}

function saveLoginLimits_(limits) {
  try {
    inMemoryLoginLimits = limits || {};
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(LOGIN_LIMIT_STORAGE_KEY, JSON.stringify(inMemoryLoginLimits));
    }
  } catch (_) {}
}

export function clearLoginRateLimit(userId) {
  const uId = userId === 'scarlet' || userId === 'esposa' ? 'scarlet' : 'matheus';
  const limits = getLoginLimits_();
  if (limits && limits[uId]) {
    delete limits[uId];
    saveLoginLimits_(limits);
  }
}

export function getStoredCredentials() {
  try {
    if (typeof localStorage === 'undefined') {
      return inMemoryCreds || defaultCredentials();
    }
    const raw = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
    if (!raw) return defaultCredentials();
    return JSON.parse(raw);
  } catch (err) {
    return inMemoryCreds || defaultCredentials();
  }
}

function defaultCredentials() {
  return {
    users: {
      matheus: {
        passwordHash: null,
        hasCustomPassword: false
      },
      scarlet: {
        passwordHash: null,
        hasCustomPassword: false
      }
    },
    biometricsEnabled: false
  };
}

export function saveStoredCredentials(creds) {
  try {
    inMemoryCreds = creds;
    if (typeof localStorage === 'undefined') return true;
    localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(creds));
    return true;
  } catch (err) {
    return false;
  }
}

export function hasUserCustomPassword(userId) {
  const uId = userId === 'scarlet' || userId === 'esposa' ? 'scarlet' : 'matheus';
  const creds = getStoredCredentials();
  return !!(creds.users && creds.users[uId] && creds.users[uId].hasCustomPassword && creds.users[uId].passwordHash);
}

export function setUserPassword(userId, newPassword) {
  const cleanPass = String(newPassword || '').trim();
  if (cleanPass.length < 4) {
    throw new Error('A senha deve ter pelo menos 4 caracteres.');
  }
  const uId = userId === 'scarlet' || userId === 'esposa' ? 'scarlet' : 'matheus';
  const creds = getStoredCredentials();
  if (!creds.users) creds.users = {};
  const salt = generateSalt_();
  creds.users[uId] = {
    passwordHash: syncHash(cleanPass, salt),
    passwordSalt: salt,
    hashAlg: 'sha256',
    hasCustomPassword: true
  };
  saveStoredCredentials(creds);
  clearLoginRateLimit(uId);
  return true;
}

export function removeUserPassword(userId) {
  const uId = userId === 'scarlet' || userId === 'esposa' ? 'scarlet' : 'matheus';
  const creds = getStoredCredentials();
  if (creds.users && creds.users[uId]) {
    creds.users[uId].hasCustomPassword = false;
    creds.users[uId].passwordHash = null;
    delete creds.users[uId].passwordSalt;
    delete creds.users[uId].hashAlg;
  }
  saveStoredCredentials(creds);
  clearLoginRateLimit(uId);
  return true;
}

export function verifyUserPassword(userId, inputPassword) {
  const uId = userId === 'scarlet' || userId === 'esposa' ? 'scarlet' : 'matheus';
  const creds = getStoredCredentials();
  const userCred = creds.users && creds.users[uId];

  // Se o usuário não configurou senha customizada, o acesso é aceito diretamente
  if (!userCred || !userCred.hasCustomPassword || !userCred.passwordHash) {
    return true;
  }

  const cleanPass = String(inputPassword || '').trim();
  if (!cleanPass) return false;

  if (userCred.hashAlg === 'sha256' && userCred.passwordSalt) {
    return constantTimeEqual_(syncHash(cleanPass, userCred.passwordSalt), userCred.passwordHash);
  }

  // Migração transparente de hash legado DJB2 para SHA-256 com salt por usuário
  const legacyMatch = constantTimeEqual_(legacyDjb2Hash_(cleanPass), userCred.passwordHash);
  if (legacyMatch) {
    try { setUserPassword(uId, cleanPass); } catch (_) {}
  }
  return legacyMatch;
}

export function isBiometricsEnabled() {
  const creds = getStoredCredentials();
  return creds.biometricsEnabled !== false;
}

export function setBiometricsEnabled(enabled) {
  const creds = getStoredCredentials();
  creds.biometricsEnabled = !!enabled;
  saveStoredCredentials(creds);
  return creds.biometricsEnabled;
}

export async function isBiometricsSupported() {
  try {
    if (typeof window === 'undefined') return false;
    if (!window.PublicKeyCredential) return false;
    if (typeof PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable !== 'function') {
      return false;
    }
    return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
  } catch (err) {
    return false;
  }
}

export async function authenticateWithBiometrics(userId = 'matheus') {
  if (typeof window === 'undefined' || !window.PublicKeyCredential) {
    throw new Error('Biometria não suportada neste navegador.');
  }

  const user = findAuthorizedUser(userId);
  if (!user) throw new Error('Usuário não encontrado.');

  const challenge = new Uint8Array(32);
  if (window.crypto && window.crypto.getRandomValues) {
    window.crypto.getRandomValues(challenge);
  }

  try {
    const assertion = await navigator.credentials.get({
      publicKey: {
        challenge,
        timeout: 60000,
        userVerification: 'preferred',
        rpId: window.location.hostname || 'localhost'
      }
    });

    if (assertion) {
      setAuthSession(user);
      return { success: true, user };
    }
  } catch (err) {
    try {
      const creation = await navigator.credentials.create({
        publicKey: {
          challenge,
          rp: { name: 'Maracaju' },
          user: {
            id: new TextEncoder().encode(user.id),
            name: user.email,
            displayName: user.name
          },
          pubKeyCredParams: [{ type: 'public-key', alg: -7 }],
          authenticatorSelection: {
            authenticatorAttachment: 'platform',
            userVerification: 'preferred'
          },
          timeout: 60000
        }
      });
      if (creation) {
        setAuthSession(user);
        return { success: true, user };
      }
    } catch (createErr) {
      throw new Error('Desbloqueio biométrico cancelado ou não concluído.');
    }
  }

  throw new Error('Não foi possível autenticar por biometria.');
}

export function findAuthorizedUser(identifier) {
  const normalized = normalizeEmail(identifier);
  if (!normalized) return null;

  for (const user of AUTHORIZED_USERS_LIST) {
    if (user.id.toLowerCase() === normalized) return user;
    if (normalizeEmail(user.email) === normalized) return user;
    if (Array.isArray(user.aliases)) {
      for (const alias of user.aliases) {
        if (normalizeEmail(alias) === normalized) return user;
      }
    }
  }

  return null;
}

export function isSessionExpired(session, nowMs = Date.now()) {
  if (!session) return true;
  const maxIdleMin = Number(APP_CONFIG && APP_CONFIG.autoLockMinutes) || 0;
  if (maxIdleMin <= 0) return false;
  const ref = session.lastActivityAt || session.loggedAt;
  if (!ref) return true;
  const ts = typeof ref === 'number' ? ref : Date.parse(String(ref));
  if (!Number.isFinite(ts)) return true;
  return (nowMs - ts) > (maxIdleMin * 60 * 1000);
}

export function touchAuthSession() {
  try {
    const nowIso = new Date().toISOString();
    if (inMemorySession) inMemorySession.lastActivityAt = nowIso;
    if (typeof localStorage === 'undefined') return true;
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    if (!parsed || isSessionExpired(parsed)) return false;
    parsed.lastActivityAt = nowIso;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(parsed));
    return true;
  } catch (_) {
    return false;
  }
}

export function getAuthSession() {
  try {
    if (typeof localStorage === 'undefined') {
      if (!inMemorySession) return null;
      if (isSessionExpired(inMemorySession)) {
        clearAuthSession();
        return null;
      }
      inMemorySession.lastActivityAt = new Date().toISOString();
      return inMemorySession;
    }
    let raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      for (const key of LEGACY_STORAGE_KEYS) {
        const val = localStorage.getItem(key);
        if (val) {
          raw = val;
          break;
        }
      }
    }
    if (!raw) {
      if (inMemorySession && !isSessionExpired(inMemorySession)) return inMemorySession;
      return null;
    }
    const session = JSON.parse(raw);
    if (!session || (!session.email && !session.id)) return null;

    if (isSessionExpired(session)) {
      clearAuthSession();
      return null;
    }

    const user = findAuthorizedUser(session.email || session.id);
    if (!user) {
      clearAuthSession();
      return null;
    }

    const nowIso = new Date().toISOString();
    const updated = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarEmoji: user.avatarEmoji,
      loggedAt: session.loggedAt || nowIso,
      lastActivityAt: nowIso
    };
    inMemorySession = { ...user, loggedAt: updated.loggedAt, lastActivityAt: nowIso };
    try { localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(updated)); } catch (_) {}

    return {
      ...user,
      loggedAt: updated.loggedAt,
      lastActivityAt: updated.lastActivityAt
    };
  } catch (err) {
    return inMemorySession && !isSessionExpired(inMemorySession) ? inMemorySession : null;
  }
}

export function setAuthSession(user) {
  try {
    const nowIso = new Date().toISOString();
    const sessionData = {
      id: user.id,
      name: user.name,
      email: user.email,
      avatarEmoji: user.avatarEmoji,
      loggedAt: nowIso,
      lastActivityAt: nowIso
    };
    inMemorySession = { ...user, loggedAt: nowIso, lastActivityAt: nowIso };
    if (typeof localStorage === 'undefined') return true;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(sessionData));
    return true;
  } catch (err) {
    return false;
  }
}

export function clearAuthSession() {
  try {
    inMemorySession = null;
    if (typeof localStorage === 'undefined') return true;
    localStorage.removeItem(AUTH_STORAGE_KEY);
    for (const key of LEGACY_STORAGE_KEYS) {
      localStorage.removeItem(key);
    }
    return true;
  } catch (err) {
    return false;
  }
}

export function loginWithCredentials(userIdentifier, password) {
  const user = findAuthorizedUser(userIdentifier);
  if (!user) {
    return {
      success: false,
      error: 'Morador não autorizado. Uso exclusivo de Matheus e Scarlet.'
    };
  }

  // Só exige validação de senha se o usuário de fato definiu uma senha personalizada
  if (hasUserCustomPassword(user.id)) {
    const limits = getLoginLimits_();
    const rec = limits[user.id] || { count: 0, lockedUntil: 0 };
    const now = Date.now();
    if (rec.lockedUntil && now < rec.lockedUntil) {
      const mins = Math.max(1, Math.ceil((rec.lockedUntil - now) / 60000));
      return {
        success: false,
        locked: true,
        error: `Muitas tentativas incorretas. Aguarde ${mins} min e tente novamente.`
      };
    }

    const ok = verifyUserPassword(user.id, password);
    if (!ok) {
      const nextCount = (rec.lockedUntil && now >= rec.lockedUntil ? 0 : (rec.count || 0)) + 1;
      const lockedUntil = nextCount >= MAX_LOGIN_ATTEMPTS ? now + LOGIN_LOCKOUT_MS : 0;
      limits[user.id] = { count: nextCount, lockedUntil };
      saveLoginLimits_(limits);
      if (lockedUntil) {
        return {
          success: false,
          locked: true,
          error: 'Muitas tentativas incorretas. Acesso bloqueado temporariamente por 5 minutos.'
        };
      }
      return {
        success: false,
        error: 'Senha incorreta. Tente novamente.'
      };
    }
    clearLoginRateLimit(user.id);
  }

  setAuthSession(user);
  return { success: true, user };
}

export function loginWithEmail(inputEmail) {
  return loginWithCredentials(inputEmail);
}
