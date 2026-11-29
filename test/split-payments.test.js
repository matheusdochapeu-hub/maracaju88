import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  getPurchasePayments,
  getMonthlyBenefitDetails,
  PAYMENT_METHODS
} from '../js/benefits.js';
import {
  addMarketPurchase,
  updateMarketPurchase,
  getMarketAnalytics
} from '../js/shopping.js';
import { renderPurchasePaymentBadges } from '../js/ui.js';
import { applyCloudBackup } from '../js/sheets.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

test('Split Payments: getPurchasePayments retorna pagamentos atômicos', () => {
  // 1. Compra tradicional (sem split)
  const singlePur = {
    id: 'p1',
    total: 100,
    paymentMethod: 'va'
  };
  const singleRes = getPurchasePayments(singlePur);
  assert.equal(singleRes.length, 1);
  assert.equal(singleRes[0].method, 'va');
  assert.equal(singleRes[0].amount, 100);

  // 2. Compra com splitPayment habilitado
  const splitPur = {
    id: 'p2',
    total: 100,
    paymentMethod: 'va',
    splitPayment: {
      enabled: true,
      method1: 'va',
      amount1: 80,
      method2: 'credito',
      amount2: 20
    }
  };
  const splitRes = getPurchasePayments(splitPur);
  assert.equal(splitRes.length, 2);
  assert.equal(splitRes[0].method, 'va');
  assert.equal(splitRes[0].amount, 80);
  assert.equal(splitRes[1].method, 'credito');
  assert.equal(splitRes[1].amount, 20);

  // 3. Compra com array payments direto
  const directPaymentsPur = {
    id: 'p3',
    total: 150,
    payments: [
      { method: 'vr', amount: 50 },
      { method: 'pix', amount: 100 }
    ]
  };
  const directRes = getPurchasePayments(directPaymentsPur);
  assert.equal(directRes.length, 2);
  assert.equal(directRes[0].method, 'vr');
  assert.equal(directRes[0].amount, 50);
  assert.equal(directRes[1].method, 'pix');
  assert.equal(directRes[1].amount, 100);
});

test('Split Payments: addMarketPurchase e updateMarketPurchase persistem splitPayment e payments', () => {
  const state = {
    comprasRegistros: []
  };

  // Cadastrar compra dividida (ex: 80 VA + 20 Crédito em compra de 100)
  const added = addMarketPurchase(state, {
    marketName: 'Carrefour',
    date: '2026-11-15',
    total: 100,
    paymentMethod: 'va',
    splitPayment: {
      enabled: true,
      method1: 'va',
      amount1: 80,
      method2: 'credito',
      amount2: 20
    }
  });

  assert.ok(added.id);
  assert.ok(added.splitPayment);
  assert.equal(added.splitPayment.enabled, true);
  assert.equal(added.splitPayment.amount1, 80);
  assert.equal(added.splitPayment.amount2, 20);
  assert.equal(added.payments.length, 2);
  assert.equal(added.payments[0].method, 'va');
  assert.equal(added.payments[0].amount, 80);
  assert.equal(added.payments[1].method, 'credito');
  assert.equal(added.payments[1].amount, 20);

  // Atualizar para nova divisão (ex: 70 VA + 30 Pix)
  const updated = updateMarketPurchase(state, added.id, {
    marketName: 'Carrefour Iguatemi',
    total: 100,
    paymentMethod: 'va',
    splitPayment: {
      enabled: true,
      method1: 'va',
      amount1: 70,
      method2: 'pix',
      amount2: 30
    }
  });

  assert.equal(updated.splitPayment.amount1, 70);
  assert.equal(updated.splitPayment.method2, 'pix');
  assert.equal(updated.splitPayment.amount2, 30);
  assert.equal(updated.payments[0].amount, 70);
  assert.equal(updated.payments[1].method, 'pix');
  assert.equal(updated.payments[1].amount, 30);

  // Atualizar removendo a divisão (voltando para single payment)
  const reverted = updateMarketPurchase(state, added.id, {
    total: 100,
    paymentMethod: 'credito',
    splitPayment: null,
    payments: null
  });

  assert.equal(reverted.splitPayment, null);
  assert.equal(reverted.paymentMethod, 'credito');
});

test('Split Payments: getMonthlyBenefitDetails desconta do VA apenas a parcela exata do VA', () => {
  const state = {
    settings: {
      benefitsConfig: {
        cycles: {
          '2026-11': {
            startDate: '2026-11-06',
            endDate: '2026-12-03',
            vaDeposit: 2050,
            vrDeposit: 1105
          }
        }
      }
    },
    comprasRegistros: [
      // Compra dividida de R$ 100: R$ 80 no VA e R$ 20 no Crédito
      {
        id: 'split-1',
        marketName: 'Savegnago',
        date: '2026-11-10',
        total: 100,
        paymentMethod: 'va',
        splitPayment: {
          enabled: true,
          method1: 'va',
          amount1: 80,
          method2: 'credito',
          amount2: 20
        },
        payments: [
          { method: 'va', amount: 80 },
          { method: 'credito', amount: 20 }
        ]
      },
      // Compra dividida de R$ 60: R$ 30 no VR e R$ 30 no VA
      {
        id: 'split-2',
        marketName: 'Restaurante / Padaria',
        date: '2026-11-12',
        total: 60,
        paymentMethod: 'vr',
        splitPayment: {
          enabled: true,
          method1: 'vr',
          amount1: 30,
          method2: 'va',
          amount2: 30
        },
        payments: [
          { method: 'vr', amount: 30 },
          { method: 'va', amount: 30 }
        ]
      }
    ]
  };

  const details = getMonthlyBenefitDetails(state, '2026-11');
  assert.ok(details);

  // VA deve ter gasto: R$ 80 (do split-1) + R$ 30 (do split-2) = R$ 110 (NÃO 100 + 0 ou 100 + 60)
  assert.equal(details.vaSpent, 110);
  assert.equal(details.vaBalance, Math.round((details.vaTotal - 110) * 100) / 100);

  // VR deve ter gasto: R$ 30 (do split-2)
  assert.equal(details.vrSpent, 30);
  assert.equal(details.vrBalance, Math.round((details.vrTotal - 30) * 100) / 100);

  // Total gasto em benefícios: 110 + 30 = 140
  assert.equal(details.totalFoodSpent, 140);
  assert.equal(details.paymentBreakdown.va, 110);
  assert.equal(details.paymentBreakdown.vr, 30);
  assert.equal(details.paymentBreakdown.credito, 20);
});

test('Split Payments: getMarketAnalytics computa estatísticas exatas por método', () => {
  const state = {
    comprasRegistros: [
      {
        id: 'p-analytics',
        marketName: 'Carrefour',
        date: '2026-11-10',
        total: 100,
        paymentMethod: 'va',
        splitPayment: {
          enabled: true,
          method1: 'va',
          amount1: 80,
          method2: 'credito',
          amount2: 20
        },
        payments: [
          { method: 'va', amount: 80 },
          { method: 'credito', amount: 20 }
        ]
      }
    ]
  };

  const analytics = getMarketAnalytics(state, 'all');
  assert.equal(analytics.total, 100);
  assert.equal(analytics.vaTotal, 80);
  assert.equal(analytics.otherTotal, 20);
  assert.equal(analytics.foodBenefitsTotal, 80);

  const vaStat = analytics.paymentMethodStats.va;
  const credStat = analytics.paymentMethodStats.credito;

  assert.ok(vaStat);
  assert.equal(vaStat.total, 80);
  assert.ok(credStat);
  assert.equal(credStat.total, 20);
});

test('Split Payments: renderPurchasePaymentBadges gera ambos os badges estilizados', () => {
  const splitPurchase = {
    total: 100,
    paymentMethod: 'va',
    splitPayment: {
      enabled: true,
      method1: 'va',
      amount1: 80,
      method2: 'credito',
      amount2: 20
    }
  };

  const html = renderPurchasePaymentBadges(splitPurchase);
  assert.ok(html.includes('VA'));
  assert.ok(html.includes('80,00'));
  assert.ok(html.includes('Cartão de Crédito') || html.includes('Crédito') || html.includes('CREDITO'));
  assert.ok(html.includes('20,00'));
  assert.ok(html.includes('+')); // separador
});

test('Split Payments: applyCloudBackup preserva splitPayment e pagamentos parciais', () => {
  const localState = {
    comprasRegistros: []
  };

  const cloudData = {
    comprasRegistros: [
      {
        id: 'rec-split',
        marketName: 'Jaú Serve',
        date: '2026-11-10',
        total: 120,
        paymentMethod: 'va',
        splitPayment: {
          enabled: true,
          method1: 'va',
          amount1: 100,
          method2: 'debito',
          amount2: 20
        },
        payments: [
          { method: 'va', amount: 100 },
          { method: 'debito', amount: 20 }
        ]
      }
    ]
  };

  const restored = applyCloudBackup(localState, cloudData);

  assert.equal(restored.comprasRegistros.length, 1);
  const p = restored.comprasRegistros[0];
  assert.equal(p.id, 'rec-split');
  assert.ok(p.splitPayment);
  assert.equal(p.splitPayment.amount1, 100);
  assert.equal(p.splitPayment.amount2, 20);
  assert.equal(p.payments.length, 2);
  assert.equal(p.payments[0].method, 'va');
  assert.equal(p.payments[1].method, 'debito');
});

test('Split Payments: Estrutura nos Modais em index.html íntegra e sem conflitos de acessibilidade', () => {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

  // Modal Compra Manual
  assert.ok(html.includes('id="manual-purchase-split-toggle"'));
  assert.ok(html.includes('id="manual-purchase-split-container"'));
  assert.ok(html.includes('id="manual-purchase-split-method-1"'));
  assert.ok(html.includes('id="manual-purchase-split-amount-1"'));
  assert.ok(html.includes('id="manual-purchase-split-method-2"'));
  assert.ok(html.includes('id="manual-purchase-split-amount-2"'));

  // Modal Editar Compra
  assert.ok(html.includes('id="purchase-edit-split-toggle"'));
  assert.ok(html.includes('id="purchase-edit-split-container"'));
  assert.ok(html.includes('id="purchase-edit-split-method-1"'));
  assert.ok(html.includes('id="purchase-edit-split-amount-1"'));
  assert.ok(html.includes('id="purchase-edit-split-method-2"'));
  assert.ok(html.includes('id="purchase-edit-split-amount-2"'));

  // Modal Leitor QR
  assert.ok(html.includes('id="qr-split-toggle"'));
  assert.ok(html.includes('id="qr-split-container"'));
  assert.ok(html.includes('id="qr-split-method-1"'));
  assert.ok(html.includes('id="qr-split-amount-1"'));
  assert.ok(html.includes('id="qr-split-method-2"'));
  assert.ok(html.includes('id="qr-split-amount-2"'));
});
