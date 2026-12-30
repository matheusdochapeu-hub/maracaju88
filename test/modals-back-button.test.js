import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAYMENT_METHODS, getPaymentMethodInfo } from '../js/benefits.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

test('Formas de Pagamento Simplificadas: Apenas VA, VR, PIX, CREDITO, DEBITO, DINHEIRO', () => {
  const expectedLabels = ['VA', 'VR', 'PIX', 'CREDITO', 'DEBITO', 'DINHEIRO'];

  expectedLabels.forEach(label => {
    const pm = PAYMENT_METHODS.find(m => m.label === label);
    assert.ok(pm, `Deveria existir a forma de pagamento com label "${label}"`);
    assert.equal(pm.label, label);
    assert.equal(pm.shortLabel, label);
  });

  const va = getPaymentMethodInfo('va');
  assert.equal(va.label, 'VA');

  const vr = getPaymentMethodInfo('vr');
  assert.equal(vr.label, 'VR');
});

test('HTML: Select de pagamento do modal PDF restante mantém opções esperadas', () => {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  assert.ok(html.includes('id="pdf-invoice-payment-method"'));
});

test('JS: app.js possui interceptação de popstate para o botão Voltar do celular fechar modais', () => {
  const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');

  assert.ok(appJs.includes("window.addEventListener('popstate'"));
  assert.ok(appJs.includes('activeModalStack'));
  assert.ok(appJs.includes('history.pushState'));
});

test('Modais Empilhados: openModal e closeModal gerenciam z-index dinâmico e sobreposição correta', () => {
  const appJs = fs.readFileSync(path.join(__dirname, '..', 'js', 'app.js'), 'utf8');
  assert.ok(appJs.includes('baseZIndex'), 'app.js deve ter baseZIndex para modais');
  assert.ok(appJs.includes('idx * 20'), 'app.js deve incrementar o z-index pela profundidade do modal');
  assert.ok(appJs.includes('closeModal("modal-add-shopping-item")') || appJs.includes("closeModal('modal-add-shopping-item')"), 'Adicionar do catálogo deve fechar o modal de novo item');
});
