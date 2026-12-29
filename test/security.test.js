import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

import {
  syncHash,
  setUserPassword,
  verifyUserPassword,
  getStoredCredentials,
  saveStoredCredentials,
  loginWithCredentials,
  setAuthSession,
  getAuthSession,
  clearAuthSession,
  isSessionExpired,
  clearLoginRateLimit
} from '../js/auth.js';
import { sanitizeBackupExport, parseAndValidateBackupJson } from '../js/storage.js';
import { assertSecureSheetsUrl, testSheetsConnection, restoreFromSheets } from '../js/sheets.js';
import { fetchNfceDetailsOnline, isAllowedNfceFetchUrl } from '../js/nfce.js';
import { hasPdfMagicBytes, extractTextFromPdfFile } from '../js/pdf-parser.js';
import { hasAllowedImageMagic, compressImageFile } from '../js/projects.js';
import { formatDescriptionWithLinks, sanitizeHttpUrl, sanitizeMediaSrc } from '../js/ui.js';
import { sanitizeGiftLinkUrl, sanitizeGiftMediaSrc } from '../js/rotina-matheus.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

function loadMaracajuAppsScript({ token = 'maracaju-secret-xyz', seedSheets = {} } = {}) {
  const code = fs.readFileSync(path.join(rootDir, 'apps_script.gs'), 'utf8');
  const cacheStore = new Map();
  const sheets = new Map();

  function makeSheet(name, rows = []) {
    const state = { name, rows: rows.map(r => r.slice()) };
    return {
      _state: state,
      getLastRow: () => state.rows.length,
      getLastColumn: () => state.rows.reduce((m, r) => Math.max(m, r.length), 0),
      getRange(r, c, nr = 1, nc = 1) {
        return {
          getValue: () => (state.rows[r - 1] && state.rows[r - 1][c - 1]) || '',
          getValues: () => state.rows.slice(r - 1, r - 1 + nr).map(row => row.slice(c - 1, c - 1 + nc)),
          setValues: (vals) => {
            for (let i = 0; i < vals.length; i++) {
              if (!state.rows[r - 1 + i]) state.rows[r - 1 + i] = [];
              for (let j = 0; j < vals[i].length; j++) {
                state.rows[r - 1 + i][c - 1 + j] = vals[i][j];
              }
            }
          },
          setFontWeight() { return this; },
          setBackground() { return this; },
          setFontColor() { return this; }
        };
      },
      clear: () => { state.rows = []; },
      setColumnWidth: () => {},
      setFrozenRows: () => {},
      autoResizeColumn: () => {}
    };
  }

  for (const [k, v] of Object.entries(seedSheets)) {
    sheets.set(k, makeSheet(k, v));
  }

  const ss = {
    getName: () => 'Casa Maracaju Secreta',
    getSheetByName: (n) => sheets.get(n) || null,
    insertSheet: (n) => { const s = makeSheet(n, []); sheets.set(n, s); return s; }
  };

  let lastOutput = null;
  const sandbox = {
    SpreadsheetApp: { getActiveSpreadsheet: () => ss },
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => (k === 'MARACAJU88_TOKEN' ? token : null) }) },
    CacheService: {
      getScriptCache: () => ({
        get: (k) => (cacheStore.has(k) ? cacheStore.get(k) : null),
        put: (k, v) => cacheStore.set(k, String(v))
      })
    },
    ContentService: {
      MimeType: { JSON: 'application/json' },
      createTextOutput: (txt) => {
        lastOutput = { text: String(txt), setMimeType() { return this; } };
        return lastOutput;
      }
    },
    Utilities: {
      DigestAlgorithm: { SHA_256: 'SHA_256' },
      Charset: { UTF_8: 'UTF_8' },
      computeDigest: (_alg, val) => Array.from(crypto.createHash('sha256').update(String(val)).digest())
    },
    UrlFetchApp: { fetch: () => { throw new Error('SEFAZ internal detail leaked'); } },
    Logger: { log: () => {} },
    Date, Math, JSON, Array, Object, String, Number, Boolean, RegExp, Error, isNaN, isFinite, parseFloat, parseInt
  };

  vm.createContext(sandbox);
  vm.runInContext(code, sandbox, { filename: 'apps_script.gs' });

  return {
    ctx: sandbox,
    sheets,
    callJson(fn, e) {
      lastOutput = null;
      sandbox[fn](e);
      return JSON.parse(lastOutput.text);
    }
  };
}

test('Maracaju security (auth.js): SHA-256 com salt por usuário, migração DJB2, expiração de sessão e lockout', () => {
  const h1 = syncHash('minhaSenha', 'saltA');
  const h2 = syncHash('minhaSenha', 'saltB');
  assert.equal(h1.length, 64, 'syncHash deve retornar SHA-256 hexadecimal de 64 caracteres');
  assert.notEqual(h1, h2, 'salts distintos devem gerar hashes distintos');

  // Testa migração automática de hash legado DJB2
  let legacyHash = 5381;
  const legacyStr = 'legado2025_maracaju_salt_2026';
  for (let i = 0; i < legacyStr.length; i++) legacyHash = ((legacyHash << 5) + legacyHash) + legacyStr.charCodeAt(i);
  const creds = getStoredCredentials();
  creds.users.matheus = { passwordHash: (legacyHash >>> 0).toString(16), hasCustomPassword: true };
  saveStoredCredentials(creds);
  assert.equal(verifyUserPassword('matheus', 'legado2025'), true);
  assert.equal(getStoredCredentials().users.matheus.hashAlg, 'sha256', 'hash legado DJB2 deve migrar para sha256');
  assert.ok(getStoredCredentials().users.matheus.passwordSalt, 'migração deve gerar salt por usuário');

  setUserPassword('matheus', 'senha1234');
  assert.equal(verifyUserPassword('matheus', 'senha1234'), true);

  // Lockout após 5 tentativas inválidas
  clearLoginRateLimit('matheus');
  for (let i = 0; i < 4; i++) {
    const r = loginWithCredentials('matheus', 'errada');
    assert.equal(r.success, false);
    assert.notEqual(r.locked, true);
  }
  const r5 = loginWithCredentials('matheus', 'errada');
  assert.equal(r5.success, false);
  assert.equal(r5.locked, true);
  const rBlocked = loginWithCredentials('matheus', 'senha1234');
  assert.equal(rBlocked.success, false);
  assert.equal(rBlocked.locked, true);
  clearLoginRateLimit('matheus');

  // Expiração de sessão usando autoLockMinutes
  setAuthSession({ id: 'matheus', name: 'Matheus', email: 'matheusdochapeu@gmail.com', avatarEmoji: '👨‍💻' });
  const active = getAuthSession();
  assert.ok(active);
  assert.equal(isSessionExpired({ loggedAt: new Date(Date.now() - 10 * 60 * 1000).toISOString() }), true);
  assert.equal(isSessionExpired({ lastActivityAt: new Date().toISOString() }), false);
  clearAuthSession();
});

test('Maracaju security (storage.js): exportBackupJson remove sheetsToken e importação valida/stripProto', () => {
  const exported = sanitizeBackupExport({
    tasks: [],
    settings: { sheetsUrl: 'https://script.google.com/macros/s/x/exec', sheetsToken: 'SEGREDO_TOKEN' }
  });
  assert.equal(exported.settings.sheetsToken, undefined);
  assert.equal(exported.settings.sheetsUrl, 'https://script.google.com/macros/s/x/exec');

  const validated = parseAndValidateBackupJson(
    '{"tasks":[],"__proto__":{"polluted":true},"settings":{"sheetsToken":"injetado"}}',
    { settings: { sheetsToken: 'local-preservado' } }
  );
  assert.equal({}.polluted, undefined);
  assert.equal(validated.settings.sheetsToken, 'local-preservado');
  assert.throws(() => parseAndValidateBackupJson('%PDF-1.4\n...', {}), /binário/);
  assert.throws(() => parseAndValidateBackupJson('{"tasks":"not-array","history":{}}', {}), /tasks/);
});

test('Maracaju security (sheets.js & nfce.js): exige HTTPS e prefere POST com token no corpo', async () => {
  assert.throws(() => assertSecureSheetsUrl('http://script.google.com/macros/s/x/exec'), /HTTPS/);
  assert.doesNotThrow(() => assertSecureSheetsUrl('https://script.google.com/macros/s/x/exec'));

  assert.equal(isAllowedNfceFetchUrl('http://evil.com/nota'), false);
  assert.equal(isAllowedNfceFetchUrl('http://www.fazenda.sp.gov.br/nota'), true);
  assert.equal(isAllowedNfceFetchUrl('https://nfce.fazenda.ms.gov.br/nota'), true);

  const nonGovHttp = await fetchNfceDetailsOnline('http://evil.example.com/nota');
  assert.equal(nonGovHttp.success, false);

  const origFetch = globalThis.fetch;
  const calls = [];
  globalThis.fetch = async (url, init = {}) => {
    calls.push({ url: String(url), method: init.method || 'GET', body: init.body });
    return { ok: true, json: async () => ({ status: 'success', postSupported: true, data: { tasks: [] } }) };
  };
  try {
    await testSheetsConnection('https://script.google.com/macros/s/x/exec', 'TOK_POST');
    await restoreFromSheets({ settings: { sheetsUrl: 'https://script.google.com/macros/s/x/exec', sheetsToken: 'TOK_POST' } });
    assert.equal(calls.length, 2);
    assert.equal(calls[0].method, 'POST');
    assert.ok(!calls[0].url.includes('TOK_POST'));
    assert.equal(JSON.parse(calls[0].body).token, 'TOK_POST');
    assert.equal(calls[1].method, 'POST');
    assert.ok(!calls[1].url.includes('TOK_POST'));
  } finally {
    globalThis.fetch = origFetch;
  }
});

test('Maracaju security (ui.js & rotina-matheus.js): bloqueia javascript:/data:text/html e não interpola tokInit', () => {
  assert.equal(sanitizeHttpUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeHttpUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeHttpUrl('https://loja.com/produto'), 'https://loja.com/produto');
  assert.equal(sanitizeMediaSrc('data:text/html,<svg onload=alert(1)>'), '');
  assert.equal(sanitizeMediaSrc('data:image/png;base64,AAAA'), 'data:image/png;base64,AAAA');

  assert.equal(sanitizeGiftLinkUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeGiftMediaSrc('data:text/html,xss'), '');

  const formatted = formatDescriptionWithLinks('Veja https://example.com/<script>');
  assert.ok(!formatted.includes('<script>'));

  const rotinaSrc = fs.readFileSync(path.join(rootDir, 'js', 'rotina-matheus.js'), 'utf8');
  assert.ok(!rotinaSrc.includes('value="${tokInit}"'), 'tokInit não pode ser interpolado no HTML');
});

test('Maracaju security (uploads): valida magic bytes de PDF e imagens e tamanho máximo', async () => {
  assert.equal(hasPdfMagicBytes(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D]).buffer), true);
  assert.equal(hasPdfMagicBytes(new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D]).buffer), false);

  await assert.rejects(
    () => extractTextFromPdfFile({ size: 10, arrayBuffer: async () => new Uint8Array([0x89, 0x50, 0x4E, 0x47, 0x0D]).buffer }),
    /%PDF-/
  );
  await assert.rejects(
    () => extractTextFromPdfFile({ size: 20 * 1024 * 1024, arrayBuffer: async () => new ArrayBuffer(8) }),
    /15 MB/
  );

  assert.equal(hasAllowedImageMagic(new Uint8Array([0xFF, 0xD8, 0xFF, 0xE0])), true);
  assert.equal(hasAllowedImageMagic(new Uint8Array([0x89, 0x50, 0x4E, 0x47])), true);
  assert.equal(hasAllowedImageMagic(new Uint8Array([0x25, 0x50, 0x44, 0x46])), false);

  await assert.rejects(
    () => compressImageFile({ type: 'image/jpeg', size: 20 * 1024 * 1024 }),
    /10 MB/
  );
});

test('Maracaju security (apps_script.gs): enxuga ping, oculta userPasswords/erros, bloqueia formula injection e rate limit', () => {
  const backend = loadMaracajuAppsScript({
    seedSheets: {
      Backup_JSON: [
        ['Data/Hora', 'Payload'],
        ['2026-12-28', JSON.stringify({ userPasswords: { matheus: { passwordHash: 'x' } }, settings: { sheetsToken: 'leak' }, tasks: [] })]
      ]
    }
  });

  const ping = backend.callJson('doGet', { parameter: { action: 'ping', token: 'maracaju-secret-xyz' } });
  assert.equal(ping.status, 'success');
  assert.equal(ping.spreadsheetTitle, undefined);

  const matrixRes = backend.callJson('doGet', { parameter: { action: 'matrix', token: 'maracaju-secret-xyz' } });
  assert.equal(matrixRes.status, 'success');
  assert.equal(matrixRes.data.userPasswords, undefined);
  assert.equal(matrixRes.data.settings.sheetsToken, undefined);

  const nfceErr = backend.callJson('doGet', {
    parameter: { action: 'fetchNfce', token: 'maracaju-secret-xyz', url: 'https://www.nfce.fazenda.sp.gov.br/consulta' }
  });
  assert.equal(nfceErr.status, 'error');
  assert.ok(!nfceErr.message.includes('SEFAZ internal detail leaked'));

  const postRes = backend.callJson('doPost', {
    postData: {
      contents: JSON.stringify({
        action: 'backup',
        token: 'maracaju-secret-xyz',
        data: {
          tasks: [{ id: '1', title: '=CMD|calc', notes: '+1+1' }],
          history: { '2026-12-28': { '1': { done: true, title: '@SUM(A1)' } } },
          carro: [{ id: 'c1', title: '-10', links: [] }],
          reformas: [{ id: 'r1', title: '=HYPERLINK()', links: [] }],
          sonhos: [{ id: 's1', title: '=1+1' }],
          compras: [{ name: '=A1', qty: '1' }],
          comprasRegistros: [{ marketName: '+MERCADO', total: 10 }],
          categories: { tarefas: [{ id: 'x', label: '@CAT', icon: '🏠' }] },
          catalog: [{ code: '1', alias: '=PROD', rawName: '-RAW' }],
          users: { user1: { name: '=Matheus', xp: 0 }, user2: { name: 'Scarlet', xp: 0 } },
          gamification: { levelName: '=LVL' },
          chaveInvalida: { hack: true }
        }
      })
    }
  });
  assert.equal(postRes.status, 'success');

  for (const sheetName of ['Resumo_Geral', 'Tarefas', 'Historico_Log', 'Carro', 'Reformas', 'Sonhos', 'Mercado_Compras', 'Categorias', 'Catalogo_Produtos']) {
    const rows = backend.sheets.get(sheetName)._state.rows;
    const flatCells = rows.slice(1).flat().filter(v => typeof v === 'string');
    const dangerous = flatCells.filter(v => /^[\t\r\n ]*[=+\-@]/.test(v));
    assert.deepEqual(dangerous, [], `Células perigosas sem apóstrofo em ${sheetName}: ${dangerous.join(', ')}`);
  }

  backend.ctx.INVALID_TOKEN_LIMIT_PER_MIN = 2;
  const t1 = backend.callJson('doGet', { parameter: { action: 'ping', token: 'errado1' } });
  const t2 = backend.callJson('doGet', { parameter: { action: 'ping', token: 'errado2' } });
  const t3 = backend.callJson('doGet', { parameter: { action: 'ping', token: 'errado3' } });
  assert.match(t1.message, /inválido/i);
  assert.match(t2.message, /inválido/i);
  assert.match(t3.message, /Muitas tentativas/i);
});

test('Maracaju security (index.html & app.js): CSP, referrer e SRI no fallback do Tesseract', () => {
  const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const appJs = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');

  assert.match(html, /<meta\s+http-equiv="Content-Security-Policy"/);
  assert.match(html, /object-src 'none'/);
  assert.match(html, /base-uri 'self'/);
  assert.match(html, /upgrade-insecure-requests/);
  assert.match(html, /<meta\s+name="referrer"\s+content="strict-origin-when-cross-origin"/);

  assert.match(appJs, /tesseract\.js@5\.1\.1\/dist\/tesseract\.min\.js/);
  assert.match(appJs, /cdnScript\.integrity\s*=\s*'sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR\/D3A991F'/);
  assert.match(appJs, /cdnScript\.crossOrigin\s*=\s*'anonymous'/);
});
