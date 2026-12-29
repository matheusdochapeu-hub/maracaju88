// ============================================================
//  MARACAJU 88 - GOOGLE APPS SCRIPT BACKUP & SYNC (v1.1.0)
//  Vincule este script à sua planilha pessoal do Google Sheets
// ============================================================
//
//  INSTRUÇÕES DE INSTALAÇÃO (Passo a Passo):
//  1. Crie uma nova planilha no Google Sheets (ex: "Maracaju 88 - Dados")
//  2. No menu superior, clique em: Extensões > Apps Script
//  3. Apague todo o código existente no editor e cole este script completo
//  4. Em Configurações do projeto > Propriedades do Script, defina MARACAJU88_TOKEN
//     com um valor aleatório forte. O código NÃO tem token padrão (falha fechado)
//     e o token antigo está revogado.
//  5. Salve o projeto (Ctrl + S)
//  6. Clique no botão azul "Implantar" (canto superior direito) > "Nova implantação"
//  7. Em "Selecionar tipo", clique no ícone de engrenagem > "App da Web"
//  8. Preencha:
//     - Descrição: "Maracaju 88 Web API"
//     - Executar como: "Eu (seu e-mail)"
//     - Quem pode acessar: "Qualquer pessoa" (necessário para a PWA enviar dados)
//  9. Clique em "Implantar" e conceda as permissões de acesso do Google
//  10. Copie a "URL do App da Web" gerada (termina com /exec)
//  11. Abra o app Maracaju 88 > Aba "Ajustes & Backup" > Cole a URL e o Segredo
//
//  ATUALIZAÇÃO DE CÓDIGO FUTURA:
//  Caso altere este código: "Implantar" > "Gerenciar implantações" > Editar (lápis)
//  > Versão: "Nova versão" > Salvar/Implantar (a URL permanece a mesma).
// ============================================================

// Token antigo, já vazado em commits públicos: nunca mais deve ser aceito.
var REVOKED_SECRET_HASHES = ["d7cd5badf3ef5a34c8f7a73f5496cc0b2b0d5606d32af56da852819abd87f1e0"];

var MAX_BODY_CHARS = 900000;
var INVALID_TOKEN_LIMIT_PER_MIN = 20;
var EXPENSIVE_ACTION_LIMIT_PER_MIN = 30;
var ALLOWED_POST_KEYS = {
  action: 1, token: 1, data: 1, url: 1, fast: 1,
  version: 1, lastUpdated: 1, activeUserId: 1, deletedIds: 1,
  users: 1, gamification: 1, tasks: 1, history: 1,
  carro: 1, reformas: 1, sonhos: 1, shoppingWishlist: 1,
  compras: 1, comprasRegistros: 1, deletedPetIds: 1, pets: 1,
  catalog: 1, nutrition: 1, categories: 1, rotinaMatheus: 1,
  userPasswords: 1, settings: 1
};
var ALLOWED_STATE_KEYS = {
  version: 1, lastUpdated: 1, activeUserId: 1, deletedIds: 1,
  users: 1, gamification: 1, tasks: 1, history: 1,
  carro: 1, reformas: 1, sonhos: 1, shoppingWishlist: 1,
  compras: 1, comprasRegistros: 1, deletedPetIds: 1, pets: 1,
  catalog: 1, nutrition: 1, categories: 1, rotinaMatheus: 1,
  userPasswords: 1, settings: 1
};

function stripProto_(value, depth) {
  if (!value || typeof value !== "object") return value;
  if ((depth || 0) > 16) return null;
  if (Array.isArray(value)) {
    var arr = [];
    for (var i = 0; i < value.length; i++) arr.push(stripProto_(value[i], (depth || 0) + 1));
    return arr;
  }
  var out = {};
  for (var k in value) {
    if (!Object.prototype.hasOwnProperty.call(value, k)) continue;
    if (k === "__proto__" || k === "constructor" || k === "prototype") continue;
    out[k] = stripProto_(value[k], (depth || 0) + 1);
  }
  return out;
}

function whitelistObject_(obj, allowedMap) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
  var out = {};
  for (var k in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
    if (!allowedMap[k]) continue;
    out[k] = obj[k];
  }
  return out;
}

function sanitizeCell_(val) {
  if (typeof val !== "string") return val;
  if (/^[\t\r\n ]*[=+\-@]/.test(val)) return "'" + val;
  return val;
}

function checkPreAuthRateLimit_() {
  try {
    var cache = CacheService.getScriptCache();
    var minute = Math.floor(Date.now() / 60000);
    var badCount = Number(cache.get("rl_bad_" + minute) || 0);
    return badCount < INVALID_TOKEN_LIMIT_PER_MIN;
  } catch (e) {
    return true;
  }
}

function recordFailedAuth_() {
  try {
    var cache = CacheService.getScriptCache();
    var minute = Math.floor(Date.now() / 60000);
    var key = "rl_bad_" + minute;
    var count = Number(cache.get(key) || 0) + 1;
    cache.put(key, String(count), 120);
  } catch (e) {}
}

function checkExpensiveRateLimit_(action) {
  try {
    var cache = CacheService.getScriptCache();
    var minute = Math.floor(Date.now() / 60000);
    var key = "rl_exp_" + String(action || "") + "_" + minute;
    var count = Number(cache.get(key) || 0) + 1;
    cache.put(key, String(count), 120);
    return count <= EXPENSIVE_ACTION_LIMIT_PER_MIN;
  } catch (e) {
    return true;
  }
}

function sha256Hex_(value) {
  try {
    var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, String(value), Utilities.Charset.UTF_8);
    var hex = "";
    for (var i = 0; i < digest.length; i++) {
      var b = digest[i] < 0 ? digest[i] + 256 : digest[i];
      var h = b.toString(16);
      hex += (h.length === 1 ? "0" : "") + h;
    }
    return hex;
  } catch(e) { return ""; }
}

function getSecretToken() {
  try {
    var prop = String(PropertiesService.getScriptProperties().getProperty("MARACAJU88_TOKEN") || "").trim();
    if (!prop) return "";
    var hash = sha256Hex_(prop);
    if (hash && REVOKED_SECRET_HASHES.indexOf(hash) === -1) return prop;
  } catch(e) {}
  return "";
}

function constantTimeEquals_(a, b) {
  var sa = String(a == null ? "" : a);
  var sb = String(b == null ? "" : b);
  var diff = sa.length ^ sb.length;
  var n = Math.max(sa.length, sb.length);
  for (var i = 0; i < n; i++) {
    var ca = i < sa.length ? sa.charCodeAt(i) : 0;
    var cb = i < sb.length ? sb.charCodeAt(i) : 0;
    diff |= ca ^ cb;
  }
  return diff === 0;
}

function isAuthorized(e) {
  var secret = getSecretToken();
  if (!secret) return false;
  var token = (e && e.parameter && e.parameter.token) || "";
  if (!token && e && e.postData && e.postData.contents) {
    try {
      var body = JSON.parse(e.postData.contents);
      token = body.token || "";
    } catch(err) {}
  }
  return constantTimeEquals_(token, secret);
}

function createJsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// -------------------------------------------------------------
// Busca a página HTML de uma NFC-e (contorna o CORS do navegador).
// A SEFAZ exige a URL completa do QR Code (chave + hash); repassamos
// exatamente o que veio do leitor, só normalizando http -> https.
// -------------------------------------------------------------
function isAllowedNfceUrl_(url) {
  var normalized = String(url || '').trim();
  if (/^http:\/\//i.test(normalized)) normalized = normalized.replace(/^http:\/\//i, 'https://');
  var m = normalized.match(/^https:\/\/([^\/?#]+)(?:[\/?#]|$)/i);
  if (!m) return false;
  var host = m[1].toLowerCase().replace(/:\d+$/, '');
  if (!host || host === 'localhost' || host === '127.0.0.1' || host.indexOf('@') !== -1) return false;
  return /(^|\.)gov\.br$/.test(host);
}

function fetchNfcePageHtml(targetUrl) {
  var normalized = String(targetUrl || '').trim();
  if (!normalized) throw new Error("URL da NFC-e não fornecida.");
  // O QR Code da NFC-e traz "|" no parâmetro p. O UrlFetchApp recusa pipe
  // cru ("Argumento inválido"), então percent-encodamos antes de buscar.
  normalized = normalized.replace(/\|/g, '%7C').replace(/ /g, '%20');
  if (/^http:\/\//i.test(normalized)) normalized = normalized.replace(/^http:\/\//i, 'https://');
  if (!isAllowedNfceUrl_(normalized)) {
    throw new Error("Só é permitido consultar URLs oficiais (.gov.br) da SEFAZ.");
  }

  var resp = null;
  var currentUrl = normalized;
  for (var hop = 0; hop < 4; hop++) {
    resp = UrlFetchApp.fetch(currentUrl, {
      muteHttpExceptions: true,
      followRedirects: false,
      headers: {
        "User-Agent": "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8"
      }
    });
    var hopCode = resp.getResponseCode();
    if (hopCode >= 300 && hopCode < 400) {
      var hs = resp.getHeaders() || {};
      var location = hs['Location'] || hs['location'] || hs['LOCATION'] || '';
      if (!location) break;
      var next = String(location);
      if (!/^https?:\/\//i.test(next)) {
        var baseMatch = currentUrl.match(/^https:\/\/[^\/]+/i);
        if (!baseMatch) break;
        if (next.indexOf('/') !== 0) next = '/' + next;
        next = baseMatch[0] + next;
      }
      if (/^http:\/\//i.test(next)) next = next.replace(/^http:\/\//i, 'https://');
      if (!isAllowedNfceUrl_(next)) throw new Error("Redirecionamento para domínio não permitido.");
      currentUrl = next;
      continue;
    }
    break;
  }
  var code = resp.getResponseCode();
  var text = resp.getContentText('UTF-8');
  if (code >= 300 && code < 400) {
    throw new Error("A SEFAZ redirecionou demais esta consulta.");
  }
  if (code >= 400) {
    throw new Error("A SEFAZ respondeu HTTP " + code + " para esta nota.");
  }
  if (!text || text.length < 200) {
    throw new Error("A SEFAZ devolveu uma página vazia para esta nota.");
  }
  if (/Request Rejected|Access Denied/i.test(text) && !/txtTopo|txtTit|totalNumb/i.test(text)) {
    throw new Error("A SEFAZ bloqueou a consulta automática (WAF). Abra a nota no navegador e use Colar Automático.");
  }
  return text;
}

// -------------------------------------------------------------
// TESTE DE PERMISSÃO (rode esta função UMA vez no editor)
// -------------------------------------------------------------
// O QR Code usa UrlFetchApp para baixar a página da SEFAZ. Ao adicionar
// essa chamada, o Google exige autorizar o escopo
// "script.external_request". Se o deploy for feito sem rodar esta função,
// o fetchNfce responde "Você não tem permissão para chamar UrlFetchApp".
// Passos: selecione "autorizarNfce" na barra de funções > Executar > permitir.
// (Não rode "fetchNfcePageHtml" sozinha: ela exige uma URL e falha antes
//  de pedir a permissão.)
function autorizarNfce() {
  var html = fetchNfcePageHtml('https://www.gov.br');
  Logger.log('OK: ' + html.length + ' caracteres baixados da internet.');
  return 'OK: ' + html.length;
}

// Mantido por compatibilidade com quem já colou a versão anterior.
function testarNfce() {
  return autorizarNfce();
}

// -------------------------------------------------------------
// GET: Teste de conexão ou busca do último backup
// -------------------------------------------------------------
function doGet(e) {
  try {
    if (!checkPreAuthRateLimit_()) {
      return createJsonResponse({ status: "error", message: "Muitas tentativas inválidas. Aguarde 1 minuto." });
    }
    if (!isAuthorized(e)) {
      recordFailedAuth_();
      return createJsonResponse({ status: "error", message: "Token de autorização inválido ou ausente." });
    }

    var action = (e && e.parameter && e.parameter.action) || "restore";
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    // Ação "fetchNfce": busca o HTML da SEFAZ para contornar bloqueios de CORS do PWA
    if (action === "fetchNfce") {
      if (!checkExpensiveRateLimit_("fetchNfce")) {
        return createJsonResponse({ status: "error", message: "Muitas consultas em pouco tempo. Aguarde 1 minuto." });
      }
      var targetUrl = (e && e.parameter && e.parameter.url) || "";
      try {
        return createJsonResponse({
          status: "success",
          html: fetchNfcePageHtml(targetUrl)
        });
      } catch (errFetch) {
        try { Logger.log("fetchNfce error: " + (errFetch && errFetch.message ? errFetch.message : errFetch)); } catch (_) {}
        return createJsonResponse({
          status: "error",
          message: "Não foi possível buscar a NFC-e na SEFAZ no momento."
        });
      }
    }

    if (action === "ping") {
      return createJsonResponse({
        status: "success",
        message: "Conexão com Google Sheets estabelecida com sucesso!",
        postSupported: true,
        serverTime: new Date().toISOString()
      });
    }

    // Ação 'matrix' ou 'beneficios': endpoint dedicado de integração com o Matrix Finance.
    // Devolve primeiro o retrato do ciclo vigente de VA/VR (fonte da verdade: Casa Maracaju).
    if (action === "matrix" || action === "beneficios") {
      var sheetRawM = ss.getSheetByName("Backup_JSON");
      var jsonStrM = readChunkedJsonRow(sheetRawM);
      var parsedM = jsonStrM ? JSON.parse(jsonStrM) : {};
      if (parsedM && typeof parsedM === "object") {
        delete parsedM.userPasswords;
        if (parsedM.settings && typeof parsedM.settings === "object") {
          delete parsedM.settings.sheetsToken;
        }
      }
      var benefitsM = (parsedM.settings && (parsedM.settings.matrixBenefits || parsedM.settings.benefitsSummary)) || null;
      return createJsonResponse({
        status: "success",
        action: "beneficios",
        serverTime: new Date().toISOString(),
        cycleKey: benefitsM ? benefitsM.cycleKey : null,
        benefits: benefitsM,
        data: parsedM,
        message: "Dados de compras, VA e VR fornecidos para o Matrix com sucesso."
      });
    }

    // Ação 'restore': busca o JSON mais recente armazenado
    var sheetRaw = ss.getSheetByName("Backup_JSON");
    if (!sheetRaw) {
      return createJsonResponse({
        status: "success",
        data: null,
        message: "Nenhum backup anterior encontrado nesta planilha."
      });
    }

    var lastRow = sheetRaw.getLastRow();
    if (lastRow < 2) {
      return createJsonResponse({
        status: "success",
        data: null,
        message: "Aba de backup vazia."
      });
    }

    var jsonStr = readChunkedJsonRow(sheetRaw);
    if (!jsonStr) {
      return createJsonResponse({
        status: "success",
        data: null,
        message: "Célula de backup vazia."
      });
    }
    var parsed = JSON.parse(jsonStr);

    return createJsonResponse({
      status: "success",
      timestamp: sheetRaw.getRange(2, 1).getValue(),
      data: parsed,
      message: "Dados restaurados com sucesso do Google Sheets."
    });

  } catch (err) {
    try { Logger.log('Erro interno: ' + err); } catch (eLog) {}
    return createJsonResponse({ status: "error", message: "Não foi possível concluir a operação agora. Tente novamente." });
  }
}

// -------------------------------------------------------------
// POST: Recebe o payload da PWA e grava nas abas da planilha
// -------------------------------------------------------------
function doPost(e) {
  try {
    if (!checkPreAuthRateLimit_()) {
      return createJsonResponse({ status: "error", message: "Muitas tentativas inválidas. Aguarde 1 minuto." });
    }
    var rawBody = (e && e.postData && e.postData.contents) ? String(e.postData.contents) : "";
    if (!rawBody) {
      return createJsonResponse({ status: "error", message: "Conteúdo do POST vazio." });
    }
    if (rawBody.length > MAX_BODY_CHARS) {
      return createJsonResponse({ status: "error", message: "Corpo da requisição excede o limite permitido." });
    }
    if (!isAuthorized(e)) {
      recordFailedAuth_();
      return createJsonResponse({ status: "error", message: "Token de autorização inválido." });
    }

    var parsedPayload = JSON.parse(rawBody);
    if (!parsedPayload || typeof parsedPayload !== "object" || Array.isArray(parsedPayload)) {
      return createJsonResponse({ status: "error", message: "Payload inválido." });
    }
    var payload = whitelistObject_(stripProto_(parsedPayload, 0), ALLOWED_POST_KEYS);

    if (payload.action === "ping" || payload.action === "restore" ||
        payload.action === "matrix" || payload.action === "beneficios") {
      var mergedParams = Object.assign({}, (e && e.parameter) || {}, payload);
      return doGet({ parameter: mergedParams, postData: e && e.postData });
    }

    if (payload.action === "fetchNfce") {
      if (!checkExpensiveRateLimit_("fetchNfce")) {
        return createJsonResponse({ status: "error", message: "Muitas consultas em pouco tempo. Aguarde 1 minuto." });
      }
      var targetUrl = payload.url || "";
      try {
        return createJsonResponse({
          status: "success",
          html: fetchNfcePageHtml(targetUrl)
        });
      } catch (errFetchPost) {
        try { Logger.log("fetchNfce POST error: " + (errFetchPost && errFetchPost.message ? errFetchPost.message : errFetchPost)); } catch (_) {}
        return createJsonResponse({
          status: "error",
          message: "Não foi possível buscar a NFC-e na SEFAZ no momento."
        });
      }
    }

    if (payload.action && payload.action !== "backup") {
      return createJsonResponse({ status: "error", message: "Ação inválida no POST." });
    }

    if (!checkExpensiveRateLimit_("backup")) {
      return createJsonResponse({ status: "error", message: "Muitas gravações em pouco tempo. Aguarde 1 minuto." });
    }

    var rawData = payload.data || payload;
    if (!rawData || typeof rawData !== "object" || Array.isArray(rawData)) {
      return createJsonResponse({ status: "error", message: "Dados de backup inválidos." });
    }
    var data = whitelistObject_(stripProto_(rawData, 0), ALLOWED_STATE_KEYS);
    if (data.settings && typeof data.settings === "object") {
      delete data.settings.sheetsToken;
    }
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var now = new Date();

    // 1. Atualiza Aba: Backup_JSON (Snapshot completo para restauração exata — prioridade crítica)
    syncBackupJsonSheet(ss, data, now);

    // Se o cliente solicitar modo rápido (fastBackup), retorna imediatamente após gravar Backup_JSON
    if (payload.fast === true) {
      return createJsonResponse({
        status: "success",
        message: "Backup rápido gravado com sucesso no Google Sheets!",
        timestamp: now.toISOString()
      });
    }

    // 2. Atualiza Aba: Resumo_Geral (Gamificação e Placar)
    syncResumoSheet(ss, data, now);

    // 3. Atualiza Aba: Tarefas_Cadastradas
    syncTarefasSheet(ss, data.tasks || []);

    // 4. Atualiza Aba: Historico_Execucoes (Log diário de quem fez o quê)
    syncHistoricoSheet(ss, data.history || {});

    // 5. Atualiza Aba: Carro (Manutenções, peças e links)
    syncCarroSheet(ss, data.carro || []);

    // 6. Atualiza Aba: Reformas
    syncReformasSheet(ss, data.reformas || []);

    // 7. Atualiza Aba: Sonhos
    syncSonhosSheet(ss, data.sonhos || []);

    // 8. Atualiza Aba: Mercado_Compras
    syncComprasSheet(ss, data.compras || [], data.comprasRegistros || []);

    // 9. Atualiza Aba: Categorias
    syncCategoriasSheet(ss, data.categories || {});

    // 10. Atualiza Aba: Catalogo_Produtos
    syncCatalogoSheet(ss, data.catalog || []);

    return createJsonResponse({
      status: "success",
      message: "Backup realizado com sucesso no Google Sheets!",
      timestamp: now.toISOString()
    });

  } catch (err) {
    try { Logger.log('Erro interno: ' + err); } catch (eLog) {}
    return createJsonResponse({ status: "error", message: "Não foi possível concluir a operação agora. Tente novamente." });
  }
}

// ============================================================
// FUNÇÕES AUXILIARES DE FORMATAÇÃO E GRAVAÇÃO
// ============================================================

function getOrCreateSheet(ss, name) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}

function readChunkedJsonRow(sheet) {
  if (!sheet || sheet.getLastRow() < 2) return "";
  var lastCol = Math.max(2, sheet.getLastColumn());
  var vals = sheet.getRange(2, 2, 1, lastCol - 1).getValues()[0];
  return vals.map(function(v) { return v ? String(v) : ""; }).join("").trim();
}

function syncBackupJsonSheet(ss, data, now) {
  var sheet = getOrCreateSheet(ss, "Backup_JSON");
  var rawStr = JSON.stringify(data || {});
  var chunkSize = 45000;
  var chunks = [];
  for (var i = 0; i < rawStr.length; i += chunkSize) {
    chunks.push(rawStr.substring(i, i + chunkSize));
  }
  if (chunks.length === 0) chunks.push("{}");

  sheet.clear();
  sheet.getRange(1, 1, 1, 2).setValues([["Data/Hora Backup", "Payload_JSON_Integral"]]);
  sheet.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#0f766e").setFontColor("#ffffff");
  var rowVals = [now.toLocaleString("pt-BR")].concat(chunks);
  sheet.getRange(2, 1, 1, rowVals.length).setValues([rowVals]);
  sheet.setColumnWidth(1, 180);
  sheet.setColumnWidth(2, 600);
}

function syncResumoSheet(ss, data, now) {
  var sheet = getOrCreateSheet(ss, "Resumo_Geral");
  sheet.clear();
  var gamif = data.gamification || {};
  var user1 = (data.users && data.users.user1) || { name: "Matheus", xp: 0 };
  var user2 = (data.users && data.users.user2) || { name: "Scarlet", xp: 0 };

  var rows = [
    ["Métrica", "Valor"],
    ["Última Sincronização", now.toLocaleString("pt-BR")],
    ["Nível do Lar", sanitizeCell_(gamif.levelName || "Iniciantes")],
    ["Nível Numérico", gamif.level || 1],
    ["XP Total do Casal", (user1.xp || 0) + (user2.xp || 0)],
    [sanitizeCell_("XP " + user1.name), user1.xp || 0],
    [sanitizeCell_("XP " + user2.name), user2.xp || 0],
    ["Sequência Atual (Dias)", gamif.streak || 0],
    ["Recorde de Sequência", gamif.bestStreak || 0],
    ["Total de Tarefas Cadastradas", (data.tasks || []).length],
    ["Manutenções do Carro Cadastradas", (data.carro || []).length],
    ["Total de Reformas em Andamento", (data.reformas || []).filter(function(r){ return r.status === "andamento"; }).length],
    ["Total de Sonhos Cadastrados", (data.sonhos || []).length]
  ];

  sheet.getRange(1, 1, rows.length, 2).setValues(rows);
  sheet.getRange(1, 1, 1, 2).setFontWeight("bold").setBackground("#1e293b").setFontColor("#ffffff");
  sheet.getRange(2, 1, rows.length - 1, 1).setFontWeight("bold");
  sheet.setColumnWidth(1, 260);
  sheet.setColumnWidth(2, 240);
}

function syncTarefasSheet(ss, tasks) {
  var sheet = getOrCreateSheet(ss, "Tarefas");
  sheet.clear();
  var headers = ["ID", "Título da Tarefa", "Frequência", "Cômodo / Área", "Esforço", "XP", "Responsável Padrão", "Notas"];
  var rows = [headers];

  tasks.forEach(function(t) {
    rows.push([
      sanitizeCell_(t.id || ""),
      sanitizeCell_(t.title || ""),
      sanitizeCell_(t.frequency || "diaria"),
      sanitizeCell_(t.room || ""),
      sanitizeCell_(t.effort || ""),
      t.xp || 10,
      sanitizeCell_(t.assignedTo || "ambos"),
      sanitizeCell_(t.notes || "")
    ]);
  });

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#0284c7").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}

function syncHistoricoSheet(ss, history) {
  var sheet = getOrCreateSheet(ss, "Historico_Log");
  sheet.clear();
  var headers = ["Data (YYYY-MM-DD)", "ID Tarefa", "Título Tarefa", "Frequência", "Feito Por", "XP Ganho", "Horário Conclusão"];
  var rows = [headers];

  var dates = Object.keys(history).sort().reverse();
  dates.forEach(function(d) {
    var dayEntries = history[d] || {};
    Object.keys(dayEntries).forEach(function(taskId) {
      var entry = dayEntries[taskId];
      if (entry && entry.done) {
        rows.push([
          sanitizeCell_(d),
          sanitizeCell_(taskId),
          sanitizeCell_(entry.title || taskId),
          sanitizeCell_(entry.frequency || "diaria"),
          sanitizeCell_(entry.doneBy || "Casal"),
          entry.xp || 0,
          sanitizeCell_(entry.completedAt || "")
        ]);
      }
    });
  });

  if (rows.length === 1) {
    rows.push(["-", "-", "Nenhum histórico registrado ainda", "-", "-", "-", "-"]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#4f46e5").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}

function syncCarroSheet(ss, carro) {
  var sheet = getOrCreateSheet(ss, "Carro");
  sheet.clear();
  var headers = ["ID", "Título / Manutenção", "Categoria", "Status", "Prioridade", "Estimado (R$)", "Gasto Real (R$)", "KM Alvo", "Data Alvo", "Links", "Notas"];
  var rows = [headers];

  carro.forEach(function(c) {
    var linksStr = (c.links || []).map(function(l){ return l.title + ": " + l.url; }).join(" | ");
    rows.push([
      sanitizeCell_(c.id || ""),
      sanitizeCell_(c.title || ""),
      sanitizeCell_(c.category || "mecanica"),
      sanitizeCell_(c.status || "pendente"),
      sanitizeCell_(c.priority || "media"),
      c.estimatedCost || 0,
      c.actualCost || 0,
      sanitizeCell_(c.targetKm || ""),
      sanitizeCell_(c.targetDate || ""),
      sanitizeCell_(linksStr),
      sanitizeCell_(c.notes || "")
    ]);
  });

  if (rows.length === 1) {
    rows.push(["-", "Nenhuma manutenção cadastrada ainda", "-", "-", "-", 0, 0, "-", "-", "-", "-"]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#059669").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}

function syncReformasSheet(ss, reformas) {
  var sheet = getOrCreateSheet(ss, "Reformas");
  sheet.clear();
  var headers = ["ID", "Projeto / Melhoria", "Cômodo", "Prioridade", "Status", "Estimativa (R$)", "Gasto Real (R$)", "Data Alvo", "Links", "Qtd Fotos", "Descrição"];
  var rows = [headers];

  reformas.forEach(function(r) {
    var linksStr = "";
    if (r.links && r.links.length > 0) {
      linksStr = r.links.map(function(l) { return (l.title || "Link") + ": " + l.url; }).join(" | ");
    }
    var photosCount = (r.photos && r.photos.length) ? r.photos.length : 0;

    rows.push([
      sanitizeCell_(r.id || ""),
      sanitizeCell_(r.title || ""),
      sanitizeCell_(r.room || ""),
      sanitizeCell_(r.priority || "media"),
      sanitizeCell_(r.status || "ideia"),
      r.estimatedCost || 0,
      r.actualCost || 0,
      sanitizeCell_(r.targetDate || ""),
      sanitizeCell_(linksStr),
      photosCount,
      sanitizeCell_(r.description || "")
    ]);
  });

  if (rows.length === 1) {
    rows.push(["-", "Nenhuma reforma cadastrada ainda", "-", "-", "-", 0, 0, "-", "-", 0, "-"]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#2e5933").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}

function syncSonhosSheet(ss, sonhos) {
  var sheet = getOrCreateSheet(ss, "Sonhos");
  sheet.clear();
  var headers = ["ID", "Sonho / Meta", "Categoria", "Status", "Estimativa (R$)", "Prazo Desejado", "Descrição / Inspiração"];
  var rows = [headers];

  sonhos.forEach(function(s) {
    rows.push([
      sanitizeCell_(s.id || ""),
      sanitizeCell_(s.title || ""),
      sanitizeCell_(s.category || "viagem"),
      sanitizeCell_(s.status || "sonhando"),
      s.targetAmount || 0,
      sanitizeCell_(s.targetDate || ""),
      sanitizeCell_(s.description || "")
    ]);
  });

  if (rows.length === 1) {
    rows.push(["-", "Nenhum sonho cadastrado ainda", "-", "-", 0, "-", "-"]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#e11d48").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}


function syncComprasSheet(ss, compras, registros) {
  var sheet = getOrCreateSheet(ss, "Mercado_Compras");
  sheet.clear();
  var headers = ["Tipo", "Item / Mercado", "Qtd / Chave NFC-e", "Categoria", "Comprado?", "Quem Registrou", "Preço Unit. (R$)", "Total (R$)", "Data", "Notas"];
  var rows = [headers];

  compras.forEach(function(c) {
    var unit = c.unitPrice !== undefined ? c.unitPrice : (c.price || 0);
    var tot = c.totalPrice !== undefined ? c.totalPrice : (c.price || 0);
    rows.push([
      "Item da Lista",
      sanitizeCell_(c.name || ""),
      sanitizeCell_(c.qty || "1"),
      sanitizeCell_(c.category || "geral"),
      c.bought ? "SIM" : "NÃO",
      sanitizeCell_(c.bought ? (c.boughtBy || "") : (c.addedBy || "")),
      unit,
      tot,
      sanitizeCell_(c.createdAt ? c.createdAt.substring(0, 10) : ""),
      sanitizeCell_(c.notes || "")
    ]);
  });

  registros.forEach(function(r) {
    rows.push([
      "Nota Fiscal (NFC-e)",
      sanitizeCell_(r.marketName || "Supermercado"),
      sanitizeCell_(r.nfeKey || "-"),
      "Mercado",
      "SIM",
      sanitizeCell_(r.registeredBy || ""),
      sanitizeCell_("-"),
      r.total || 0,
      sanitizeCell_(r.date || ""),
      sanitizeCell_(r.notes || (r.items && r.items.length ? (r.items.length + " itens extraídos") : ""))
    ]);
  });

  if (rows.length === 1) {
    rows.push(["-", "Nenhuma compra ou nota fiscal registrada ainda", "-", "-", "-", "-", "-", 0, "-", "-"]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#10b981").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}

function syncCategoriasSheet(ss, categories) {
  if (!categories || typeof categories !== 'object') return;
  var sheet = getOrCreateSheet(ss, "Categorias");
  sheet.clear();
  var headers = ["Módulo", "ID Categoria", "Nome / Rótulo", "Ícone / Emoji"];
  var rows = [headers];

  Object.keys(categories).forEach(function(mod) {
    var list = categories[mod] || [];
    list.forEach(function(cat) {
      rows.push([
        sanitizeCell_(mod),
        sanitizeCell_(cat.id || ""),
        sanitizeCell_(cat.label || ""),
        sanitizeCell_(cat.icon || "")
      ]);
    });
  });

  if (rows.length === 1) {
    rows.push(["-", "-", "Nenhuma categoria cadastrada", "-"]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#8b5cf6").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}

function syncCatalogoSheet(ss, catalog) {
  if (!catalog || !Array.isArray(catalog)) return;
  var sheet = getOrCreateSheet(ss, "Catalogo_Produtos");
  sheet.clear();
  var headers = ["Código", "Apelido Popular", "Nome na Nota Fiscal", "Categoria", "Último Preço (R$)", "Menor Preço (R$)", "Último Mercado", "Última Data", "Vezes Comprado"];
  var rows = [headers];

  catalog.forEach(function(p) {
    rows.push([
      sanitizeCell_(p.code || ""),
      sanitizeCell_(p.alias || ""),
      sanitizeCell_(p.rawName || ""),
      sanitizeCell_(p.category || "geral"),
      p.lastPrice || 0,
      p.minPrice || 0,
      sanitizeCell_(p.lastMarket || ""),
      sanitizeCell_(p.lastDate || ""),
      p.timesBought || 1
    ]);
  });

  if (rows.length === 1) {
    rows.push(["-", "Nenhum produto catalogado ainda", "-", "-", 0, 0, "-", "-", 0]);
  }

  sheet.getRange(1, 1, rows.length, headers.length).setValues(rows);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight("bold").setBackground("#0d9488").setFontColor("#ffffff");
  sheet.setFrozenRows(1);
  for (var col = 1; col <= headers.length; col++) {
    sheet.autoResizeColumn(col);
  }
}
