// ============================================================
//  MARACAJU - PROJETOS (base comum de Carro e Reformas)
//  Fotos, links, checklist e valores com centavos.
// ============================================================

import { parseCurrency } from './currency.js';

function list(state, key) {
  if (!Array.isArray(state[key])) state[key] = [];
  return state[key];
}

export function findProject(state, key, id) {
  return list(state, key).find(i => i.id === id) || null;
}

export function normalizeUrl(raw) {
  let url = (raw || '').trim();
  if (url && !/^https?:\/\//i.test(url)) url = 'https://' + url;
  return url;
}

export function makeId(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
}

export function normalizeChecklist(items, prefix = 'chk') {
  if (!Array.isArray(items)) return [];
  return items
    .map((item) => {
      if (typeof item === 'string') {
        const t = item.trim();
        return t ? { id: makeId(prefix), title: t, done: false } : null;
      }
      if (!item || typeof item !== 'object') return null;
      const t = String(item.title !== undefined ? item.title : (item.text || '')).trim();
      if (!t) return null;
      return {
        id: item.id || makeId(prefix),
        title: t,
        done: !!item.done
      };
    })
    .filter(Boolean);
}

// fields: lista de campos de texto específicos do módulo (ex: category/room, notes/description)
export function createProject(state, key, prefix, data, defaults = {}) {
  const title = (data.title || '').trim();
  if (!title) throw new Error('O título é obrigatório.');
  const item = {
    ...defaults,
    ...data,
    id: makeId(prefix),
    title,
    estimatedCost: parseCurrency(data.estimatedCost),
    actualCost: parseCurrency(data.actualCost),
    photos: Array.isArray(data.photos) ? data.photos : [],
    links: Array.isArray(data.links) ? data.links : [],
    checklist: normalizeChecklist(data.checklist, 'chk'),
    createdAt: new Date().toISOString()
  };
  list(state, key).push(item);
  return item;
}

export function updateProject(state, key, id, data) {
  const item = findProject(state, key, id);
  if (!item) return null;
  Object.entries(data).forEach(([field, value]) => {
    if (value === undefined || field === 'id') return;
    if (field === 'estimatedCost' || field === 'actualCost') item[field] = parseCurrency(value);
    else if (field === 'targetKm') item[field] = parseInt(String(value).replace(/\D/g, ''), 10) || 0;
    else if (field === 'checklist') item.checklist = normalizeChecklist(value, 'chk');
    else if (field === 'title') {
      const t = String(value).trim();
      if (!t) throw new Error('O título é obrigatório.');
      item.title = t;
    } else if (typeof value === 'string') item[field] = value.trim();
    else item[field] = value;
  });
  item.updatedAt = new Date().toISOString();
  return item;
}

export function deleteProject(state, key, id) {
  const arr = list(state, key);
  const idx = arr.findIndex(i => i.id === id);
  return idx !== -1 ? arr.splice(idx, 1)[0] : null;
}

export function addPhoto(state, key, id, dataUrl) {
  const item = findProject(state, key, id);
  if (!item) return false;
  if (!item.photos) item.photos = [];
  item.photos.push(dataUrl);
  item.updatedAt = new Date().toISOString();
  return true;
}

export function removePhoto(state, key, id, index) {
  const item = findProject(state, key, id);
  if (!item || !item.photos || index < 0 || index >= item.photos.length) return false;
  item.photos.splice(index, 1);
  item.updatedAt = new Date().toISOString();
  return true;
}

export function addLink(state, key, id, { url, title }) {
  const item = findProject(state, key, id);
  const cleanUrl = normalizeUrl(url);
  if (!item || !cleanUrl) return null;
  if (!item.links) item.links = [];
  const link = { id: makeId('lnk'), title: (title || '').trim() || cleanUrl, url: cleanUrl };
  item.links.push(link);
  item.updatedAt = new Date().toISOString();
  return link;
}

export function removeLink(state, key, id, linkId) {
  const item = findProject(state, key, id);
  if (!item || !item.links) return false;
  const idx = item.links.findIndex(l => l.id === linkId);
  if (idx === -1) return false;
  item.links.splice(idx, 1);
  item.updatedAt = new Date().toISOString();
  return true;
}

export function addChecklistItem(state, key, id, title) {
  const item = findProject(state, key, id);
  const t = (title || '').trim();
  if (!item || !t) return null;
  if (!item.checklist) item.checklist = [];
  const check = { id: makeId('chk'), title: t, done: false };
  item.checklist.push(check);
  item.updatedAt = new Date().toISOString();
  return check;
}

export function toggleChecklistItem(state, key, id, checkId) {
  const item = findProject(state, key, id);
  const check = item && (item.checklist || []).find(c => c.id === checkId);
  if (!check) return false;
  check.done = !check.done;
  item.updatedAt = new Date().toISOString();
  return check.done;
}

export function updateChecklistItem(state, key, id, checkId, title) {
  const item = findProject(state, key, id);
  const t = (title || '').trim();
  if (!item || !t) return null;
  const check = (item.checklist || []).find(c => c.id === checkId);
  if (!check) return null;
  check.title = t;
  if ('text' in check) delete check.text;
  item.updatedAt = new Date().toISOString();
  return check;
}

export function removeChecklistItem(state, key, id, checkId) {
  const item = findProject(state, key, id);
  if (!item || !item.checklist) return false;
  const before = item.checklist.length;
  item.checklist = item.checklist.filter(c => c.id !== checkId);
  if (item.checklist.length < before) {
    item.updatedAt = new Date().toISOString();
    return true;
  }
  return false;
}

export function getProjectsSummary(state, key, statusIds) {
  const arr = list(state, key);
  const byStatus = Object.fromEntries(statusIds.map(s => [s, 0]));
  let totalEstimated = 0;
  let totalActual = 0;
  let checklistTotal = 0;
  let checklistDone = 0;
  arr.forEach(i => {
    totalEstimated += i.estimatedCost || 0;
    totalActual += i.actualCost || 0;
    if (byStatus[i.status] !== undefined) byStatus[i.status]++;
    const cl = Array.isArray(i.checklist) ? i.checklist : [];
    checklistTotal += cl.length;
    checklistDone += cl.filter(c => c.done).length;
  });
  return {
    count: arr.length,
    totalEstimated: Math.round(totalEstimated * 100) / 100,
    totalActual: Math.round(totalActual * 100) / 100,
    byStatus,
    checklistTotal,
    checklistDone,
    checklistPercent: checklistTotal > 0 ? Math.round((checklistDone / checklistTotal) * 100) : 0
  };
}

// Compressão de imagens no navegador (até 800px no maior lado, JPEG ~70%)
const MAX_IMAGE_UPLOAD_BYTES = 10 * 1024 * 1024;

export function hasAllowedImageMagic(bytes) {
  if (!bytes || bytes.length < 4) return false;
  if (bytes[0] === 0xFF && bytes[1] === 0xD8 && bytes[2] === 0xFF) return true; // JPEG
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4E && bytes[3] === 0x47) return true; // PNG
  if (bytes.length >= 12 && bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
      bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50) return true; // WEBP
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x38) return true; // GIF8
  return false;
}

export function compressImageFile(file, maxWidth = 800, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!file || !String(file.type || '').startsWith('image/')) {
      reject(new Error('O arquivo selecionado não é uma imagem.'));
      return;
    }
    if (typeof file.size === 'number') {
      if (file.size <= 0) {
        reject(new Error('Arquivo de imagem vazio.'));
        return;
      }
      if (file.size > MAX_IMAGE_UPLOAD_BYTES) {
        reject(new Error('A imagem excede o limite de 10 MB.'));
        return;
      }
    }

    const decodeImage = () => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = (e) => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const maxDim = maxWidth || 800;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    };

    if (typeof file.slice === 'function' && typeof FileReader === 'function') {
      try {
        const headReader = new FileReader();
        headReader.onload = () => {
          const buf = headReader.result;
          if (buf && typeof ArrayBuffer !== 'undefined' && buf instanceof ArrayBuffer) {
            if (!hasAllowedImageMagic(new Uint8Array(buf))) {
              reject(new Error('Formato de imagem inválido (magic bytes não reconhecidos).'));
              return;
            }
          }
          decodeImage();
        };
        headReader.onerror = reject;
        if (typeof headReader.readAsArrayBuffer === 'function') {
          headReader.readAsArrayBuffer(file.slice(0, 16));
          return;
        }
      } catch (_) {}
    }
    decodeImage();
  });
}
