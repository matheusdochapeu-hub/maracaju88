// ============================================================
//  MARACAJU - LISTA DE COMPRAS DO MERCADO
//  Os dois vão adicionando itens durante o mês, conforme lembram.
// ============================================================

import { parseCurrency, formatCurrencyWithSymbol } from './currency.js';
import { makeId } from './projects.js';
import { getBenefitCycleKey, getCurrentBenefitCycleKey, getBenefitCycleRange, getPurchasePayments } from './benefits.js';
import { getLocalDateString } from './dates.js';
import { findCategory } from './categories.js';

function list(state) {
  if (!Array.isArray(state.compras)) state.compras = [];
  return state.compras;
}

function normalizeName(name) {
  return (name || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

export function parseQuantity(raw) {
  if (raw === null || raw === undefined) return { text: '1 unidade', count: 1, unit: 'unidade' };
  const str = String(raw).trim();
  if (!str) return { text: '1 unidade', count: 1, unit: 'unidade' };

  // Apenas dígitos ou com vírgula/ponto (ex: '6', '1', '6.5', '2,5') -> normaliza para '6 unidades'
  if (/^[\d]+([.,]\d+)?$/.test(str)) {
    const num = parseFloat(str.replace(',', '.'));
    const safeNum = isNaN(num) || num <= 0 ? 1 : num;
    const unitLabel = safeNum === 1 ? 'unidade' : 'unidades';
    return { text: `${str} ${unitLabel}`, count: safeNum, unit: unitLabel };
  }

  // Número seguido da unidade: '6 un', '6 unidades', '2 kg', '500g', '3 caixas'
  const match = str.match(/^([\d]+(?:[.,]\d+)?)\s*(.*)$/i);
  if (match) {
    const num = parseFloat(match[1].replace(',', '.'));
    const safeNum = isNaN(num) || num <= 0 ? 1 : num;
    const unitRaw = match[2].trim();
    const unitLower = unitRaw.toLowerCase();

    // Se a unidade for gramas ou mililitros com valor alto (ex: 500g de café, 200ml de molho), é 1 embalagem
    if (/^(g|gr|gramas|ml|mls)$/i.test(unitLower) && safeNum > 20) {
      return { text: str, count: 1, unit: unitRaw };
    }

    return { text: str, count: safeNum, unit: unitRaw || (safeNum === 1 ? 'unidade' : 'unidades') };
  }

  return { text: str, count: 1, unit: '' };
}

export function getItemTotalPrice(item) {
  if (!item) return 0;
  if (item.totalPrice !== undefined && item.totalPrice !== null && item.totalPrice !== '') {
    const total = parseCurrency(item.totalPrice);
    if (total > 0) return total;
  }
  const unitPrice = parseCurrency(item.unitPrice !== undefined ? item.unitPrice : (item.price || 0));
  const { count } = parseQuantity(item.quantity || item.qty);
  return Math.round(unitPrice * count * 100) / 100;
}

// Retorna { item, merged } — se já existir um item pendente com o mesmo nome, não duplica
export function addShoppingItem(state, data, userId = 'matheus') {
  const name = (data.name || data.title || '').trim();
  if (!name) throw new Error('Digite o nome do item.');

  const existing = list(state).find(i => !i.bought && normalizeName(i.name || i.title) === normalizeName(name));
  const parsedQty = parseQuantity(data.qty || data.quantity);
  const qty = parsedQty.text;
  const unitPrice = parseCurrency(data.unitPrice !== undefined ? data.unitPrice : data.price);
  const totalPrice = Math.round(unitPrice * parsedQty.count * 100) / 100;
  const suggested = data.suggestedBy || userId;

  if (existing) {
    if (data.qty !== undefined || data.quantity !== undefined) {
      existing.qty = qty;
      existing.quantity = qty;
    }
    if (data.category) existing.category = data.category;
    if (data.price !== undefined || data.unitPrice !== undefined) {
      existing.unitPrice = unitPrice;
      existing.price = unitPrice;
    }
    const curQty = parseQuantity(existing.quantity || existing.qty);
    const curUPrice = existing.unitPrice !== undefined ? existing.unitPrice : (existing.price || 0);
    existing.totalPrice = Math.round(curUPrice * curQty.count * 100) / 100;

    if (data.suggestedBy) existing.suggestedBy = data.suggestedBy;
    if (data.notes) existing.notes = data.notes.trim();
    existing.updatedAt = new Date().toISOString();
    return { item: existing, merged: true };
  }

  const nowIso = new Date().toISOString();
  const item = {
    id: makeId('cmp'),
    name,
    title: name,
    catalogId: data.catalogId || null,
    qty,
    quantity: qty,
    category: data.category || 'outros',
    unitPrice,
    price: unitPrice,
    totalPrice,
    notes: (data.notes || '').trim(),
    bought: false,
    addedBy: userId,
    suggestedBy: suggested,
    boughtBy: null,
    createdAt: nowIso,
    updatedAt: nowIso,
    boughtAt: null,
    photos: Array.isArray(data.photos) ? data.photos : []
  };
  list(state).push(item);
  return { item, merged: false };
}

export function updateShoppingItem(state, id, data) {
  const item = list(state).find(i => i.id === id);
  if (!item) return null;
  const name = data.name !== undefined ? data.name : data.title;
  if (name !== undefined) {
    const n = name.trim();
    if (!n) throw new Error('Digite o nome do item.');
    item.name = n;
    item.title = n;
  }
  if (data.qty !== undefined || data.quantity !== undefined) {
    const parsedQty = parseQuantity(data.qty !== undefined ? data.qty : data.quantity);
    item.qty = parsedQty.text;
    item.quantity = parsedQty.text;
  }
  if (data.category !== undefined) item.category = data.category;
  if (data.notes !== undefined) item.notes = data.notes.trim();
  if (data.price !== undefined || data.unitPrice !== undefined) {
    const uPrice = parseCurrency(data.unitPrice !== undefined ? data.unitPrice : data.price);
    item.unitPrice = uPrice;
    item.price = uPrice;
  }
  const curQty = parseQuantity(item.quantity || item.qty);
  const curUPrice = item.unitPrice !== undefined ? item.unitPrice : (item.price || 0);
  item.totalPrice = Math.round(curUPrice * curQty.count * 100) / 100;

  if (data.suggestedBy !== undefined) item.suggestedBy = data.suggestedBy;
  if (data.photos !== undefined) item.photos = data.photos;
  item.updatedAt = new Date().toISOString();
  return item;
}

export function addPhotoToShoppingItem(state, id, photoUrl) {
  const item = list(state).find(i => i.id === id);
  if (!item) return false;
  if (!Array.isArray(item.photos)) item.photos = [];
  item.photos.push(photoUrl);
  item.updatedAt = new Date().toISOString();
  return true;
}

export function removePhotoFromShoppingItem(state, id, index) {
  const item = list(state).find(i => i.id === id);
  if (!item || !Array.isArray(item.photos) || index < 0 || index >= item.photos.length) return false;
  item.photos.splice(index, 1);
  item.updatedAt = new Date().toISOString();
  return true;
}

export function toggleShoppingItem(state, id, userId = 'matheus') {
  const item = list(state).find(i => i.id === id);
  if (!item) return null;
  const nowIso = new Date().toISOString();
  item.bought = !item.bought;
  item.boughtBy = item.bought ? userId : null;
  item.boughtAt = item.bought ? nowIso : null;
  item.updatedAt = nowIso;
  return item;
}

export function deleteShoppingItem(state, id) {
  const arr = list(state);
  const idx = arr.findIndex(i => i.id === id);
  if (idx !== -1 && state && state.deletedIds && state.deletedIds.compras) {
    state.deletedIds.compras[String(id)] = Date.now();
  }
  return idx !== -1 ? arr.splice(idx, 1)[0] : null;
}

export function clearBoughtItems(state) {
  const arr = list(state);
  const before = arr.length;
  if (state && state.deletedIds && state.deletedIds.compras) {
    const now = Date.now();
    arr.forEach(i => {
      if (i && i.bought && i.id) state.deletedIds.compras[String(i.id)] = now;
    });
  }
  state.compras = arr.filter(i => !i.bought);
  return before - state.compras.length;
}

/**
 * Monta o texto da lista de mercado para compartilhar no WhatsApp.
 * - format "checklist": cada item com ⬜ (o casal troca por ✅ durante a compra).
 * - format "poll": opções numeradas prontas para colar em Anexo → Enquete
 *   (o WhatsApp não permite criar enquete por link; máximo de 12 opções).
 * Somente itens pendentes entram; itens já comprados ficam de fora.
 */
export function buildShoppingListExportText(state, format = 'checklist', options = {}) {
  const includePrices = options.includePrices !== false;
  const pending = (Array.isArray(state && state.compras) ? state.compras : [])
    .filter(item => item && !item.bought);
  const today = getLocalDateString().split('-').reverse().join('/');
  const cleanText = (value) => String(value || '')
    .replace(/[*_~`]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  const itemName = (item) => cleanText(item.name || item.title || 'Item');
  const itemQty = (item) => cleanText(item.quantity || item.qty || '1');
  const total = Math.round(pending.reduce((sum, item) => sum + getItemTotalPrice(item), 0) * 100) / 100;

  if (pending.length === 0) {
    return format === 'poll'
      ? '📊 *Enquete da lista — o que já compramos?*\n\n✅ Todos os itens da lista já foram comprados!'
      : '🛒 *Lista de Mercado — Casa Maracaju*\n\n✅ Todos os itens da lista já foram comprados!';
  }

  if (format === 'poll') {
    const MAX_POLL_OPTIONS = 12;
    const optionsList = pending.slice(0, MAX_POLL_OPTIONS).map((item, idx) => `${idx + 1}. ${itemName(item)} — ${itemQty(item)}`);
    const extra = pending.length - optionsList.length;
    const lines = [
      '📊 *Enquete da lista — o que já compramos?*',
      '_No WhatsApp: Anexo → Enquete, cole as opções abaixo e ative “Permitir várias respostas”._',
      ''
    ];
    lines.push(...optionsList);
    if (extra > 0) {
      lines.push('', `_+ ${extra} ${extra === 1 ? 'item ficou' : 'itens ficaram'} de fora (limite de 12 opções). Use o formato Checklist para a lista completa._`);
    }
    lines.push('', `📅 ${today} • ${pending.length} ${pending.length === 1 ? 'item pendente' : 'itens pendentes'}`);
    return lines.join('\n');
  }

  const lines = [
    '🛒 *Lista de Mercado — Casa Maracaju*',
    `_${today} • ${pending.length} ${pending.length === 1 ? 'item pendente' : 'itens pendentes'}${includePrices && total > 0 ? ` • Total estimado: ${formatCurrencyWithSymbol(total)}` : ''}_`,
    '',
    '_Marque ✅ no que já foi comprado._',
    ''
  ];

  // Agrupa por categoria para facilitar a leitura no mercado.
  const groups = new Map();
  pending.forEach(item => {
    const category = findCategory(state, 'compras', item.category || 'outros');
    const key = `${category.icon || '🛒'} ${category.label || 'Outros'}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(item);
  });

  groups.forEach((items, label) => {
    lines.push(`*${label}*`);
    items.forEach(item => {
      const price = includePrices && getItemTotalPrice(item) > 0 ? ` — ${formatCurrencyWithSymbol(getItemTotalPrice(item))}` : '';
      lines.push(`⬜ ${itemName(item)} — ${itemQty(item)}${price}`);
    });
    lines.push('');
  });

  if (includePrices && total > 0) {
    lines.push(`*Total estimado:* ${formatCurrencyWithSymbol(total)}`);
  }
  return lines.join('\n').trim();
}// Reabre todos os comprados (útil para reaproveitar a lista do mês anterior)
export function restoreBoughtItems(state) {
  let count = 0;
  const nowIso = new Date().toISOString();
  list(state).forEach(i => {
    if (i.bought) { i.bought = false; i.boughtBy = null; i.boughtAt = null; i.updatedAt = nowIso; count++; }
  });
  return count;
}

export function getShoppingSummary(state) {
  const arr = list(state);
  const pending = arr.filter(i => !i.bought);
  const bought = arr.filter(i => i.bought);
  const sum = (items) => Math.round(items.reduce((acc, i) => acc + getItemTotalPrice(i), 0) * 100) / 100;
  return {
    total: arr.length,
    totalCount: arr.length,
    pendingCount: pending.length,
    boughtCount: bought.length,
    pendingTotal: sum(pending),
    boughtTotal: sum(bought),
    estimatedTotal: sum(arr)
  };
}

// -------------------------------------------------------------
// REGISTROS DE COMPRAS DE MERCADO / NOTAS FISCAIS POR MÊS
// -------------------------------------------------------------
function purchasesList(state) {
  if (!Array.isArray(state.comprasRegistros)) state.comprasRegistros = [];
  return state.comprasRegistros;
}

export function formatMonthKey(dateStr) {
  if (!dateStr) {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }
  const clean = String(dateStr).substring(0, 7);
  return /^\d{4}-\d{2}$/.test(clean) ? clean : formatMonthKey(null);
}

export const MONTH_NAMES_PT = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export function getMonthLabel(monthKey) {
  if (!monthKey || !monthKey.includes('-')) return 'Mês Atual';
  const [year, month] = monthKey.split('-').map(Number);
  const mName = MONTH_NAMES_PT[month - 1] || `Mês ${month}`;
  return `${mName} de ${year}`;
}

function extractSplitPayment(data, defaultMethod = 'va') {
  if (!data) return { splitPayment: null, payments: null };
  if (data.splitPayment && data.splitPayment.enabled && data.splitPayment.method2 && parseCurrency(data.splitPayment.amount2) > 0) {
    const sp = {
      enabled: true,
      method1: (data.splitPayment.method1 || data.paymentMethod || defaultMethod).toLowerCase(),
      amount1: parseCurrency(data.splitPayment.amount1),
      method2: (data.splitPayment.method2).toLowerCase(),
      amount2: parseCurrency(data.splitPayment.amount2)
    };
    return {
      splitPayment: sp,
      payments: [
        { method: sp.method1, amount: sp.amount1 },
        { method: sp.method2, amount: sp.amount2 }
      ]
    };
  }
  if (Array.isArray(data.payments) && data.payments.length > 1) {
    const pays = data.payments.map(x => ({
      method: (x.method || defaultMethod).toLowerCase(),
      amount: parseCurrency(x.amount)
    }));
    return {
      splitPayment: {
        enabled: true,
        method1: pays[0].method,
        amount1: pays[0].amount,
        method2: pays[1].method,
        amount2: pays[1].amount
      },
      payments: pays
    };
  }
  return { splitPayment: null, payments: null };
}

export function addMarketPurchase(state, data, userId = 'matheus') {
  const marketName = (data.marketName || 'Supermercado').trim();
  const dateStr = data.date ? String(data.date).substring(0, 10) : getLocalDateString();
  const monthKey = formatMonthKey(dateStr);
  const total = parseCurrency(data.total);
  const paymentMethod = (data.paymentMethod || 'va').toLowerCase();
  const nfeKey = (data.nfeKey || '').trim();
  const { splitPayment, payments } = extractSplitPayment(data, paymentMethod);

  // Uma NFC-e só pode existir uma vez no estado: reescanear a mesma nota
  // (ou tocar duas vezes em Confirmar) duplicava a compra e o valor entrava
  // duas vezes nos totais de VA/VR. Aqui atualizamos o registro existente.
  if (nfeKey) {
    const existing = purchasesList(state).find(p => (p.nfeKey || '').trim() === nfeKey);
    if (existing) {
      existing.marketName = marketName;
      existing.date = dateStr;
      existing.monthKey = monthKey;
      existing.total = total;
      existing.paymentMethod = paymentMethod;
      existing.splitPayment = splitPayment;
      existing.payments = payments;
      if (Array.isArray(data.items) && data.items.length > 0) existing.items = data.items;
      if (Array.isArray(data.photos) && data.photos.length > 0) existing.photos = data.photos;
      if (data.notes) existing.notes = data.notes.trim();
      if (data.nfeUrl) existing.nfeUrl = String(data.nfeUrl).trim();
      existing.updatedAt = new Date().toISOString();
      return existing;
    }
  }

  const purchase = {
    id: makeId('nfe'),
    marketName,
    date: dateStr,
    monthKey,
    total,
    paymentMethod,
    splitPayment,
    payments,
    items: Array.isArray(data.items) ? data.items : [],
    photos: Array.isArray(data.photos) ? data.photos : [],
    nfeKey,
    nfeUrl: (data.nfeUrl || '').trim(),
    notes: (data.notes || '').trim(),
    registeredBy: userId || 'matheus',
    createdAt: new Date().toISOString()
  };

  purchasesList(state).push(purchase);
  return purchase;
}

export function addPhotoToMarketPurchase(state, id, photoUrl) {
  const p = purchasesList(state).find(item => item.id === id);
  if (!p) return false;
  if (!Array.isArray(p.photos)) p.photos = [];
  p.photos.push(photoUrl);
  p.updatedAt = new Date().toISOString();
  return true;
}

export function removePhotoFromMarketPurchase(state, id, index) {
  const p = purchasesList(state).find(item => item.id === id);
  if (!p || !Array.isArray(p.photos) || index < 0 || index >= p.photos.length) return false;
  p.photos.splice(index, 1);
  p.updatedAt = new Date().toISOString();
  return true;
}

export function updateMarketPurchase(state, id, data) {
  const p = purchasesList(state).find(item => item.id === id);
  if (!p) return null;
  if (data.marketName !== undefined) p.marketName = data.marketName.trim() || 'Supermercado';
  if (data.date !== undefined) {
    p.date = String(data.date).substring(0, 10);
    p.monthKey = formatMonthKey(p.date);
  }
  if (data.total !== undefined) p.total = parseCurrency(data.total);
  if (data.paymentMethod !== undefined) p.paymentMethod = String(data.paymentMethod).toLowerCase();
  if (data.splitPayment !== undefined || data.payments !== undefined) {
    const { splitPayment, payments } = extractSplitPayment(data, p.paymentMethod || 'va');
    p.splitPayment = splitPayment;
    p.payments = payments;
  }
  if (data.notes !== undefined) p.notes = data.notes.trim();
  p.updatedAt = new Date().toISOString();
  return p;
}

export function deleteMarketPurchase(state, id) {
  const arr = purchasesList(state);
  const idx = arr.findIndex(p => p.id === id);
  return idx !== -1 ? arr.splice(idx, 1)[0] : null;
}

export function getMarketPurchasesByMonth(state) {
  const arr = purchasesList(state);
  const groups = {};

  arr.forEach(p => {
    const m = p.monthKey || formatMonthKey(p.date);
    if (!groups[m]) groups[m] = [];
    groups[m].push(p);
  });

  const sortedMonthKeys = Object.keys(groups).sort().reverse();
  const result = [];

  sortedMonthKeys.forEach(mKey => {
    const items = groups[mKey].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const monthTotal = Math.round(items.reduce((sum, item) => sum + parseCurrency(item.total), 0) * 100) / 100;
    result.push({
      monthKey: mKey,
      monthLabel: getMonthLabel(mKey),
      total: monthTotal,
      count: items.length,
      purchases: items
    });
  });

  return result;
}

export function getMarketAnalytics(state, periodOrCycle = null, targetCycleKey = null) {
  const allPurchases = purchasesList(state);
  const now = new Date();
  const currentYear = now.getFullYear();
  const pad = n => String(n).padStart(2, '0');

  let selectedPeriod = periodOrCycle;
  let cycleKey = targetCycleKey;

  const activeCycleKey = (state && state._activeBenefitsCycle) || getCurrentBenefitCycleKey(state);

  let purchases = allPurchases;

  if (selectedPeriod === 'cycle') {
    cycleKey = targetCycleKey || activeCycleKey;
    purchases = allPurchases.filter(p => {
      const pCycle = getBenefitCycleKey(p.date || p.createdAt, state);
      return pCycle === cycleKey;
    });
  } else if (/^\d{4}-\d{2}$/.test(selectedPeriod)) {
    // Formato YYYY-MM: filtra pelo ciclo de benefícios correspondente (compras antes do 4º dia útil caem no ciclo anterior)
    cycleKey = selectedPeriod;
    purchases = allPurchases.filter(p => {
      const pCycle = getBenefitCycleKey(p.date || p.createdAt, state);
      return pCycle === selectedPeriod;
    });
  } else if (selectedPeriod === '12months') {
    const cutoff = new Date(currentYear - 1, now.getMonth(), now.getDate());
    const cutoffIso = `${cutoff.getFullYear()}-${pad(cutoff.getMonth() + 1)}-${pad(cutoff.getDate())}`;
    purchases = allPurchases.filter(p => {
      const pDate = (p.date || p.createdAt || '').slice(0, 10);
      return pDate >= cutoffIso;
    });
  } else if (selectedPeriod === 'year') {
    const targetY = String(targetCycleKey || currentYear);
    purchases = allPurchases.filter(p => {
      const pDate = (p.date || p.createdAt || '').slice(0, 10);
      return pDate.startsWith(targetY);
    });
  } else {
    // Se for null, undefined, 'todos' ou 'all', abrange todo o histórico
    purchases = allPurchases;
  }

  const total = Math.round(purchases.reduce((sum, p) => sum + parseCurrency(p.total), 0) * 100) / 100;
  const count = purchases.length;
  const avgTicket = count > 0 ? Math.round((total / count) * 100) / 100 : 0;

  // Gastos e frequência por Mercado (Mercados Recorrentes)
  const marketMap = {};
  purchases.forEach(p => {
    const rawName = (p.marketName || 'Supermercado').trim();
    const name = rawName || 'Supermercado';
    if (!marketMap[name]) {
      marketMap[name] = { marketName: name, total: 0, count: 0, lastDate: p.date };
    }
    marketMap[name].total = Math.round((marketMap[name].total + parseCurrency(p.total)) * 100) / 100;
    marketMap[name].count += 1;
    if (p.date && (!marketMap[name].lastDate || p.date > marketMap[name].lastDate)) {
      marketMap[name].lastDate = p.date;
    }
  });

  const recurrentMarkets = Object.values(marketMap)
    .map(m => ({
      ...m,
      percentage: total > 0 ? Math.round((m.total / total) * 1000) / 10 : 0,
      avgTicket: m.count > 0 ? Math.round((m.total / m.count) * 100) / 100 : 0
    }))
    .sort((a, b) => b.total - a.total);

  // Lista única de nomes de mercados cadastrados em todo o histórico (para autocomplete / datalist)
  const uniqueMarketsList = Array.from(new Set(allPurchases.map(p => (p.marketName || '').trim()).filter(Boolean)));

  // Total de itens registrados
  const itemsCount = purchases.reduce((sum, p) => sum + (Array.isArray(p.items) ? p.items.length : 0), 0);

  // Resumo por Forma de Pagamento
  const paymentBreakdown = {
    va: 0,
    vr: 0,
    pix: 0,
    credito: 0,
    debito: 0,
    dinheiro: 0,
    outro: 0
  };
  purchases.forEach(p => {
    const splits = getPurchasePayments(p);
    splits.forEach(s => {
      const m = (s.method || 'va').toLowerCase();
      const val = parseCurrency(s.amount);
      if (paymentBreakdown[m] !== undefined) {
        paymentBreakdown[m] += val;
      } else {
        paymentBreakdown.outro += val;
      }
    });
  });
  Object.keys(paymentBreakdown).forEach(k => {
    paymentBreakdown[k] = Math.round(paymentBreakdown[k] * 100) / 100;
  });

  // Separação específica VA e VR com cálculo de ticket médio (considerando splits)
  let vaTotal = 0, vaCount = 0;
  let vrTotal = 0, vrCount = 0;
  let otherTotal = 0, otherCount = 0;

  purchases.forEach(p => {
    const splits = getPurchasePayments(p);
    let pVa = 0, pVr = 0, pOther = 0;
    splits.forEach(s => {
      const m = (s.method || 'va').toLowerCase();
      const val = parseCurrency(s.amount);
      if (m === 'va') pVa += val;
      else if (m === 'vr') pVr += val;
      else pOther += val;
    });
    if (pVa > 0) {
      vaTotal += pVa;
      vaCount++;
    }
    if (pVr > 0) {
      vrTotal += pVr;
      vrCount++;
    }
    if (pOther > 0) {
      otherTotal += pOther;
      otherCount++;
    }
  });

  vaTotal = Math.round(vaTotal * 100) / 100;
  vrTotal = Math.round(vrTotal * 100) / 100;
  otherTotal = Math.round(otherTotal * 100) / 100;
  const vaAvgTicket = vaCount > 0 ? Math.round((vaTotal / vaCount) * 100) / 100 : 0;
  const vrAvgTicket = vrCount > 0 ? Math.round((vrTotal / vrCount) * 100) / 100 : 0;
  const otherAvgTicket = otherCount > 0 ? Math.round((otherTotal / otherCount) * 100) / 100 : 0;

  const foodBenefitsTotal = Math.round((vaTotal + vrTotal) * 100) / 100;

  // Detalhamento estatístico por método de pagamento (ticket médio e contagem)
  const paymentMethodStats = {};
  Object.keys(paymentBreakdown).forEach(mId => {
    let mTotal = 0;
    let mCount = 0;
    purchases.forEach(p => {
      const splits = getPurchasePayments(p);
      const matchSplits = splits.filter(s => (s.method || 'va').toLowerCase() === mId);
      if (matchSplits.length > 0) {
        mCount++;
        mTotal += matchSplits.reduce((sum, s) => sum + parseCurrency(s.amount), 0);
      }
    });
    mTotal = Math.round(mTotal * 100) / 100;
    const mAvg = mCount > 0 ? Math.round((mTotal / mCount) * 100) / 100 : 0;
    paymentMethodStats[mId] = {
      total: mTotal,
      count: mCount,
      avgTicket: mAvg
    };
  });

  // Lista de ciclos de benefícios disponíveis ordenada (ciclo vigente primeiro, depois anteriores)
  const currentCycleKey = getCurrentBenefitCycleKey(state);
  const [curY, curM] = currentCycleKey.split('-').map(Number);
  const prevMonthDate = new Date(curY, curM - 2, 1);
  const prevCycleKey = `${prevMonthDate.getFullYear()}-${pad(prevMonthDate.getMonth() + 1)}`;

  const cyclesSet = new Set();
  cyclesSet.add(currentCycleKey);
  cyclesSet.add(prevCycleKey);

  allPurchases.forEach(p => {
    const cKey = getBenefitCycleKey(p.date || p.createdAt, state);
    if (cKey) cyclesSet.add(cKey);
  });

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const availableCycles = Array.from(cyclesSet).sort().reverse().map(cKey => {
    const [yStr, mStr] = cKey.split('-');
    const mNum = parseInt(mStr, 10);
    const mName = monthNames[mNum - 1] || cKey;
    const isCurrent = (cKey === currentCycleKey);
    const isPrevious = (cKey === prevCycleKey);
    const range = getBenefitCycleRange(cKey, state);

    let tag = '';
    if (isCurrent) tag = ' (Atual)';
    else if (isPrevious) tag = ' (Anterior)';

    const datesNotice = range.startCredit ? `${range.startCredit.formatted?.substring(0, 5)} a ${range.endFormatted?.substring(0, 5)}` : '';

    return {
      key: cKey,
      label: `Ciclo ${mName}/${yStr}${tag}`,
      shortLabel: `${mName.substring(0, 3)}/${yStr}${tag}`,
      monthName: mName,
      year: yStr,
      datesNotice,
      rangeFormatted: range.startCredit ? `${range.startCredit.formatted} a ${range.endFormatted}` : '',
      isCurrent,
      isPrevious
    };
  });

  return {
    total,
    count,
    avgTicket,
    itemsCount,
    recurrentMarkets,
    uniqueMarketsList,
    selectedCycleKey: cycleKey || (selectedPeriod === 'todos' ? 'todos' : selectedPeriod),
    selectedMonthKey: cycleKey || (selectedPeriod === 'todos' ? 'todos' : selectedPeriod),
    period: selectedPeriod || 'all',
    cycleKey,
    availableCycles,
    availableMonths: availableCycles, // Compatibilidade retroativa
    paymentBreakdown,
    paymentMethodStats,
    vaTotal,
    vaCount,
    vaAvgTicket,
    vrTotal,
    vrCount,
    vrAvgTicket,
    otherTotal,
    otherCount,
    otherAvgTicket,
    foodBenefitsTotal,
    purchases
  };
}

// -------------------------------------------------------------
// CONCILIAÇÃO INTELIGENTE DE ITENS COMPRADOS COM A LISTA
// -------------------------------------------------------------

const RECONCILIATION_STOPWORDS = new Set([
  'de', 'da', 'do', 'das', 'dos', 'em', 'no', 'na', 'nos', 'nas', 'com', 'sem', 'para', 'por', 'e', 'a', 'o',
  'kg', 'g', 'gr', 'gramas', 'l', 'lt', 'litro', 'litros', 'ml', 'un', 'unidade', 'unidades', 'und',
  'pct', 'pacote', 'cx', 'caixa', 'fd', 'fardo', 'tp', 'uht', 't1', 'tipo', '1kg', '5kg', '1l', '500g', '200g'
]);

function normalizeReconciliationStr(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractReconciliationTokens(str) {
  return normalizeReconciliationStr(str)
    .split(' ')
    .filter(w => w.length >= 2 && !RECONCILIATION_STOPWORDS.has(w));
}

export function computeTextSimilarity(s1, s2) {
  const norm1 = normalizeReconciliationStr(s1);
  const norm2 = normalizeReconciliationStr(s2);

  if (!norm1 || !norm2) return 0;
  if (norm1 === norm2) return 1.0;

  // Substring direta (ex: "arroz" em "arroz tio joao")
  if (norm2.includes(norm1) || norm1.includes(norm2)) {
    return 0.90;
  }

  const tokens1 = extractReconciliationTokens(s1);
  const tokens2 = extractReconciliationTokens(s2);

  if (tokens1.length === 0 || tokens2.length === 0) return 0;

  if (tokens1.length === 1) {
    const t = tokens1[0];
    const match = tokens2.some(t2 => t2 === t || (t.length >= 4 && (t2.startsWith(t) || t.startsWith(t2))));
    if (match) return 0.85;
  }

  let matchCount = 0;
  tokens1.forEach(t1 => {
    const found = tokens2.some(t2 => t2 === t1 || (t1.length >= 4 && (t2.startsWith(t1) || t1.startsWith(t2))));
    if (found) matchCount++;
  });

  const ratio = matchCount / tokens1.length;
  if (ratio >= 0.5) {
    return Math.max(0.65, ratio);
  }

  return 0;
}

/**
 * Compara os itens da compra efetuada (ou notas) com os itens pendentes da lista de compras.
 * Retorna lista de similaridades encontradas para confirmação pelo usuário.
 */
export function findMatchingShoppingItems(state, purchaseData) {
  if (!state || !Array.isArray(state.compras)) return [];

  // Considera apenas itens da lista que ainda NÃO foram comprados
  const pendingItems = state.compras.filter(item => !item.bought);
  if (pendingItems.length === 0) return [];

  // Coleta os textos/itens da compra efetuada
  const purchaseTexts = [];

  if (Array.isArray(purchaseData?.items)) {
    purchaseData.items.forEach(it => {
      const name = it.name || it.title || it.rawName || it.description;
      if (name) purchaseTexts.push(String(name).trim());
    });
  }

  if (purchaseData?.notes) {
    const noteLines = String(purchaseData.notes).split(/[\n,;]+/);
    noteLines.forEach(l => {
      const trimmed = l.trim();
      if (trimmed.length >= 3) purchaseTexts.push(trimmed);
    });
  }

  if (purchaseTexts.length === 0) return [];

  const matched = [];
  const matchedShoppingIds = new Set();

  pendingItems.forEach(shopItem => {
    if (matchedShoppingIds.has(shopItem.id)) return;
    const shopName = shopItem.name || shopItem.title || '';
    if (!shopName) return;

    let bestMatch = null;
    let bestScore = 0;

    for (const purText of purchaseTexts) {
      const score = computeTextSimilarity(shopName, purText);
      if (score >= 0.55 && score > bestScore) {
        bestScore = score;
        bestMatch = purText;
      }
    }

    if (bestMatch && bestScore >= 0.55) {
      matchedShoppingIds.add(shopItem.id);
      matched.push({
        shoppingItem: shopItem,
        matchedWith: bestMatch,
        score: Math.round(bestScore * 100) / 100
      });
    }
  });

  return matched;
}

/**
 * Marca como comprados os itens da lista informados
 */
export function markShoppingItemsAsBought(state, itemIds, userId = 'matheus') {
  if (!Array.isArray(state.compras) || !Array.isArray(itemIds) || itemIds.length === 0) return 0;
  const idSet = new Set(itemIds);
  let count = 0;
  const now = new Date().toISOString();
  state.compras.forEach(item => {
    if (idSet.has(item.id)) {
      item.bought = true;
      item.boughtAt = now;
      item.updatedAt = now;
      item.boughtBy = userId;
      count++;
    }
  });
  return count;
}

/**
 * Exclui permanentemente da lista de compras os itens informados
 */
export function removeShoppingItemsFromList(state, itemIds) {
  if (!Array.isArray(state.compras) || !Array.isArray(itemIds) || itemIds.length === 0) return 0;
  const idSet = new Set(itemIds);
  const before = state.compras.length;
  if (state && state.deletedIds && state.deletedIds.compras) {
    const now = Date.now();
    itemIds.forEach(id => {
      if (id) state.deletedIds.compras[String(id)] = now;
    });
  }
  state.compras = state.compras.filter(item => !idSet.has(item.id));
  return before - state.compras.length;
}
