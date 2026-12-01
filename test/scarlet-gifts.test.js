import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import {
  ROTINA_VALID_SUBTABS,
  ensureRotinaMatheusState,
  mergeRotinaMatheusState,
  addScarletGift,
  updateScarletGift,
  toggleScarletGiftStatus,
  deleteScarletGift,
  getScarletGiftsSummary,
  filterScarletGifts
} from '../js/rotina-matheus.js';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf-8');
const sheetsJs = fs.readFileSync(path.join(rootDir, 'js/sheets.js'), 'utf-8');

test('Meu Espaço: sub-aba Presentes Scarlet está registrada no HTML e em ROTINA_VALID_SUBTABS', () => {
  assert.ok(ROTINA_VALID_SUBTABS.includes('presentes'));
  assert.match(html, /data-rotina-subtab="presentes"/);
  assert.match(sheetsJs, /presentesScarlet/);
  assert.match(sheetsJs, /presentesDeletedIds/);
});

test('Presentes Scarlet: adicionar, editar, alternar status, filtrar e calcular resumo', () => {
  const state = {};
  ensureRotinaMatheusState(state);

  const g1 = addScarletGift(state, {
    title: 'Perfume Lancôme Idôle 50ml',
    description: 'Eau de Parfum floral suave',
    price: '489,90',
    store: 'Sephora Iguatemi',
    link: 'sephora.com.br/idole',
    occasion: 'aniversario',
    priority: 'alta',
    status: 'ideia',
    notes: 'Ela testou no shopping e amou',
    photo: 'data:image/jpeg;base64,/9j/4AAQSkZJRg=='
  });

  assert.ok(g1 && g1.id);
  assert.equal(g1.price, 489.9);
  assert.equal(g1.link, 'https://sephora.com.br/idole');
  assert.ok(g1.photo.startsWith('data:image/jpeg;base64,'));

  const g2 = addScarletGift(state, {
    title: 'Bolsa Schutz Caramelo',
    description: 'Alça transversal média',
    price: 350,
    store: 'Schutz',
    occasion: 'namorados',
    priority: 'media',
    status: 'pesquisando'
  });

  let summary = getScarletGiftsSummary(state);
  assert.equal(summary.totalCount, 2);
  assert.equal(summary.activeCount, 2);
  assert.equal(summary.activeTotal, 839.9);
  assert.equal(summary.boughtCount, 0);

  // Editar valor e loja
  const edited = updateScarletGift(state, g2.id, { price: '319,50', store: 'Site Oficial Schutz' });
  assert.equal(edited.price, 319.5);
  assert.equal(edited.store, 'Site Oficial Schutz');

  // Marcar como comprado -> depois entregue
  const bought = toggleScarletGiftStatus(state, g1.id);
  assert.equal(bought.status, 'comprado');
  assert.ok(bought.boughtAt);

  summary = getScarletGiftsSummary(state);
  assert.equal(summary.activeCount, 1);
  assert.equal(summary.activeTotal, 319.5);
  assert.equal(summary.boughtCount, 1);
  assert.equal(summary.boughtTotal, 489.9);

  const delivered = toggleScarletGiftStatus(state, g1.id);
  assert.equal(delivered.status, 'entregue');
  assert.equal(getScarletGiftsSummary(state).deliveredCount, 1);

  // Filtros
  assert.equal(filterScarletGifts(state, { occasion: 'aniversario' }).length, 1);
  assert.equal(filterScarletGifts(state, { status: 'pesquisando' }).length, 1);
  assert.equal(filterScarletGifts(state, { query: 'schutz' }).length, 1);
});

test('Presentes Scarlet: exclusão cria tombstone e merge na nuvem preserva foto local', () => {
  const local = {
    subtab: 'presentes',
    presentesScarlet: [
      {
        id: 'gift_keep',
        title: 'Anel Solitário',
        price: 220,
        store: 'Vivara',
        photo: 'data:image/jpeg;base64,LOCALPHOTO',
        updatedAt: '2026-12-01T10:00:00.000Z'
      }
    ],
    presentesDeletedIds: {
      gift_removed: Date.parse('2026-12-01T11:00:00.000Z')
    }
  };
  const cloud = {
    subtab: 'hoje',
    presentesScarlet: [
      {
        id: 'gift_keep',
        title: 'Anel Solitário Prata',
        price: 240,
        store: 'Vivara',
        photo: '',
        updatedAt: '2026-12-01T10:30:00.000Z'
      },
      {
        id: 'gift_removed',
        title: 'Item Apagado',
        price: 50,
        updatedAt: '2026-12-01T09:00:00.000Z'
      }
    ]
  };

  const merged = mergeRotinaMatheusState(local, cloud);
  assert.equal(merged.presentesScarlet.length, 1);
  assert.equal(merged.presentesScarlet[0].title, 'Anel Solitário Prata');
  assert.equal(merged.presentesScarlet[0].photo, 'data:image/jpeg;base64,LOCALPHOTO');

  const st = { rotinaMatheus: merged };
  assert.equal(deleteScarletGift(st, 'gift_keep'), true);
  assert.equal(st.rotinaMatheus.presentesScarlet.length, 0);
  assert.ok(st.rotinaMatheus.presentesDeletedIds.gift_keep > 0);
});
