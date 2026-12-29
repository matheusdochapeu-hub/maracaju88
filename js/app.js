import {
  listShoppingItems,
  addShoppingWishlistItem,
  updateShoppingWishlistItem,
  deleteShoppingWishlistItem,
  toggleShoppingItemBought,
  addPhotoToShoppingItem as addPhotoToWishlistItem,
  removePhotoFromShoppingItem as removePhotoFromWishlistItem,
  getShoppingSummary as getShoppingWishlistSummary,
  filterShoppingItems
} from './shopping-items.js';
import { renderShoppingTab } from './ui.js';
import {
  ensureRotinaMatheusState,
  syncRotinaAccessVisibility,
  renderRotinaMatheusTab
} from './rotina-matheus.js';
import {
  getMonthlyBenefitDetails,
  updateMonthlyBenefitsConfig,
  closeBenefitCycleEarly,
  getCurrentBenefitCycleKey
} from './benefits.js';
// ============================================================
//  MARACAJU - APP CONTROLLER PRINCIPAL (v1.3.3)
// ============================================================

import { loadState, saveState, exportBackupJson, importBackupJson, getInitialState, ensureRecoveredPurchases, setOnStateSavedListener, setOnStateSaveErrorListener, markDeleted, markPurchaseDeleted } from './storage.js';
import {
  getAuthSession,
  touchAuthSession,
  loginWithEmail,
  loginWithCredentials,
  clearAuthSession,
  isBiometricsSupported,
  isBiometricsEnabled,
  setBiometricsEnabled,
  authenticateWithBiometrics,
  setUserPassword,
  verifyUserPassword,
  hasUserCustomPassword
} from './auth.js';
import { playTaskCompleteSound, playSubtleClick } from './audio.js';
import { toggleTaskDone, addTask, deleteTask, updateTask, getLocalDateString, formatTaskWeekDays } from './tasks.js';
import { getLocalMonthKey } from './dates.js';
import {
  addShoppingItem,
  toggleShoppingItem,
  updateShoppingItem,
  deleteShoppingItem,
  clearBoughtItems,
  restoreBoughtItems,
  addMarketPurchase,
  deleteMarketPurchase,
  addPhotoToShoppingItem,
  removePhotoFromShoppingItem,
  addPhotoToMarketPurchase,
  removePhotoFromMarketPurchase,
  getShoppingSummary,
  getMarketPurchasesByMonth,
  parseQuantity,
  getItemTotalPrice,
  updateMarketPurchase,
  findMatchingShoppingItems,
  markShoppingItemsAsBought,
  removeShoppingItemsFromList,
  buildShoppingListExportText
} from './shopping.js';
import { parseNfceQrCodeText, fetchNfceDetailsOnline, parseNfceHtml, mergeNfceComplementary } from './nfce.js';
import { parseCurrency, formatCurrency, formatCurrencyWithSymbol } from './currency.js';
import { APP_CONFIG } from './config.js';
import {
  addCarroItem,
  updateCarroItem,
  deleteCarroItem,
  addPhotoToCarro,
  removePhotoFromCarro,
  addLinkToCarro,
  removeLinkFromCarro,
  addCarroChecklistItem,
  updateCarroChecklistItem,
  toggleCarroChecklistItem,
  removeCarroChecklistItem,
  compressImageFile
} from './carro.js';
import {
  addReforma,
  updateReforma,
  deleteReforma,
  addReformaChecklistItem,
  updateReformaChecklistItem,
  toggleReformaChecklistItem,
  removeReformaChecklistItem,
  addPhotoToReforma,
  removePhotoFromReforma,
  addLinkToReforma,
  removeLinkFromReforma
} from './reformas.js';
import {
  addSonho,
  updateSonho,
  deleteSonho,
  addSonhoMilestone,
  updateSonhoMilestone,
  toggleSonhoMilestone,
  removeSonhoMilestone,
  addPhotoToSonho,
  removePhotoFromSonho
} from './sonhos.js';
import {
  calculatePetAge,
  addDaysToDateStr,
  formatPetDoseVermifugo,
  getPetRacaoStatus,
  getPetAreiaStatus,
  getPetHigieneStatus,
  getPetVaccinesStatus,
  getPetSummary,
  addPet,
  updatePet,
  deletePet,
  addPetPhoto,
  removePetPhoto,
  addPetRacaoPurchase,
  deletePetRacaoPurchase,
  addPetAreiaPurchase,
  deletePetAreiaPurchase,
  addPetBanho,
  deletePetBanho,
  addPetVacina,
  deletePetVacina,
  addPetVermifugo,
  deletePetVermifugo,
  addPetExame,
  deletePetExame,
  addPetItem,
  deletePetItem,
  deduplicatePets,
  getPetAvatarUrl,
  updatePetRacaoPurchase,
  updatePetAreiaPurchase,
  updatePetBanho,
  updatePetVacina,
  updatePetVermifugo,
  updatePetExame,
  updatePetItem
} from './pets.js';
import { parseNfceDanfeText, extractTextFromPdfFile, suggestPopularName } from './pdf-parser.js';
import {
  ensureCatalog,
  syncPurchasesIntoCatalog,
  findCatalogProduct,
  upsertCatalogProduct,
  registerInvoiceInCatalog,
  getProductPriceComparison,
  addCatalogProductToShoppingList,
  addPhotoToCatalogProduct,
  updateCatalogProductDetails,
  searchCatalogProducts
} from './catalog.js';
import {
  updateCatalogDatalist,
  updateRecurrentMarketsDatalist,
  renderCatalogModal,
  renderProductHistoryModal,
  renderPdfInvoiceConfirmation,
  renderBenefitsHistoryModal,
  renderPetsTab,
  renderPetFolderModal,
  setBenefitsCycle,
  getActiveBenefitsCycle,
  setAnalyticsMonth,
  getAnalyticsMonth,
  setPurchaseCollapsed,
  setAllPurchasesCollapsed
} from './ui.js';
import { testSheetsConnection, backupToSheets, restoreFromSheets, applyCloudBackup, mergeCloudWithLocalPriority } from './sheets.js';
import {
  getCategories,
  findCategory,
  addCategory,
  updateCategory,
  deleteCategory
} from './categories.js';
import {
  triggerConfetti,
  showToast,
  renderHeaderStats,
  renderTasksTab,
  renderHistoryTab,
  renderCarroTab,
  renderReformasTab,
  renderSonhosTab,
  renderComprasTab,
  renderMarmitasTab,
  renderGamificationTab,
  renderSettingsTab,
  populateCategorySelects,
  renderCategoriesManager,
  renderQuickEmojis,
  setEditingCardCheckKey
} from './ui.js';
import {
  DEFAULT_NUTRITION_MEALS,
  MARMITAS_ITEM_GROUPS,
  DEFAULT_HORTIFRUTI_IDS,
  resolveMeatDaysSplit,
  resolveCarbDaysSplit,
  resolveBreadPlan,
  buildAutoMealDescriptions,
  calculateMarmitasPlan,
  calculateCustomQuantityConversion,
  COOKING_FACTORS,
  getNutritionState,
  getEffectiveNutritionMeals,
  parseNutritionDiaryText
} from './nutrition.js';

// Estado global em memória
let state = null;
let currentTab = 'compras';

// Aba ativa persistida: o app não pode "voltar para Tarefas" quando a tela
// recarrega (atualização do Service Worker, retorno do segundo plano etc.).
const ACTIVE_TAB_STORAGE_KEY = 'MARACAJU_ACTIVE_TAB_v1';
function getSavedActiveTab() {
  try {
    const saved = localStorage.getItem(ACTIVE_TAB_STORAGE_KEY);
    return saved || null;
  } catch (e) {
    return null;
  }
}
function saveActiveTab(tab) {
  try {
    if (tab) localStorage.setItem(ACTIVE_TAB_STORAGE_KEY, tab);
  } catch (e) {}
}
let currentShoppingCategory = 'todos';
let currentShoppingStatus = 'todos';
let currentShoppingForWhom = 'todos';
let currentShoppingSearch = '';
let currentShoppingSort = 'priority';
let currentShoppingPendingPhoto = null;
let currentActiveShoppingPhotoItem = null;
let currentFrequencyFilter = 'diaria';
let currentRoomFilter = 'tudo';
let currentHistoryDate = getLocalDateString();
let currentCarroCategory = 'todas';
let currentCarroStatus = 'todas';
let currentReformasFilter = 'todas';
let currentReformasCategory = 'todas';
let currentSonhosFilter = 'todas';
let currentComprasCategory = 'todas';
let currentComprasView = 'lista';
let currentPurchasesSort = 'date-desc';
let currentPurchasesSearch = '';
let currentCatalogCategoryFilter = 'todos';
let currentCatalogSearchQuery = '';
let currentCatalogMode = 'comparator';
let currentCatalogSort = 'economy';
let currentManualPurchasePhotos = [];
let currentPendingPdfInvoice = null;
let currentCategoryManageModule = 'tarefas';
let deferredInstallPrompt = null;
let currentPetsSpeciesFilter = 'todos';
let currentPetsSearchQuery = '';
let currentPetSubTab = 'pets';
let currentPetFilterId = null;
let currentActivePetFolderId = null;
let currentActivePetFolderTab = 'racao';
let tempPetPhotoDataUrl = null;
let tempEditPetPhotoDataUrl = null;
let currentMarmitasPerson = 'casal';
let currentMarmitasPeriod = 7;
let currentMarmitasScope = 'completo';
let currentMarmitasExpandedRaw = { matheus: false, scarlet: false };
let currentMarmitasCalcOpts = {
  calcMode: 'periodo',
  selectedGroups: [...MARMITAS_ITEM_GROUPS],
  meatSplit: { mode: 'padrao' },
  carbSplit: { mode: 'padrao' },
  breadOpt: { mode: 'padrao' },
  selectedHortifruti: [...DEFAULT_HORTIFRUTI_IDS],
  specificItem: 'carne_vermelha',
  specificDirection: 'pronto_para_cru',
  specificGrams: 500
};

// -------------------------------------------------------------
// INICIALIZAÇÃO DO APP
// -------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  try {
    state = loadState();
    ensureRecoveredPurchases(state);
    syncPurchasesIntoCatalog(state);
    deduplicatePets(state);
    saveState(state);
  } catch (err) {
    console.error('[Maracaju] Erro ao carregar estado inicial:', err);
    state = getInitialState();
    ensureRecoveredPurchases(state);
    syncPurchasesIntoCatalog(state);
    saveState(state);
  }

  const safeInit = (fn, name) => {
    try {
      fn();
    } catch (e) {
      console.warn(`[Maracaju] Falha ao inicializar ${name}:`, e);
    }
  };

  safeInit(initAuthModule, 'initAuthModule');
  safeInit(initServiceWorker, 'initServiceWorker');
  safeInit(initUpdateBanner, 'initUpdateBanner');
  safeInit(updateVersionLabel, 'updateVersionLabel');
  safeInit(initPwaInstallPrompt, 'initPwaInstallPrompt');
  safeInit(initNavigation, 'initNavigation');
  safeInit(initHeaderControls, 'initHeaderControls');
  safeInit(initTasksModule, 'initTasksModule');
  safeInit(initHistoryModule, 'initHistoryModule');
  safeInit(bindChecklistModalEditors, 'bindChecklistModalEditors');
  safeInit(initCarroModule, 'initCarroModule');
  safeInit(initReformasModule, 'initReformasModule');
  safeInit(initSonhosModule, 'initSonhosModule');
  safeInit(initComprasModule, 'initComprasModule');
  safeInit(initShoppingListExport, 'initShoppingListExport');
  safeInit(initMarmitasModule, 'initMarmitasModule');
  safeInit(initShoppingModule, 'initShoppingModule');
  safeInit(initPetsModule, 'initPetsModule');
  safeInit(initQrCodeScanner, 'initQrCodeScanner');
  safeInit(initSettingsModule, 'initSettingsModule');
  safeInit(initCategoryManagement, 'initCategoryManagement');
  safeInit(initModals, 'initModals');
  safeInit(initGlobalEditDelegation, 'initGlobalEditDelegation');
  safeInit(initRotinaMatheusModule, 'initRotinaMatheusModule');

  try {
    populateCategorySelects(state);
    updateCatalogDatalist(state);
    updateRecurrentMarketsDatalist(state);
  } catch (e) {
    console.warn('[Maracaju] Erro ao popular selects/datalists:', e);
  }

  // Sincronização automática em nuvem: qualquer alteração salva localmente dispara auto-sync
  setOnStateSavedListener(() => {
    // Durante o pull, o saveState é só persistência local do que veio da nuvem;
    // disparar outro backup aqui criava um ciclo de sincronização (tela piscando).
    if (isApplyingCloudState) return;
    markPendingCloudPush();
    triggerAutoSyncIfEnabled();
  });

  // Avisa o usuário quando o navegador recusa a gravação (cota cheia), para a
  // alteração não "sumir" com um toast de sucesso na tela.
  let lastSaveErrorToast = 0;
  setOnStateSaveErrorListener(() => {
    const now = Date.now();
    if (now - lastSaveErrorToast < 15000) return;
    lastSaveErrorToast = now;
    showToast('⚠️ Não foi possível salvar no aparelho (armazenamento cheio). Libere espaço ou remova fotos antigas para não perder alterações.', 'error', 8000);
  });

  // Restaura a aba em que o usuário estava antes de uma recarga/atualização.
  // "tarefas" foi arquivada na v2.8: quem tinha essa aba salva precisa cair em
  // "Gastos & Notas" e não numa seção oculta (a barra não teria item ativo).
  try {
    let savedTab = getSavedActiveTab();
    if (savedTab === 'tarefas') savedTab = 'compras';
    if (savedTab && (ACTIVE_TAB_ORDER.includes(savedTab) || savedTab === 'historico' || (savedTab === 'rotina' && state.activeUserId === 'matheus')) && savedTab !== currentTab) {
      applyTabVisibility(savedTab, null, false);
    }
  } catch (e) {}

  // Render inicial ultra-rápido (< 20ms) a partir do cache local
  refreshAllUI();

  // Sincronização em segundo plano não-bloqueante: inicia após pintura da interface
  setTimeout(() => {
    // Se ficou alteração sem enviar da última vez (app fechado, sem sinal,
    // timeout), envia primeiro — o envio já mescla a planilha antes de gravar.
    if (hasPendingCloudPush() && state.settings && state.settings.autoSync !== false) {
      triggerAutoSyncIfEnabled(true);
    } else {
      syncPullFromSheets(true);
    }
  }, 400);
});

// Voltou a internet: reenvia o que ficou pendente
window.addEventListener('online', () => {
  if (hasPendingCloudPush()) triggerAutoSyncIfEnabled(true);
});

// Sincronização instantânea entre abas abertas no mesmo navegador/aparelho
window.addEventListener('storage', (e) => {
  if (!e || e.key !== APP_CONFIG.storageKey || !e.newValue || isApplyingCloudState) return;
  try {
    const incoming = JSON.parse(e.newValue);
    if (incoming && typeof incoming === 'object') {
      const curSubtab = state && state.rotinaMatheus && state.rotinaMatheus.subtab;
      state = loadState();
      if (curSubtab && state.rotinaMatheus) {
        state.rotinaMatheus.subtab = curSubtab;
      }
      if (!isUserBusyInUI()) {
        refreshAllUI();
      }
    }
  } catch (err) {}
});

// Ao retornar ao aplicativo (desbloqueio de tela no celular ou volta de aba) ou foco na janela, puxa a planilha.
// Ao sair/bloquear a tela com alterações pendentes no debounce, dispara o envio imediatamente (keepalive).
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    syncPullFromSheets(true);
  } else if (document.visibilityState === 'hidden') {
    flushPendingCloudPushOnHide();
  }
});
window.addEventListener('pagehide', () => {
  flushPendingCloudPushOnHide();
});
window.addEventListener('focus', () => {
  syncPullFromSheets(true);
});

// Sincronização periódica contínua em segundo plano (a cada 25 segundos se visível)
setInterval(() => {
  if (document.visibilityState === 'visible' && !isSyncPulling && !autoSyncTimeout && !isPushingToCloud) {
    syncPullFromSheets(true);
  }
}, 25000);

// -------------------------------------------------------------
// CONTROLE DE ACESSO EXCLUSIVO (Matheus & Scarlet)
// -------------------------------------------------------------
function initAuthModule() {
  const authGate = document.getElementById('auth-gate');
  const authForm = document.getElementById('form-auth-login');
  const passwordInput = document.getElementById('auth-password-input');
  const selectedUserInput = document.getElementById('auth-selected-user');
  const togglePassBtn = document.getElementById('btn-toggle-auth-password');
  const btnBiometrics = document.getElementById('btn-auth-biometrics');
  const biometricsContainer = document.getElementById('auth-biometrics-container');
  const errorBox = document.getElementById('auth-error-box');
  const errorText = document.getElementById('auth-error-text');
  const btnQuickMatheus = document.getElementById('btn-quick-matheus');
  const btnQuickScarlet = document.getElementById('btn-quick-scarlet');
  const btnLogout = document.getElementById('btn-auth-logout');

  // Verifica se o dispositivo suporta biometria de forma assíncrona segura
  if (biometricsContainer) {
    biometricsContainer.style.display = 'none';
    if (typeof isBiometricsSupported === 'function') {
      isBiometricsSupported().then(supported => {
        if (supported && isBiometricsEnabled()) {
          biometricsContainer.style.display = 'block';
        }
      }).catch(() => {
        biometricsContainer.style.display = 'none';
      });
    }
  }

  function checkSession() {
    const session = getAuthSession();
    if (!session) {
      if (authGate) authGate.style.display = 'flex';
      return false;
    } else {
      if (authGate) authGate.style.display = 'none';
      if (state) {
        state.activeUserId = session.id;
      }
      return true;
    }
  }

  function handleLogin(email, verifiedUser = null) {
    if (errorBox) errorBox.style.display = 'none';

    let user = verifiedUser;
    if (!user) {
      const pass = passwordInput ? passwordInput.value : '';
      const result = loginWithCredentials(email, pass);
      if (!result.success) {
        if (errorBox && errorText) {
          errorText.textContent = result.error;
          errorBox.style.display = 'flex';
          if (passwordInput) passwordInput.focus();
        } else {
          alert(result.error);
        }
        return;
      }
      user = result.user;
    }

    if (authGate) authGate.style.display = 'none';
    if (passwordInput) passwordInput.value = '';
    state.activeUserId = user.id;
    saveState(state);

    playSubtleClick(state.settings.soundEnabled);
    triggerConfetti();
    showToast(`Bem-vindo(a) ao Maracaju, ${user.name}! 🏡✨`, 'success', 3500);
    refreshAllUI();
    syncPullFromSheets(false);
  }

  // Alterna visibilidade da senha
  if (togglePassBtn && passwordInput) {
    togglePassBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePassBtn.textContent = isPassword ? '🙈' : '👁️';
    });
  }

  // Desbloqueio com Biometria do Celular (Face ID / Digital)
  if (btnBiometrics) {
    btnBiometrics.addEventListener('click', async () => {
      try {
        const uId = selectedUserInput ? selectedUserInput.value : 'matheus';
        const ok = await authenticateWithBiometrics(uId);
        if (ok && ok.user) {
          handleLogin(ok.user.email, ok.user);
        } else {
          if (errorBox && errorText) {
            errorText.textContent = 'Não foi possível validar a biometria neste aparelho.';
            errorBox.style.display = 'flex';
          }
        }
      } catch (err) {
        if (errorBox && errorText) {
          errorText.textContent = err.message || 'Falha ao validar biometria.';
          errorBox.style.display = 'flex';
        }
      }
    });
  }

  // Verifica sessão na inicialização e renova/expira conforme autoLockMinutes
  checkSession();

  let _lastTouchAt = 0;
  const markUserActivity = () => {
    const now = Date.now();
    if (now - _lastTouchAt > 15000) {
      _lastTouchAt = now;
      touchAuthSession();
    }
  };
  ['click', 'keydown', 'touchstart'].forEach(evt => {
    document.addEventListener(evt, markUserActivity, { passive: true });
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) checkSession();
  });
  setInterval(() => { checkSession(); }, 60000);

  // Seleção de perfil e suporte a 1 toque quando não há senha
  function selectProfile(uId) {
    if (selectedUserInput) selectedUserInput.value = uId;
    if (btnQuickMatheus) btnQuickMatheus.classList.toggle('active-profile-btn', uId === 'matheus');
    if (btnQuickScarlet) btnQuickScarlet.classList.toggle('active-profile-btn', uId === 'scarlet');
    if (errorBox) errorBox.style.display = 'none';
    if (passwordInput) passwordInput.focus();
  }

  if (btnQuickMatheus) {
    btnQuickMatheus.addEventListener('click', () => {
      if (hasUserCustomPassword('matheus')) {
        selectProfile('matheus');
      } else {
        // Se ainda não configurou senha, entra imediatamente com 1 toque!
        handleLogin('matheus');
      }
    });
  }

  if (btnQuickScarlet) {
    btnQuickScarlet.addEventListener('click', () => {
      if (hasUserCustomPassword('scarlet')) {
        selectProfile('scarlet');
      } else {
        // Se ainda não configurou senha, entra imediatamente com 1 toque!
        handleLogin('scarlet');
      }
    });
  }

  // Submissão do formulário com validação segura de credenciais
  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const uId = selectedUserInput ? selectedUserInput.value : 'matheus';
      // v2.7.12: login pelo id do perfil (o e-mail deixou de ficar exposto no HTML).
      handleLogin(uId);
    });
  }

  // Botão de Sair / Trocar Usuário (na aba Ajustes)
  if (btnLogout) {
    btnLogout.addEventListener('click', () => {
      clearAuthSession();
      if (authGate) authGate.style.display = 'flex';
      if (passwordInput) {
        passwordInput.value = '';
        passwordInput.focus();
      }
      showToast('Sessão encerrada com sucesso.', 'info', 2500);
      refreshAllUI();
    });
  }
}

function refreshAllUI() {
  try {
    renderHeaderStats(state);
    const isMatheus = syncRotinaAccessVisibility(state, currentTab);
    if (!isMatheus && currentTab === 'rotina') {
      switchTab(previousCasaTab || 'compras');
      return;
    }
  } catch (err) {
    console.warn("[Maracaju] Erro em renderHeaderStats:", err);
  }

  try {
    populateCategorySelects(state);
  } catch (err) {
    console.warn("[Maracaju] Erro em populateCategorySelects:", err);
  }

  try {
    if (currentTab === "tarefas") {
      renderTasksTab(state, currentFrequencyFilter, currentRoomFilter);
    } else if (currentTab === "historico") {
      renderHistoryTab(state, currentHistoryDate);
    } else if (currentTab === "carro") {
      renderCarroTab(state, currentCarroCategory, currentCarroStatus);
    } else if (currentTab === "reformas") {
      renderReformasTab(state, currentReformasFilter, currentReformasCategory);
    } else if (currentTab === "sonhos") {
      renderSonhosTab(state, currentSonhosFilter);
    } else if (currentTab === "pets") {
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
    } else if (currentTab === "shopping") {
      renderShoppingTab(state, currentShoppingCategory, currentShoppingStatus, currentShoppingForWhom, currentShoppingSearch, currentShoppingSort);
    } else if (currentTab === "compras" || currentTab === "lista" || currentTab === "gamificacao" || currentTab === "mercado") {
      renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
    } else if (currentTab === "marmitas") {
      renderMarmitasTab(state, currentMarmitasPerson, currentMarmitasPeriod, currentMarmitasScope, currentMarmitasExpandedRaw, currentMarmitasCalcOpts);
    } else if (currentTab === "rotina") {
      renderRotinaMatheusTab(state, getRotinaMatheusCallbacks());
    } else if (currentTab === "ajustes") {
      renderSettingsTab(state, currentCategoryManageModule);
    }

    // Garante que o card e frequência de tarefas sejam preenchidos em background
    if (typeof document !== 'undefined' && document.getElementById('frequency-segmented-bar')) {
      renderTasksTab(state, currentFrequencyFilter, currentRoomFilter);
    }

    // Garante que o conteúdo de marmitas seja pré-renderizado se estiver vazio
    if (typeof document !== 'undefined') {
      const marmitasView = document.getElementById('marmitas-main-view');
      if (marmitasView && !marmitasView.innerHTML.trim()) {
        renderMarmitasTab(state, currentMarmitasPerson, currentMarmitasPeriod, currentMarmitasScope, currentMarmitasExpandedRaw, currentMarmitasCalcOpts);
      }
    }
  } catch (err) {
    console.error("[Maracaju] Erro ao renderizar aba ativa:", currentTab, err);
  }
}

// -------------------------------------------------------------
// PWA SERVICE WORKER & INSTALAÇÃO FACILITADA
// -------------------------------------------------------------
window.forceUpdateApp = async function() {
  try {
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      for (const reg of registrations) {
        await reg.unregister();
      }
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      for (const key of keys) {
        await caches.delete(key);
      }
    }
  } catch (e) {
    console.error('[Maracaju] Erro ao limpar caches:', e);
  } finally {
    window.location.reload();
  }
};

function initServiceWorker() {
  const forceUpdateBtn = document.getElementById('btn-force-update-login');
  if (forceUpdateBtn) {
    forceUpdateBtn.addEventListener('click', () => {
      forceUpdateBtn.textContent = '⏳ Atualizando...';
      window.forceUpdateApp();
    });
  }

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      // ?v= força o navegador a buscar o sw.js novo em vez de usar o cache
      // HTTP de 10 min do GitHub Pages (era o que travava a atualização no celular).
      navigator.serviceWorker.register(`./sw.js?v=${encodeURIComponent(APP_CONFIG.version)}`)
        .then(reg => {
          console.log('[Maracaju] Service Worker ativo:', reg.scope);
          if (reg && typeof reg.update === 'function') {
            reg.update().catch(() => {});
          }
        })
        .catch(err => {
          console.warn('[Maracaju] Falha no Service Worker:', err);
        });
    });

    // Procura versão nova ao voltar para o app e de tempos em tempos. Se achar,
    // o controllerchange mostra o banner "Atualizar agora" (sem recarregar no
    // meio do uso).
    let lastUpdateCheck = 0;
    const checkForUpdate = () => {
      const now = Date.now();
      if (now - lastUpdateCheck < 120000) return;
      lastUpdateCheck = now;
      if (!navigator.serviceWorker.getRegistration) return;
      navigator.serviceWorker.getRegistration()
        .then(reg => { if (reg && reg.update) reg.update().catch(() => {}); })
        .catch(() => {});
    };
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') checkForUpdate();
    });
    setInterval(() => {
      if (document.visibilityState === 'visible') checkForUpdate();
    }, 10 * 60 * 1000);
  }
}

function showUpdateBanner() {
  const banner = document.getElementById('app-update-banner');
  if (banner) banner.style.display = 'flex';
}

function initUpdateBanner() {
  const btn = document.getElementById('btn-apply-update');
  if (btn) {
    btn.addEventListener('click', () => window.location.reload());
  }
  window.addEventListener('maracaju:new-version', showUpdateBanner);
  if (document.documentElement.getAttribute('data-maracaju-new-version') === '1') {
    showUpdateBanner();
  }
}

function updateVersionLabel() {
  const el = document.getElementById('app-version-label');
  if (el) el.textContent = `Maracaju v${APP_CONFIG.version}`;
}

function initPwaInstallPrompt() {
  const btnInstall = document.getElementById('btn-install-app');

  // Detecta se já está rodando como app instalado (standalone)
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  if (isStandalone && btnInstall) {
    btnInstall.style.display = 'none';
    return;
  }

  // Captura o evento nativo do Android / Chromium
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    if (btnInstall) btnInstall.style.display = 'inline-flex';
  });

  if (btnInstall) {
    btnInstall.addEventListener('click', async () => {
      playSubtleClick(state.settings.soundEnabled);

      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          showToast('Instalando Maracaju no seu celular... 🎉', 'success', 3500);
          btnInstall.style.display = 'none';
        }
        deferredInstallPrompt = null;
      } else {
        // No iPhone/Safari ou navegadores que não disparam o evento, abre o guia ilustrado
        openModal('modal-install-guide');
      }
    });
  }
}

// -------------------------------------------------------------
// NAVEGAÇÃO ENTRE ABAS
// -------------------------------------------------------------

function handleActiveCalendarDayChange(detail) {
  console.log('[Maracaju] Transição de dia detectada pelo calendário ativo:', detail);
  if (detail && detail.currentCycle && typeof setBenefitsCycle === 'function') {
    setBenefitsCycle(detail.currentCycle);
  }
  if (typeof renderComprasTab === 'function') {
    renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
  }
}
// ============================================================
// CARROSSEL & NAVEGAÇÃO DE ABAS
// ============================================================
const TAB_ORDER = ['tarefas', 'pets', 'compras', 'shopping', 'carro', 'reformas', 'sonhos', 'ajustes'];
const ACTIVE_TAB_ORDER = ['compras', 'lista', 'marmitas', 'pets', 'shopping', 'carro', 'reformas', 'sonhos', 'ajustes'];

function applyTabVisibility(targetTab, dir = null, animate = true) {
  // Atualiza pílulas da barra de navegação
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(n => {
    n.classList.toggle('active', n.getAttribute('data-tab') === targetTab);
  });

  // No celular a barra rola na horizontal; mantém a aba ativa visível.
  try {
    const nav = document.querySelector('.bottom-nav');
    if (nav && nav.scrollWidth > nav.clientWidth) {
      const activeItem = nav.querySelector('.nav-item.active');
      if (activeItem && typeof activeItem.offsetLeft === 'number') {
        const target = activeItem.offsetLeft - (nav.clientWidth - activeItem.offsetWidth) / 2;
        const left = Math.max(0, target);
        if (typeof nav.scrollTo === 'function') {
          nav.scrollTo({ left, behavior: 'smooth' });
        } else {
          nav.scrollLeft = left;
        }
      }
    }
  } catch (e) {}

  // Atualiza visibilidade com animação direcional de carrossel
  const allTabs = document.querySelectorAll('.tab-content');
  const activeContent = document.getElementById(`tab-${targetTab}`);

  allTabs.forEach(tc => {
    tc.classList.remove('active', 'carousel-slide-right', 'carousel-slide-left');
  });

  if (activeContent) {
    activeContent.classList.add('active');
    if (animate && dir) {
      const animClass = dir === 'right' ? 'carousel-slide-right' : 'carousel-slide-left';
      activeContent.classList.add(animClass);
      setTimeout(() => {
        activeContent.classList.remove(animClass);
      }, 280);
    }
  }

  currentTab = targetTab;
  saveActiveTab(targetTab);
}

function switchTab(targetTab, forceDirection = null) {
  if (!targetTab) return;

  const order = (ACTIVE_TAB_ORDER.includes(targetTab) && ACTIVE_TAB_ORDER.includes(currentTab))
    ? ACTIVE_TAB_ORDER
    : TAB_ORDER;

  const oldIndex = order.indexOf(currentTab);
  const newIndex = order.indexOf(targetTab);

  let dir = forceDirection;
  if (!dir && oldIndex !== -1 && newIndex !== -1) {
    dir = newIndex >= oldIndex ? 'right' : 'left';
  } else if (!dir) {
    dir = 'right';
  }

  applyTabVisibility(targetTab, dir, true);
  refreshAllUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function initTabsSwipeCarousel() {
  const mainEl = document.querySelector('.app-main') || document.body;
  if (!mainEl) return;

  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;

  mainEl.addEventListener('touchstart', (e) => {
    // Ignora se algum modal estiver aberto
    if (document.querySelector('.modal-overlay.active')) return;

    // Ignora se o toque começou dentro de um elemento com scroll horizontal ou formulário
    if (e.target.closest('.chips-scroll, .pets-subnav-pills, .carousel, input, textarea, select, [data-prevent-swipe]')) {
      return;
    }

    const touch = e.changedTouches && e.changedTouches[0];
    if (!touch) return;

    touchStartX = touch.screenX;
    touchStartY = touch.screenY;
    touchStartTime = Date.now();
  }, { passive: true });

  mainEl.addEventListener('touchend', (e) => {
    if (document.querySelector('.modal-overlay.active')) return;
    if (e.target.closest('.chips-scroll, .pets-subnav-pills, .carousel, input, textarea, select, [data-prevent-swipe]')) {
      return;
    }

    const touch = e.changedTouches && e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.screenX - touchStartX;
    const deltaY = touch.screenY - touchStartY;
    const deltaTime = Date.now() - touchStartTime;

    // Regras de swipe horizontal preciso:
    // Distância mínima 50px, predomínio horizontal > 1.3x do vertical, tempo menor que 500ms
    if (Math.abs(deltaX) >= 50 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3 && deltaTime < 500) {
      const order = ACTIVE_TAB_ORDER.includes(currentTab) ? ACTIVE_TAB_ORDER : TAB_ORDER;
      const currentIndex = order.indexOf(currentTab);
      if (currentIndex === -1) return;

      if (deltaX < 0) {
        // Swipe para a esquerda -> avança para a próxima aba
        if (currentIndex < order.length - 1) {
          const nextTab = order[currentIndex + 1];
          playSubtleClick(state.settings.soundEnabled);
          switchTab(nextTab, 'right');
        }
      } else {
        // Swipe para a direita -> volta para a aba anterior
        if (currentIndex > 0) {
          const prevTab = order[currentIndex - 1];
          playSubtleClick(state.settings.soundEnabled);
          switchTab(prevTab, 'left');
        }
      }
    }
  }, { passive: true });
}

function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const targetTab = item.getAttribute('data-tab');
      if (!targetTab || targetTab === currentTab) return;

      playSubtleClick(state.settings.soundEnabled);
      switchTab(targetTab);
    });
  });

  initTabsSwipeCarousel();
}

// -------------------------------------------------------------
// CONCILIAÇÃO INTELIGENTE DE ITENS DA LISTA COM A COMPRA FEITA
// -------------------------------------------------------------
// Preenche e abre o modal de conciliação. Fica no escopo do módulo porque é
// usado tanto pelo lançamento manual quanto pela confirmação da NFC-e
// (initQrCodeScanner), que são funções diferentes.
function escapeHtmlText(value) {
  return String(value === undefined || value === null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function showMatchedShoppingItemsModal(matches) {
  if (!Array.isArray(matches) || matches.length === 0) return false;

  const listContainer = document.getElementById('match-shopping-items-list');
  if (!listContainer) return false;

  listContainer.innerHTML = matches.map((m) => `
    <label style="display: flex; align-items: center; gap: 0.65rem; background: rgba(22, 163, 74, 0.06); border: 1px solid rgba(22, 163, 74, 0.25); border-radius: var(--radius-md); padding: 0.6rem 0.75rem; cursor: pointer;">
      <input type="checkbox" class="match-item-checkbox" data-match-id="${escapeHtmlText(m.shoppingItem.id)}" checked style="width: 1.15rem; height: 1.15rem; accent-color: #16a34a; cursor: pointer;" />
      <div style="flex: 1; min-width: 0;">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <strong style="font-size: 0.88rem; color: var(--text-primary);">${escapeHtmlText(m.shoppingItem.name || m.shoppingItem.title)}</strong>
          ${m.shoppingItem.quantity ? `<span class="badge" style="font-size: 0.7rem; background: rgba(0,0,0,0.06);">${escapeHtmlText(m.shoppingItem.quantity)}</span>` : ''}
        </div>
        <div style="font-size: 0.73rem; color: #15803d; margin-top: 0.15rem;">
          🧾 Identificado na compra: <em>${escapeHtmlText(m.matchedWith)}</em>
        </div>
      </div>
    </label>
  `).join('');

  // Pequeno atraso para o history.back() do modal anterior terminar antes de
  // empilhar o próximo (senão o popstate fecharia o modal recém-aberto).
  setTimeout(() => {
    openModal('modal-match-shopping-items');
  }, 250);
  return true;
}

// -------------------------------------------------------------
// CONTROLES DO CABEÇALHO (Perfil: Matheus / Scarlet)
// -------------------------------------------------------------
let previousCasaTab = 'compras';

function getRotinaMatheusCallbacks() {
  return {
    onSaveState: () => {
      saveState(state);
      triggerAutoSyncIfEnabled();
    },
    onAddWishlistItem: (itemData) => {
      addShoppingWishlistItem(state, itemData, 'matheus');
      saveState(state);
      triggerAutoSyncIfEnabled();
    },
    onToast: (msg, type = 'info') => {
      showToast(msg, type, 2400);
    },
    onOcrImage: async (imgSource, onStatus) => {
      try {
        return await recognizeWithTesseract(imgSource, onStatus, 'rótulo do produto');
      } catch (e) {
        console.warn('[Rotina OCR] Falha ao ler rótulo:', e.message);
        return '';
      }
    }
  };
}

function initRotinaMatheusModule() {
  const rmInit = ensureRotinaMatheusState(state);
  rmInit.subtab = 'hoje';
  const headerBtn = document.getElementById('btn-header-rotina-matheus');
  if (headerBtn) {
    headerBtn.addEventListener('click', () => {
      playSubtleClick(state.settings.soundEnabled);
      if (currentTab === 'rotina') {
        switchTab(previousCasaTab || 'compras');
      } else {
        if (currentTab && currentTab !== 'rotina') previousCasaTab = currentTab;
        // Sempre abre o Meu Espaço na aba "✅ Hoje" (cuidados do dia)
        const rm = ensureRotinaMatheusState(state);
        rm.subtab = 'hoje';
        switchTab('rotina');
      }
    });
  }

  const backBtn = document.getElementById('btn-rotina-back-casa');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      playSubtleClick(state.settings.soundEnabled);
      switchTab(previousCasaTab || 'compras');
    });
  }

  const subnav = document.getElementById('rotina-subnav-pills');
  if (subnav) {
    subnav.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rotina-subtab]');
      if (!btn) return;
      playSubtleClick(state.settings.soundEnabled);
      const rm = ensureRotinaMatheusState(state);
      rm.subtab = btn.getAttribute('data-rotina-subtab') || 'hoje';
      // Troca de sub-aba é apenas navegação visual: não grava subtab no backup da nuvem
      renderRotinaMatheusTab(state, getRotinaMatheusCallbacks());
    });
  }
}

function initHeaderControls() {
  const userBtn = document.getElementById('active-user-btn');
  if (userBtn) {
    userBtn.addEventListener('click', () => {
      state.activeUserId = (state.activeUserId === 'matheus') ? 'scarlet' : 'matheus';
      saveState(state);
      playSubtleClick(state.settings.soundEnabled);

      const activeName = (state.activeUserId === 'scarlet' || state.activeUserId === 'esposa') ? state.users.user2.name : state.users.user1.name;
      showToast(`Perfil ativo: ${activeName}`, 'info', 1800);
      refreshAllUI();
    });
  }
}

// -------------------------------------------------------------
// MÓDULO DE TAREFAS (DIÁRIAS, SEMANAIS, MENSAIS, ANUAIS)
// -------------------------------------------------------------

  // -----------------------------------------------------------
  // CONTROLLER REUTILIZÁVEL: DIVISÃO DE PAGAMENTO (SPLIT PAYMENT)
  // Permite pagar uma nota com 2 formas (ex: R$ 80 VA + R$ 20 Crédito)
  // -----------------------------------------------------------
  function setupSplitPaymentController({
    toggleEl,
    singleContainerEl,
    splitContainerEl,
    getTotalFn,
    method1El,
    amount1El,
    method2El,
    amount2El,
    statusEl
  }) {
    if (!toggleEl || !splitContainerEl) return null;

    function formatAmount(val) {
      return formatCurrency(Math.round(val * 100) / 100);
    }

    function updateStatusAndAutoCalculate(fromInput) {
      const total = getTotalFn ? getTotalFn() : 0;
      const a1Raw = amount1El ? amount1El.value.trim() : '';
      const a2Raw = amount2El ? amount2El.value.trim() : '';
      let a1 = parseCurrency(a1Raw || 0);
      let a2 = parseCurrency(a2Raw || 0);

      if (fromInput === '1' && total > 0) {
        if (a1Raw !== '' && a1 <= total) {
          a2 = Math.max(0, Math.round((total - a1) * 100) / 100);
          if (amount2El) amount2El.value = a2 > 0 ? formatAmount(a2) : '';
        }
      } else if (fromInput === '2' && total > 0) {
        if (a2Raw !== '' && a2 <= total) {
          a1 = Math.max(0, Math.round((total - a2) * 100) / 100);
          if (amount1El) amount1El.value = a1 > 0 ? formatAmount(a1) : '';
        }
      }

      if (!statusEl) return;

      if (total <= 0) {
        statusEl.innerHTML = '<span style="color: var(--text-muted);">Defina o valor total da compra primeiro.</span>';
        return;
      }

      const sum = Math.round((a1 + a2) * 100) / 100;
      const diff = Math.round((total - sum) * 100) / 100;

      if (a1 <= 0 && a2 <= 0) {
        statusEl.innerHTML = `<span style="color: var(--text-muted);">Digite o valor da 1ª forma para calcular o restante automaticamente (Total: ${formatCurrencyWithSymbol(total)}).</span>`;
      } else if (Math.abs(diff) < 0.01 && a1 > 0 && a2 > 0) {
        const m1Label = (method1El?.value || 'Forma 1').toUpperCase();
        const m2Label = (method2El?.value || 'Forma 2').toUpperCase();
        statusEl.innerHTML = `<span style="color: #15803d; font-weight: 700;">✅ Total distribuído: ${m1Label} ${formatCurrencyWithSymbol(a1)} + ${m2Label} ${formatCurrencyWithSymbol(a2)} = ${formatCurrencyWithSymbol(total)}</span>`;
      } else if (diff > 0) {
        statusEl.innerHTML = `<span style="color: #b45309; font-weight: 600;">⚠️ Falta distribuir: ${formatCurrencyWithSymbol(diff)} do total (${formatCurrencyWithSymbol(total)})</span>`;
      } else {
        statusEl.innerHTML = `<span style="color: #b91c1c; font-weight: 600;">⚠️ Soma ultrapassa o total em ${formatCurrencyWithSymbol(Math.abs(diff))}</span>`;
      }
    }

    toggleEl.addEventListener('change', () => {
      const isSplit = toggleEl.checked;
      splitContainerEl.style.display = isSplit ? 'block' : 'none';
      if (singleContainerEl) singleContainerEl.style.display = isSplit ? 'none' : 'block';
      if (isSplit) {
        const total = getTotalFn ? getTotalFn() : 0;
        if (total > 0 && (!amount1El?.value || parseCurrency(amount1El.value) <= 0)) {
          setTimeout(() => { if (amount1El) amount1El.focus(); }, 100);
        }
        updateStatusAndAutoCalculate('1');
      }
    });

    if (amount1El) {
      amount1El.addEventListener('input', () => updateStatusAndAutoCalculate('1'));
      amount1El.addEventListener('change', () => {
        const v = parseCurrency(amount1El.value);
        if (v > 0) amount1El.value = formatAmount(v);
        updateStatusAndAutoCalculate('1');
      });
    }

    if (amount2El) {
      amount2El.addEventListener('input', () => updateStatusAndAutoCalculate('2'));
      amount2El.addEventListener('change', () => {
        const v = parseCurrency(amount2El.value);
        if (v > 0) amount2El.value = formatAmount(v);
        updateStatusAndAutoCalculate('2');
      });
    }

    if (method1El) {
      method1El.addEventListener('change', () => {
        if (method2El && method2El.value === method1El.value) {
          const alt = ['credito', 'va', 'vr', 'pix', 'debito', 'dinheiro'].find(m => m !== method1El.value);
          if (alt) method2El.value = alt;
        }
        updateStatusAndAutoCalculate();
      });
    }

    if (method2El) {
      method2El.addEventListener('change', () => {
        if (method1El && method1El.value === method2El.value) {
          const alt = ['va', 'credito', 'vr', 'pix', 'debito', 'dinheiro'].find(m => m !== method2El.value);
          if (alt) method1El.value = alt;
        }
        updateStatusAndAutoCalculate();
      });
    }

    function reset() {
      toggleEl.checked = false;
      splitContainerEl.style.display = 'none';
      if (singleContainerEl) singleContainerEl.style.display = '';
      if (amount1El) amount1El.value = '';
      if (amount2El) amount2El.value = '';
      if (method1El) method1El.value = 'va';
      if (method2El) method2El.value = 'credito';
      if (statusEl) statusEl.textContent = 'Digite o valor da 1ª forma para calcular o restante automaticamente.';
    }

    function setValues(splitPayment, total) {
      if (splitPayment && splitPayment.enabled) {
        toggleEl.checked = true;
        splitContainerEl.style.display = 'block';
        if (singleContainerEl) singleContainerEl.style.display = 'none';
        if (method1El) method1El.value = splitPayment.method1 || 'va';
        if (amount1El) amount1El.value = splitPayment.amount1 ? formatAmount(splitPayment.amount1) : '';
        if (method2El) method2El.value = splitPayment.method2 || 'credito';
        if (amount2El) amount2El.value = splitPayment.amount2 ? formatAmount(splitPayment.amount2) : '';
        updateStatusAndAutoCalculate();
      } else {
        reset();
      }
    }

    function getSplitData(total) {
      if (!toggleEl.checked) {
        return { enabled: false };
      }
      const tot = total !== undefined ? total : (getTotalFn ? getTotalFn() : 0);
      const m1 = (method1El?.value || 'va').toLowerCase();
      const m2 = (method2El?.value || 'credito').toLowerCase();
      const a1 = parseCurrency(amount1El?.value || 0);
      const a2 = parseCurrency(amount2El?.value || 0);

      if (a1 <= 0 || a2 <= 0) {
        return { error: 'Preencha os valores para as duas formas de pagamento.' };
      }
      const sum = Math.round((a1 + a2) * 100) / 100;
      if (Math.abs(sum - tot) > 0.05) {
        return { error: `A soma das duas formas (${formatCurrencyWithSymbol(sum)}) não confere com o total (${formatCurrencyWithSymbol(tot)}).` };
      }
      const adjustedA2 = Math.round((tot - a1) * 100) / 100;

      return {
        enabled: true,
        splitPayment: {
          enabled: true,
          method1: m1,
          amount1: a1,
          method2: m2,
          amount2: adjustedA2
        },
        payments: [
          { method: m1, amount: a1 },
          { method: m2, amount: adjustedA2 }
        ],
        primaryMethod: m1
      };
    }

    return {
      reset,
      setValues,
      getSplitData,
      isSplitActive: () => toggleEl.checked,
      updateOnTotalChange: () => {
        if (toggleEl.checked) {
          updateStatusAndAutoCalculate('1');
        }
      }
    };
  }

  // -----------------------------------------------------------
  // LANÇAR COMPRA DE MERCADO MANUALMENTE (SEM NOTA)
  // -----------------------------------------------------------
  const modalManualPurchase = document.getElementById('modal-add-manual-purchase');
  const formManualPurchase = document.getElementById('form-add-manual-purchase');
  const btnAddManualItem = document.getElementById('btn-add-manual-item-row');
  const manualItemsContainer = document.getElementById('manual-purchase-items-container');
  const manualCameraInput = document.getElementById('manual-purchase-camera');
  const manualGalleryInput = document.getElementById('manual-purchase-gallery');
  const manualPhotosPreview = document.getElementById('manual-purchase-photos-preview');

  const manualSplitCtrl = setupSplitPaymentController({
    toggleEl: document.getElementById('manual-purchase-split-toggle'),
    singleContainerEl: document.getElementById('manual-purchase-single-pay-container'),
    splitContainerEl: document.getElementById('manual-purchase-split-container'),
    getTotalFn: () => parseCurrency(document.getElementById('manual-purchase-total')?.value || 0),
    method1El: document.getElementById('manual-purchase-split-method-1'),
    amount1El: document.getElementById('manual-purchase-split-amount-1'),
    method2El: document.getElementById('manual-purchase-split-method-2'),
    amount2El: document.getElementById('manual-purchase-split-amount-2'),
    statusEl: document.getElementById('manual-purchase-split-status')
  });

  function renderManualPhotosPreview() {
    if (!manualPhotosPreview) return;
    manualPhotosPreview.innerHTML = currentManualPurchasePhotos.map((src, idx) => `
      <div class="carro-thumb-wrapper" style="width: 58px; height: 58px;">
        <img src="${src}" alt="Comprovante" class="carro-thumb-img" />
        <button type="button" class="carro-thumb-delete" data-del-manual-photo="${idx}">✕</button>
      </div>
    `).join('');
  }

  if (manualPhotosPreview) {
    manualPhotosPreview.addEventListener('click', (e) => {
      const delBtn = e.target.closest('[data-del-manual-photo]');
      if (delBtn) {
        const idx = Number(delBtn.getAttribute('data-del-manual-photo'));
        currentManualPurchasePhotos.splice(idx, 1);
        renderManualPhotosPreview();
      }
    });
  }

  async function handleManualPhotoFile(file) {
    if (!file) return;
    try {
      showToast('Processando foto da compra...', 'info', 1500);
      const compressed = await compressImageFile(file, 900, 0.75);
      currentManualPurchasePhotos.push(compressed);
      renderManualPhotosPreview();
      showToast('Foto anexada!', 'success', 1800);
    } catch (err) {
      showToast('Erro ao processar foto: ' + err.message, 'error');
    }
  }

  if (manualCameraInput) {
    manualCameraInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleManualPhotoFile(file);
      manualCameraInput.value = '';
    });
  }

  if (manualGalleryInput) {
    manualGalleryInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) handleManualPhotoFile(file);
      manualGalleryInput.value = '';
    });
  }

  // Adicionar linha de item dinâmica
  function addManualItemRow(name = '', qty = '1', price = '') {
    if (!manualItemsContainer) return;
    const rowId = 'manual-item-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6);
    const rowEl = document.createElement('div');
    rowEl.className = 'manual-item-row';
    rowEl.id = rowId;
    rowEl.style.cssText = 'display: grid; grid-template-columns: 2fr 1fr 1fr auto; gap: 0.4rem; align-items: center; background: var(--bg-card); padding: 0.4rem; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle);';
    rowEl.innerHTML = `
      <input type="text" class="form-control manual-item-name" placeholder="Nome do Produto" list="catalog-suggestions-list" value="${name}" style="padding: 0.3rem 0.5rem; font-size: 0.8rem;" required />
      <input type="text" class="form-control manual-item-qty" placeholder="Qtd" value="${qty}" style="padding: 0.3rem 0.5rem; font-size: 0.8rem;" />
      <input type="text" inputmode="decimal" class="form-control manual-item-price" placeholder="R$ Unit" value="${price}" style="padding: 0.3rem 0.5rem; font-size: 0.8rem;" />
      <button type="button" class="btn btn-icon btn-xs btn-remove-item-row" style="color: var(--danger); font-size: 0.85rem;" title="Remover item">✕</button>
    `;
    rowEl.querySelector('.btn-remove-item-row').addEventListener('click', () => {
      rowEl.remove();
      recalcManualTotal();
    });

    const priceInput = rowEl.querySelector('.manual-item-price');
    if (priceInput) {
      priceInput.addEventListener('input', recalcManualTotal);
    }
    const qtyInput = rowEl.querySelector('.manual-item-qty');
    if (qtyInput) {
      qtyInput.addEventListener('input', recalcManualTotal);
    }

    manualItemsContainer.appendChild(rowEl);
  }

  function recalcManualTotal() {
    const totalInput = document.getElementById('manual-purchase-total');
    if (!totalInput || !manualItemsContainer) return;
    const rows = manualItemsContainer.querySelectorAll('.manual-item-row');
    if (rows.length === 0) return;

    let sum = 0;
    rows.forEach(r => {
      const pInput = r.querySelector('.manual-item-price');
      const qInput = r.querySelector('.manual-item-qty');
      const p = parseCurrency(pInput ? pInput.value : 0);
      const qParsed = parseQuantity(qInput ? qInput.value : 1);
      sum += (p * qParsed.count);
    });

    if (sum > 0) {
      totalInput.value = formatCurrency(Math.round(sum * 100) / 100);
    }
    if (manualSplitCtrl) {
      manualSplitCtrl.updateOnTotalChange();
    }
  }

  const manualTotalInput = document.getElementById('manual-purchase-total');
  if (manualTotalInput) {
    manualTotalInput.addEventListener('input', () => manualSplitCtrl?.updateOnTotalChange());
    manualTotalInput.addEventListener('change', () => manualSplitCtrl?.updateOnTotalChange());
  }

  if (btnAddManualItem) {
    btnAddManualItem.addEventListener('click', () => addManualItemRow());
  }

  // Prepara formulário ao abrir modal
  document.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-modal="modal-add-manual-purchase"]');
    if (openBtn) {
      currentManualPurchasePhotos = [];
      if (manualPhotosPreview) manualPhotosPreview.innerHTML = '';
      if (manualItemsContainer) manualItemsContainer.innerHTML = '';
      if (formManualPurchase) formManualPurchase.reset();
      if (manualSplitCtrl) manualSplitCtrl.reset();

      const dateInput = document.getElementById('manual-purchase-date');
      if (dateInput) {
        dateInput.value = getLocalDateString();
      }
      let paySelect = document.getElementById('manual-purchase-payment-method');
      if (!paySelect) {
        const notesGroup = document.getElementById('manual-purchase-notes')?.closest('.form-group');
        if (notesGroup) {
          const payGroup = document.createElement('div');
          payGroup.className = 'form-group';
          payGroup.id = 'manual-purchase-payment-group';
          payGroup.innerHTML = `
            <label class="form-label">Forma de Pagamento</label>
            <select id="manual-purchase-payment-method" class="form-control" style="font-weight: 700;">
                  <option value="va">VA</option>
                  <option value="vr">VR</option>
                  <option value="pix">PIX</option>
                  <option value="credito">CREDITO</option>
                  <option value="debito">DEBITO</option>
                  <option value="dinheiro">DINHEIRO</option>
                </select>
          `;
          notesGroup.parentNode.insertBefore(payGroup, notesGroup);
          paySelect = document.getElementById('manual-purchase-payment-method');
        }
      }
      if (paySelect) {
        paySelect.value = 'va';
      }
      updateRecurrentMarketsDatalist(state);
      setTimeout(() => {
        const marketInput = document.getElementById('manual-purchase-market');
        if (marketInput) marketInput.focus();
      }, 100);
    }
  });

  // Salvar compra manual
  if (formManualPurchase) {

  // -----------------------------------------------------------
  // CONCILIAÇÃO INTELIGENTE DE ITENS DA LISTA COM A COMPRA FEITA
  // -----------------------------------------------------------
  function checkAndPromptMatchedShoppingItems(purchase) {
    if (!purchase) return false;
    const matches = findMatchingShoppingItems(state, purchase);
    return showMatchedShoppingItemsModal(matches);
  }

  const btnMatchBought = document.getElementById('btn-match-mark-bought');
  const btnMatchDelete = document.getElementById('btn-match-delete-items');

  if (btnMatchBought) {
    btnMatchBought.addEventListener('click', () => {
      const checkedBoxes = document.querySelectorAll('#match-shopping-items-list .match-item-checkbox:checked');
      const ids = Array.from(checkedBoxes).map(cb => cb.getAttribute('data-match-id')).filter(Boolean);
      if (ids.length === 0) {
        showToast('Nenhum item selecionado.', 'info');
        closeModal('modal-match-shopping-items');
        return;
      }
      const count = markShoppingItemsAsBought(state, ids, state.activeUserId || 'matheus');
      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-match-shopping-items');
      showToast(`✅ ${count} ${count === 1 ? 'item marcado' : 'itens marcados'} como comprado(s) na lista!`, 'success');
      playTaskCompleteSound(state?.settings?.soundEnabled);
      refreshAllUI();
    });
  }

  if (btnMatchDelete) {
    btnMatchDelete.addEventListener('click', () => {
      const checkedBoxes = document.querySelectorAll('#match-shopping-items-list .match-item-checkbox:checked');
      const ids = Array.from(checkedBoxes).map(cb => cb.getAttribute('data-match-id')).filter(Boolean);
      if (ids.length === 0) {
        showToast('Nenhum item selecionado.', 'info');
        closeModal('modal-match-shopping-items');
        return;
      }
      const count = removeShoppingItemsFromList(state, ids);
      ids.forEach(id => markDeleted(state, 'compras', id));
      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-match-shopping-items');
      showToast(`🗑️ ${count} ${count === 1 ? 'item removido' : 'itens removidos'} da lista de mercado!`, 'info');
      refreshAllUI();
    });
  }

    formManualPurchase.addEventListener('submit', (e) => {
      e.preventDefault();
      const marketName = (document.getElementById('manual-purchase-market')?.value || 'Supermercado').trim();
      const date = document.getElementById('manual-purchase-date')?.value || getLocalDateString();
      const totalRaw = document.getElementById('manual-purchase-total')?.value || '0';
      const notes = (document.getElementById('manual-purchase-notes')?.value || '').trim();
      const total = parseCurrency(totalRaw);
      const paymentMethod = document.getElementById('manual-purchase-payment-method')?.value || 'va';

      if (total <= 0) {
        showToast('Informe o valor total da compra.', 'warning');
        return;
      }

      const splitResult = manualSplitCtrl ? manualSplitCtrl.getSplitData(total) : { enabled: false };
      if (splitResult.error) {
        showToast(splitResult.error, 'warning', 4000);
        return;
      }

      // Extrai itens adicionados
      const items = [];
      if (manualItemsContainer) {
        const rows = manualItemsContainer.querySelectorAll('.manual-item-row');
        rows.forEach(r => {
          const nInput = r.querySelector('.manual-item-name');
          const qInput = r.querySelector('.manual-item-qty');
          const pInput = r.querySelector('.manual-item-price');
          const name = nInput ? nInput.value.trim() : '';
          if (name) {
            const qParsed = parseQuantity(qInput ? qInput.value : '1');
            const uPrice = parseCurrency(pInput ? pInput.value : 0);
            items.push({
              rawName: name,
              alias: name,
              qty: qParsed.count,
              unit: qParsed.unit || 'un',
              unitPrice: uPrice,
              totalPrice: Math.round(uPrice * qParsed.count * 100) / 100
            });
          }
        });
      }

      const purchase = addMarketPurchase(state, {
        marketName,
        date,
        total,
        paymentMethod: splitResult.enabled ? splitResult.primaryMethod : paymentMethod,
        splitPayment: splitResult.enabled ? splitResult.splitPayment : null,
        payments: splitResult.enabled ? splitResult.payments : null,
        notes: notes || (items.length > 0 ? `${items.length} itens registrados manualmente` : 'Lançamento manual'),
        items,
        photos: [...currentManualPurchasePhotos]
      });

      if (items.length > 0) {
        registerInvoiceInCatalog(state, {
          marketName,
          date,
          items
        });
      }

      saveState(state);
      triggerAutoSyncIfEnabled();
      updateRecurrentMarketsDatalist(state);
      updateCatalogDatalist(state);

      currentComprasView = 'notas';
      refreshAllUI();
      closeModal('modal-add-manual-purchase');

      playTaskCompleteSound(state.settings.soundEnabled);
      showToast(`🎉 Compra no ${marketName} (${formatCurrencyWithSymbol(total)}) registrada com sucesso!`, 'success', 3500);
      checkAndPromptMatchedShoppingItems(purchase);
    });
  }


function initTasksModule() {
  // Gerenciamento dos Seletores de Dias da Semana (Nova Tarefa e Editar Tarefa)
  function updateWeekdaysUI(containerId, labelId, activeDays = []) {
    const container = document.getElementById(containerId);
    const label = document.getElementById(labelId);
    if (!container) return;

    const buttons = container.querySelectorAll('.btn-weekday');
    buttons.forEach(btn => {
      const day = Number(btn.getAttribute('data-day'));
      btn.classList.toggle('active', activeDays.includes(day));
    });

    if (label) {
      label.textContent = formatTaskWeekDays(activeDays);
    }
  }

  function getSelectedWeekdays(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return [];
    const activeButtons = container.querySelectorAll('.btn-weekday.active');
    const days = Array.from(activeButtons).map(b => Number(b.getAttribute('data-day'))).sort((a, b) => a - b);
    return days;
  }

  // Alternância de botões de dias individuais
  document.addEventListener('click', (e) => {
    const dayBtn = e.target.closest('.btn-weekday');
    if (dayBtn) {
      dayBtn.classList.toggle('active');
      const isEdit = dayBtn.closest('#task-edit-weekdays-group');
      const containerId = isEdit ? 'task-edit-weekdays-buttons' : 'task-weekdays-buttons';
      const labelId = isEdit ? 'task-edit-weekdays-label' : 'task-weekdays-label';
      const selected = getSelectedWeekdays(containerId);
      const label = document.getElementById(labelId);
      if (label) label.textContent = formatTaskWeekDays(selected);
      playSubtleClick(state.settings.soundEnabled);
      return;
    }

    const presetBtn = e.target.closest('.btn-weekday-preset');
    if (presetBtn) {
      const target = presetBtn.getAttribute('data-target'); // 'add' or 'edit'
      const preset = presetBtn.getAttribute('data-preset');
      const containerId = target === 'edit' ? 'task-edit-weekdays-buttons' : 'task-weekdays-buttons';
      const labelId = target === 'edit' ? 'task-edit-weekdays-label' : 'task-weekdays-label';

      let days = [];
      if (preset === 'all') days = [0, 1, 2, 3, 4, 5, 6];
      else if (preset === 'trash') days = [2, 4, 6]; // Terça, Quinta, Sábado (Coleta de Lixo)
      else if (preset === 'weekdays') days = [1, 2, 3, 4, 5]; // Segunda a Sexta
      else if (preset === 'weekend') days = [0, 6]; // Sábado e Domingo

      updateWeekdaysUI(containerId, labelId, days);
      playSubtleClick(state.settings.soundEnabled);
      return;
    }
  });

  // Mostrar/ocultar seletor de dias conforme periodicidade
  const addFreqSelect = document.getElementById('task-input-frequency');
  const addWeekdaysGroup = document.getElementById('task-weekdays-group');
  if (addFreqSelect && addWeekdaysGroup) {
    addFreqSelect.addEventListener('change', () => {
      addWeekdaysGroup.style.display = addFreqSelect.value === 'diaria' ? 'block' : 'none';
    });
  }

  const editFreqSelect = document.getElementById('task-edit-frequency');
  const editWeekdaysGroup = document.getElementById('task-edit-weekdays-group');
  if (editFreqSelect && editWeekdaysGroup) {
    editFreqSelect.addEventListener('change', () => {
      editWeekdaysGroup.style.display = editFreqSelect.value === 'diaria' ? 'block' : 'none';
    });
  }

  // Prepara modal de nova tarefa
  document.addEventListener('click', (e) => {
    const openAddBtn = e.target.closest('[data-open-modal="modal-add-task"]');
    if (openAddBtn) {
      updateWeekdaysUI('task-weekdays-buttons', 'task-weekdays-label', []);
      if (addWeekdaysGroup && addFreqSelect) {
        addWeekdaysGroup.style.display = addFreqSelect.value === 'diaria' ? 'block' : 'none';
      }
    }
  });
  // Controle de Frequência (Diárias, Semanais, Mensais, Anuais)
  const freqBar = document.getElementById('frequency-segmented-bar');
  if (freqBar) {
    freqBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.freq-btn');
      if (!btn) return;
      const freq = btn.getAttribute('data-frequency');
      if (freq) {
        currentFrequencyFilter = freq;
        playSubtleClick(state.settings.soundEnabled);
        renderTasksTab(state, currentFrequencyFilter, currentRoomFilter);
      }
    });
  }

  // Filtro de Cômodos / Categorias (Chips)
  const chipsContainer = document.getElementById('room-chips-container');
  if (chipsContainer) {
    chipsContainer.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-open-category-modal]');
      if (addBtn) {
        const mod = addBtn.getAttribute('data-open-category-modal') || 'tarefas';
        openCategoryEditorModal(mod);
        return;
      }
      const chip = e.target.closest('[data-room]');
      if (!chip) return;
      currentRoomFilter = chip.getAttribute('data-room') || 'tudo';
      playSubtleClick(state.settings.soundEnabled);
      renderTasksTab(state, currentFrequencyFilter, currentRoomFilter);
    });
  }

  // Interação na Lista de Tarefas (Checkbox, Quem Fez, Deletar)
  const taskListEl = document.getElementById('tasks-list');
  if (taskListEl) {
    taskListEl.addEventListener('change', (e) => {
      if (e.target.classList.contains('task-checkbox')) {
        const taskId = e.target.getAttribute('data-id');
        const todayStr = getLocalDateString();
        const res = toggleTaskDone(state, taskId, todayStr);

        if (res && res.status === 'completed') {
          playTaskCompleteSound(state.settings.soundEnabled);
          showToast(`Tarefa concluída por ${res.doneBy}! ✓`, 'success');
        } else if (res && res.status === 'uncompleted') {
          playSubtleClick(state.settings.soundEnabled);
          showToast('Tarefa desmarcada', 'info');
        }

        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId === petId) { renderPetFolderModal(state, petId, currentActivePetFolderTab); }
        refreshAllUI();
      }
    });

    taskListEl.addEventListener('click', (e) => {
      const changeBtn = e.target.closest('[data-change-assignee]');
      if (changeBtn) {
        const taskId = changeBtn.getAttribute('data-change-assignee');
        const task = state.tasks.find(t => t.id === taskId);
        if (task) {
          if (task.assignedTo === 'ambos') task.assignedTo = 'matheus';
          else if (task.assignedTo === 'matheus') task.assignedTo = 'scarlet';
          else task.assignedTo = 'ambos';

          saveState(state);
          playSubtleClick(state.settings.soundEnabled);
          renderTasksTab(state, currentFrequencyFilter, currentRoomFilter);
        }
        return;
      }

      const editBtn = e.target.closest('[data-edit-task]');
      if (editBtn) {
        const taskId = editBtn.getAttribute('data-edit-task');
        const task = state.tasks.find(t => t.id === taskId);
        if (task) {
          populateCategorySelects(state);
          document.getElementById('task-edit-id').value = task.id;
          document.getElementById('task-edit-title').value = task.title;
          document.getElementById('task-edit-frequency').value = task.frequency || 'diaria';
          document.getElementById('task-edit-room').value = task.room || 'cozinha';
          document.getElementById('task-edit-effort').value = task.effort || 'media';
          document.getElementById('task-edit-assignee').value = task.assignedTo || 'ambos';
          document.getElementById('task-edit-notes').value = task.notes || '';
          if (editWeekdaysGroup) {
            editWeekdaysGroup.style.display = (task.frequency === 'diaria' || !task.frequency) ? 'block' : 'none';
          }
          updateWeekdaysUI('task-edit-weekdays-buttons', 'task-edit-weekdays-label', task.weekDays || []);
          openModal('modal-edit-task');
        }
        return;
      }

      const deleteBtn = e.target.closest('[data-delete-task]');
      if (deleteBtn) {
        const taskId = deleteBtn.getAttribute('data-delete-task');
        if (confirm('Deseja excluir esta tarefa permanentemente?')) {
          markDeleted(state, 'tasks', taskId);
          deleteTask(state, taskId);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Tarefa excluída', 'info');
          refreshAllUI();
        }
      }
    });
  }

  // Formulário de Nova Tarefa
  const addTaskForm = document.getElementById('form-add-task');
  if (addTaskForm) {
    addTaskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('task-input-title').value;
      const frequency = document.getElementById('task-input-frequency').value || 'diaria';
      const room = document.getElementById('task-input-room').value;
      const effort = document.getElementById('task-input-effort').value;
      const assignedTo = document.getElementById('task-input-assignee').value;
      const notes = document.getElementById('task-input-notes').value;

      if (!title.trim()) return;

      const weekDays = frequency === 'diaria' ? getSelectedWeekdays('task-weekdays-buttons') : [];
      addTask(state, { title, frequency, room, effort, assignedTo, notes, weekDays });
      saveState(state);
      triggerAutoSyncIfEnabled();

      closeModal('modal-add-task');
      addTaskForm.reset();
      showToast('Nova tarefa adicionada com sucesso!', 'success');
      currentFrequencyFilter = frequency;
      refreshAllUI();
    });
  }

  // Formulário de Edição de Tarefa
  const formEditTask = document.getElementById('form-edit-task');
  if (formEditTask) {
    formEditTask.addEventListener('submit', (e) => {
      e.preventDefault();
      const taskId = document.getElementById('task-edit-id').value;
      const title = document.getElementById('task-edit-title').value;
      const frequency = document.getElementById('task-edit-frequency').value;
      const room = document.getElementById('task-edit-room').value;
      const effort = document.getElementById('task-edit-effort').value;
      const assignedTo = document.getElementById('task-edit-assignee').value;
      const notes = document.getElementById('task-edit-notes').value;

      if (!title.trim() || !taskId) return;

      const previousTask = state.tasks.find(t => t.id === taskId);
      const prevFreq = previousTask ? previousTask.frequency : null;

      const weekDays = frequency === 'diaria' ? getSelectedWeekdays('task-edit-weekdays-buttons') : [];
      updateTask(state, taskId, {
        title,
        frequency,
        room,
        effort,
        assignedTo,
        notes,
        weekDays
      });

      saveState(state);
      triggerAutoSyncIfEnabled();

      closeModal('modal-edit-task');
      showToast('Tarefa atualizada com sucesso! ✏️', 'success');

      if (prevFreq && prevFreq !== frequency) {
        currentFrequencyFilter = frequency;
      }

      refreshAllUI();
    });
  }
}

// -------------------------------------------------------------
// MÓDULO DE HISTÓRICO & VERIFICAÇÃO DIÁRIA
// -------------------------------------------------------------
function initHistoryModule() {
  const btnPrev = document.getElementById('btn-history-prev');
  const btnNext = document.getElementById('btn-history-next');
  const btnToday = document.getElementById('btn-history-today');
  const inputDate = document.getElementById('history-custom-date');
  const recentDaysBar = document.getElementById('history-recent-days-bar');

  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      const d = new Date(currentHistoryDate + 'T12:00:00');
      d.setDate(d.getDate() - 1);
      currentHistoryDate = getLocalDateString(d);
      playSubtleClick(state.settings.soundEnabled);
      renderHistoryTab(state, currentHistoryDate);
    });
  }

  if (btnNext) {
    btnNext.addEventListener('click', () => {
      const d = new Date(currentHistoryDate + 'T12:00:00');
      d.setDate(d.getDate() + 1);
      currentHistoryDate = getLocalDateString(d);
      playSubtleClick(state.settings.soundEnabled);
      renderHistoryTab(state, currentHistoryDate);
    });
  }

  if (btnToday) {
    btnToday.addEventListener('click', () => {
      currentHistoryDate = getLocalDateString();
      playSubtleClick(state.settings.soundEnabled);
      renderHistoryTab(state, currentHistoryDate);
    });
  }

  if (inputDate) {
    inputDate.addEventListener('change', (e) => {
      if (e.target.value) {
        currentHistoryDate = e.target.value;
        renderHistoryTab(state, currentHistoryDate);
      }
    });
  }

  if (recentDaysBar) {
    recentDaysBar.addEventListener('click', (e) => {
      const dot = e.target.closest('[data-nav-date]');
      if (dot) {
        currentHistoryDate = dot.getAttribute('data-nav-date');
        playSubtleClick(state.settings.soundEnabled);
        renderHistoryTab(state, currentHistoryDate);
      }
    });
  }
}

// -------------------------------------------------------------
// CHECKLIST & METAS COMPARTILHADO (CARRO, REFORMAS E SONHOS)
// -------------------------------------------------------------
const checklistDrafts = {
  'add-carro': [],
  'edit-carro': [],
  'add-reforma': [],
  'edit-reforma': [],
  'add-sonho': [],
  'edit-sonho': []
};

const CHECKLIST_EDITOR_META = {
  'add-carro': { prefix: 'chk', barClass: '', placeholder: 'Ex: Comprar pastilhas, agendar mecânico...' },
  'edit-carro': { prefix: 'chk', barClass: '', placeholder: 'Ex: Comprar pastilhas, agendar mecânico...' },
  'add-reforma': { prefix: 'chk', barClass: '', placeholder: 'Ex: Medir parede, comprar tinta...' },
  'edit-reforma': { prefix: 'chk', barClass: '', placeholder: 'Ex: Medir parede, comprar tinta...' },
  'add-sonho': { prefix: 'm', barClass: 'gold', placeholder: 'Ex: Pesquisar passagens, reservar hotel...' },
  'edit-sonho': { prefix: 'm', barClass: 'gold', placeholder: 'Ex: Pesquisar passagens, reservar hotel...' }
};

function escapeChecklistAttr(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function makeChecklistDraftId(prefix = 'chk') {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
}

function renderChecklistModalEditor(editorKey) {
  const container = document.querySelector(`[data-checklist-editor="${editorKey}"]`);
  if (!container) return;
  const meta = CHECKLIST_EDITOR_META[editorKey] || CHECKLIST_EDITOR_META['add-carro'];
  const items = checklistDrafts[editorKey] || [];
  const total = items.length;
  const done = items.filter(i => i.done).length;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;

  container.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem;">
      <label class="form-label" style="margin: 0;">🎯 Metas & Caixas de Seleção (Opcional)</label>
      <span class="checklist-metric-pill">${done}/${total} (${percent}%)</span>
    </div>
    <div class="progress-container" style="height: 6px; margin: 0.35rem 0 0;">
      <div class="progress-bar ${meta.barClass}" style="width: ${percent}%"></div>
    </div>
    ${items.length > 0 ? `
      <div class="checklist-modal-list">
        ${items.map((item, idx) => `
          <div class="checklist-modal-row">
            <input type="checkbox" data-editor-toggle="${idx}" ${item.done ? 'checked' : ''} title="Marcar meta como concluída" />
            <input type="text" class="form-control checklist-modal-item-input" data-editor-title="${idx}" value="${escapeChecklistAttr(item.title)}" placeholder="Descreva a meta / etapa..." />
            <button type="button" class="btn btn-icon btn-xs" data-editor-remove="${idx}" title="Remover caixa">✕</button>
          </div>
        `).join('')}
      </div>
    ` : ''}
    <div class="checklist-inline-add">
      <input type="text" class="form-control checklist-modal-new-input" placeholder="${meta.placeholder}" />
      <button type="button" class="btn btn-secondary btn-sm" data-editor-add>+ Adicionar</button>
    </div>
  `;
}

function setChecklistEditorItems(editorKey, items = []) {
  const meta = CHECKLIST_EDITOR_META[editorKey] || CHECKLIST_EDITOR_META['add-carro'];
  checklistDrafts[editorKey] = (Array.isArray(items) ? items : [])
    .map(item => {
      if (typeof item === 'string') {
        const t = item.trim();
        return t ? { id: makeChecklistDraftId(meta.prefix), title: t, done: false } : null;
      }
      if (!item || typeof item !== 'object') return null;
      const t = String(item.title !== undefined ? item.title : (item.text || '')).trim();
      if (!t) return null;
      return { id: item.id || makeChecklistDraftId(meta.prefix), title: t, done: !!item.done };
    })
    .filter(Boolean);
  renderChecklistModalEditor(editorKey);
}

function getChecklistEditorItems(editorKey) {
  const meta = CHECKLIST_EDITOR_META[editorKey] || CHECKLIST_EDITOR_META['add-carro'];
  const container = document.querySelector(`[data-checklist-editor="${editorKey}"]`);
  const list = (checklistDrafts[editorKey] || [])
    .map(item => ({
      id: item.id || makeChecklistDraftId(meta.prefix),
      title: String(item.title || '').trim(),
      done: !!item.done
    }))
    .filter(item => item.title);

  if (container) {
    const pendingInput = container.querySelector('.checklist-modal-new-input');
    const pendingTitle = pendingInput ? pendingInput.value.trim() : '';
    if (pendingTitle) {
      list.push({ id: makeChecklistDraftId(meta.prefix), title: pendingTitle, done: false });
      pendingInput.value = '';
    }
  }
  return list;
}

function addDraftItemFromInput(container, editorKey) {
  const meta = CHECKLIST_EDITOR_META[editorKey] || CHECKLIST_EDITOR_META['add-carro'];
  const input = container.querySelector('.checklist-modal-new-input');
  const title = input ? input.value.trim() : '';
  if (!title) {
    if (input) input.focus();
    return;
  }
  checklistDrafts[editorKey].push({ id: makeChecklistDraftId(meta.prefix), title, done: false });
  renderChecklistModalEditor(editorKey);
  const newInput = container.querySelector('.checklist-modal-new-input');
  if (newInput) newInput.focus();
}

function bindChecklistModalEditors() {
  Object.keys(checklistDrafts).forEach((editorKey) => {
    const container = document.querySelector(`[data-checklist-editor="${editorKey}"]`);
    if (!container) return;
    renderChecklistModalEditor(editorKey);

    container.addEventListener('click', (e) => {
      if (e.target.closest('[data-editor-add]')) {
        addDraftItemFromInput(container, editorKey);
        return;
      }
      const removeBtn = e.target.closest('[data-editor-remove]');
      if (removeBtn) {
        const idx = parseInt(removeBtn.getAttribute('data-editor-remove'), 10);
        if (!isNaN(idx)) {
          checklistDrafts[editorKey].splice(idx, 1);
          renderChecklistModalEditor(editorKey);
        }
      }
    });

    container.addEventListener('change', (e) => {
      if (e.target.hasAttribute('data-editor-toggle')) {
        const idx = parseInt(e.target.getAttribute('data-editor-toggle'), 10);
        if (!isNaN(idx) && checklistDrafts[editorKey][idx]) {
          checklistDrafts[editorKey][idx].done = !!e.target.checked;
          renderChecklistModalEditor(editorKey);
        }
      }
    });

    container.addEventListener('input', (e) => {
      if (e.target.hasAttribute('data-editor-title')) {
        const idx = parseInt(e.target.getAttribute('data-editor-title'), 10);
        if (!isNaN(idx) && checklistDrafts[editorKey][idx]) {
          checklistDrafts[editorKey][idx].title = e.target.value;
        }
      }
    });

    container.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.classList.contains('checklist-modal-new-input')) {
        e.preventDefault();
        addDraftItemFromInput(container, editorKey);
      }
    });
  });
}

function attachCardChecklistHandlers(gridEl, { moduleKey, addFn, updateFn, removeFn, renderFn }) {
  if (!gridEl) return;

  const parseCardKey = (raw, expectedParts) => {
    if (!raw || !raw.startsWith(`${moduleKey}:`)) return null;
    const parts = raw.split(':');
    return parts.length === expectedParts ? parts : null;
  };

  gridEl.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-card-check-add]');
    if (addBtn) {
      const parts = parseCardKey(addBtn.getAttribute('data-card-check-add'), 2);
      if (!parts) return;
      const entityId = parts[1];
      const input = gridEl.querySelector(`[data-card-check-input="${moduleKey}:${entityId}"]`);
      const title = input ? input.value.trim() : '';
      if (!title) {
        if (input) input.focus();
        return;
      }
      addFn(state, entityId, title);
      setEditingCardCheckKey(null);
      saveState(state);
      triggerAutoSyncIfEnabled();
      playSubtleClick(state.settings.soundEnabled);
      showToast('Caixa de seleção adicionada! ✓', 'success', 1800);
      renderFn();
      const nextInput = gridEl.querySelector(`[data-card-check-input="${moduleKey}:${entityId}"]`);
      if (nextInput) nextInput.focus();
      return;
    }

    const editBtn = e.target.closest('[data-edit-card-check]');
    if (editBtn) {
      const key = editBtn.getAttribute('data-edit-card-check');
      if (!parseCardKey(key, 3)) return;
      setEditingCardCheckKey(key);
      renderFn();
      const editInput = gridEl.querySelector(`[data-card-check-edit-input="${key}"]`);
      if (editInput) {
        editInput.focus();
        editInput.select();
      }
      return;
    }

    const saveBtn = e.target.closest('[data-card-check-save]');
    if (saveBtn) {
      const key = saveBtn.getAttribute('data-card-check-save');
      const parts = parseCardKey(key, 3);
      if (!parts) return;
      const editInput = gridEl.querySelector(`[data-card-check-edit-input="${key}"]`);
      const newTitle = editInput ? editInput.value.trim() : '';
      if (!newTitle) {
        if (editInput) editInput.focus();
        return;
      }
      updateFn(state, parts[1], parts[2], newTitle);
      setEditingCardCheckKey(null);
      saveState(state);
      triggerAutoSyncIfEnabled();
      showToast('Caixa de seleção atualizada!', 'success', 1800);
      renderFn();
      return;
    }

    if (e.target.closest('[data-card-check-cancel]')) {
      setEditingCardCheckKey(null);
      renderFn();
      return;
    }

    const delBtn = e.target.closest('[data-del-card-check]');
    if (delBtn) {
      const key = delBtn.getAttribute('data-del-card-check');
      const parts = parseCardKey(key, 3);
      if (!parts) return;
      removeFn(state, parts[1], parts[2]);
      setEditingCardCheckKey(null);
      saveState(state);
      triggerAutoSyncIfEnabled();
      showToast('Caixa de seleção removida', 'info', 1800);
      renderFn();
    }
  });

  gridEl.addEventListener('keydown', (e) => {
    if (e.target.hasAttribute('data-card-check-input') && e.key === 'Enter') {
      const raw = e.target.getAttribute('data-card-check-input');
      if (!parseCardKey(raw, 2)) return;
      e.preventDefault();
      const addBtn = gridEl.querySelector(`[data-card-check-add="${raw}"]`);
      if (addBtn) addBtn.click();
      return;
    }

    if (e.target.hasAttribute('data-card-check-edit-input')) {
      const raw = e.target.getAttribute('data-card-check-edit-input');
      if (!parseCardKey(raw, 3)) return;
      if (e.key === 'Enter') {
        e.preventDefault();
        const saveBtn = gridEl.querySelector(`[data-card-check-save="${raw}"]`);
        if (saveBtn) saveBtn.click();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        setEditingCardCheckKey(null);
        renderFn();
      }
    }
  });
}

// -------------------------------------------------------------
// MÓDULO DO CARRO & MANUTENÇÃO (NOVO!)
// -------------------------------------------------------------
function initCarroModule() {
  // Filtros de Categoria (Dinâmicos)
  const carroChipsContainer = document.getElementById('carro-category-chips');
  if (carroChipsContainer) {
    carroChipsContainer.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-open-category-modal]');
      if (addBtn) {
        const mod = addBtn.getAttribute('data-open-category-modal') || 'carro';
        openCategoryEditorModal(mod);
        return;
      }
      const chip = e.target.closest('[data-carro-cat]');
      if (!chip) return;
      currentCarroCategory = chip.getAttribute('data-carro-cat') || 'todas';
      playSubtleClick(state.settings.soundEnabled);
      renderCarroTab(state, currentCarroCategory, currentCarroStatus);
    });
  }

  // Filtros de Status
  const statusChips = document.querySelectorAll('[data-carro-status-filter]');
  statusChips.forEach(btn => {
    btn.addEventListener('click', () => {
      statusChips.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCarroStatus = btn.getAttribute('data-carro-status-filter') || 'todas';
      playSubtleClick(state.settings.soundEnabled);
      renderCarroTab(state, currentCarroCategory, currentCarroStatus);
    });
  });

  const gridEl = document.getElementById('carro-grid');
  if (gridEl) {
    attachCardChecklistHandlers(gridEl, {
      moduleKey: 'carro',
      addFn: addCarroChecklistItem,
      updateFn: updateCarroChecklistItem,
      removeFn: removeCarroChecklistItem,
      renderFn: () => renderCarroTab(state, currentCarroCategory, currentCarroStatus)
    });

    // Checkbox checklist do carro
    gridEl.addEventListener('change', async (e) => {
      if (e.target.classList.contains('carro-check-item')) {
        const carId = e.target.getAttribute('data-car-id');
        const checkId = e.target.getAttribute('data-check-id');
        toggleCarroChecklistItem(state, carId, checkId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        playTaskCompleteSound(state.settings.soundEnabled);
        renderCarroTab(state, currentCarroCategory, currentCarroStatus);
        return;
      }

      // Adicionar foto via input file da câmera / galeria
      if (e.target.classList.contains('input-carro-add-photo')) {
        const carId = e.target.getAttribute('data-car-id');
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        try {
          showToast('Processando e comprimindo foto...', 'info', 2000);
          const compressed = await compressImageFile(file, 800, 0.72);
          addPhotoToCarro(state, carId, compressed);
          saveState(state);
          showToast('Foto anexada com sucesso! 📷', 'success');
          renderCarroTab(state, currentCarroCategory, currentCarroStatus);
        } catch (err) {
          showToast(`Erro na foto: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      }
    });

    gridEl.addEventListener('click', (e) => {
      // Visualizar foto em tamanho ampliado
      const thumb = e.target.closest('[data-view-photo]');
      if (thumb && !e.target.classList.contains('carro-thumb-delete')) {
        const src = thumb.getAttribute('data-view-photo');
        const modalImg = document.getElementById('photo-viewer-target');
        if (modalImg) modalImg.src = src;
        openModal('modal-photo-viewer');
        return;
      }

      // Deletar foto
      const delPhotoBtn = e.target.closest('[data-del-photo]');
      if (delPhotoBtn) {
        const carId = delPhotoBtn.getAttribute('data-del-photo');
        const pIdx = parseInt(delPhotoBtn.getAttribute('data-photo-idx'), 10);
        if (confirm('Excluir esta foto?')) {
          removePhotoFromCarro(state, carId, pIdx);
          saveState(state);
          showToast('Foto removida', 'info');
          renderCarroTab(state, currentCarroCategory, currentCarroStatus);
        }
        return;
      }

      // Adicionar Link a um item existente
      const addLinkBtn = e.target.closest('[data-add-link-to]');
      if (addLinkBtn) {
        const carId = addLinkBtn.getAttribute('data-add-link-to');
        const url = prompt('Cole o link do produto, peça ou tutorial:');
        if (url && url.trim()) {
          const title = prompt('Título ou descrição do link (ex: Mercado Livre, Peça):', 'Ver Link') || 'Link';
          addLinkToCarro(state, carId, { url, title });
          saveState(state);
          showToast('Link adicionado!', 'success');
          renderCarroTab(state, currentCarroCategory, currentCarroStatus);
        }
        return;
      }

      // Deletar Link
      const delLinkBtn = e.target.closest('[data-del-link]');
      if (delLinkBtn) {
        const carId = delLinkBtn.getAttribute('data-del-link');
        const linkId = delLinkBtn.getAttribute('data-link-id');
        removeLinkFromCarro(state, carId, linkId);
        saveState(state);
        showToast('Link removido', 'info');
        renderCarroTab(state, currentCarroCategory, currentCarroStatus);
        return;
      }

      
      // Editar lançamento do Carro (Título, categoria, custos, etc.)
      const editCarroBtn = e.target.closest('[data-edit-carro]');
      if (editCarroBtn) {
        const carId = editCarroBtn.getAttribute('data-edit-carro');
        const item = state.carro.find(c => c.id === carId);
        if (item) {
          populateCategorySelects(state);
          document.getElementById('carro-edit-id').value = item.id;
          document.getElementById('carro-edit-title').value = item.title || '';
          document.getElementById('carro-edit-category').value = item.category || 'mecanica';
          document.getElementById('carro-edit-status').value = item.status || 'pendente';
          document.getElementById('carro-edit-priority').value = item.priority || 'media';
          document.getElementById('carro-edit-estimated').value = item.estimatedCost ? formatCurrency(item.estimatedCost) : '';
          document.getElementById('carro-edit-actual').value = item.actualCost ? formatCurrency(item.actualCost) : '';
          document.getElementById('carro-edit-km').value = item.targetKm || '';
          document.getElementById('carro-edit-date').value = item.targetDate || '';
          document.getElementById('carro-edit-notes').value = item.notes || '';
          setChecklistEditorItems('edit-carro', item.checklist || []);
          openModal('modal-edit-carro');
        }
        return;
      }

      // Alterar status rápido
      const statusBtn = e.target.closest('[data-edit-carro-status]');
      if (statusBtn) {
        const carId = statusBtn.getAttribute('data-edit-carro-status');
        const item = state.carro.find(c => c.id === carId);
        if (item) {
          const statuses = ['pendente', 'orcamento', 'andamento', 'concluido'];
          const curIdx = statuses.indexOf(item.status);
          item.status = statuses[(curIdx + 1) % statuses.length];
          saveState(state);
          playSubtleClick(state.settings.soundEnabled);
          showToast(`Status atualizado: ${item.status}`, 'info');
          refreshAllUI();
        }
        return;
      }

      // Excluir item do carro
      const delBtn = e.target.closest('[data-delete-carro]');
      if (delBtn) {
        const carId = delBtn.getAttribute('data-delete-carro');
        if (confirm('Deseja excluir esta manutenção do carro?')) {
          markDeleted(state, 'carro', carId);
          deleteCarroItem(state, carId);
          saveState(state);
          showToast('Manutenção removida', 'info');
          refreshAllUI();
        }
      }
    });
  }

  // Formulário Nova Manutenção do Carro
  const formAddCarro = document.getElementById('form-add-carro');
  if (formAddCarro) {
    formAddCarro.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('carro-input-title').value;
      const category = document.getElementById('carro-input-category').value;
      const status = document.getElementById('carro-input-status').value;
      const priority = document.getElementById('carro-input-priority').value;
      const estimatedCost = document.getElementById('carro-input-cost').value;
      const targetKm = document.getElementById('carro-input-km').value;
      const targetDate = document.getElementById('carro-input-date').value;
      const notes = document.getElementById('carro-input-notes').value;
      const linkUrl = document.getElementById('carro-input-link-url').value;
      const linkTitle = document.getElementById('carro-input-link-title').value;
      const photoFile = document.getElementById('carro-input-photo').files[0];

      if (!title.trim()) return;

      const links = [];
      if (linkUrl && linkUrl.trim()) {
        links.push({
          id: `lnk_${Date.now()}`,
          title: (linkTitle && linkTitle.trim()) || 'Link da Peça',
          url: linkUrl.trim().startsWith('http') ? linkUrl.trim() : 'https://' + linkUrl.trim()
        });
      }

      const photos = [];
      if (photoFile) {
        try {
          const comp = await compressImageFile(photoFile, 800, 0.72);
          photos.push(comp);
        } catch (err) {
          console.warn('Erro ao processar foto inicial do carro:', err);
        }
      }

      addCarroItem(state, {
        title,
        category,
        status,
        priority,
        estimatedCost,
        targetKm,
        targetDate,
        notes,
        links,
        photos,
        checklist: getChecklistEditorItems('add-carro')
      });

      saveState(state);
      triggerAutoSyncIfEnabled();

      closeModal('modal-add-carro');
      formAddCarro.reset();
      setChecklistEditorItems('add-carro', []);
      showToast('Manutenção do carro cadastrada com sucesso! 🚗', 'success');
      refreshAllUI();
    });
  }


  // Formulário Editar Manutenção do Carro
  const formEditCarro = document.getElementById('form-edit-carro');
  if (formEditCarro) {
    formEditCarro.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('carro-edit-id').value;
        const title = document.getElementById('carro-edit-title').value.trim();
        const category = document.getElementById('carro-edit-category').value;
        const status = document.getElementById('carro-edit-status').value;
        const priority = document.getElementById('carro-edit-priority').value;
        const estimatedCost = document.getElementById('carro-edit-estimated').value;
        const actualCost = document.getElementById('carro-edit-actual').value;
        const targetKm = document.getElementById('carro-edit-km').value;
        const targetDate = document.getElementById('carro-edit-date').value;
        const notes = document.getElementById('carro-edit-notes').value.trim();

        if (!id || !title) return;

        updateCarroItem(state, id, {
          title,
          category,
          status,
          priority,
          estimatedCost,
          actualCost,
          targetKm,
          targetDate,
          notes,
          checklist: getChecklistEditorItems('edit-carro')
        });

        saveState(state);
        triggerAutoSyncIfEnabled();
        closeModal('modal-edit-carro');
        showToast('Manutenção do carro atualizada com sucesso!', 'success');
        refreshAllUI();
      } catch (err) {
        showToast('Erro ao editar: ' + err.message, 'error');
      }
    });
  }

}

// -------------------------------------------------------------
// MÓDULO DE REFORMAS & MELHORIAS
// -------------------------------------------------------------
function initReformasModule() {
  const statusChips = document.querySelectorAll('[data-reforma-filter]');
  statusChips.forEach(btn => {
    btn.addEventListener('click', () => {
      statusChips.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentReformasFilter = btn.getAttribute('data-reforma-filter') || 'todas';
      playSubtleClick(state.settings.soundEnabled);
      renderReformasTab(state, currentReformasFilter, currentReformasCategory);
    });
  });

  // Filtros de Cômodo/Categoria das Reformas (Dinâmicos)
  const reformaCatsContainer = document.getElementById('reformas-category-chips');
  if (reformaCatsContainer) {
    reformaCatsContainer.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-open-category-modal]');
      if (addBtn) {
        const mod = addBtn.getAttribute('data-open-category-modal') || 'reformas';
        openCategoryEditorModal(mod);
        return;
      }
      const chip = e.target.closest('[data-reforma-cat]');
      if (!chip) return;
      currentReformasCategory = chip.getAttribute('data-reforma-cat') || 'todas';
      playSubtleClick(state.settings.soundEnabled);
      renderReformasTab(state, currentReformasFilter, currentReformasCategory);
    });
  }

  const gridEl = document.getElementById('reformas-grid');
  if (gridEl) {
    attachCardChecklistHandlers(gridEl, {
      moduleKey: 'reformas',
      addFn: addReformaChecklistItem,
      updateFn: updateReformaChecklistItem,
      removeFn: removeReformaChecklistItem,
      renderFn: () => renderReformasTab(state, currentReformasFilter, currentReformasCategory)
    });

    gridEl.addEventListener('change', async (e) => {
      // Checklist de etapas
      if (e.target.classList.contains('reforma-check-item')) {
        const refId = e.target.getAttribute('data-ref-id');
        const checkId = e.target.getAttribute('data-check-id');
        toggleReformaChecklistItem(state, refId, checkId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        playTaskCompleteSound(state.settings.soundEnabled);
        renderReformasTab(state, currentReformasFilter, currentReformasCategory);
        return;
      }

      // Adicionar nova foto à reforma
      if (e.target.classList.contains('input-reforma-add-photo')) {
        const file = e.target.files[0];
        const refId = e.target.getAttribute('data-ref-id');
        if (!file || !refId) return;

        try {
          showToast('Processando foto da reforma...', 'info', 1800);
          const compressed = await compressImageFile(file, 800, 0.72);
          addPhotoToReforma(state, refId, compressed);
          saveState(state);
          showToast('Foto anexada à reforma! 📸', 'success');
          renderReformasTab(state, currentReformasFilter);
        } catch (err) {
          showToast(`Erro na foto: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      }
    });

    gridEl.addEventListener('click', (e) => {
      // Visualizar foto em tamanho ampliado
      const thumb = e.target.closest('[data-view-photo]');
      if (thumb && !e.target.classList.contains('carro-thumb-delete')) {
        const src = thumb.getAttribute('data-view-photo');
        const modalImg = document.getElementById('photo-viewer-target');
        if (modalImg && src) {
          modalImg.src = src;
          openModal('modal-photo-viewer');
        }
        return;
      }

      // Deletar Foto da Reforma
      const delPhotoBtn = e.target.closest('[data-del-reforma-photo]');
      if (delPhotoBtn) {
        const refId = delPhotoBtn.getAttribute('data-del-reforma-photo');
        const pIdx = parseInt(delPhotoBtn.getAttribute('data-photo-idx'), 10);
        if (confirm('Deseja excluir esta foto da reforma?')) {
          removePhotoFromReforma(state, refId, pIdx);
          saveState(state);
          showToast('Foto removida', 'info');
          renderReformasTab(state, currentReformasFilter);
        }
        return;
      }

      // Adicionar Link à Reforma
      const addLinkBtn = e.target.closest('[data-add-reforma-link-to]');
      if (addLinkBtn) {
        const refId = addLinkBtn.getAttribute('data-add-reforma-link-to');
        const url = prompt('Cole o endereço do link ou inspiração (ex: Pinterest, Leroy Merlin, YouTube):');
        if (url && url.trim()) {
          const title = prompt('Nome ou título do link (ex: Luminária Pendente, Tutorial Instalação):') || url;
          addLinkToReforma(state, refId, { url, title });
          saveState(state);
          showToast('Link adicionado à reforma!', 'success');
          renderReformasTab(state, currentReformasFilter);
        }
        return;
      }

      // Deletar Link da Reforma
      const delLinkBtn = e.target.closest('[data-del-reforma-link]');
      if (delLinkBtn) {
        const refId = delLinkBtn.getAttribute('data-del-reforma-link');
        const linkId = delLinkBtn.getAttribute('data-link-id');
        removeLinkFromReforma(state, refId, linkId);
        saveState(state);
        showToast('Link removido', 'info');
        renderReformasTab(state, currentReformasFilter);
        return;
      }

      // Deletar Reforma
      const delBtn = e.target.closest('[data-delete-reforma]');
      if (delBtn) {
        const refId = delBtn.getAttribute('data-delete-reforma');
        if (confirm('Deseja excluir esta ideia de reforma?')) {
          markDeleted(state, 'reformas', refId);
          deleteReforma(state, refId);
          saveState(state);
          showToast('Reforma excluída', 'info');
          refreshAllUI();
        }
        return;
      }

      
      // Editar lançamento de Reforma (Projeto, custos, status, cômodo)
      const editReformaBtn = e.target.closest('[data-edit-reforma]');
      if (editReformaBtn) {
        const refId = editReformaBtn.getAttribute('data-edit-reforma');
        const ref = state.reformas.find(r => r.id === refId);
        if (ref) {
          populateCategorySelects(state);
          document.getElementById('reforma-edit-id').value = ref.id;
          document.getElementById('reforma-edit-title').value = ref.title || '';
          document.getElementById('reforma-edit-room').value = ref.room || 'sala';
          document.getElementById('reforma-edit-status').value = ref.status || 'ideia';
          document.getElementById('reforma-edit-priority').value = ref.priority || 'media';
          document.getElementById('reforma-edit-estimated').value = ref.estimatedCost ? formatCurrency(ref.estimatedCost) : '';
          document.getElementById('reforma-edit-actual').value = ref.actualCost ? formatCurrency(ref.actualCost) : '';
          document.getElementById('reforma-edit-date').value = ref.targetDate || '';
          document.getElementById('reforma-edit-desc').value = ref.description || '';
          setChecklistEditorItems('edit-reforma', ref.checklist || []);
          openModal('modal-edit-reforma');
        }
        return;
      }

      // Alterar Status da Reforma
      const statusBtn = e.target.closest('[data-edit-reforma-status]');
      if (statusBtn) {
        const refId = statusBtn.getAttribute('data-edit-reforma-status');
        const ref = state.reformas.find(r => r.id === refId);
        if (ref) {
          const statuses = ['ideia', 'orcamento', 'andamento', 'concluido'];
          const curIdx = statuses.indexOf(ref.status);
          ref.status = statuses[(curIdx + 1) % statuses.length];
          saveState(state);
          playSubtleClick(state.settings.soundEnabled);
          showToast(`Status atualizado para: ${ref.status}`, 'info');
          refreshAllUI();
        }
      }
    });
  }

  const formAddReforma = document.getElementById('form-add-reforma');
  if (formAddReforma) {
    formAddReforma.addEventListener('submit', async (e) => {
      e.preventDefault();
      const title = document.getElementById('reforma-input-title').value;
      const room = document.getElementById('reforma-input-room').value;
      const priority = document.getElementById('reforma-input-priority').value;
      const status = document.getElementById('reforma-input-status').value;
      const estimatedCost = document.getElementById('reforma-input-cost').value;
      const targetDate = document.getElementById('reforma-input-date').value;
      const description = document.getElementById('reforma-input-desc').value;
      const linkUrl = document.getElementById('reforma-input-link-url') ? document.getElementById('reforma-input-link-url').value : '';
      const linkTitle = document.getElementById('reforma-input-link-title') ? document.getElementById('reforma-input-link-title').value : '';
      const photoFileInput = document.getElementById('reforma-input-photo');
      const photoFile = photoFileInput && photoFileInput.files ? photoFileInput.files[0] : null;

      if (!title.trim()) return;

      const links = [];
      if (linkUrl && linkUrl.trim()) {
        links.push({
          id: `lnk_${Date.now()}`,
          title: (linkTitle && linkTitle.trim()) || 'Inspiração da Reforma',
          url: linkUrl.trim().startsWith('http') ? linkUrl.trim() : 'https://' + linkUrl.trim()
        });
      }

      const photos = [];
      if (photoFile) {
        try {
          const comp = await compressImageFile(photoFile, 800, 0.72);
          photos.push(comp);
        } catch (err) {
          console.warn('Erro ao processar foto inicial da reforma:', err);
        }
      }

      addReforma(state, {
        title,
        room,
        priority,
        status,
        estimatedCost,
        targetDate,
        description,
        links,
        photos,
        checklist: getChecklistEditorItems('add-reforma')
      });

      saveState(state);
      triggerAutoSyncIfEnabled();

      closeModal('modal-add-reforma');
      formAddReforma.reset();
      setChecklistEditorItems('add-reforma', []);
      showToast('Reforma cadastrada com fotos e links! 🛠️', 'success');
      refreshAllUI();
    });
  }


  // Formulário Editar Projeto de Reforma
  const formEditReforma = document.getElementById('form-edit-reforma');
  if (formEditReforma) {
    formEditReforma.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('reforma-edit-id').value;
        const title = document.getElementById('reforma-edit-title').value.trim();
        const room = document.getElementById('reforma-edit-room').value;
        const status = document.getElementById('reforma-edit-status').value;
        const priority = document.getElementById('reforma-edit-priority').value;
        const estimatedCost = document.getElementById('reforma-edit-estimated').value;
        const actualCost = document.getElementById('reforma-edit-actual').value;
        const targetDate = document.getElementById('reforma-edit-date').value;
        const description = document.getElementById('reforma-edit-desc').value.trim();

        if (!id || !title) return;

        updateReforma(state, id, {
          title,
          room,
          status,
          priority,
          estimatedCost,
          actualCost,
          targetDate,
          description,
          checklist: getChecklistEditorItems('edit-reforma')
        });

        saveState(state);
        triggerAutoSyncIfEnabled();
        closeModal('modal-edit-reforma');
        showToast('Projeto de reforma atualizado com sucesso!', 'success');
        refreshAllUI();
      } catch (err) {
        showToast('Erro ao editar: ' + err.message, 'error');
      }
    });
  }

}

// -------------------------------------------------------------
// MÓDULO DE SONHOS & METAS DO CASAL
// -------------------------------------------------------------
function initSonhosModule() {
  const catChipsContainer = document.getElementById('sonhos-category-chips');
  if (catChipsContainer) {
    catChipsContainer.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-open-category-modal]');
      if (addBtn) {
        const mod = addBtn.getAttribute('data-open-category-modal') || 'sonhos';
        openCategoryEditorModal(mod);
        return;
      }
      const chip = e.target.closest('[data-sonho-filter]');
      if (!chip) return;
      currentSonhosFilter = chip.getAttribute('data-sonho-filter') || 'todas';
      playSubtleClick(state.settings.soundEnabled);
      renderSonhosTab(state, currentSonhosFilter);
    });
  }

  const gridEl = document.getElementById('sonhos-grid');
  if (gridEl) {
    attachCardChecklistHandlers(gridEl, {
      moduleKey: 'sonhos',
      addFn: addSonhoMilestone,
      updateFn: updateSonhoMilestone,
      removeFn: removeSonhoMilestone,
      renderFn: () => renderSonhosTab(state, currentSonhosFilter)
    });

    gridEl.addEventListener('change', async (e) => {
      if (e.target.classList.contains('sonho-milestone-item')) {
        const sonhoId = e.target.getAttribute('data-sonho-id');
        const mId = e.target.getAttribute('data-milestone-id');
        toggleSonhoMilestone(state, sonhoId, mId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        playTaskCompleteSound(state.settings.soundEnabled);
        renderSonhosTab(state, currentSonhosFilter);
        return;
      }

      // Adicionar foto via câmera ou galeria no sonho
      if (e.target.classList.contains('input-sonho-add-photo')) {
        const sonhoId = e.target.getAttribute('data-sonho-id');
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        try {
          showToast('Processando foto do sonho...', 'info', 1800);
          const compressed = await compressImageFile(file, 800, 0.72);
          addPhotoToSonho(state, sonhoId, compressed);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Foto anexada ao sonho! ✨📷', 'success');
          renderSonhosTab(state, currentSonhosFilter);
        } catch (err) {
          showToast(`Erro na foto: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      }
    });

    gridEl.addEventListener('click', (e) => {
      // Visualizar foto em tamanho ampliado
      const thumb = e.target.closest('[data-view-photo]');
      if (thumb && !e.target.classList.contains('carro-thumb-delete')) {
        const src = thumb.getAttribute('data-view-photo');
        const modalImg = document.getElementById('photo-viewer-target');
        if (modalImg) modalImg.src = src;
        openModal('modal-photo-viewer');
        return;
      }

      // Deletar foto do sonho
      const delPhotoBtn = e.target.closest('[data-del-sonho-photo]');
      if (delPhotoBtn) {
        const sonhoId = delPhotoBtn.getAttribute('data-del-sonho-photo');
        const pIdx = parseInt(delPhotoBtn.getAttribute('data-photo-idx'), 10);
        if (confirm('Excluir esta foto do sonho?')) {
          removePhotoFromSonho(state, sonhoId, pIdx);
          saveState(state);
          triggerAutoSyncIfEnabled();
          renderSonhosTab(state, currentSonhosFilter);
        }
        return;
      }

      const delBtn = e.target.closest('[data-delete-sonho]');
      if (delBtn) {
        const id = delBtn.getAttribute('data-delete-sonho');
        if (confirm('Deseja excluir este sonho?')) {
          markDeleted(state, 'sonhos', id);
          deleteSonho(state, id);
          saveState(state);
          showToast('Sonho removido', 'info');
          refreshAllUI();
        }
        return;
      }

      
      // Editar lançamento de Sonho (Título, meta, valor guardado, status)
      const editSonhoBtn = e.target.closest('[data-edit-sonho]');
      if (editSonhoBtn) {
        const sId = editSonhoBtn.getAttribute('data-edit-sonho');
        const sonho = state.sonhos.find(s => s.id === sId);
        if (sonho) {
          document.getElementById('sonho-edit-id').value = sonho.id;
          document.getElementById('sonho-edit-title').value = sonho.title || '';
          document.getElementById('sonho-edit-category').value = sonho.category || 'viagem';
          document.getElementById('sonho-edit-status').value = sonho.status || 'sonhando';
          document.getElementById('sonho-edit-amount').value = sonho.targetAmount ? formatCurrency(sonho.targetAmount) : '';
          document.getElementById('sonho-edit-current').value = sonho.savedAmount ? formatCurrency(sonho.savedAmount) : '';
          document.getElementById('sonho-edit-date').value = sonho.targetDate || '';
          document.getElementById('sonho-edit-desc').value = sonho.description || '';
          setChecklistEditorItems('edit-sonho', sonho.milestones || []);
          openModal('modal-edit-sonho');
        }
        return;
      }

      const statusBtn = e.target.closest('[data-edit-sonho-status]');
      if (statusBtn) {
        const id = statusBtn.getAttribute('data-edit-sonho-status');
        const sonho = state.sonhos.find(s => s.id === id);
        if (sonho) {
          const statuses = ['sonhando', 'planejando', 'poupando', 'realizado'];
          const curIdx = statuses.indexOf(sonho.status);
          sonho.status = statuses[(curIdx + 1) % statuses.length];
          saveState(state);
          playSubtleClick(state.settings.soundEnabled);
          showToast(`Status: ${sonho.status}`, 'info');
          refreshAllUI();
        }
      }
    });
  }

  const formAddSonho = document.getElementById('form-add-sonho');
  if (formAddSonho) {
    formAddSonho.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = document.getElementById('sonho-input-title').value;
      const category = document.getElementById('sonho-input-category').value;
      const targetAmount = document.getElementById('sonho-input-amount').value;
      const targetDate = document.getElementById('sonho-input-date').value;
      const description = document.getElementById('sonho-input-desc').value;

      if (!title.trim()) return;

      addSonho(state, {
        title,
        category,
        targetAmount,
        targetDate,
        description,
        milestones: getChecklistEditorItems('add-sonho')
      });
      saveState(state);
      triggerAutoSyncIfEnabled();

      closeModal('modal-add-sonho');
      formAddSonho.reset();
      setChecklistEditorItems('add-sonho', []);
      showToast('Sonho adicionado ao mural! ✨', 'success');
      refreshAllUI();
    });
  }


  // Formulário Editar Sonho do Casal
  const formEditSonho = document.getElementById('form-edit-sonho');
  if (formEditSonho) {
    formEditSonho.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('sonho-edit-id').value;
        const title = document.getElementById('sonho-edit-title').value.trim();
        const category = document.getElementById('sonho-edit-category').value;
        const status = document.getElementById('sonho-edit-status').value;
        const targetAmount = document.getElementById('sonho-edit-amount').value;
        const savedAmount = document.getElementById('sonho-edit-current').value;
        const targetDate = document.getElementById('sonho-edit-date').value;
        const description = document.getElementById('sonho-edit-desc').value.trim();

        if (!id || !title) return;

        updateSonho(state, id, {
          title,
          category,
          status,
          targetAmount,
          savedAmount,
          targetDate,
          description,
          milestones: getChecklistEditorItems('edit-sonho')
        });

        saveState(state);
        triggerAutoSyncIfEnabled();
        closeModal('modal-edit-sonho');
        showToast('Sonho atualizado com sucesso! ✨', 'success');
        refreshAllUI();
      } catch (err) {
        showToast('Erro ao editar: ' + err.message, 'error');
      }
    });
  }

}

// -------------------------------------------------------------
// MÓDULO DE AJUSTES & GOOGLE SHEETS
// -------------------------------------------------------------
function initSettingsModule() {
  const formSettings = document.getElementById('form-settings');
  const btnTestSheets = document.getElementById('btn-test-sheets');
  const btnSyncNow = document.getElementById('btn-sync-now');
  const btnRestoreSheets = document.getElementById('btn-restore-sheets');
  const btnExportJson = document.getElementById('btn-export-json');
  const inputImportJson = document.getElementById('input-import-json');

  const inputSheetsUrl = document.getElementById('settings-sheets-url');
  const inputSheetsToken = document.getElementById('settings-sheets-token');
  const autoSyncToggle = document.getElementById('settings-autosync-toggle');
  const soundToggle = document.getElementById('settings-sound-toggle');

  function syncSheetsInputsToState() {
    if (inputSheetsUrl) {
      state.settings.sheetsUrl = inputSheetsUrl.value.trim();
    }
    if (inputSheetsToken) {
      state.settings.sheetsToken = inputSheetsToken.value.trim();
    }
    if (autoSyncToggle) {
      state.settings.autoSync = autoSyncToggle.checked;
    }
    if (soundToggle) {
      state.settings.soundEnabled = soundToggle.checked;
    }
    saveState(state);
  }

  if (inputSheetsUrl) {
    inputSheetsUrl.addEventListener('input', syncSheetsInputsToState);
    inputSheetsUrl.addEventListener('change', syncSheetsInputsToState);
  }
  if (inputSheetsToken) {
    inputSheetsToken.addEventListener('input', syncSheetsInputsToState);
    inputSheetsToken.addEventListener('change', syncSheetsInputsToState);
  }
  if (autoSyncToggle) {
    autoSyncToggle.addEventListener('change', syncSheetsInputsToState);
  }
  if (soundToggle) {
    soundToggle.addEventListener('change', syncSheetsInputsToState);
  }

  if (formSettings) {
    formSettings.addEventListener('submit', (e) => {
      e.preventDefault();
      state.settings.sheetsUrl = document.getElementById('settings-sheets-url').value.trim();
      state.settings.sheetsToken = document.getElementById('settings-sheets-token').value.trim();
      state.settings.autoSync = document.getElementById('settings-autosync-toggle').checked;
      state.settings.soundEnabled = document.getElementById('settings-sound-toggle').checked;

      state.users.user1.name = document.getElementById('settings-user1-name').value.trim() || 'Matheus';
      state.users.user2.name = document.getElementById('settings-user2-name').value.trim() || 'Scarlet';

      saveState(state);
      showToast('Configurações salvas!', 'success');
      refreshAllUI();
    });
  }

  // Senhas Individuais para Matheus e Scarlet
  const btnPassMatheus = document.getElementById('btn-change-pass-matheus');
  const btnPassScarlet = document.getElementById('btn-change-pass-scarlet');
  const formPass = document.getElementById('form-change-password');
  const passUserId = document.getElementById('pass-modal-user-id');
  const passUserName = document.getElementById('pass-modal-user-name');
  const passNewInput = document.getElementById('pass-modal-new-input');
  const passConfirmInput = document.getElementById('pass-modal-confirm-input');
  const passError = document.getElementById('pass-modal-error');
  const biometricsToggle = document.getElementById('settings-biometrics-toggle');

  function openPasswordModal(uId, name) {
    if (passUserId) passUserId.value = uId;
    if (passUserName) passUserName.textContent = name;
    if (passNewInput) passNewInput.value = '';
    if (passConfirmInput) passConfirmInput.value = '';
    if (passError) passError.style.display = 'none';
    openModal('modal-change-password');
    if (passNewInput) passNewInput.focus();
  }

  if (btnPassMatheus) {
    btnPassMatheus.addEventListener('click', () => {
      openPasswordModal('matheus', state.users.user1.name || 'Matheus');
    });
  }

  if (btnPassScarlet) {
    btnPassScarlet.addEventListener('click', () => {
      openPasswordModal('scarlet', state.users.user2.name || 'Scarlet');
    });
  }

  if (formPass) {
    formPass.addEventListener('submit', (e) => {
      e.preventDefault();
      const uId = passUserId ? passUserId.value : 'matheus';
      const p1 = passNewInput ? passNewInput.value : '';
      const p2 = passConfirmInput ? passConfirmInput.value : '';

      if (p1 !== p2) {
        if (passError) {
          passError.textContent = 'As senhas digitadas não conferem.';
          passError.style.display = 'block';
        }
        return;
      }

      setUserPassword(uId, p1);
      if (!state.userPasswords || typeof state.userPasswords !== 'object') {
        state.userPasswords = {};
      }
      state.userPasswords[uId] = { updatedAt: new Date().toISOString() };
      saveState(state);
      closeModal('modal-change-password');
      showToast(`Senha de ${uId === 'scarlet' ? 'Scarlet' : 'Matheus'} salva com sucesso! 🔐`, 'success', 3500);
    });
  }

  if (biometricsToggle) {
    biometricsToggle.addEventListener('change', (e) => {
      setBiometricsEnabled(e.target.checked);
      showToast(e.target.checked ? 'Desbloqueio por biometria ativado!' : 'Desbloqueio por biometria desativado.', 'info');
    });
  }

  if (btnTestSheets) {
    btnTestSheets.addEventListener('click', async () => {
      syncSheetsInputsToState();
      const url = document.getElementById('settings-sheets-url').value;
      const token = document.getElementById('settings-sheets-token').value;
      btnTestSheets.disabled = true;
      btnTestSheets.textContent = 'Testando...';

      try {
        const res = await testSheetsConnection(url, token);
        showToast(res.message || 'Conexão com Google Sheets bem-sucedida!', 'success', 4000);
      } catch (err) {
        showToast(`Erro: ${err.message}`, 'error', 5000);
      } finally {
        btnTestSheets.disabled = false;
        btnTestSheets.textContent = 'Testar Conexão';
      }
    });
  }

  if (btnSyncNow) {
    btnSyncNow.addEventListener('click', async () => {
      syncSheetsInputsToState();
      btnSyncNow.disabled = true;
      btnSyncNow.textContent = 'Enviando...';
      const syncDot = document.getElementById('sync-dot');
      if (syncDot) syncDot.className = 'sync-status-indicator syncing';

      const stampAtStart = pendingPushStamp || Date.now();
      try {
        await mergeLatestCloudBeforePush(true);
        await backupToSheets(state);
        lastCloudContactAt = Date.now();
        clearPendingCloudPush(stampAtStart);
        isApplyingCloudState = true;
        try {
          saveState(state);
        } finally {
          isApplyingCloudState = false;
        }
        if (syncDot) {
          syncDot.className = 'sync-status-indicator synced';
          syncDot.title = `Sincronizado com Google Sheets às ${new Date().toLocaleTimeString('pt-BR')}`;
        }
        showToast('Backup no Google Sheets concluído com sucesso!', 'success', 3500);
      } catch (err) {
        showToast(`Falha no backup: ${err.message}`, 'error', 5000);
        if (syncDot) syncDot.className = 'sync-status-indicator error';
      } finally {
        btnSyncNow.disabled = false;
        btnSyncNow.textContent = 'Fazer Backup Agora';
        refreshAllUI();
      }
    });
  }

  if (btnRestoreSheets) {
    btnRestoreSheets.addEventListener('click', async () => {
      syncSheetsInputsToState();
      if (!confirm('Atenção: A restauração atualizará os dados locais com a versão mais recente salva na planilha. Deseja continuar?')) {
        return;
      }

      btnRestoreSheets.disabled = true;
      btnRestoreSheets.textContent = 'Restaurando da planilha...';

      try {
        const cloudData = await restoreFromSheets(state);
    if (cloudData) {
      const cloudRegCount = Array.isArray(cloudData.comprasRegistros) ? cloudData.comprasRegistros.length : 0;
      const cloudSummary = cloudData.settings && cloudData.settings.benefitsSummary;
      state = applyCloudBackup(state, cloudData);
      ensureRecoveredPurchases(state);
      syncPurchasesIntoCatalog(state);
      saveState(state);
      populateCategorySelects(state);
      refreshAllUI();

      const mergedRegCount = Array.isArray(state.comprasRegistros) ? state.comprasRegistros.length : 0;
      const localSummary = state.settings && state.settings.benefitsSummary;
      const summaryDiffers = !cloudSummary || (localSummary && (
        Math.abs((Number(localSummary.vaBalance) || 0) - (Number(cloudSummary.vaBalance) || 0)) > 0.01 ||
        Math.abs((Number(localSummary.vrBalance) || 0) - (Number(cloudSummary.vrBalance) || 0)) > 0.01
      ));
      if (mergedRegCount !== cloudRegCount || summaryDiffers) {
        backupToSheets(state).catch(e => console.warn('[Maracaju] Push pós-merge para Sheets falhou:', e.message));
      }
        } else {
          showToast('Nenhum dado encontrado na planilha.', 'info');
        }
      } catch (err) {
        showToast(`Erro na restauração: ${err.message}`, 'error', 5000);
      } finally {
        btnRestoreSheets.disabled = false;
        btnRestoreSheets.textContent = 'Restaurar do Google Sheets';
      }
    });
  }

  const btnRestoreInvoices = document.getElementById('btn-restore-invoices');
  if (btnRestoreInvoices) {
    btnRestoreInvoices.addEventListener('click', () => {
      // Ação explícita do usuário: limpa os túmulos dessas notas e as traz de volta.
      ensureRecoveredPurchases(state, { restoreDeleted: true });
      syncPurchasesIntoCatalog(state);
      saveState(state);
      refreshAllUI();
      showToast('🧾 Notas Fiscais recuperadas com sucesso!', 'success', 4000);
      backupToSheets(state).catch(e => console.warn('[Maracaju] Push pós-recuperação falhou:', e.message));
    });
  }

  if (btnExportJson) {
    btnExportJson.addEventListener('click', () => {
      exportBackupJson(state);
      showToast('Arquivo JSON de backup baixado!', 'success');
    });
  }

  if (inputImportJson) {
    inputImportJson.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      importBackupJson(file, state, (err, newState) => {
        if (err) {
          showToast(`Erro ao importar: ${err.message}`, 'error');
        } else {
          state = newState;
          showToast('Backup local importado com sucesso!', 'success');
          refreshAllUI();
        }
        inputImportJson.value = '';
      });
    });
  }
}

// -------------------------------------------------------------
// SINCRONIZAÇÃO EM NUVEM E PRIORIDADE GOOGLE SHEETS
// -------------------------------------------------------------
let autoSyncTimeout = null;

// --- Fila de envio confiável (computador ⇄ celular) ---
// Antes: se o envio falhasse (sem sinal, timeout do Apps Script, app fechado
// logo após o lançamento) ninguém tentava de novo, e o pull seguinte ainda
// podia sobrescrever a edição local com a versão antiga da planilha.
// Agora toda alteração local marca "envio pendente" (persistido), o envio é
// repetido com espera progressiva e, antes de gravar, a planilha é mesclada
// com prioridade para o aparelho (sem apagar o que o outro aparelho lançou).
const PENDING_PUSH_KEY = 'maracaju_pending_cloud_push';
const PUSH_RETRY_DELAYS = [3000, 8000, 20000, 45000, 90000];
const AUTO_SYNC_DEBOUNCE_MS = 400;
const PRE_PUSH_MERGE_SKIP_WINDOW_MS = 20000;
let pendingPushStamp = 0;
try { pendingPushStamp = Number(localStorage.getItem(PENDING_PUSH_KEY)) || 0; } catch (e) {}
let isPushingToCloud = false;
let pushRetryTimer = null;
let pushRetryAttempt = 0;
let lastCloudContactAt = 0;

function markPendingCloudPush() {
  pendingPushStamp = Date.now();
  try { localStorage.setItem(PENDING_PUSH_KEY, String(pendingPushStamp)); } catch (e) {}
}

function clearPendingCloudPush(stampAtStart) {
  // Só limpa se nada novo foi salvo enquanto o envio estava em andamento
  if (pendingPushStamp && pendingPushStamp > stampAtStart) return;
  pendingPushStamp = 0;
  try { localStorage.removeItem(PENDING_PUSH_KEY); } catch (e) {}
}

function hasPendingCloudPush() {
  return pendingPushStamp > 0;
}

function schedulePushRetry() {
  if (pushRetryTimer) return;
  const delay = PUSH_RETRY_DELAYS[Math.min(pushRetryAttempt, PUSH_RETRY_DELAYS.length - 1)];
  pushRetryAttempt++;
  pushRetryTimer = setTimeout(() => {
    pushRetryTimer = null;
    if (hasPendingCloudPush()) triggerAutoSyncIfEnabled(true);
  }, delay);
}

async function mergeLatestCloudBeforePush(force = false) {
  // Se o aparelho já sincronizou com a nuvem nos últimos 20s, evita um GET completo (~7s)
  // antes de cada clique, reduzindo o tempo de salvamento automático pela metade.
  if (!force && lastCloudContactAt > 0 && (Date.now() - lastCloudContactAt < PRE_PUSH_MERGE_SKIP_WINDOW_MS)) {
    return;
  }
  let cloudData = null;
  try {
    cloudData = await restoreFromSheets(state, null, null, 7000);
    lastCloudContactAt = Date.now();
  } catch (e) {
    console.warn('[Maracaju] Não consegui ler a planilha antes do envio:', e.message);
    return;
  }
  if (!cloudData) return;
  const cloudStamp = String(cloudData.lastUpdated || cloudData.updatedAt || '');
  const knownStamp = state.settings && state.settings.lastCloudUpdatedAt;
  if (cloudStamp && knownStamp && cloudStamp === knownStamp) return; // nada novo na nuvem
  isApplyingCloudState = true;
  try {
    state = mergeCloudWithLocalPriority(state, cloudData);
    ensureRecoveredPurchases(state);
    syncPurchasesIntoCatalog(state);
    if (!state.settings) state.settings = {};
    state.settings.lastCloudUpdatedAt = cloudStamp || new Date().toISOString();
    saveState(state);
  } finally {
    isApplyingCloudState = false;
  }
  if (!isUserBusyInUI()) {
    populateCategorySelects(state);
    refreshAllUI();
  }
}

function flushPendingCloudPushOnHide() {
  if (!state || !state.settings || !state.settings.sheetsUrl || state.settings.autoSync === false) return;
  if (!hasPendingCloudPush() && !autoSyncTimeout) return;
  if (autoSyncTimeout) {
    clearTimeout(autoSyncTimeout);
    autoSyncTimeout = null;
  }
  if (isPushingToCloud) return;
  const stampAtStart = pendingPushStamp || Date.now();
  backupToSheets(state, null, null, 15000, { keepalive: true })
    .then(() => {
      lastCloudContactAt = Date.now();
      clearPendingCloudPush(stampAtStart);
    })
    .catch(() => {});
}

function triggerAutoSyncIfEnabled(immediate = false) {
  if (!state.settings.sheetsUrl) return;
  // Respeita o botão "Sincronização automática" dos Ajustes. Antes o toggle
  // era ignorado e o app continuava enviando backups com ele desligado.
  if (state.settings.autoSync === false) return;

  const syncDot = document.getElementById('sync-dot');
  if (syncDot) {
    syncDot.className = 'sync-status-indicator syncing';
    syncDot.title = 'Salvando alterações na nuvem...';
  }

  const runSync = async () => {
    autoSyncTimeout = null;
    if (isPushingToCloud) {
      autoSyncTimeout = setTimeout(runSync, AUTO_SYNC_DEBOUNCE_MS);
      return;
    }
    isPushingToCloud = true;
    const stampAtStart = pendingPushStamp || Date.now();
    try {
      await mergeLatestCloudBeforePush(false);
      await backupToSheets(state, null, null, 25000);
      lastCloudContactAt = Date.now();
      if (state && state.settings) {
        state.settings.lastCloudUpdatedAt = state.lastUpdated;
      }
      clearPendingCloudPush(stampAtStart);
      pushRetryAttempt = 0;
      if (syncDot) {
        syncDot.className = 'sync-status-indicator synced';
        syncDot.title = `Sincronizado com Google Sheets às ${new Date().toLocaleTimeString('pt-BR')}`;
      }
    } catch (err) {
      console.warn('[Maracaju] Auto-sync falhou em background:', err);
      if (syncDot) {
        syncDot.className = 'sync-status-indicator error';
        syncDot.title = `Alterações salvas no aparelho — tentando enviar à nuvem (${err.message})`;
      }
      schedulePushRetry();
    } finally {
      isPushingToCloud = false;
    }
    // Algo foi salvo durante o envio: manda de novo rapidamente
    if (hasPendingCloudPush() && pendingPushStamp > stampAtStart && !autoSyncTimeout) {
      autoSyncTimeout = setTimeout(runSync, AUTO_SYNC_DEBOUNCE_MS);
    }
  };

  if (immediate) {
    if (autoSyncTimeout) clearTimeout(autoSyncTimeout);
    autoSyncTimeout = null;
    runSync();
  } else {
    if (autoSyncTimeout) clearTimeout(autoSyncTimeout);
    autoSyncTimeout = setTimeout(runSync, AUTO_SYNC_DEBOUNCE_MS);
  }
}

let lastSyncPullTime = 0;
let isSyncPulling = false;
// Enquanto aplicamos o pull, o saveState NÃO deve disparar um novo backup:
// era esse ciclo (pull → save → backup → re-render) que fazia a tela piscar.
let isApplyingCloudState = false;

function isUserBusyInUI() {
  if (typeof document === 'undefined') return false;
  if (document.visibilityState && document.visibilityState !== 'visible') return true;
  if (typeof activeModalStack !== 'undefined' && activeModalStack.length > 0) return true;
  const el = document.activeElement;
  if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName || '')) return true;
  return false;
}

async function syncPullFromSheets(silent = false) {
  if (!state || !state.settings || !state.settings.sheetsUrl) return;
  if (isSyncPulling) return;
  // Envio em andamento/agendado: ele mesmo mescla a planilha antes de gravar.
  if (isPushingToCloud || autoSyncTimeout) return;
  // Há alteração local não enviada: envia (com mescla) em vez de puxar por cima.
  if (hasPendingCloudPush() && state.settings.autoSync !== false) {
    triggerAutoSyncIfEnabled(true);
    return;
  }
  // Não recarrega/repinta a tela enquanto o usuário está em outra aba com um
  // modal aberto, digitando ou com o app em segundo plano (causava o "pisca").
  if (isUserBusyInUI()) return;

  const now = Date.now();
  if (silent && (now - lastSyncPullTime < 10000)) {
    return;
  }

  isSyncPulling = true;
  lastSyncPullTime = now;

  const syncDot = document.getElementById('sync-dot');
  if (syncDot) {
    syncDot.className = 'sync-status-indicator syncing';
    syncDot.title = 'Buscando versão mais recente na planilha...';
  }

  try {
    const cloudData = await restoreFromSheets(state);
    lastCloudContactAt = Date.now();
    if (cloudData) {
      const cloudStamp = String(cloudData.lastUpdated || cloudData.updatedAt || '');
      const knownStamp = state.settings && state.settings.lastCloudUpdatedAt;
      // Nada mudou na planilha: não re-renderiza nada (evita flicker a cada 30s).
      if (silent && cloudStamp && knownStamp && cloudStamp === knownStamp) {
        if (syncDot) {
          syncDot.className = 'sync-status-indicator synced';
          syncDot.title = `Planilha sincronizada às ${new Date().toLocaleTimeString('pt-BR')}`;
        }
        isSyncPulling = false;
        return;
      }

      const cloudRegCount = Array.isArray(cloudData.comprasRegistros) ? cloudData.comprasRegistros.length : 0;
      isApplyingCloudState = true;
      try {
        state = hasPendingCloudPush()
          ? mergeCloudWithLocalPriority(state, cloudData)
          : applyCloudBackup(state, cloudData);
        ensureRecoveredPurchases(state);
        syncPurchasesIntoCatalog(state);
        if (!state.settings) state.settings = {};
        state.settings.lastCloudUpdatedAt = cloudStamp || new Date().toISOString();
        saveState(state);
      } finally {
        isApplyingCloudState = false;
      }
      populateCategorySelects(state);
      refreshAllUI();

      const mergedRegCount = Array.isArray(state.comprasRegistros) ? state.comprasRegistros.length : 0;
      const cloudDeletedCount = Object.keys((cloudData.deletedIds && cloudData.deletedIds.comprasRegistros) || {}).length;
      const localDeletedCount = Object.keys((state.deletedIds && state.deletedIds.comprasRegistros) || {}).length;
      // Também empurra quando o merge REMOVEU algo (túmulo de exclusão ou
      // duplicata histórica): sem isso a planilha continuaria com o registro
      // apagado e os outros aparelhos/Matrix o leriam de novo.
      if (mergedRegCount !== cloudRegCount || localDeletedCount > cloudDeletedCount) {
        console.log(`[Maracaju] Sincronizando estado conciliado para a planilha (${mergedRegCount} vs ${cloudRegCount} registros, ${localDeletedCount} exclusões)...`);
        backupToSheets(state).catch(e => console.warn('[Maracaju] Push pós-pull falhou:', e.message));
      }

      if (syncDot) {
        syncDot.className = 'sync-status-indicator synced';
        syncDot.title = `Planilha sincronizada às ${new Date().toLocaleTimeString('pt-BR')}`;
      }

      if (!silent) {
        showToast('☁️ Dados atualizados da planilha!', 'success', 3000);
      }
    }
  } catch (err) {
    console.warn('[Maracaju] Sincronização inicial com Sheets falhou (usando cache local):', err.message);
    if (syncDot) {
      syncDot.className = 'sync-status-indicator ' + (state.settings.sheetsUrl ? 'synced' : '');
      syncDot.title = state.settings.sheetsUrl ? 'Google Sheets Conectado (offline temporário)' : 'Sem sincronização ativa';
    }
  } finally {
    isSyncPulling = false;
  }
}

// -------------------------------------------------------------
// MÓDULO DE MERCADO & LISTA DE COMPRAS
// -------------------------------------------------------------
function initComprasModule() {
  // Delegador de cliques compartilhado entre a aba Gastos & Notas e a aba Lista de Mercado
  const handleComprasClick = (e) => {
    const viewBtn = e.target.closest('[data-compras-view]');
    if (viewBtn) {
      currentComprasView = viewBtn.getAttribute('data-compras-view') || 'lista';
      playSubtleClick(state.settings.soundEnabled);
      renderComprasTab(state, currentComprasCategory, currentComprasView);
      return;
    }

    const catChip = e.target.closest('[data-compras-cat]');
    if (catChip) {
      currentComprasCategory = catChip.getAttribute('data-compras-cat') || 'todas';
      playSubtleClick(state.settings.soundEnabled);
      renderComprasTab(state, currentComprasCategory, currentComprasView);
      return;
    }

    const monthBtn = e.target.closest('[data-analytics-month]');
    if (monthBtn) {
      const mKey = monthBtn.getAttribute('data-analytics-month');
      setAnalyticsMonth(mKey);
      playSubtleClick(state.settings.soundEnabled);
      renderComprasTab(state, currentComprasCategory, currentComprasView);
      return;
    }

    const addCatBtn = e.target.closest('[data-open-category-modal]');
    if (addCatBtn) {
      openCategoryEditorModal('compras');
      return;
    }
  };

  const comprasTab = document.getElementById('tab-compras');
  if (comprasTab) {
    comprasTab.addEventListener('click', handleComprasClick);
  }
  const listaTab = document.getElementById('tab-lista');
  if (listaTab) {
    listaTab.addEventListener('click', handleComprasClick);
  }

  // Interações na Lista de Itens (Marcar comprado, fotos, editar, excluir)
  const shoppingListEl = document.getElementById('shopping-items-list');
  if (shoppingListEl) {
    shoppingListEl.addEventListener('change', async (e) => {
      if (e.target.classList.contains('shopping-checkbox')) {
        const itemId = e.target.getAttribute('data-id');
        const item = toggleShoppingItem(state, itemId);
        saveState(state);
        triggerAutoSyncIfEnabled();

        if (item && item.bought) {
          playTaskCompleteSound(state.settings.soundEnabled);
          showToast('Item marcado como comprado! ✓', 'success', 2000);
        } else {
          playSubtleClick(state.settings.soundEnabled);
        }

        renderComprasTab(state, currentComprasCategory, currentComprasView);
        return;
      }

      // Adicionar foto do item (câmera ou galeria)
      if (e.target.classList.contains('input-shopping-add-photo')) {
        const itemId = e.target.getAttribute('data-shopping-id');
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        try {
          showToast('Processando foto do item...', 'info', 1800);
          const compressed = await compressImageFile(file, 800, 0.72);
          addPhotoToShoppingItem(state, itemId, compressed);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Foto do item anexada com sucesso! 📷', 'success');
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        } catch (err) {
          showToast(`Erro na foto: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      }
    });

    shoppingListEl.addEventListener('click', (e) => {
      // Visualizar foto em tamanho ampliado
      const thumb = e.target.closest('[data-view-photo]');
      if (thumb && !e.target.classList.contains('carro-thumb-delete')) {
        const src = thumb.getAttribute('data-view-photo');
        const modalImg = document.getElementById('photo-viewer-target');
        if (modalImg) modalImg.src = src;
        openModal('modal-photo-viewer');
        return;
      }

      // Deletar foto do item de compras
      const delPhotoBtn = e.target.closest('[data-del-shopping-photo]');
      if (delPhotoBtn) {
        const itemId = delPhotoBtn.getAttribute('data-del-shopping-photo');
        const pIdx = parseInt(delPhotoBtn.getAttribute('data-photo-idx'), 10);
        if (confirm('Excluir foto deste item?')) {
          removePhotoFromShoppingItem(state, itemId, pIdx);
          saveState(state);
          triggerAutoSyncIfEnabled();
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        }
        return;
      }

      // Editar Item
      const editBtn = e.target.closest('[data-edit-shopping]');
      if (editBtn) {
        const itemId = editBtn.getAttribute('data-edit-shopping');
        const item = (state.compras || []).find(i => i.id === itemId);
        if (item) {
          populateCategorySelects(state);
          document.getElementById('shopping-edit-id').value = item.id;
          document.getElementById('shopping-edit-title').value = item.title || item.name || '';
          document.getElementById('shopping-edit-category').value = item.category || 'outros';
          const qtyParsed = parseQuantity(item.quantity || item.qty);
          document.getElementById('shopping-edit-qty').value = qtyParsed.text;
          const uPrice = item.unitPrice !== undefined ? item.unitPrice : (item.price || 0);
          document.getElementById('shopping-edit-price').value = uPrice ? formatCurrency(uPrice) : '';
          document.getElementById('shopping-edit-suggested-by').value = item.suggestedBy || 'ambos';
          document.getElementById('shopping-edit-notes').value = item.notes || '';
          updateShoppingSubtotalPreview('edit');
          openModal('modal-edit-shopping-item');
        }
        return;
      }

      // Excluir Item
      const delBtn = e.target.closest('[data-delete-shopping]');
      if (delBtn) {
        const itemId = delBtn.getAttribute('data-delete-shopping');
        if (confirm('Deseja remover este item da lista de compras?')) {
          markDeleted(state, 'compras', itemId);
          deleteShoppingItem(state, itemId);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Item removido da lista', 'info');
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        }
      }
    });
  }

  // Interações nas Notas Fiscais Registradas (Ordenação, Busca, Expandir/Recolher, Fotos e Exclusão)
  const purchasesContainer = document.getElementById('market-purchases-container');
  if (purchasesContainer) {
    // Busca em tempo real com preservação do foco
    purchasesContainer.addEventListener('input', (e) => {
      if (e.target.id === 'purchases-filter-search') {
        // A URL do Apps Script pode ser colada aqui por engano; o ui.js ignora
        // URL como filtro e mostra um banner com "Salvar em Ajustes".
        currentPurchasesSearch = e.target.value;
        renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
        const newInput = document.getElementById('purchases-filter-search');
        if (newInput) {
          newInput.focus();
          newInput.setSelectionRange(newInput.value.length, newInput.value.length);
        }
      }
    });

    purchasesContainer.addEventListener('change', async (e) => {
      // Ordenação das compras (por data, nome do mercado ou valor)
      if (e.target.id === 'purchases-sort-select') {
        currentPurchasesSort = e.target.value;
        playSubtleClick(state.settings.soundEnabled);
        renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
        return;
      }

      // Adicionar foto do cupom fiscal / produtos (câmera ou galeria)
      if (e.target.classList.contains('input-purchase-add-photo')) {
        const purchaseId = e.target.getAttribute('data-purchase-id');
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        try {
          showToast('Processando foto do comprovante...', 'info', 1800);
          const compressed = await compressImageFile(file, 800, 0.72);
          addPhotoToMarketPurchase(state, purchaseId, compressed);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Foto do cupom anexada com sucesso! 🧾📷', 'success');
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        } catch (err) {
          showToast(`Erro na foto: ${err.message}`, 'error');
        } finally {
          e.target.value = '';
        }
      }
    });

    // Persiste o estado expandido/recolhido de cada compra entre re-renders do auto-sync
    purchasesContainer.addEventListener('toggle', (e) => {
      const det = e.target;
      if (det && det.classList && det.classList.contains('market-receipt-items-details')) {
        const pid = det.getAttribute('data-purchase-details');
        if (pid) setPurchaseCollapsed(pid, !det.open);
      }
    }, true);

    purchasesContainer.addEventListener('click', (e) => {
      // Expandir todos os itens de todas as notas
      const expandAllBtn = e.target.closest('#btn-expand-all-purchases');
      if (expandAllBtn) {
        const allDetails = purchasesContainer.querySelectorAll('.market-receipt-items-details');
        setAllPurchasesCollapsed([], false);
        allDetails.forEach(d => { d.open = true; });
        playSubtleClick(state?.settings?.soundEnabled);
        showToast('Todos os itens expostos', 'info', 1500);
        return;
      }

      // Recolher todos os itens de todas as notas
      const collapseAllBtn = e.target.closest('#btn-collapse-all-purchases');
      if (collapseAllBtn) {
        const allDetails = purchasesContainer.querySelectorAll('.market-receipt-items-details');
        const ids = Array.from(allDetails).map(d => d.getAttribute('data-purchase-details')).filter(Boolean);
        setAllPurchasesCollapsed(ids, true);
        allDetails.forEach(d => { d.open = false; });
        playSubtleClick(state?.settings?.soundEnabled);
        showToast('Todos os itens recolhidos', 'info', 1500);
        return;
      }

      // URL do Apps Script colada por engano na busca: salva no lugar certo
      const useScriptUrlBtn = e.target.closest('#btn-use-purchases-script-url');
      if (useScriptUrlBtn) {
        const inputUrl = document.getElementById('purchases-filter-search');
        const scriptUrl = (inputUrl ? inputUrl.value : currentPurchasesSearch || '').trim();
        if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec(?:\?.*)?$/i.test(scriptUrl)) {
          showToast('URL inválida. Copie o link completo do Apps Script terminado em /exec.', 'warning', 5000);
          return;
        }
        state.settings.sheetsUrl = scriptUrl;
        const settingsInput = document.getElementById('settings-sheets-url');
        if (settingsInput) settingsInput.value = scriptUrl;
        saveState(state);
        currentPurchasesSearch = '';
        triggerAutoSyncIfEnabled();
        renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
        playSubtleClick(state?.settings?.soundEnabled);
        showToast('URL do Apps Script salva em Ajustes → Sincronização.', 'success', 5000);
        return;
      }

      // Descartar a URL colada na busca
      const clearPurchasesUrlBtn = e.target.closest('#btn-clear-purchases-url');
      if (clearPurchasesUrlBtn) {
        currentPurchasesSearch = '';
        renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
        return;
      }

      // Limpar filtro de busca
      const clearFilterBtn = e.target.closest('#btn-clear-purchases-filter');
      if (clearFilterBtn) {
        currentPurchasesSearch = '';
        renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
        return;
      }

      // Visualizar foto em tamanho ampliado
      const thumb = e.target.closest('[data-view-photo]');
      if (thumb && !e.target.classList.contains('carro-thumb-delete')) {
        const src = thumb.getAttribute('data-view-photo');
        const modalImg = document.getElementById('photo-viewer-target');
        if (modalImg) modalImg.src = src;
        openModal('modal-photo-viewer');
        return;
      }

      // Deletar foto do registro de compra
      const delPhotoBtn = e.target.closest('[data-del-purchase-photo]');
      if (delPhotoBtn) {
        const purchaseId = delPhotoBtn.getAttribute('data-del-purchase-photo');
        const pIdx = parseInt(delPhotoBtn.getAttribute('data-photo-idx'), 10);
        if (confirm('Excluir foto deste comprovante?')) {
          removePhotoFromMarketPurchase(state, purchaseId, pIdx);
          saveState(state);
          triggerAutoSyncIfEnabled();
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        }
        return;
      }

      
      // Editar registro de compra / nota fiscal
      const editPurBtn = e.target.closest('[data-edit-purchase]');
      if (editPurBtn) {
        const purchaseId = editPurBtn.getAttribute('data-edit-purchase');
        const p = (state.comprasRegistros || []).find(item => item.id === purchaseId);
        if (p) {
          document.getElementById('purchase-edit-id').value = p.id;
          document.getElementById('purchase-edit-market').value = p.marketName || '';
          document.getElementById('purchase-edit-date').value = p.date || '';
          document.getElementById('purchase-edit-total').value = p.total ? formatCurrency(p.total) : '';
          document.getElementById('purchase-edit-notes').value = p.notes || '';
          let paySelect = document.getElementById('purchase-edit-payment-method');
          if (!paySelect) {
            const notesGroup = document.getElementById('purchase-edit-notes')?.closest('.form-group');
            if (notesGroup) {
              const payGroup = document.createElement('div');
              payGroup.className = 'form-group';
              payGroup.id = 'purchase-edit-payment-group';
              payGroup.innerHTML = `
                <label class="form-label">Forma de Pagamento</label>
                <select id="purchase-edit-payment-method" class="form-control" style="font-weight: 700;">
                  <option value="va">VA</option>
                  <option value="vr">VR</option>
                  <option value="pix">PIX</option>
                  <option value="credito">CREDITO</option>
                  <option value="debito">DEBITO</option>
                  <option value="dinheiro">DINHEIRO</option>
                </select>
              `;
              notesGroup.parentNode.insertBefore(payGroup, notesGroup);
              paySelect = document.getElementById('purchase-edit-payment-method');
            }
          }
          if (paySelect) {
            paySelect.value = p.paymentMethod || 'va';
          }
          if (editSplitCtrl) {
            editSplitCtrl.setValues(p.splitPayment, p.total);
          }
          openModal('modal-edit-purchase');
        }
        return;
      }

      const delBtn = e.target.closest('[data-delete-purchase]');
      if (delBtn) {
        const purchaseId = delBtn.getAttribute('data-delete-purchase');
        if (confirm('Deseja excluir este registro de nota fiscal de compra?')) {
          markPurchaseDeleted(state, purchaseId);
          deleteMarketPurchase(state, purchaseId);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Registro de compra excluído', 'info');
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        }
      }
    });
  }


  // Formulário Editar Registro de Compra / Nota Fiscal
  const formEditPurchase = document.getElementById('form-edit-purchase');
  const editSplitCtrl = setupSplitPaymentController({
    toggleEl: document.getElementById('purchase-edit-split-toggle'),
    singleContainerEl: document.getElementById('purchase-edit-single-pay-container'),
    splitContainerEl: document.getElementById('purchase-edit-split-container'),
    getTotalFn: () => parseCurrency(document.getElementById('purchase-edit-total')?.value || 0),
    method1El: document.getElementById('purchase-edit-split-method-1'),
    amount1El: document.getElementById('purchase-edit-split-amount-1'),
    method2El: document.getElementById('purchase-edit-split-method-2'),
    amount2El: document.getElementById('purchase-edit-split-amount-2'),
    statusEl: document.getElementById('purchase-edit-split-status')
  });

  const editTotalInput = document.getElementById('purchase-edit-total');
  if (editTotalInput) {
    editTotalInput.addEventListener('input', () => editSplitCtrl?.updateOnTotalChange());
    editTotalInput.addEventListener('change', () => editSplitCtrl?.updateOnTotalChange());
  }

  if (formEditPurchase) {
    formEditPurchase.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const id = document.getElementById('purchase-edit-id').value;
        const marketName = document.getElementById('purchase-edit-market').value.trim();
        const date = document.getElementById('purchase-edit-date').value;
        const total = document.getElementById('purchase-edit-total').value;
        const notes = document.getElementById('purchase-edit-notes').value.trim();
        const paymentMethod = document.getElementById('purchase-edit-payment-method')?.value || 'va';

        if (!id || !marketName) return;

        const numTotal = parseCurrency(total);
        const splitResult = editSplitCtrl ? editSplitCtrl.getSplitData(numTotal) : { enabled: false };
        if (splitResult.error) {
          showToast(splitResult.error, 'warning', 4000);
          return;
        }

        updateMarketPurchase(state, id, {
          marketName,
          date,
          total: numTotal,
          notes,
          paymentMethod: splitResult.enabled ? splitResult.primaryMethod : paymentMethod,
          splitPayment: splitResult.enabled ? splitResult.splitPayment : null,
          payments: splitResult.enabled ? splitResult.payments : null
        });

        saveState(state);
        triggerAutoSyncIfEnabled();
        closeModal('modal-edit-purchase');
        showToast('Registro de compra atualizado com sucesso!', 'success');
        renderComprasTab(state, currentComprasCategory, currentComprasView);
      } catch (err) {
        showToast('Erro ao editar: ' + err.message, 'error');
      }
    });
  }


  // Botão Limpar Comprados
  const btnClearBought = document.getElementById('btn-clear-bought-items');
  if (btnClearBought) {
    btnClearBought.addEventListener('click', () => {
      const boughtIds = (Array.isArray(state.compras) ? state.compras : [])
        .filter(i => i && i.bought && i.id)
        .map(i => i.id);
      const removedCount = clearBoughtItems(state);
      if (removedCount === 0) {
        showToast('Nenhum item marcado como comprado para limpar.', 'info');
        return;
      }
      boughtIds.forEach(id => markDeleted(state, 'compras', id));
      saveState(state);
      triggerAutoSyncIfEnabled();
      showToast(`${removedCount} ${removedCount === 1 ? 'item comprado foi limpo' : 'itens comprados foram limpos'} da lista! 🧹`, 'success');
      renderComprasTab(state, currentComprasCategory, currentComprasView);
    });
  }

  // Formulário Adicionar Item na Lista
  const formAddShopping = document.getElementById('form-add-shopping-item');
  if (formAddShopping) {
    formAddShopping.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const title = document.getElementById('shopping-input-title').value.trim();
        const category = document.getElementById('shopping-input-category').value || 'outros';
        const quantity = document.getElementById('shopping-input-qty').value.trim() || '1 un';
        const priceRaw = document.getElementById('shopping-input-price').value;
        const price = parseCurrency(priceRaw);
        const suggestedBy = document.getElementById('shopping-input-suggested-by').value || state.activeUserId;
        const notes = document.getElementById('shopping-input-notes').value.trim();

        if (!title) {
          showToast('Digite o nome do item a comprar.', 'warning');
          return;
        }

        addShoppingItem(state, {
          name: title,
          title,
          qty: quantity,
          quantity,
          category,
          price,
          suggestedBy,
          notes
        }, state.activeUserId);

        saveState(state);
        triggerAutoSyncIfEnabled();

        closeModal('modal-add-shopping-item');
        formAddShopping.reset();
        updateShoppingSubtotalPreview('input');
        showToast('Item adicionado à lista de compras! 🛒', 'success');
        renderComprasTab(state, currentComprasCategory, currentComprasView);
      } catch (err) {
        console.error('Erro ao adicionar item de compras:', err);
        showToast(err.message || 'Erro ao adicionar item.', 'error');
      }
    });
  }

  // Formulário Editar Item
  const formEditShopping = document.getElementById('form-edit-shopping-item');
  if (formEditShopping) {
    formEditShopping.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const itemId = document.getElementById('shopping-edit-id').value;
        const title = document.getElementById('shopping-edit-title').value.trim();
        const category = document.getElementById('shopping-edit-category').value;
        const quantity = document.getElementById('shopping-edit-qty').value.trim();
        const priceRaw = document.getElementById('shopping-edit-price').value;
        const price = parseCurrency(priceRaw);
        const suggestedBy = document.getElementById('shopping-edit-suggested-by').value;
        const notes = document.getElementById('shopping-edit-notes').value.trim();

        if (!title || !itemId) return;

        updateShoppingItem(state, itemId, {
          name: title,
          title,
          qty: quantity,
          quantity,
          category,
          price,
          suggestedBy,
          notes
        });

        saveState(state);
        triggerAutoSyncIfEnabled();

        closeModal('modal-edit-shopping-item');
        showToast('Item atualizado com sucesso!', 'success');
        renderComprasTab(state, currentComprasCategory, currentComprasView);
      } catch (err) {
        console.error('Erro ao editar item:', err);
        showToast(err.message || 'Erro ao atualizar item.', 'error');
      }
    });
  }

  // Atualização em tempo real de Subtotal Estimado nos modais de Compra
  function updateShoppingSubtotalPreview(prefix) {
    const qtyInput = document.getElementById(`shopping-${prefix}-qty`);
    const priceInput = document.getElementById(`shopping-${prefix}-price`);
    const box = document.getElementById(`shopping-${prefix}-subtotal-box`);
    const valSpan = document.getElementById(`shopping-${prefix}-subtotal-val`);
    if (!qtyInput || !priceInput || !box || !valSpan) return;

    const rawQty = qtyInput.value;
    const rawPrice = priceInput.value;
    const parsedQty = parseQuantity(rawQty);
    const unitPrice = parseCurrency(rawPrice);

    if (unitPrice > 0) {
      const total = Math.round(unitPrice * parsedQty.count * 100) / 100;
      box.style.display = 'block';
      if (parsedQty.count > 1) {
        valSpan.textContent = `${parsedQty.text} × ${formatCurrencyWithSymbol(unitPrice)} = ${formatCurrencyWithSymbol(total)}`;
      } else {
        valSpan.textContent = `${parsedQty.text} = ${formatCurrencyWithSymbol(total)}`;
      }
    } else {
      box.style.display = 'none';
    }
  }

  ['input', 'change', 'keyup'].forEach(evt => {
    const addQtyEl = document.getElementById('shopping-input-qty');
    const addPriceEl = document.getElementById('shopping-input-price');
    if (addQtyEl) addQtyEl.addEventListener(evt, () => updateShoppingSubtotalPreview('input'));
    if (addPriceEl) addPriceEl.addEventListener(evt, () => updateShoppingSubtotalPreview('input'));

    const editQtyEl = document.getElementById('shopping-edit-qty');
    const editPriceEl = document.getElementById('shopping-edit-price');
    if (editQtyEl) editQtyEl.addEventListener(evt, () => updateShoppingSubtotalPreview('edit'));
    if (editPriceEl) editPriceEl.addEventListener(evt, () => updateShoppingSubtotalPreview('edit'));
  });
}

// -------------------------------------------------------------
// LEITOR DE NOTAS FISCAIS (NFC-e QR CODE) & REGISTRO AUTOMÁTICO
// -------------------------------------------------------------

  // -----------------------------------------------------------
  // UPLOAD E PROCESSAMENTO DE NOTA FISCAL EM PDF
  // -----------------------------------------------------------
  const inputPdf = document.getElementById('input-upload-pdf-nfce');
  if (inputPdf) {
    inputPdf.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      try {
        showToast('Lendo e analisando nota fiscal em PDF... 📄🔍', 'info', 3000);
        const pdfText = await extractTextFromPdfFile(file);
        const invoiceData = parseNfceDanfeText(pdfText);

        if (!invoiceData || invoiceData.items.length === 0) {
          throw new Error('Não foi possível identificar os itens da compra neste PDF.');
        }

        // Se algum item já tiver sido apelidado no catálogo anteriormente, reaproveita o apelido!
        invoiceData.items.forEach(it => {
          const known = findCatalogProduct(state, { code: it.code, rawName: it.rawName });
          if (known && known.alias) {
            it.alias = known.alias;
            if (known.category) it.category = known.category;
            if (known.photos && known.photos.length > 0) it.photos = [...known.photos];
          }
        });

        currentPendingPdfInvoice = invoiceData;

        // AUTO-SAVE IMEDIATO: Salva a nota e todos os itens no histórico e catálogo
        const existingIdx = (state.comprasRegistros || []).findIndex(p => p.nfeKey && p.nfeKey === invoiceData.nfeKey);
        let savedPurchase;
        if (existingIdx >= 0) {
          state.comprasRegistros[existingIdx].items = [...invoiceData.items];
          state.comprasRegistros[existingIdx].total = invoiceData.total;
          state.comprasRegistros[existingIdx].marketName = invoiceData.marketName;
          savedPurchase = state.comprasRegistros[existingIdx];
        } else {
          savedPurchase = addMarketPurchase(state, {
            marketName: invoiceData.marketName,
            date: invoiceData.date,
            total: invoiceData.total,
            nfeKey: invoiceData.nfeKey,
            items: invoiceData.items,
            notes: `${invoiceData.items.length} itens (importados via PDF)`
          });
        }

        // Grava e memoriza todos os produtos no Catálogo Inteligente
        registerInvoiceInCatalog(state, invoiceData);

        // Salva estado e dispara sincronização com Google Sheets
        saveState(state);
        triggerAutoSyncIfEnabled();
        updateCatalogDatalist(state);

        // Muda a visualização para a aba de notas e atualiza toda a interface imediatamente
        currentComprasView = 'notas';
        refreshAllUI();

        // Abre o modal de conferência / apelidos
        renderPdfInvoiceConfirmation(state, invoiceData);
        openModal('modal-confirm-pdf-invoice');

        showToast(`🎉 Nota do ${invoiceData.marketName || 'Mercado'} salva! ${invoiceData.items.length} produtos registrados no app!`, 'success', 4500);
      } catch (err) {
        console.error('Erro ao ler PDF:', err);
        showToast('Erro ao processar PDF da nota: ' + err.message, 'error', 5000);
      } finally {
        inputPdf.value = '';
      }
    });
  }

  // Botão: Adicionar TODOS os itens da nota fiscal diretamente à Lista do Mês
  const btnAddAllPdfToList = document.getElementById('btn-add-all-pdf-to-list');
  if (btnAddAllPdfToList) {
    btnAddAllPdfToList.addEventListener('click', () => {
      if (!currentPendingPdfInvoice || !currentPendingPdfInvoice.items) return;

      currentPendingPdfInvoice.items.forEach(it => {
        addShoppingItem(state, {
          name: it.alias || it.rawName,
          category: it.category || 'mercearia',
          qty: `${it.qty} ${it.unit || 'un'}`,
          unitPrice: it.unitPrice,
          price: it.unitPrice,
          notes: `Importado de ${escapeHtmlText(currentPendingPdfInvoice.marketName || 'Supermercado')}`
        });
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      refreshAllUI();
      showToast(`🛒 ${currentPendingPdfInvoice.items.length} itens colocados na sua Lista de Compras do Mês!`, 'success', 4000);
    });
  }

  // Botão rápido "+ Lista" a partir de qualquer produto nas Notas Fiscais
  const purchasesListContainer = document.getElementById('market-purchases-container');
  if (purchasesListContainer) {
    purchasesListContainer.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-quick-add-receipt-item]');
      if (!addBtn) return;

      const itemIdentifier = addBtn.getAttribute('data-quick-add-receipt-item');
      if (!itemIdentifier) return;

      // Busca no catálogo ou nos registros de compras
      let foundItem = findCatalogProduct(state, { code: itemIdentifier, rawName: itemIdentifier, alias: itemIdentifier });
      const itemName = foundItem ? (foundItem.alias || foundItem.rawName) : itemIdentifier;
      const itemCat = foundItem ? (foundItem.category || 'mercearia') : 'mercearia';
      const itemPrice = foundItem ? (foundItem.lastPrice || 0) : 0;
      const itemUnit = foundItem ? (foundItem.unit || 'un') : 'un';

      addShoppingItem(state, {
        name: itemName,
        category: itemCat,
        qty: `1 ${itemUnit}`,
        unitPrice: itemPrice,
        price: itemPrice,
        notes: foundItem ? `Última compra em ${foundItem.lastMarket || 'Supermercado'}` : ''
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      refreshAllUI();
      showToast(`✓ "${itemName}" adicionado à Lista de Compras do Mês! 🛒`, 'success', 3000);
    });
  }

  // Interações no Modal de Confirmação do PDF (Fotos e Checkbox)
  const pdfContainer = document.getElementById('pdf-extracted-items-list');
  if (pdfContainer) {
    pdfContainer.addEventListener('change', async (e) => {
      // Bater foto ou carregar imagem para item da nota
      if (e.target.classList.contains('input-pdf-item-photo')) {
        const idx = parseInt(e.target.getAttribute('data-idx'), 10);
        const file = e.target.files && e.target.files[0];
        if (!file || !currentPendingPdfInvoice) return;

        try {
          showToast('Anexando foto do produto...', 'info', 1500);
          const compressed = await compressImageFile(file, 800, 0.72);
          const item = currentPendingPdfInvoice.items[idx];
          if (item) {
            if (!item.photos) item.photos = [];
            item.photos.push(compressed);
            const ind = document.getElementById(`pdf-photo-indicator-${idx}`);
            if (ind) ind.style.display = 'inline';
            showToast('Foto vinculada ao item! 📷', 'success');
          }
        } catch (err) {
          showToast('Erro na foto: ' + err.message, 'error');
        }
      }

      if (e.target.classList.contains('pdf-item-include')) {
        const card = e.target.closest('.pdf-item-card');
        if (card) {
          card.classList.toggle('unselected', !e.target.checked);
        }
      }
    });
  }

  // Salvar Nota Fiscal em PDF & Gravar no Catálogo
  const btnSavePdf = document.getElementById('btn-save-pdf-invoice');
  if (btnSavePdf) {
    btnSavePdf.addEventListener('click', () => {
      if (!currentPendingPdfInvoice) return;

      const marketInput = document.getElementById('pdf-invoice-market-name');
      const marketName = (marketInput ? marketInput.value : '').trim() || currentPendingPdfInvoice.marketName || 'Supermercado';
      currentPendingPdfInvoice.marketName = marketName;
      const pdfPayMethod = document.getElementById('pdf-invoice-payment-method')?.value || 'va';
      currentPendingPdfInvoice.paymentMethod = pdfPayMethod;

      const container = document.getElementById('pdf-extracted-items-list');
      const itemCards = container ? container.querySelectorAll('.pdf-item-card') : [];

      const itemsToKeep = [];
      const itemsToAddToList = [];

      itemCards.forEach(card => {
        const idx = parseInt(card.getAttribute('data-pdf-item-idx'), 10);
        const it = currentPendingPdfInvoice.items[idx];
        if (!it) return;

        const checkInc = card.querySelector('.pdf-item-include');
        if (checkInc && !checkInc.checked) return;

        const aliasInput = card.querySelector('.pdf-item-alias');
        if (aliasInput && aliasInput.value.trim()) {
          it.alias = aliasInput.value.trim();
        }

        const catSelect = card.querySelector('.pdf-item-category');
        if (catSelect && catSelect.value) {
          it.category = catSelect.value;
        }

        const addToListCheck = card.querySelector('.pdf-item-add-to-list');
        if (addToListCheck && addToListCheck.checked) {
          itemsToAddToList.push(it);
        }

        itemsToKeep.push(it);
      });

      currentPendingPdfInvoice.items = itemsToKeep;

      // Atualiza o registro da compra na lista de notas fiscais
      const regIdx = (state.comprasRegistros || []).findIndex(p => p.nfeKey && p.nfeKey === currentPendingPdfInvoice.nfeKey);
      if (regIdx >= 0) {
        state.comprasRegistros[regIdx].marketName = marketName;
        state.comprasRegistros[regIdx].paymentMethod = pdfPayMethod;
        state.comprasRegistros[regIdx].items = itemsToKeep;
      }

      // Atualiza o Catálogo Inteligente com os apelidos definidos
      registerInvoiceInCatalog(state, currentPendingPdfInvoice);

      // Coloca na lista do mês os itens que o usuário solicitou
      itemsToAddToList.forEach(it => {
        const res = addShoppingItem(state, {
          name: it.alias || it.rawName,
          category: it.category || 'mercearia',
          qty: `${it.qty} ${it.unit || 'un'}`,
          unitPrice: it.unitPrice,
          price: it.unitPrice,
          notes: `Comprado em ${marketName}`
        });
        const createdItem = res.item || res;
        if (it.photos && it.photos.length > 0) {
          createdItem.photos = [...it.photos];
        }
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-confirm-pdf-invoice');

      playTaskCompleteSound(state.settings.soundEnabled);
      showToast(`✨ Catálogo atualizado com ${itemsToKeep.length} produtos!`, 'success', 3500);

      updateCatalogDatalist(state);
      refreshAllUI();
      if (currentPendingPdfInvoice) {
        checkAndPromptMatchedShoppingItems(currentPendingPdfInvoice);
      }
      currentPendingPdfInvoice = null;
    });
  }

  // -----------------------------------------------------------
  // MODAL DO CATÁLOGO DE PRODUTOS & HISTÓRICO DE PREÇOS
  // -----------------------------------------------------------
  const btnOpenCatalog = document.getElementById('btn-open-catalog');
  const btnQuickCatalogAdd = document.getElementById('btn-quick-catalog-from-add');

  function openCatalogView(initialMode = 'comparator') {
    syncPurchasesIntoCatalog(state);
    currentCatalogMode = initialMode;
    currentCatalogCategoryFilter = 'todos';
    currentCatalogSearchQuery = '';
    const searchInput = document.getElementById('catalog-search-input');
    if (searchInput) searchInput.value = '';
    renderCatalogModal(state, '', 'todos', currentCatalogMode, currentCatalogSort);
    openModal('modal-catalog-products');
  }

  const btnOpenPriceComparator = document.getElementById('btn-open-price-comparator');
  if (btnOpenPriceComparator) {
    btnOpenPriceComparator.addEventListener('click', () => openCatalogView('comparator'));
  }

  // Alternador de modo (Comparador vs Já Comprados) e ordenação no modal do catálogo
  const catalogModalEl = document.getElementById('modal-catalog-products');
  if (catalogModalEl) {
    catalogModalEl.addEventListener('click', (e) => {
      const modeBtn = e.target.closest('[data-catalog-mode]');
      if (modeBtn) {
        currentCatalogMode = modeBtn.getAttribute('data-catalog-mode') || 'comparator';
        playSubtleClick(state.settings.soundEnabled);
        renderCatalogModal(state, currentCatalogSearchQuery, currentCatalogCategoryFilter, currentCatalogMode, currentCatalogSort);
        return;
      }

      const sortBtn = e.target.closest('[data-catalog-sort]');
      if (sortBtn) {
        currentCatalogSort = sortBtn.getAttribute('data-catalog-sort') || 'economy';
        playSubtleClick(state.settings.soundEnabled);
        renderCatalogModal(state, currentCatalogSearchQuery, currentCatalogCategoryFilter, currentCatalogMode, currentCatalogSort);
        return;
      }
    });
  }

  if (btnOpenCatalog) btnOpenCatalog.addEventListener('click', openCatalogView);
  if (btnQuickCatalogAdd) btnQuickCatalogAdd.addEventListener('click', openCatalogView);

  // Busca em tempo real no catálogo
  const catalogSearchInput = document.getElementById('catalog-search-input');
  if (catalogSearchInput) {
    catalogSearchInput.addEventListener('input', (e) => {
      currentCatalogSearchQuery = e.target.value.trim();
      renderCatalogModal(state, currentCatalogSearchQuery, currentCatalogCategoryFilter, currentCatalogMode, currentCatalogSort);
    });
  }

  // Filtro de categorias no catálogo
  const catalogChipsContainer = document.getElementById('catalog-category-chips');
  if (catalogChipsContainer) {
    catalogChipsContainer.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-catalog-cat]');
      if (!chip) return;
      currentCatalogCategoryFilter = chip.getAttribute('data-catalog-cat') || 'todos';
      playSubtleClick(state.settings.soundEnabled);
      renderCatalogModal(state, currentCatalogSearchQuery, currentCatalogCategoryFilter, currentCatalogMode, currentCatalogSort);
    });
  }

  // Ações dentro do grid do catálogo (+ Adicionar, Foto, Apelidar, Histórico)
  const catalogContainer = document.getElementById('catalog-products-container');
  if (catalogContainer) {
    // Adicionar foto a produto do catálogo
    catalogContainer.addEventListener('change', async (e) => {
      if (e.target.classList.contains('input-catalog-add-photo')) {
        const prodId = e.target.getAttribute('data-catalog-id');
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        try {
          showToast('Processando foto do produto...', 'info', 1500);
          const compressed = await compressImageFile(file, 800, 0.72);
          addPhotoToCatalogProduct(state, prodId, compressed);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Foto vinculada ao produto e à lista! 📷', 'success');
          renderCatalogModal(state, currentCatalogSearchQuery, currentCatalogCategoryFilter, currentCatalogMode, currentCatalogSort);
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        } catch (err) {
          showToast('Erro na foto: ' + err.message, 'error');
        } finally {
          e.target.value = '';
        }
      }
    });

    catalogContainer.addEventListener('click', (e) => {
      // 1. + Adicionar à lista de compras
      const addBtn = e.target.closest('[data-add-catalog-to-list]');
      if (addBtn) {
        const prodId = addBtn.getAttribute('data-add-catalog-to-list');
        try {
          const item = addCatalogProductToShoppingList(state, prodId);
          saveState(state);
          triggerAutoSyncIfEnabled();
          playSubtleClick(state.settings.soundEnabled);
          showToast(`"${item.name}" adicionado à lista de compras! 🛒`, 'success');
          renderComprasTab(state, currentComprasCategory, currentComprasView);
          // Fecha o modal de catálogo e também o de adicionar item se este estiver aberto por baixo
          closeModal('modal-catalog-products');
          closeModal('modal-add-shopping-item');
        } catch (err) {
          showToast(err.message, 'error');
        }
        return;
      }

      // 2. Apelidar produto
      const aliasBtn = e.target.closest('[data-edit-catalog-alias]');
      if (aliasBtn) {
        const prodId = aliasBtn.getAttribute('data-edit-catalog-alias');
        const prod = (state.catalog || []).find(p => p.id === prodId);
        if (prod) {
          const newAlias = prompt(`Como você e a Scarlet costumam chamar este item?\n(Nome na nota: "${prod.rawName}")`, prod.alias || prod.rawName);
          if (newAlias && newAlias.trim()) {
            updateCatalogProductDetails(state, prodId, { alias: newAlias.trim() });
            saveState(state);
            triggerAutoSyncIfEnabled();
            showToast('Apelido do produto atualizado!', 'success');
            renderCatalogModal(state, currentCatalogSearchQuery, currentCatalogCategoryFilter, currentCatalogMode, currentCatalogSort);
            renderComprasTab(state, currentComprasCategory, currentComprasView);
            updateCatalogDatalist(state);
          }
        }
        return;
      }

      // 3. Ver histórico de preços
      const histBtn = e.target.closest('[data-view-product-history]');
      if (histBtn) {
        const prodId = histBtn.getAttribute('data-view-product-history');
        renderProductHistoryModal(state, prodId);
        openModal('modal-product-history');
        return;
      }
    });
  }

  // Clique em "Ver Histórico" a partir de qualquer lugar (ex: card da lista de compras)
  document.addEventListener('click', (e) => {
    const histBtn = e.target.closest('[data-view-product-history]');
    if (histBtn && !catalogContainer.contains(histBtn)) {
      const prodId = histBtn.getAttribute('data-view-product-history');
      renderProductHistoryModal(state, prodId);
      openModal('modal-product-history');
    }
  });

  // Botão "+ Colocar na Lista" dentro do modal de histórico
  const btnAddFromHist = document.getElementById('btn-add-to-list-from-history');
  if (btnAddFromHist) {
    btnAddFromHist.addEventListener('click', () => {
      const prodId = btnAddFromHist.getAttribute('data-add-catalog-to-list');
      if (prodId) {
        try {
          const item = addCatalogProductToShoppingList(state, prodId);
          saveState(state);
          triggerAutoSyncIfEnabled();
          playSubtleClick(state.settings.soundEnabled);
          showToast(`"${item.name}" adicionado à lista de compras! 🛒`, 'success');
          closeModal('modal-product-history');
          closeModal('modal-catalog-products');
          closeModal('modal-add-shopping-item');
          renderComprasTab(state, currentComprasCategory, currentComprasView);
        } catch (err) {
          showToast(err.message, 'error');
        }
      }
    });
  }

  // Preenchimento automático ao selecionar sugestão do catálogo no formulário de adicionar
  const inputShoppingTitle = document.getElementById('shopping-input-title');
  if (inputShoppingTitle) {
    inputShoppingTitle.addEventListener('change', () => {
      const val = inputShoppingTitle.value.trim();
      if (!val) return;

      const prod = findCatalogProduct(state, { alias: val, rawName: val });
      if (prod) {
        const catSelect = document.getElementById('shopping-input-category');
        const priceInput = document.getElementById('shopping-input-price');

        if (catSelect && prod.category) {
          catSelect.value = prod.category;
        }
        if (priceInput && prod.lastPrice && !priceInput.value) {
          priceInput.value = formatCurrency(prod.lastPrice);
          updateShoppingSubtotalPreview('input');
        }
      }
    });
  }

  // -------------------------------------------------------------
  // CONTROLE DO MODAL DE AJUSTE DE BENEFÍCIOS (VA / VR)
  // -------------------------------------------------------------
  const formAdjustBenefits = document.getElementById('form-adjust-benefits');
  const benefitsMonthInput = document.getElementById('benefits-input-month');
  const benefitsVaInput = document.getElementById('benefits-input-va-fixed');
  const benefitsVrDailyInput = document.getElementById('benefits-input-vr-daily');
  const benefitsVrDaysInput = document.getElementById('benefits-input-vr-days');
  const benefitsVaRolloverInput = document.getElementById('benefits-input-va-rollover');
  const benefitsVrRolloverInput = document.getElementById('benefits-input-vr-rollover');

  function updateBenefitsLivePreview() {
    const vaVal = benefitsVaInput ? parseCurrency(benefitsVaInput.value) : 2050;
    const vrDailyVal = benefitsVrDailyInput ? parseCurrency(benefitsVrDailyInput.value) : 65;
    const vrDaysVal = benefitsVrDaysInput ? (parseInt(benefitsVrDaysInput.value, 10) || 0) : 0;
    const vaRollVal = benefitsVaRolloverInput ? parseCurrency(benefitsVaRolloverInput.value) : 0;
    const vrRollVal = benefitsVrRolloverInput ? parseCurrency(benefitsVrRolloverInput.value) : 0;

    const vrTotal = Math.round((vrDailyVal * vrDaysVal + vrRollVal) * 100) / 100;
    const vaTotal = Math.round((vaVal + vaRollVal) * 100) / 100;
    const combinedTotal = Math.round((vaTotal + vrTotal) * 100) / 100;

    const vrPreview = document.getElementById('benefits-preview-vr-total');
    const combinedPreview = document.getElementById('benefits-preview-combined-total');
    if (vrPreview) vrPreview.textContent = formatCurrencyWithSymbol(vrTotal);
    if (combinedPreview) combinedPreview.textContent = formatCurrencyWithSymbol(combinedTotal);
  }

  if (benefitsMonthInput) {
    benefitsMonthInput.addEventListener('change', () => {
      const selectedMonth = benefitsMonthInput.value;
      if (selectedMonth && typeof prepareBenefitsModal === 'function') {
        prepareBenefitsModal(selectedMonth);
      }
    });
  }

  [benefitsVaInput, benefitsVrDailyInput, benefitsVrDaysInput, benefitsVaRolloverInput, benefitsVrRolloverInput].forEach(inp => {
    if (inp) {
      inp.addEventListener('input', updateBenefitsLivePreview);
      inp.addEventListener('change', updateBenefitsLivePreview);
    }
  });

  if (formAdjustBenefits) {
    formAdjustBenefits.addEventListener('submit', (e) => {
      e.preventDefault();
      try {
        const monthKey = benefitsMonthInput?.value || getLocalMonthKey();
        const vaFixed = benefitsVaInput ? parseCurrency(benefitsVaInput.value) : 2050;
        const vrDaily = benefitsVrDailyInput ? parseCurrency(benefitsVrDailyInput.value) : 65;
        const vrDays = benefitsVrDaysInput ? (parseInt(benefitsVrDaysInput.value, 10) || 0) : 0;
        const vaRollover = benefitsVaRolloverInput ? parseCurrency(benefitsVaRolloverInput.value) : 0;
        const vrRollover = benefitsVrRolloverInput ? parseCurrency(benefitsVrRolloverInput.value) : 0;

        updateMonthlyBenefitsConfig(state, monthKey, {
          vaFixed,
          vrDaily,
          vrDays,
          vaRollover,
          vrRollover
        });

        saveState(state);
        triggerAutoSyncIfEnabled();
        closeModal('modal-adjust-benefits');
        showToast('Benefícios VA/VR salvos com sucesso! 🥗🍽️', 'success');
        refreshAllUI();
      } catch (err) {
        showToast('Erro ao salvar benefícios: ' + err.message, 'error');
      }
    });
  }

// ============================================================
// HELPERS COMPARTILHADOS DE IMAGEM & OCR (NFC-e e Diários)
// ============================================================
function loadImageFromBlob(blobOrFile) {
  return new Promise((resolve, reject) => {
    if (!blobOrFile) {
      reject(new Error('Imagem não fornecida.'));
      return;
    }
    const objectUrl = URL.createObjectURL(blobOrFile);
    const img = new Image();
    let settled = false;
    const finish = (fn, arg) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try { URL.revokeObjectURL(objectUrl); } catch (e) {}
      fn(arg);
    };
    const timer = setTimeout(() => finish(reject, new Error('Tempo esgotado ao abrir a imagem.')), 12000);
    img.onload = () => finish(resolve, img);
    img.onerror = () => finish(reject, new Error('Não foi possível abrir a imagem.'));
    img.src = objectUrl;
  });
}

async function preprocessImageForOcr(blobOrFile) {
  if (!blobOrFile) return blobOrFile;
  try {
    const img = await loadImageFromBlob(blobOrFile);
    const origW = img.naturalWidth || img.width;
    const origH = img.naturalHeight || img.height;

    let scale = 1.0;
    if (origW < 900) {
      scale = Math.min(2.5, 1200 / origW);
    } else if (origW > 1600) {
      scale = 1600 / origW;
    }

    const w = Math.round(origW * scale);
    const h = Math.round(origH * scale);

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, w, h);

    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    let minLum = 255;
    let maxLum = 0;
    for (let i = 0; i < d.length; i += 16) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (lum < minLum) minLum = lum;
      if (lum > maxLum) maxLum = lum;
    }
    const range = Math.max(25, maxLum - minLum);
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      const val = Math.max(0, Math.min(255, Math.round(((lum - minLum) / range) * 255)));
      d[i] = val;
      d[i + 1] = val;
      d[i + 2] = val;
    }
    ctx.putImageData(imgData, 0, 0);

    const processedBlob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    return processedBlob || blobOrFile;
  } catch (e) {
    console.warn('Falha no pré-processamento de OCR, usando imagem original:', e);
    return blobOrFile;
  }
}

async function loadTesseractOcr() {
  if (window.Tesseract) return window.Tesseract;
  return new Promise((resolve, reject) => {
    let attempts = 0;
    const check = setInterval(() => {
      attempts++;
      if (window.Tesseract) {
        clearInterval(check);
        resolve(window.Tesseract);
      } else if (attempts > 60) {
        clearInterval(check);
        const script = document.createElement('script');
        script.src = './js/vendor/tesseract.min.js';
        script.onload = () => {
          if (window.Tesseract) resolve(window.Tesseract);
          else reject(new Error('Tesseract não encontrado.'));
        };
        script.onerror = () => {
          const cdnScript = document.createElement('script');
          cdnScript.src = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
          cdnScript.integrity = 'sha384-GJqSu7vueQ9qN0E9yLPb3Wtpd7OrgK8KmYzC8T1IysG1bcvxvIO4qtYR/D3A991F';
          cdnScript.crossOrigin = 'anonymous';
          cdnScript.onload = () => {
            if (window.Tesseract) resolve(window.Tesseract);
            else reject(new Error('Falha ao inicializar OCR.'));
          };
          cdnScript.onerror = () => reject(new Error('Falha ao baixar módulo OCR. Verifique sua conexão.'));
          document.head.appendChild(cdnScript);
        };
        document.head.appendChild(script);
      }
    }, 50);
  });
}

async function recognizeWithTesseract(imageSource, statusCallback, docLabel = 'cupom fiscal') {
  const Tesseract = await loadTesseractOcr();
  let worker = null;

  let workerUrl = './js/vendor/tesseract-worker.min.js';
  try {
    workerUrl = new URL('js/vendor/tesseract-worker.min.js', window.location.href).href;
  } catch (e) {}

  const workerOptions = {
    workerPath: workerUrl,
    corePath: 'https://cdn.jsdelivr.net/npm/tesseract.js-core@v5.1.1',
    langPath: 'https://tessdata.projectnaptha.com/4.0.0_fast',
    logger: (m) => {
      if (statusCallback && m && m.status) {
        if (m.status === 'recognizing text') {
          const p = m.progress != null ? Math.round(m.progress * 100) : 0;
          statusCallback(`🔍 Lendo texto do ${docLabel} (${p}%)...`);
        } else if (m.status.includes('loading') || m.status.includes('downloading')) {
          statusCallback('⏳ Preparando motor OCR (1MB)...');
        }
      }
    }
  };

  try {
    worker = await Tesseract.createWorker('por', 1, workerOptions);
    await worker.setParameters({ tessedit_pageseg_mode: '6' });
  } catch (errPor) {
    console.warn('Falha no modelo por do OCR, tentando fallback eng:', errPor);
    try {
      worker = await Tesseract.createWorker('eng', 1, workerOptions);
      await worker.setParameters({ tessedit_pageseg_mode: '6' });
    } catch (errEng) {
      try {
        worker = await Tesseract.createWorker('eng', 1);
      } catch (errFinal) {
        throw new Error('Não foi possível inicializar o motor OCR no navegador.');
      }
    }
  }

  try {
    let ret = await worker.recognize(imageSource);
    let text = (ret && ret.data && ret.data.text) ? ret.data.text : '';

    if (!text || text.trim().length < 25) {
      try {
        await worker.reinitialize('eng');
        await worker.setParameters({ tessedit_pageseg_mode: '6' });
        const engRet = await worker.recognize(imageSource);
        if (engRet && engRet.data && engRet.data.text && engRet.data.text.trim().length > text.trim().length) {
          text = engRet.data.text;
        }
      } catch (e) {}
    }

    return text;
  } finally {
    if (worker) {
      await worker.terminate().catch(() => {});
    }
  }
}

function initQrCodeScanner() {
  const videoEl = document.getElementById('qr-video');
  const btnToggleCam = document.getElementById('btn-toggle-camera');
  const fileInput = document.getElementById('qr-file-input');
  const statusMsg = document.getElementById('qr-status-msg');
  const previewBox = document.getElementById('qr-preview-result');
  const resMarket = document.getElementById('qr-res-market');
  const resCnpj = document.getElementById('qr-res-cnpj');
  const resDate = document.getElementById('qr-res-date');
  const resTotal = document.getElementById('qr-res-total');
  const resKey = document.getElementById('qr-res-key');
  const resPayment = document.getElementById('qr-res-payment');
  const resBadgeItems = document.getElementById('qr-res-badge-items');
  const itemsContainer = document.getElementById('qr-items-list-container');
  const itemsCountEl = document.getElementById('qr-items-count');
  const itemsListEl = document.getElementById('qr-items-list');
  const btnConfirm = document.getElementById('btn-confirm-qr-purchase');
  const btnOpenSefaz = document.getElementById('btn-qr-open-sefaz');
  const btnTogglePasteHtml = document.getElementById('btn-toggle-paste-html');
  const resTotalInput = document.getElementById('qr-res-total-input');
  const btnEditTotal = document.getElementById('btn-qr-edit-total');
  const sefazBridgeBox = document.getElementById('qr-sefaz-bridge-box');
  const btnPasteFromSefaz = document.getElementById('btn-qr-paste-from-sefaz');
  const btnRetryFetch = document.getElementById('btn-qr-retry-fetch');
  const diagnosticsEl = document.getElementById('qr-fetch-diagnostics');

  // Sub-abas do leitor
  const tabCam = document.getElementById('tab-btn-qr-cam');
  const tabOcr = document.getElementById('tab-btn-qr-ocr');
  const tabPaste = document.getElementById('tab-btn-qr-paste');
  const secCam = document.getElementById('qr-section-camera');
  const secOcr = document.getElementById('qr-section-ocr');
  const secPaste = document.getElementById('qr-section-paste');

  // OCR
  const inputOcrCamera = document.getElementById('input-ocr-cupom-camera');
  const inputOcrGallery = document.getElementById('input-ocr-cupom-gallery');

  // Colar e Arquivo Universal
  const btnClipboard = document.getElementById('btn-qr-clipboard-paste');
  const btnPasteShortcutCam = document.getElementById('btn-qr-paste-cam-shortcut');
  const inputAnyFile = document.getElementById('input-qr-file-any');
  const universalTextarea = document.getElementById('qr-universal-input');
  const btnProcessUniversal = document.getElementById('btn-qr-process-universal');
  const btnComplementOcr = document.getElementById('btn-qr-complement-ocr');
  const qrComplementBtns = document.getElementById('qr-complement-ocr-btns');
  const inputQrComplementOcr = document.getElementById('input-qr-complement-ocr');
  const inputQrComplementGallery = document.getElementById('input-qr-complement-gallery');

  let activeStream = null;
  let scanInterval = null;
  let currentFacingMode = 'environment';
  let pendingPurchase = null;

  const qrSplitCtrl = setupSplitPaymentController({
    toggleEl: document.getElementById('qr-split-toggle'),
    singleContainerEl: document.getElementById('qr-single-pay-container'),
    splitContainerEl: document.getElementById('qr-split-container'),
    getTotalFn: () => {
      if (resTotalInput && resTotalInput.style.display !== 'none' && resTotalInput.value) {
        return parseCurrency(resTotalInput.value);
      }
      if (pendingPurchase && pendingPurchase.total !== undefined && pendingPurchase.total !== null && pendingPurchase.total !== '') {
        return parseCurrency(pendingPurchase.total);
      }
      return parseCurrency(resTotal?.textContent || 0);
    },
    method1El: document.getElementById('qr-split-method-1'),
    amount1El: document.getElementById('qr-split-amount-1'),
    method2El: document.getElementById('qr-split-method-2'),
    amount2El: document.getElementById('qr-split-amount-2'),
    statusEl: document.getElementById('qr-split-status')
  });
  // Evita duas chamadas concorrentes de getUserMedia (o botão do QR tinha dois
  // listeners e abria a câmera duas vezes, deixando o preview travado).
  let cameraStartToken = 0;

  // Alternar abas do modal
  function switchScannerTab(tabName) {
    if (tabCam) tabCam.classList.toggle('active', tabName === 'cam');
    if (tabOcr) tabOcr.classList.toggle('active', tabName === 'ocr');
    if (tabPaste) tabPaste.classList.toggle('active', tabName === 'paste');

    if (secCam) secCam.style.display = tabName === 'cam' ? 'block' : 'none';
    if (secOcr) secOcr.style.display = tabName === 'ocr' ? 'block' : 'none';
    if (secPaste) secPaste.style.display = tabName === 'paste' ? 'block' : 'none';

    if (tabName === 'cam') {
      startCamera();
      if (statusMsg) statusMsg.textContent = 'Aponte a câmera para o QR Code impresso no cupom fiscal (NFC-e).';
    } else {
      stopCamera();
      if (tabName === 'ocr') {
        if (statusMsg) statusMsg.textContent = 'Tire ou selecione uma foto nítida do cupom fiscal para ler os itens por OCR.';
      } else {
        if (statusMsg) statusMsg.textContent = 'Cole o link, texto, código HTML ou importe o arquivo da nota.';
      }
    }
  }

  if (tabCam) tabCam.addEventListener('click', () => switchScannerTab('cam'));
  if (tabOcr) tabOcr.addEventListener('click', () => switchScannerTab('ocr'));
  if (tabPaste) tabPaste.addEventListener('click', () => switchScannerTab('paste'));

  async function startCamera() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (statusMsg) statusMsg.textContent = 'Câmera não suportada neste navegador. Use foto do cupom, link ou cole o HTML da nota.';
      return;
    }

    const myToken = ++cameraStartToken;

    try {
      // Encerra a transmissão anterior sem invalidar este token.
      if (activeStream) {
        activeStream.getTracks().forEach(t => t.stop());
        activeStream = null;
      }
      if (scanInterval) {
        clearInterval(scanInterval);
        scanInterval = null;
      }

      const constraints = {
        video: {
          facingMode: { ideal: currentFacingMode },
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia(constraints);
      } catch (errConstraint) {
        // Fallback básico caso o navegador não aceite ideal facingMode
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }

      // Se outra chamada começou ou o modal foi fechado, descarta esta câmera.
      if (myToken !== cameraStartToken) {
        stream.getTracks().forEach(t => t.stop());
        return;
      }

      activeStream = stream;

      if (videoEl) {
        videoEl.srcObject = activeStream;
        videoEl.setAttribute('playsinline', 'true');
        videoEl.setAttribute('muted', 'true');
        videoEl.muted = true;
        try {
          await videoEl.play();
        } catch (ePlay) {
          console.warn('Aviso ao iniciar reprodução do vídeo:', ePlay);
        }
      }

      if (myToken !== cameraStartToken) return;

      if (statusMsg) statusMsg.textContent = 'Câmera ativa! Aponte para o QR Code impresso no cupom fiscal.';
      startScanningLoop();
    } catch (err) {
      if (myToken !== cameraStartToken) return;
      console.warn('Erro ao acessar câmera:', err);
      if (statusMsg) statusMsg.textContent = 'Acesso à câmera não concedido. Use foto do cupom (OCR), arquivo ou cole o link da nota.';
    }
  }

  function stopCamera() {
    cameraStartToken++;
    if (scanInterval) {
      clearInterval(scanInterval);
      scanInterval = null;
    }
    if (activeStream) {
      activeStream.getTracks().forEach(t => t.stop());
      activeStream = null;
    }
    if (videoEl) {
      videoEl.srcObject = null;
    }
  }

  // Um QR Code qualquer (Wi-Fi, produto, PIX) não deve encerrar a leitura:
  // antes, qualquer QR detectado parava a câmera e abria um preview vazio.
  function looksLikeNfceCode(text) {
    if (!text || typeof text !== 'string') return false;
    const t = text.trim();
    if (/[?&]p=\d{44}/i.test(t)) return true;
    if (/\d{44}/.test(t.replace(/[\s.\-]/g, ''))) return true;
    if (/^https?:\/\//i.test(t) && /(nfce|fazenda|sefaz|consulta|qrcode|nfce)/i.test(t)) return true;
    return false;
  }

  function acceptCameraCode(value) {
    const modalQr = document.getElementById('modal-qr-scanner');
    if (!modalQr || !modalQr.classList.contains('active')) return false;
    if (!looksLikeNfceCode(value)) {
      if (statusMsg) statusMsg.textContent = 'QR Code lido, mas não é de NFC-e. Aponte para o QR Code do cupom fiscal (geralmente no rodapé).';
      return false;
    }
    stopCamera();
    handleDetectedCode(value);
    return true;
  }

  function startScanningLoop() {
    if (scanInterval) {
      clearInterval(scanInterval);
      scanInterval = null;
    }
    let detector = null;
    if (window.BarcodeDetector) {
      try {
        detector = new window.BarcodeDetector({ formats: ['qr_code'] });
      } catch (e) {}
    }
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) {
      if (statusMsg) statusMsg.textContent = 'Não foi possível iniciar o leitor de QR neste navegador. Use a foto do cupom.';
      return;
    }
    let frameCount = 0;

    let scanningFrame = false;
    scanInterval = setInterval(async () => {
      // Evita ticks sobrepostos em celulares lentos (jsQR + detector nativo);
      // antes duas detecções simultâneas podiam chamar o fluxo duas vezes.
      if (scanningFrame) return;
      scanningFrame = true;
      try {
        if (!activeStream || !videoEl || videoEl.readyState < 2) return;
        frameCount++;

        const vw = videoEl.videoWidth;
        const vh = videoEl.videoHeight;
        if (!vw || !vh) return;

      // PASSO 1: Foco no Viewfinder Central em Alta Resolução (sem blur de redução!)
      // O usuário posiciona o QR code exatamente no quadrado guia central da tela.
      const boxSize = Math.round(Math.min(vw, vh) * 0.65);
      const sx = Math.round((vw - boxSize) / 2);
      const sy = Math.round((vh - boxSize) / 2);

      let cw = boxSize;
      let ch = boxSize;
      const maxCenterDim = 600;
      if (cw > maxCenterDim) {
        const sc = maxCenterDim / cw;
        cw = Math.round(cw * sc);
        ch = Math.round(ch * sc);
      }

      canvas.width = cw;
      canvas.height = ch;
      ctx.drawImage(videoEl, sx, sy, boxSize, boxSize, 0, 0, cw, ch);

      // 1. Tenta detector nativo no crop central
      if (detector) {
        try {
          const barcodes = await detector.detect(canvas);
          if (barcodes && barcodes.length > 0 && barcodes[0].rawValue) {
            if (acceptCameraCode(barcodes[0].rawValue)) return;
          }
        } catch (e) {}
      }

      // 2. jsQR no crop central nítido
      if (typeof window.jsQR === 'function') {
        try {
          const imgData = ctx.getImageData(0, 0, cw, ch);
          let qr = window.jsQR(imgData.data, cw, ch, { inversionAttempts: 'attemptBoth' });
          if (qr && qr.data) {
            if (acceptCameraCode(qr.data)) return;
          }

          // A cada 2 quadros, tenta binarização no crop central (papel térmico cinza/iluminação fraca)
          if (frameCount % 2 === 0) {
            const d = imgData.data;
            let minB = 255, maxB = 0;
            for (let i = 0; i < d.length; i += 16) {
              const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
              if (lum < minB) minB = lum;
              if (lum > maxB) maxB = lum;
            }
            const mid = (minB + maxB) / 2;
            for (let i = 0; i < d.length; i += 4) {
              const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
              const v = lum > mid ? 255 : 0;
              d[i] = v; d[i + 1] = v; d[i + 2] = v;
            }
            ctx.putImageData(imgData, 0, 0);
            qr = window.jsQR(imgData.data, cw, ch, { inversionAttempts: 'attemptBoth' });
            if (qr && qr.data) {
              if (acceptCameraCode(qr.data)) return;
            }
          }
        } catch (e) {}
      }

      // 3. Recorte central fechado com upscale: QR pequeno porque o celular
      // está um pouco mais longe do cupom (caso muito comum na prática).
      if (frameCount % 2 === 1 && typeof window.jsQR === 'function') {
        try {
          const tightSize = Math.round(Math.min(vw, vh) * 0.42);
          const tSx = Math.round((vw - tightSize) / 2);
          const tSy = Math.round((vh - tightSize) / 2);
          const target = 720;
          canvas.width = target;
          canvas.height = target;
          ctx.drawImage(videoEl, tSx, tSy, tightSize, tightSize, 0, 0, target, target);
          const tightData = ctx.getImageData(0, 0, target, target);
          const tightQr = window.jsQR(tightData.data, target, target, { inversionAttempts: 'attemptBoth' });
          if (tightQr && tightQr.data) {
            if (acceptCameraCode(tightQr.data)) return;
          }
        } catch (e) {}
      }

      // PASSO 2: Varredura da Imagem Completa (se o QR estiver fora do centro)
      try {
        const maxFullDim = 700;
        let fw = vw;
        let fh = vh;
        if (fw > maxFullDim || fh > maxFullDim) {
          const s = Math.min(maxFullDim / fw, maxFullDim / fh);
          fw = Math.round(fw * s);
          fh = Math.round(fh * s);
        }
        canvas.width = fw;
        canvas.height = fh;
        ctx.drawImage(videoEl, 0, 0, fw, fh);

        if (detector) {
          try {
            const barcodes = await detector.detect(canvas);
            if (barcodes && barcodes.length > 0 && barcodes[0].rawValue) {
              if (acceptCameraCode(barcodes[0].rawValue)) return;
            }
          } catch (e) {}
        }

        if (typeof window.jsQR === 'function') {
          const fullData = ctx.getImageData(0, 0, fw, fh);
          const fullQr = window.jsQR(fullData.data, fw, fh, { inversionAttempts: 'attemptBoth' });
          if (fullQr && fullQr.data) {
            if (acceptCameraCode(fullQr.data)) return;
          }
        }
        } catch (e) {}
      } finally {
        scanningFrame = false;
      }
    }, 240);
  }

  // Decodifica QR Code de fotos com busca multi-escala, recorte inferior e aumento de contraste
  async function decodeQrCodeFromImageBlob(blobOrFile) {    if (!blobOrFile) return null;

    // 1. BarcodeDetector nativo (se suportado pelo navegador)
    if (window.BarcodeDetector) {
      try {
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const imgBitmap = await createImageBitmap(blobOrFile);
        const barcodes = await detector.detect(imgBitmap);
        if (barcodes && barcodes.length > 0 && barcodes[0].rawValue) {
          return barcodes[0].rawValue;
        }
      } catch (e) {}
    }

    // 2. jsQR com Canvas multi-região e multi-escala
    if (typeof window.jsQR === 'function') {
      try {
        const img = await loadImageFromBlob(blobOrFile);

        const origW = img.naturalWidth || img.width;
        const origH = img.naturalHeight || img.height;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return null;

        // Regiões candidatas para NFC-e e fotos de cupom:
        // A: Centro 75% (foto focada no QR code)
        // B: Metade inferior (onde fica o QR code da NFC-e em foto do cupom inteiro)
        // C: Terço inferior (rodapé clássico)
        // D: Imagem inteira redimensionada a max 1100px
        // E: Imagem inteira em resolução intermediária 750px
        const candidates = [
          { sx: Math.round(origW * 0.12), sy: Math.round(origH * 0.12), sw: Math.round(origW * 0.76), sh: Math.round(origH * 0.76), maxDim: 850 },
          { sx: 0, sy: Math.round(origH * 0.45), sw: origW, sh: Math.round(origH * 0.55), maxDim: 950 },
          { sx: 0, sy: Math.round(origH * 0.65), sw: origW, sh: Math.round(origH * 0.35), maxDim: 800 },
          { sx: 0, sy: 0, sw: origW, sh: origH, maxDim: 1100 },
          { sx: 0, sy: 0, sw: origW, sh: origH, maxDim: 750 }
        ];

        for (const c of candidates) {
          let tw = c.sw;
          let th = c.sh;
          if (tw > c.maxDim || th > c.maxDim) {
            const scale = Math.min(c.maxDim / tw, c.maxDim / th);
            tw = Math.round(tw * scale);
            th = Math.round(th * scale);
          }
          if (tw < 80 || th < 80) continue;

          canvas.width = tw;
          canvas.height = th;
          ctx.drawImage(img, c.sx, c.sy, c.sw, c.sh, 0, 0, tw, th);
          const imgData = ctx.getImageData(0, 0, tw, th);
          let qr = window.jsQR(imgData.data, tw, th, { inversionAttempts: 'attemptBoth' });
          if (qr && qr.data) {
            return qr.data;
          }

          // Se não encontrou, tenta binarização/aumento de contraste nessa região
          const d = imgData.data;
          let minB = 255, maxB = 0;
          for (let i = 0; i < d.length; i += 16) {
            const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            if (lum < minB) minB = lum;
            if (lum > maxB) maxB = lum;
          }
          const mid = (minB + maxB) / 2;
          for (let i = 0; i < d.length; i += 4) {
            const lum = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
            const v = lum > mid ? 255 : 0;
            d[i] = v; d[i + 1] = v; d[i + 2] = v;
          }
          ctx.putImageData(imgData, 0, 0);
          qr = window.jsQR(imgData.data, tw, th, { inversionAttempts: 'attemptBoth' });
          if (qr && qr.data) {
            return qr.data;
          }
        }
      } catch (err) {
        console.warn('Erro ao decodificar QR via jsQR:', err);
      }
    }
    return null;
  }

  // Processamento Híbrido: QR Code + OCR Complementar
  // Se o QR Code identificar a chave/total, ótimo; se faltarem itens, local, data ou hora, o OCR complementa automaticamente!
  async function processReceiptImageHybrid(file) {
    if (!file) return;

    if (statusMsg) statusMsg.textContent = '🔍 Analisando imagem... Verificando QR Code e texto do cupom...';

    let qrData = null;

    // 1. Tenta decodificar o QR Code na imagem
    try {
      const qrFound = await decodeQrCodeFromImageBlob(file);
      if (qrFound) {
        const parsedQr = parseNfceQrCodeText(qrFound);
        if (parsedQr && (parsedQr.accessKey || parsedQr.nfeKey || parsedQr.rawUrl)) {
          qrData = parsedQr;
          if (statusMsg) statusMsg.textContent = '✅ QR Code detectado! Lendo texto do cupom para extrair produtos e detalhes...';
        }
      }
    } catch (e) {
      console.warn('Falha na detecção preliminar de QR Code:', e);
    }

    // 2. Executa OCR no texto da imagem (para pegar itens, produtos, data, hora, local)
    let ocrData = null;
    try {
      if (statusMsg && !qrData) {
        statusMsg.textContent = '🔍 Otimizando foto do cupom para OCR...';
      }
      const preprocessed = await preprocessImageForOcr(file);

      const ocrText = await recognizeWithTesseract(preprocessed, (msg) => {
        if (statusMsg) statusMsg.textContent = msg;
      });

      if (ocrText && ocrText.trim().length >= 8) {
        const parsedDanfe = parseNfceDanfeText(ocrText);
        if (parsedDanfe && (parsedDanfe.items.length > 0 || parsedDanfe.total > 0 || parsedDanfe.marketName)) {
          ocrData = parsedDanfe;
        }
      }
    } catch (errOcr) {
      console.warn('Erro ao processar OCR do cupom:', errOcr);
    }

    // 3. Mescla os dados conforme regra do usuário:
    // Se o QR code já tiver preenchido as informações, ok; senão o OCR preenche o que faltou!
    if (qrData || ocrData) {
      const merged = mergeNfceComplementary(qrData || {}, ocrData || {});
      pendingPurchase = merged;
      renderPreviewUI();

      // O QR da foto também vale como URL oficial: busca os itens na SEFAZ em
      // vez de depender só do OCR (antes a foto parava no texto reconhecido).
      const qrHasDetailedItems = !!(qrData && Array.isArray(qrData.items) && qrData.items.some(it => it && it.code && it.code !== 'COMPRA'));
      if (pendingPurchase.rawUrl && /^https?:\/\//i.test(pendingPurchase.rawUrl) && !qrHasDetailedItems) {
        if (statusMsg) statusMsg.textContent = 'QR Code detectado! Buscando automaticamente os itens na SEFAZ...';
        fetchNfceDetailsForPending();
        return;
      }

      triggerConfetti();
      playTaskCompleteSound(state.settings.soundEnabled);

      const itemsCount = Array.isArray(pendingPurchase.items) ? pendingPurchase.items.length : 0;
      let successMsg = '';
      if (qrData && ocrData && itemsCount > 0) {
        successMsg = `🎉 Nota e QR Code identificados com sucesso! ${itemsCount} produtos extraídos por OCR.`;
      } else if (itemsCount > 0) {
        successMsg = `🎉 ${itemsCount} produtos extraídos do cupom fiscal via OCR!`;
      } else if (qrData) {
        successMsg = '✅ QR Code registrado! Você pode fotografar os itens para complementar.';
      } else {
        successMsg = '✅ Dados do cupom reconhecidos!';
      }

      if (statusMsg) statusMsg.textContent = successMsg;
      showToast(successMsg, 'success', 4000);
      return;
    }

    if (statusMsg) {
      statusMsg.textContent = 'Não foi possível extrair dados legíveis desta imagem. Tente uma foto mais nítida ou cole o link/HTML da nota.';
    }
    showToast('Não foi possível identificar o QR Code ou texto nesta foto. Tente uma foto mais nítida e iluminada.', 'warning', 4500);
  }

  function escapeQrText(value) {
    return String(value === undefined || value === null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function renderPreviewUI() {
    if (!pendingPurchase || !previewBox) return;

    if (resMarket) resMarket.textContent = pendingPurchase.marketName || 'Supermercado';
    if (resCnpj) resCnpj.textContent = pendingPurchase.cnpj || '--';
    if (resDate) resDate.textContent = pendingPurchase.date || getLocalDateString();
    const totalNum = parseCurrency(pendingPurchase.total !== undefined && pendingPurchase.total !== null && pendingPurchase.total !== ''
      ? pendingPurchase.total
      : pendingPurchase.totalAmount);
    if (resTotal) {
      resTotal.textContent = formatCurrencyWithSymbol(totalNum);
      if (totalNum <= 0) {
        resTotal.style.display = 'none';
        if (resTotalInput) {
          resTotalInput.style.display = 'inline-block';
          if (!resTotalInput.value) resTotalInput.value = '';
        }
      } else {
        resTotal.style.display = 'inline-block';
        if (resTotalInput) resTotalInput.style.display = 'none';
      }
    }
    if (resKey) resKey.textContent = pendingPurchase.accessKey || pendingPurchase.nfeKey || (pendingPurchase.rawUrl ? pendingPurchase.rawUrl.slice(0, 44) : '--');

    if (resPayment && pendingPurchase.paymentMethod) {
      resPayment.value = pendingPurchase.paymentMethod;
    }

    if (qrSplitCtrl) {
      if (pendingPurchase.splitPayment && pendingPurchase.splitPayment.enabled) {
        qrSplitCtrl.setValues(pendingPurchase.splitPayment, totalNum);
      } else {
        qrSplitCtrl.updateOnTotalChange();
      }
    }

    const items = Array.isArray(pendingPurchase.items) ? pendingPurchase.items : [];
    if (resBadgeItems) {
      resBadgeItems.textContent = `${items.length} ${items.length === 1 ? 'item' : 'itens'}`;
    }

    if (itemsCountEl) itemsCountEl.textContent = String(items.length);

    if (itemsListEl && itemsContainer) {
      if (items.length > 0) {
        itemsContainer.style.display = 'block';
        itemsListEl.innerHTML = items.map((it, idx) => {
          const unitPrice = it.unitPrice || (it.price && it.quantity ? it.price / it.quantity : it.price || 0);
          const totalVal = it.price || it.totalPrice || (unitPrice * (it.quantity || 1));
          return `
            <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.35rem 0.2rem; border-bottom: 1px dashed var(--border-subtle); gap: 0.5rem;">
              <div style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">
                <strong style="color: var(--text-primary);">${idx + 1}. ${escapeQrText(it.name || it.rawName || it.alias || 'Produto')}</strong>
                <div style="font-size: 0.72rem; color: var(--text-muted);">
                  ${escapeQrText(it.quantity || it.qty || 1)} ${escapeQrText(it.unit || 'UN')} × ${formatCurrencyWithSymbol(unitPrice)}${it.code ? ' · Cód: ' + escapeQrText(it.code) : ''}
                </div>
              </div>
              <div style="font-weight: 700; color: var(--success); white-space: nowrap; font-size: 0.85rem;">
                ${formatCurrencyWithSymbol(totalVal)}
              </div>
            </div>
          `;
        }).join('');
      } else {
        itemsContainer.style.display = 'none';
        itemsListEl.innerHTML = '';
      }
    }

    if (btnOpenSefaz) {
      if (pendingPurchase.rawUrl && pendingPurchase.rawUrl.startsWith('http')) {
        btnOpenSefaz.href = pendingPurchase.rawUrl;
        btnOpenSefaz.style.display = 'inline-flex';
      } else {
        btnOpenSefaz.style.display = 'none';
      }
    }

    if (sefazBridgeBox) {
      if (pendingPurchase.rawUrl && pendingPurchase.rawUrl.startsWith('http')) {
        sefazBridgeBox.style.display = 'block';
      } else {
        sefazBridgeBox.style.display = 'none';
      }
    }

    const hasItems = pendingPurchase && Array.isArray(pendingPurchase.items) && pendingPurchase.items.length > 0;
    if (qrComplementBtns) {
      qrComplementBtns.style.display = hasItems ? 'none' : 'flex';
    } else if (btnComplementOcr) {
      btnComplementOcr.style.display = hasItems ? 'none' : 'inline-flex';
    }

    previewBox.style.display = 'block';
  }

  // Roteador Universal de Conteúdo (URL, Chave, HTML da Fazenda ou Texto do Cupom)
  function processAnyNfceInput(content) {
    if (!content || typeof content !== 'string') return;
    const str = content.trim();
    if (!str) return;

    // 1. É código HTML da página da Fazenda?
    if (str.includes('<') && (str.includes('class=') || str.includes('txtTopo') || str.includes('table') || str.includes('NFCe'))) {
      const parsedHtml = parseNfceHtml(str);
      if (parsedHtml && (parsedHtml.items.length > 0 || parsedHtml.totalAmount > 0)) {
        pendingPurchase = {
          ...(pendingPurchase || {}),
          ...parsedHtml,
          total: parsedHtml.totalAmount || parsedHtml.total,
          totalAmount: parsedHtml.totalAmount || parsedHtml.total
        };
        renderPreviewUI();
        triggerConfetti();
        playTaskCompleteSound(state.settings.soundEnabled);
        if (statusMsg) statusMsg.textContent = `🎉 ${parsedHtml.items.length} itens extraídos do código da Fazenda!`;
        showToast(`🎉 ${parsedHtml.items.length} produtos carregados com sucesso!`, 'success', 4000);
        return;
      }
    }

    // 2. É uma URL de NFC-e ou chave de 44 dígitos?
    if (str.startsWith('http') || /[?&]p=[0-9]{44}/i.test(str) || /^\d{44}$/.test(str.replace(/\s/g, ''))) {
      handleDetectedCode(str);
      return;
    }

    // 3. É texto puro copiado do cupom ou página da Fazenda?
    try {
      const parsedText = parseNfceDanfeText(str);
      if (parsedText && (parsedText.items.length > 0 || parsedText.total > 0)) {
        pendingPurchase = {
          marketName: parsedText.marketName || 'Supermercado',
          date: parsedText.date || getLocalDateString(),
          total: parsedText.total || 0,
          totalAmount: parsedText.total || 0,
          accessKey: parsedText.nfeKey || '',
          nfeKey: parsedText.nfeKey || '',
          rawUrl: '',
          cnpj: parsedText.cnpj || '',
          nfeNumber: '',
          nfeSeries: '',
          paymentMethod: parsedText.paymentMethod || 'va',
          items: Array.isArray(parsedText.items) ? [...parsedText.items] : []
        };
        renderPreviewUI();
        triggerConfetti();
        playTaskCompleteSound(state.settings.soundEnabled);
        if (statusMsg) statusMsg.textContent = `🎉 ${parsedText.items.length} itens extraídos do texto informado!`;
        showToast(`🎉 ${parsedText.items.length} produtos carregados do texto!`, 'success', 4000);
        return;
      }
    } catch (e) {}

    // Fallback padrão: tenta como QR Code
    handleDetectedCode(str);
  }

  function handleDetectedCode(rawText) {
    if (!rawText) return;
    try {
      const parsed = parseNfceQrCodeText(rawText);

    const initialItems = Array.isArray(parsed.items) ? [...parsed.items] : [];
    const initialTotal = parsed.total || parsed.totalAmount || 0;
    const initialPayment = parsed.paymentMethod || 'va';

    pendingPurchase = {
      marketName: parsed.marketName || 'Supermercado',
      date: parsed.date || getLocalDateString(),
      total: initialTotal,
      totalAmount: initialTotal,
      accessKey: parsed.accessKey || parsed.nfeKey || '',
      nfeKey: parsed.nfeKey || parsed.accessKey || '',
      rawUrl: parsed.rawUrl || (typeof rawText === 'string' && rawText.startsWith('http') ? rawText : ''),
      cnpj: parsed.cnpj || '',
      nfeNumber: parsed.nfeNumber || '',
      nfeSeries: parsed.nfeSeries || '',
      paymentMethod: initialPayment,
      items: initialItems
    };

    renderPreviewUI();
    playTaskCompleteSound(state.settings.soundEnabled);

    const hasDetailedItems = pendingPurchase.items.some(it => it && it.code && it.code !== 'COMPRA');

    if (statusMsg) {
      statusMsg.textContent = hasDetailedItems
        ? `✅ Nota lida com sucesso! ${pendingPurchase.items.length} itens extraídos.`
        : 'QR Code lido! Buscando automaticamente os itens no site da SEFAZ...';
    }

    // Sempre que houver URL e faltarem os itens detalhados, busca sozinho.
    // O usuário não deve precisar abrir o site da Fazenda e copiar nada.
    if (pendingPurchase.rawUrl && pendingPurchase.rawUrl.startsWith('http') && !hasDetailedItems) {
      fetchNfceDetailsForPending();
    }
    } catch (err) {
      console.error('[Maracaju] Erro ao interpretar o QR Code da NFC-e:', err);
      if (statusMsg) statusMsg.textContent = 'Não foi possível interpretar este QR Code. Use "Colar / Arquivo" ou uma foto do cupom.';
      showToast('QR Code lido, mas não foi possível extrair os dados da nota.', 'error', 5000);
    }
  }

  // Busca (ou busca de novo) os itens completos da nota pela URL do QR.
  // Separado para o botão "Buscar itens novamente" poder repetir sem reescanear.
  async function fetchNfceDetailsForPending() {
    if (!pendingPurchase || !pendingPurchase.rawUrl || !pendingPurchase.rawUrl.startsWith('http')) return;

    const requestedUrl = pendingPurchase.rawUrl;
    const sheetsUrl = state.settings && state.settings.sheetsUrl;
    const sheetsToken = state.settings && state.settings.sheetsToken;

    if (diagnosticsEl) {
      diagnosticsEl.style.display = 'none';
      diagnosticsEl.textContent = '';
    }
    if (btnRetryFetch) {
      btnRetryFetch.disabled = true;
      btnRetryFetch.textContent = '⏳ Buscando na SEFAZ...';
    }

    try {
      const enhanced = await fetchNfceDetailsOnline(pendingPurchase.rawUrl, {
        sheetsUrl,
        sheetsToken,
        baseInfo: pendingPurchase,
        onProgress: (msg) => {
          if (pendingPurchase && pendingPurchase.rawUrl === requestedUrl && statusMsg) statusMsg.textContent = msg;
        }
      });

      // Uma resposta atrasada de um QR antigo não pode sobrescrever o atual.
      if (!pendingPurchase || pendingPurchase.rawUrl !== requestedUrl) return;

      if (!enhanced || !enhanced.success) return;

      if (enhanced.marketName) pendingPurchase.marketName = enhanced.marketName;
      if (enhanced.total || enhanced.totalAmount) {
        pendingPurchase.total = enhanced.total || enhanced.totalAmount;
        pendingPurchase.totalAmount = pendingPurchase.total;
      }
      if (enhanced.items && enhanced.items.length > 0) {
        pendingPurchase.items = enhanced.items;
      }
      if (enhanced.cnpj) pendingPurchase.cnpj = enhanced.cnpj;
      if (enhanced.paymentMethod) pendingPurchase.paymentMethod = enhanced.paymentMethod;
      if (enhanced.date) pendingPurchase.date = enhanced.date;

      renderPreviewUI();

      const gotItems = Array.isArray(enhanced.items) && enhanced.items.length > 0;
      if (gotItems) {
        if (statusMsg) statusMsg.textContent = `🎉 ${enhanced.items.length} produtos carregados automaticamente da SEFAZ!`;
        showToast(`🎉 ${enhanced.items.length} itens extraídos da nota fiscal!`, 'success', 3500);
        triggerConfetti();
      } else {
        const errors = Array.isArray(enhanced.fetchErrors) ? enhanced.fetchErrors : [];
        if (statusMsg) {
          statusMsg.textContent = 'Não foi possível baixar os itens automaticamente. Toque em "Buscar itens novamente" ou use "Abrir na Fazenda" + "Colar Dados".';
        }
        if (diagnosticsEl && errors.length > 0) {
          diagnosticsEl.style.display = 'block';
          diagnosticsEl.textContent = 'Últimas tentativas: ' + errors.slice(0, 3).join(' • ');
        }
      }
    } catch (err) {
      console.warn('Erro ao enriquecer dados da NFC-e:', err);
      if (statusMsg) statusMsg.textContent = 'Não foi possível consultar a SEFAZ automaticamente. Use "Buscar itens novamente" ou "Abrir na Fazenda" + "Colar Dados".';
      if (diagnosticsEl) {
        diagnosticsEl.style.display = 'block';
        diagnosticsEl.textContent = 'Falha: ' + (err && err.message ? err.message : String(err));
      }
    } finally {
      if (btnRetryFetch) {
        btnRetryFetch.disabled = false;
        btnRetryFetch.textContent = '🔄 Buscar itens novamente';
      }
    }
  }

  // 1. Abrir modal
  function openScannerFlow() {
    const modalQr = document.getElementById('modal-qr-scanner');
    // Já aberto (clique repetido/dois listeners): não reinicia a câmera.
    if (modalQr && modalQr.classList.contains('active')) return;
    openModal('modal-qr-scanner');
    if (previewBox) previewBox.style.display = 'none';
    pendingPurchase = null;
    if (qrSplitCtrl) qrSplitCtrl.reset();
    switchScannerTab('cam');

    // Tenta verificar se há link de NFC-e na área de transferência ao abrir (com permissão)
    if (navigator.clipboard && navigator.clipboard.readText) {
      navigator.clipboard.readText().then(clipText => {
        if (clipText && (clipText.includes('nfce.fazenda') || /^[0-9]{44}$/.test(clipText.trim()))) {
          if (confirm('Identificamos uma Nota Fiscal na sua Área de Transferência! Deseja carregar agora?')) {
            processAnyNfceInput(clipText.trim());
          }
        }
      }).catch(() => {});
    }
  }

  // Um único ponto de abertura. Antes o botão tinha listener direto + listener
  // global + data-open-modal (3 aberturas), iniciando a câmera várias vezes.
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('#btn-scan-nfce-qr, #btn-scan-nfce-qr-fab, [data-open-modal="modal-qr-scanner"]');
    if (trigger && !trigger.closest('#modal-qr-scanner')) {
      openScannerFlow();
    }
  });

  // 2. Alternar câmera
  if (btnToggleCam) {
    btnToggleCam.addEventListener('click', () => {
      currentFacingMode = currentFacingMode === 'environment' ? 'user' : 'environment';
      startCamera();
    });
  }

  // 3. Upload de foto do QR Code (Processamento Híbrido: QR + OCR)
  if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      await processReceiptImageHybrid(file);
      e.target.value = '';
    });
  }

  // 4. Inputs de OCR de Cupom Fiscal (Processamento Híbrido: QR + OCR)
  [inputOcrCamera, inputOcrGallery].forEach(input => {
    if (input) {
      input.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          await processReceiptImageHybrid(file);
        }
        e.target.value = '';
      });
    }
  });

  // 4b. Input de Foto Complementar de Itens (OCR sobre QR Code já lido - Câmera e Galeria)
  async function handleComplementOcrFile(file) {
    if (!file) return;
    if (statusMsg) statusMsg.textContent = '⏳ Otimizando foto do cupom para ler produtos...';

    try {
      const preprocessed = await preprocessImageForOcr(file);
      const ocrText = await recognizeWithTesseract(preprocessed, (msg) => {
        if (statusMsg) statusMsg.textContent = msg;
      });

      if (ocrText && ocrText.trim().length >= 8) {
        const parsedDanfe = parseNfceDanfeText(ocrText);
        if (parsedDanfe && (parsedDanfe.items.length > 0 || parsedDanfe.total > 0 || parsedDanfe.marketName)) {
          pendingPurchase = mergeNfceComplementary(pendingPurchase || {}, parsedDanfe);
          renderPreviewUI();
          triggerConfetti();
          playTaskCompleteSound(state.settings.soundEnabled);

          const count = pendingPurchase.items.length;
          showToast(`🎉 ${count} itens complementados com sucesso via OCR!`, 'success', 4000);
          if (statusMsg) statusMsg.textContent = `🎉 Nota complementada! ${count} produtos prontos para registrar.`;
          return;
        }
      }
      showToast('Nenhum produto identificado no texto desta foto.', 'warning');
    } catch (err) {
      console.warn('Erro ao complementar itens via OCR:', err);
      showToast('Erro ao ler itens do cupom fiscal.', 'error');
    }
  }

  [inputQrComplementOcr, inputQrComplementGallery].forEach(input => {
    if (input) {
      input.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (file) {
          await handleComplementOcrFile(file);
        }
        e.target.value = '';
      });
    }
  });

  // 5. Botões de Colar da Área de Transferência
  [btnClipboard, btnPasteShortcutCam].forEach(btn => {
    if (btn) {
      btn.addEventListener('click', async () => {
        try {
          if (!navigator.clipboard || !navigator.clipboard.readText) {
            showToast('Navegador não permite leitura automática. Cole no campo de texto.', 'warning');
            switchScannerTab('paste');
            if (universalTextarea) universalTextarea.focus();
            return;
          }
          const text = await navigator.clipboard.readText();
          if (!text || !text.trim()) {
            showToast('Área de transferência vazia.', 'info');
            return;
          }
          processAnyNfceInput(text.trim());
        } catch (err) {
          console.warn('Erro clipboard:', err);
          showToast('Permissão de colar negada. Cole no campo de texto.', 'warning');
          switchScannerTab('paste');
          if (universalTextarea) universalTextarea.focus();
        }
      });
    }
  });

  // 6. Importar Qualquer Arquivo (.html, .pdf, .txt, imagem)
  if (inputAnyFile) {
    inputAnyFile.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;

      const fileName = file.name.toLowerCase();
      const maxBytes = file.type.startsWith('image/') ? 10 * 1024 * 1024 : 15 * 1024 * 1024;
      if (typeof file.size === 'number' && (file.size <= 0 || file.size > maxBytes)) {
        showToast(file.size <= 0 ? 'Arquivo vazio.' : 'Arquivo excede o limite permitido.', 'error');
        e.target.value = '';
        return;
      }
      if (statusMsg) statusMsg.textContent = `Lendo arquivo ${file.name}...`;

      if (fileName.endsWith('.pdf')) {
        try {
          const { extractTextFromPdfFile } = await import('./pdf-parser.js');
          const pdfData = await extractTextFromPdfFile(file);
          processAnyNfceInput(pdfData.fullText || pdfData.rawText || '');
        } catch (errPdf) {
          showToast(errPdf && errPdf.message ? errPdf.message : 'Erro ao ler PDF da nota fiscal.', 'error');
        }
      } else if (file.type.startsWith('image/')) {
        await processReceiptImageHybrid(file);
      } else {
        // Arquivo de texto ou HTML: bloqueia magic bytes binários
        const reader = new FileReader();
        reader.onload = () => {
          const txt = String(reader.result || '');
          if (txt.includes('\u0000') || /^%PDF-|^GIF8[79]a|^\x89PNG|^MZ|^PK\x03\x04/.test(txt)) {
            showToast('Arquivo inválido (conteúdo binário não permitido para HTML/TXT).', 'error');
            return;
          }
          processAnyNfceInput(txt);
        };
        reader.readAsText(file);
      }
      e.target.value = '';
    });
  }

  // 7. Processar Texto Universal
  if (btnProcessUniversal && universalTextarea) {
    btnProcessUniversal.addEventListener('click', () => {
      const val = universalTextarea.value.trim();
      if (!val) {
        showToast('Digite ou cole a URL, chave, texto ou código HTML da nota.', 'error');
        return;
      }
      processAnyNfceInput(val);
      universalTextarea.value = '';
    });
  }

  // 8. Botão alternador de colar HTML (legado)
  if (btnTogglePasteHtml) {
    btnTogglePasteHtml.addEventListener('click', () => {
      switchScannerTab('paste');
      if (universalTextarea) universalTextarea.focus();
    });
  }

  // 8.1 Editar Valor Total manualmente
  if (btnEditTotal) {
    btnEditTotal.addEventListener('click', () => {
      if (!resTotal || !resTotalInput) return;
      if (resTotalInput.style.display === 'none') {
        resTotal.style.display = 'none';
        resTotalInput.style.display = 'inline-block';
        resTotalInput.value = (pendingPurchase && pendingPurchase.total) ? String(pendingPurchase.total).replace('.', ',') : '';
        resTotalInput.focus();
        if (typeof resTotalInput.select === 'function') resTotalInput.select();
      } else {
        resTotalInput.style.display = 'none';
        resTotal.style.display = 'inline-block';
      }
    });
  }

  if (resTotalInput) {
    resTotalInput.addEventListener('input', () => {
      const val = parseCurrency(resTotalInput.value);
      if (pendingPurchase) {
        pendingPurchase.total = val;
        pendingPurchase.totalAmount = val;
        if (resTotal) resTotal.textContent = formatCurrencyWithSymbol(val);
        // Atualiza item consolidado se não temos itens detalhados
        const hasDetailed = Array.isArray(pendingPurchase.items) && pendingPurchase.items.length > 0 && pendingPurchase.items.some(i => i.code !== 'COMPRA');
        if (!hasDetailed && val > 0) {
          pendingPurchase.items = [{
            name: `Compra ${escapeHtmlText(pendingPurchase.marketName || 'Mercado')}`,
            rawName: `Compra ${escapeHtmlText(pendingPurchase.marketName || 'Mercado')}`,
            alias: `Compra ${escapeHtmlText(pendingPurchase.marketName || 'Mercado')}`,
            code: 'COMPRA',
            quantity: 1,
            unit: 'UN',
            unitPrice: val,
            price: val,
            totalPrice: val,
            category: 'mercearia'
          }];
          if (itemsContainer && itemsListEl) {
            itemsContainer.style.display = 'block';
            if (itemsCountEl) itemsCountEl.textContent = '1';
            itemsListEl.innerHTML = `
              <div style="display: flex; justify-content: space-between; align-items: center; padding: 0.35rem 0.2rem;">
                <div><strong style="color: var(--text-primary);">1. Compra ${escapeHtmlText(pendingPurchase.marketName || 'Mercado')}</strong></div>
                <div style="font-weight: 700; color: var(--success);">${formatCurrencyWithSymbol(val)}</div>
              </div>
            `;
          }
        }
      }
      if (qrSplitCtrl) {
        qrSplitCtrl.updateOnTotalChange();
      }
    });
  }

  // 8.2 Ações da Ponte SEFAZ
  if (btnOpenSefaz) {
    btnOpenSefaz.addEventListener('click', () => {
      showToast('💡 Na página da Fazenda, copie o texto da nota e volte aqui no Maracaju para importar tudo!', 'info', 6000);
    });
  }

  if (btnPasteFromSefaz) {
    btnPasteFromSefaz.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard || !navigator.clipboard.readText) {
          showToast('Navegador não suporta colar direto. Cole na aba "Colar / Arquivo".', 'info', 3000);
          switchScannerTab('paste');
          return;
        }
        const clip = await navigator.clipboard.readText();
        if (!clip || !clip.trim()) {
          showToast('Área de transferência vazia! Copie os dados na Fazenda e tente novamente.', 'info', 3500);
          return;
        }
        processAnyNfceInput(clip.trim());
      } catch (errClip) {
        showToast('Permissão de colar negada. Cole na aba "Colar / Arquivo".', 'info', 3000);
        switchScannerTab('paste');
      }
    });
  }

  // 8.2b Repetir a busca automática na SEFAZ sem precisar reescanear o QR
  if (btnRetryFetch) {
    btnRetryFetch.addEventListener('click', () => {
      if (!pendingPurchase || !pendingPurchase.rawUrl) {
        showToast('Leia o QR Code primeiro para poder buscar os itens.', 'info');
        return;
      }
      fetchNfceDetailsForPending();
    });
  }

  // 8.3 Auto-clipboard listener: importa automaticamente ao retornar da SEFAZ para o app
  async function checkClipboardForSefazAuto() {
    const modalQr = document.getElementById('modal-qr-scanner');
    if (!modalQr || !modalQr.classList.contains('active')) return;
    if (!pendingPurchase) return;
    const hasDetailedItems = Array.isArray(pendingPurchase.items) && pendingPurchase.items.length > 0 && pendingPurchase.items.some(i => i.code !== 'COMPRA');
    if (hasDetailedItems) return;

    try {
      if (navigator.clipboard && navigator.clipboard.readText) {
        const text = await navigator.clipboard.readText();
        if (text && text.trim().length > 10) {
          const t = text.trim();
          const looksLikeSefaz = t.includes('<tr') || t.includes('txtTit') || t.includes('Item +') ||
                                 t.includes('Valor a pagar') || t.includes('Qtd. total') ||
                                 t.includes('Vl. Unit') || t.includes('Vl. Total') ||
                                 (t.includes('CNPJ:') && /[\d,\.]+\s*(?:UN|KG)/i.test(t));
          if (looksLikeSefaz) {
            console.info('[Maracaju] Dados da SEFAZ detectados automaticamente na área de transferência!');
            processAnyNfceInput(t);
          }
        }
      }
    } catch (e) {}
  }

  window.addEventListener('focus', checkClipboardForSefazAuto);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkClipboardForSefazAuto();
    }
  });

  // 9. Confirmação do Registro da Compra
  if (btnConfirm) {
    btnConfirm.addEventListener('click', () => {
      if (!pendingPurchase) return;

      if (resPayment) {
        pendingPurchase.paymentMethod = resPayment.value || pendingPurchase.paymentMethod || 'va';
      }

      // O parser cria um item-fantasma "COMPRA ..." só para carregar o total
      // quando a SEFAZ não devolveu os itens. Ele não deve virar produto no
      // catálogo nem aparecer no histórico da compra.
      const detailedItems = (Array.isArray(pendingPurchase.items) ? pendingPurchase.items : [])
        .filter(item => item && item.code !== 'COMPRA');

      const itemsTotal = detailedItems.reduce((sum, item) => sum + parseCurrency(item.totalPrice || item.price), 0);
      const informedTotal = parseCurrency(
        pendingPurchase.total !== undefined && pendingPurchase.total !== null && pendingPurchase.total !== ''
          ? pendingPurchase.total
          : pendingPurchase.totalAmount
      );
      const finalTotal = informedTotal > 0 ? informedTotal : Math.round(itemsTotal * 100) / 100;

      if (finalTotal <= 0) {
        showToast('Informe o valor total da compra para registrar.', 'warning', 4000);
        if (resTotalInput) {
          resTotalInput.style.display = 'inline-block';
          if (resTotal) resTotal.style.display = 'none';
          resTotalInput.focus();
        }
        return;
      }

      const splitResult = qrSplitCtrl ? qrSplitCtrl.getSplitData(finalTotal) : { enabled: false };
      if (splitResult.error) {
        showToast(splitResult.error, 'warning', 4000);
        return;
      }

      const purchaseData = {
        marketName: pendingPurchase.marketName || 'Supermercado',
        date: pendingPurchase.date || getLocalDateString(),
        total: finalTotal,
        paymentMethod: splitResult.enabled ? splitResult.primaryMethod : (pendingPurchase.paymentMethod || 'va'),
        splitPayment: splitResult.enabled ? splitResult.splitPayment : null,
        payments: splitResult.enabled ? splitResult.payments : null,
        nfeKey: pendingPurchase.nfeKey || pendingPurchase.accessKey || '',
        nfeUrl: pendingPurchase.rawUrl || '',
        items: detailedItems,
        notes: detailedItems.length > 0
          ? `${detailedItems.length} itens (importados via NFC-e)`
          : 'Importado via NFC-e QR Code (itens não detalhados)'
      };

      addMarketPurchase(state, purchaseData);

      // Se houver produtos na nota, grava e memoriza no Catálogo Inteligente
      if (detailedItems.length > 0) {
        registerInvoiceInCatalog(state, {
          marketName: purchaseData.marketName,
          date: purchaseData.date,
          nfeKey: purchaseData.nfeKey,
          items: detailedItems
        });
        updateCatalogDatalist(state);
      }

      saveState(state);
      triggerAutoSyncIfEnabled();

      closeModal('modal-qr-scanner');
      stopCamera();
      refreshAllUI();
      triggerConfetti();
      playTaskCompleteSound(state.settings.soundEnabled);

      showToast(`🧾 Compra no ${purchaseData.marketName} registrada com sucesso!`, 'success', 3500);

      // Verifica itens correspondentes na lista de compras e abre a conciliação
      try {
        const matches = findMatchingShoppingItems(state, purchaseData);
        showMatchedShoppingItemsModal(matches);
      } catch (err) {
        console.warn('Erro ao conciliar itens de compras:', err);
      }
    });
  }

  // Desativa a câmera sempre que o modal do QR for fechado — inclusive por
  // backdrop, Esc ou botão Voltar do Android (antes só o ✕ parava a câmera).
  const modalQrEl = document.getElementById('modal-qr-scanner');
  if (modalQrEl && typeof MutationObserver !== 'undefined') {
    try {
      new MutationObserver(() => {
        if (!modalQrEl.classList.contains('active')) stopCamera();
      }).observe(modalQrEl, { attributes: true, attributeFilter: ['class'] });
    } catch (e) {}
  }
  const btnCloseQr = document.getElementById('btn-close-qr-scanner');
  if (btnCloseQr) btnCloseQr.addEventListener('click', stopCamera);
}


// -------------------------------------------------------------
// GESTÃO DE CATEGORIAS & EMOJIS (Tarefas, Compras, Carro, etc)
// -------------------------------------------------------------
function openCategoryEditorModal(targetModule, categoryIdToEdit = null) {
  const titleEl = document.getElementById('category-modal-title');
  const idInput = document.getElementById('category-edit-id');
  const moduleSelect = document.getElementById('category-input-module');
  const labelInput = document.getElementById('category-input-label');
  const iconInput = document.getElementById('category-input-icon');
  const previewIcon = document.getElementById('preview-chip-icon');
  const previewLabel = document.getElementById('preview-chip-label');

  renderQuickEmojis();

  if (categoryIdToEdit) {
    const cat = findCategory(state, targetModule, categoryIdToEdit);
    if (titleEl) titleEl.textContent = '✏️ Editar Categoria';
    if (idInput) idInput.value = cat.id;
    if (moduleSelect) moduleSelect.value = targetModule;
    if (labelInput) labelInput.value = cat.label;
    if (iconInput) iconInput.value = cat.icon;
    if (previewIcon) previewIcon.textContent = cat.icon;
    if (previewLabel) previewLabel.textContent = cat.label;
  } else {
    if (titleEl) titleEl.textContent = '➕ Nova Categoria';
    if (idInput) idInput.value = '';
    if (moduleSelect) moduleSelect.value = targetModule || currentCategoryManageModule;
    if (labelInput) labelInput.value = '';
    if (iconInput) iconInput.value = '🏷️';
    if (previewIcon) previewIcon.textContent = '🏷️';
    if (previewLabel) previewLabel.textContent = 'Nova Categoria';
  }

  openModal('modal-category-editor');
  if (labelInput) labelInput.focus();
}

function initCategoryManagement() {
  const moduleChips = document.querySelectorAll('#categories-module-selector [data-manage-module]');
  const btnAddSettings = document.getElementById('btn-add-category-settings');
  const categoriesListEl = document.getElementById('categories-list-container');
  const formEditor = document.getElementById('form-category-editor');
  const iconInput = document.getElementById('category-input-icon');
  const labelInput = document.getElementById('category-input-label');
  const previewIcon = document.getElementById('preview-chip-icon');
  const previewLabel = document.getElementById('preview-chip-label');
  const quickEmojiGrid = document.getElementById('quick-emoji-grid');

  // Alternador de módulo na aba Ajustes
  moduleChips.forEach(chip => {
    chip.addEventListener('click', (e) => {
      e.preventDefault();
      moduleChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentCategoryManageModule = chip.getAttribute('data-manage-module') || 'tarefas';
      playSubtleClick(state.settings.soundEnabled);
      renderCategoriesManager(state, currentCategoryManageModule);
    });
  });

  // Botão Adicionar Categoria na aba Ajustes
  if (btnAddSettings) {
    btnAddSettings.addEventListener('click', () => {
      openCategoryEditorModal(currentCategoryManageModule);
    });
  }

  // Atualização em tempo real da pré-visualização do chip
  if (iconInput) {
    iconInput.addEventListener('input', () => {
      if (previewIcon) previewIcon.textContent = iconInput.value || '🏷️';
    });
  }
  if (labelInput) {
    labelInput.addEventListener('input', () => {
      if (previewLabel) previewLabel.textContent = labelInput.value || 'Exemplo';
    });
  }

  // Seleção rápida de emojis da grade
  if (quickEmojiGrid) {
    quickEmojiGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-emoji]');
      if (!btn) return;
      const emoji = btn.getAttribute('data-emoji');
      if (emoji && iconInput) {
        iconInput.value = emoji;
        if (previewIcon) previewIcon.textContent = emoji;
        playSubtleClick(state.settings.soundEnabled);
      }
    });
  }

  // Ações na lista de categorias (Editar e Excluir)
  if (categoriesListEl) {
    categoriesListEl.addEventListener('click', (e) => {
      const editBtn = e.target.closest('[data-action-edit-cat]');
      if (editBtn) {
        const catId = editBtn.getAttribute('data-action-edit-cat');
        const mod = editBtn.getAttribute('data-cat-module') || currentCategoryManageModule;
        openCategoryEditorModal(mod, catId);
        return;
      }

      const delBtn = e.target.closest('[data-action-delete-cat]');
      if (delBtn) {
        const catId = delBtn.getAttribute('data-action-delete-cat');
        const mod = delBtn.getAttribute('data-cat-module') || currentCategoryManageModule;
        if (confirm('Deseja excluir esta categoria? Os itens que a utilizam manterão o registro.')) {
          markDeleted(state, 'categories', mod + ':' + catId);
          deleteCategory(state, mod, catId);
          saveState(state);
          triggerAutoSyncIfEnabled();
          showToast('Categoria excluída', 'info');
          populateCategorySelects(state);
          renderCategoriesManager(state, mod);
        }
      }
    });
  }

  // Submissão do formulário de criação/edição de categoria
  if (formEditor) {
    formEditor.addEventListener('submit', (e) => {
      e.preventDefault();
      const catId = document.getElementById('category-edit-id').value;
      const mod = document.getElementById('category-input-module').value;
      const label = document.getElementById('category-input-label').value.trim();
      const icon = document.getElementById('category-input-icon').value.trim() || '🏷️';

      if (!label) return;

      if (catId) {
        updateCategory(state, mod, catId, { label, icon });
        showToast('Categoria atualizada!', 'success');
      } else {
        addCategory(state, mod, { label, icon });
        showToast('Nova categoria criada!', 'success');
      }

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-category-editor');
      formEditor.reset();
      populateCategorySelects(state);
      currentCategoryManageModule = mod;
      renderCategoriesManager(state, mod);
      const mChips = document.querySelectorAll('#categories-module-selector [data-manage-module]');
      mChips.forEach(c => c.classList.toggle('active', c.getAttribute('data-manage-module') === mod));
    });
  }
}

// -------------------------------------------------------------
// CONTROLE DE MODAIS
// -------------------------------------------------------------
// -------------------------------------------------------------
// AJUSTE & PREENCHIMENTO DO MODAL DE BENEFÍCIOS (VA / VR)
// -------------------------------------------------------------
function prepareBenefitsModal(monthKey) {
  if (!state) return;
  const targetMonth = monthKey || (typeof getActiveBenefitsCycle === 'function' ? getActiveBenefitsCycle() : (typeof getCurrentBenefitCycleKey === 'function' ? getCurrentBenefitCycleKey() : '2026-10'));
  const monthInput = document.getElementById('benefits-input-month');
  if (monthInput) monthInput.value = targetMonth;

  const details = getMonthlyBenefitDetails(state, targetMonth);
  const vaInput = document.getElementById('benefits-input-va-fixed');
  const vrDailyInput = document.getElementById('benefits-input-vr-daily');
  const vrDaysInput = document.getElementById('benefits-input-vr-days');
  const vaRolloverInput = document.getElementById('benefits-input-va-rollover');
  const vrRolloverInput = document.getElementById('benefits-input-vr-rollover');
  const vrTotalPreview = document.getElementById('benefits-preview-vr-total');
  const combinedTotalPreview = document.getElementById('benefits-preview-combined-total');

  if (vaInput) vaInput.value = formatCurrency(details.vaDeposit || details.vaBaseFixed || 2050);
  if (vrDailyInput) vrDailyInput.value = formatCurrency(details.vrDaily);
  if (vrDaysInput) vrDaysInput.value = details.vrDays;
  if (vaRolloverInput) vaRolloverInput.value = details.vaRollover ? formatCurrency(details.vaRollover) : '0,00';
  if (vrRolloverInput) vrRolloverInput.value = details.vrRollover ? formatCurrency(details.vrRollover) : '0,00';
  if (vrTotalPreview) vrTotalPreview.textContent = formatCurrencyWithSymbol(details.vrTotal);
  if (combinedTotalPreview) combinedTotalPreview.textContent = formatCurrencyWithSymbol(details.totalBenefit);
}

// -------------------------------------------------------------
// DELEGAÇÃO GLOBAL DE AÇÕES DE EDIÇÃO (Resiliente em Celulares)
// -------------------------------------------------------------
function initGlobalEditDelegation() {
  document.addEventListener('click', (e) => {
    // 0. Alternar Ciclo de Benefícios VA / VR
    const cycleBtn = e.target.closest('[data-benefits-cycle]');
    if (cycleBtn) {
      e.preventDefault();
      e.stopPropagation();
      const cycleKey = cycleBtn.getAttribute('data-benefits-cycle');
      if (cycleKey && typeof setBenefitsCycle === 'function') {
        setBenefitsCycle(cycleKey);
        playSubtleClick(state?.settings?.soundEnabled);
        renderComprasTab(state, currentComprasCategory, currentComprasView, currentPurchasesSort, currentPurchasesSearch);
      }
      return;
    }

    // 0.1 Encerrar ciclo de benefícios antecipadamente ou com atraso
    const closeCycleBtn = e.target.closest('[data-action="close-benefit-cycle"]');
    if (closeCycleBtn) {
      e.preventDefault();
      e.stopPropagation();
      handleCloseBenefitCycle();
      return;
    }

    // 0.2 Abrir Modal de Histórico de Benefícios VA / VR
    const histBtn = e.target.closest('[data-open-modal="modal-benefits-history"]');
    if (histBtn) {
      if (typeof renderBenefitsHistoryModal === 'function') {
        renderBenefitsHistoryModal(state);
      }
      openModal('modal-benefits-history');
      return;
    }

    // 1. Abrir Modal de Ajuste de Benefícios VA / VR
    const benBtn = e.target.closest('[data-open-modal="modal-adjust-benefits"]');
    if (benBtn) {
      prepareBenefitsModal();
      openModal('modal-adjust-benefits');
      return;
    }

    // 2. Editar Registro de Compra / Nota Fiscal
    const editPurBtn = e.target.closest('[data-edit-purchase]');
    if (editPurBtn) {
      const purchaseId = editPurBtn.getAttribute('data-edit-purchase');
      const p = (state.comprasRegistros || []).find(item => item.id === purchaseId);
      if (p) {
        const idEl = document.getElementById('purchase-edit-id');
        const marketEl = document.getElementById('purchase-edit-market');
        const dateEl = document.getElementById('purchase-edit-date');
        const totalEl = document.getElementById('purchase-edit-total');
        const notesEl = document.getElementById('purchase-edit-notes');
        const payEl = document.getElementById('purchase-edit-payment-method');

        if (idEl) idEl.value = p.id;
        if (marketEl) marketEl.value = p.marketName || '';
        if (dateEl) dateEl.value = p.date || '';
        const tot = (p.total !== undefined && p.total !== null) ? p.total : (p.totalAmount || 0);
        if (totalEl) totalEl.value = tot ? formatCurrency(tot) : '';
        if (notesEl) notesEl.value = p.notes || '';
        if (payEl) payEl.value = p.paymentMethod || 'va';
        if (editSplitCtrl) editSplitCtrl.setValues(p.splitPayment, p.total);

        openModal('modal-edit-purchase');
      }
      return;
    }

    // 3. Editar Item da Lista de Compras
    const editShoppingBtn = e.target.closest('[data-edit-shopping]');
    if (editShoppingBtn) {
      const itemId = editShoppingBtn.getAttribute('data-edit-shopping');
      const item = (state.compras || []).find(i => i.id === itemId);
      if (item) {
        populateCategorySelects(state);
        const idEl = document.getElementById('shopping-edit-id');
        const titleEl = document.getElementById('shopping-edit-title');
        const catEl = document.getElementById('shopping-edit-category');
        const qtyEl = document.getElementById('shopping-edit-qty');
        const priceEl = document.getElementById('shopping-edit-price');
        const sugEl = document.getElementById('shopping-edit-suggested-by');
        const notesEl = document.getElementById('shopping-edit-notes');

        if (idEl) idEl.value = item.id;
        if (titleEl) titleEl.value = item.title || item.name || '';
        if (catEl) catEl.value = item.category || 'outros';
        const qtyParsed = parseQuantity(item.quantity || item.qty);
        if (qtyEl) qtyEl.value = qtyParsed.text;
        const uPrice = item.unitPrice !== undefined ? item.unitPrice : (item.price || 0);
        if (priceEl) priceEl.value = uPrice ? formatCurrency(uPrice) : '';
        if (sugEl) sugEl.value = item.suggestedBy || 'ambos';
        if (notesEl) notesEl.value = item.notes || '';
        updateShoppingSubtotalPreview('edit');
        openModal('modal-edit-shopping-item');
      }
      return;
    }
  });
}

function handleCloseBenefitCycle() {
  const cycleKey = currentBenefitsCycle || getCurrentBenefitCycleKey(state);
  const details = getMonthlyBenefitDetails(state, cycleKey);
  const todayStr = getLocalDateString();

  const confirmMsg = `Deseja encerrar o ${details.cycleLabel} e transferir as sobras para o próximo período?\n\n` +
    `• VA restante: ${formatCurrencyWithSymbol(details.vaBalance)}\n` +
    `• VR restante: ${formatCurrencyWithSymbol(details.vrBalance)}\n\n` +
    `Esses saldos residuais serão somados ao próximo mês como crédito acumulado.`;

  if (!confirm(confirmMsg)) return;

  const newDateStr = prompt('Informe a data de início/crédito do novo ciclo (AAAA-MM-DD):', todayStr);
  if (!newDateStr) return;

  try {
    const res = closeBenefitCycleEarly(state, cycleKey, newDateStr.trim(), {
      vaEndingBalance: details.vaBalance,
      vrEndingBalance: details.vrBalance
    });
    if (res.nextCycleKey && typeof setBenefitsCycle === 'function') {
      setBenefitsCycle(res.nextCycleKey);
    }
    saveState(state);
    triggerAutoSyncIfEnabled();
    showToast(`Ciclo encerrado com sucesso! Sobras transferidas para o novo ciclo. 🎉`, 'success', 4500);
    refreshAllUI();
  } catch (err) {
    showToast('Erro ao encerrar ciclo: ' + err.message, 'error');
  }
}

// -------------------------------------------------------------
// -------------------------------------------------------------
// MÓDULO PETS (Gestão de Animais, Ração, Areia, Banhos, Vacinas & Exames)
// -------------------------------------------------------------
/**
 * Utilitário de Upload e Compressão de Fotos para Pets (Câmera & Galeria)
 */
function setupPetPhotoUpload(cameraId, galleryId, onPhotoReady) {
  const attachHandler = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        showToast('Processando foto do pet... 📸', 'info', 1500);
        const compressed = await compressImageFile(file, 800, 0.78);
        if (typeof onPhotoReady === 'function') {
          onPhotoReady(compressed);
        }
      } catch (err) {
        console.error('Erro ao processar foto do pet:', err);
        showToast('Não foi possível processar a imagem do pet.', 'error');
      } finally {
        el.value = '';
      }
    });
  };

  attachHandler(cameraId);
  attachHandler(galleryId);
}

function initPetsModule() {
  // Filtro de Busca de Pets (suporta tanto o input dinâmico quanto estático)
  document.addEventListener('input', (e) => {
    if (e.target && (e.target.id === 'input-search-pets' || e.target.id === 'pet-search-input')) {
      currentPetsSearchQuery = (e.target.value || '').trim();
      if (currentTab === 'pets') {
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      }
    }
  });

  // Navegação entre Sub-abas/Categorias dos Pets (Estilo FisioFlow)
  document.addEventListener('click', (e) => {
    const subTabBtn = e.target.closest('[data-pet-subtab]');
    if (subTabBtn) {
      currentPetSubTab = subTabBtn.getAttribute('data-pet-subtab') || 'pets';
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      return;
    }

    // Atalho direto nos botões do card do pet (abre a categoria já filtrando pelo pet)
    const navBtn = e.target.closest('[data-nav-pet-subtab]');
    if (navBtn) {
      currentPetSubTab = navBtn.getAttribute('data-nav-pet-subtab') || 'pets';
      currentPetFilterId = navBtn.getAttribute('data-pet-id') || null;
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Seletor de filtro por Pet na barra horizontal da categoria
    const filterBtn = e.target.closest('[data-select-pet-filter]');
    if (filterBtn) {
      const pid = filterBtn.getAttribute('data-select-pet-filter');
      currentPetFilterId = pid ? pid : null;
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      return;
    }

    // Botão Limpar Filtro de Pet ("Ver Todos")
    const clearBtn = e.target.closest('[data-clear-pet-filter]');
    if (clearBtn) {
      currentPetFilterId = null;
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      return;
    }
  });

  // Filtros por Espécie (chips)
  document.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-pet-species-filter]');
    if (chip) {
      document.querySelectorAll('[data-pet-species-filter]').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currentPetsSpeciesFilter = chip.getAttribute('data-pet-species-filter') || 'todos';
      if (currentTab === 'pets') {
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      }
    }
  });

  // Upload rápido de foto diretamente pelo badge de câmera no Avatar do Pet
  document.addEventListener('change', async (e) => {
    if (e.target && (e.target.classList.contains('input-pet-photo-card') || e.target.classList.contains('input-pet-photo-upload'))) {
      const file = e.target.files && e.target.files[0];
      const petId = e.target.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (!file || !petId) return;
      try {
        showToast('Atualizando foto do pet... 📸', 'info', 1500);
        const compressed = await compressImageFile(file, 800, 0.82);
        addPetPhoto(state, petId, compressed);
        saveState(state);
        triggerAutoSyncIfEnabled();
        refreshAllUI();
        showToast('Foto do pet atualizada com sucesso! 🐾', 'success');
      } catch (err) {
        console.error('Erro ao atualizar foto do pet:', err);
        showToast('Não foi possível processar a imagem do pet.', 'error');
      } finally {
        e.target.value = '';
      }
    }
  });

  // Alternar Cascata de Botões no Card do Pet (estilo FisioFlow)
  document.addEventListener('click', (e) => {
    const toggleBtn = e.target.closest('[data-toggle-pet-cascade]');
    if (toggleBtn) {
      const petId = toggleBtn.getAttribute('data-toggle-pet-cascade');
      const card = document.getElementById(`pet-card-${petId}`);
      const cascade = card ? card.querySelector('.pet-cascade') : null;
      const chevron = card ? card.querySelector('.cascade-chevron') : null;
      if (cascade) {
        cascade.classList.toggle('hidden');
        if (chevron) {
          chevron.textContent = cascade.classList.contains('hidden') ? '▼' : '▲';
        }
      }
    }
  });

  // Abrir Pasta do Pet (em sub-aba específica)
  document.addEventListener('click', (e) => {
    const folderBtn = e.target.closest('[data-open-pet-folder]');
    if (folderBtn) {
      const petId = folderBtn.getAttribute('data-pet-id');
      const targetFolderTab = folderBtn.getAttribute('data-folder-tab') || 'racao';
      if (petId) {
        currentActivePetFolderId = petId;
        currentActivePetFolderTab = targetFolderTab;
        renderPetFolderModal(state, petId, targetFolderTab);
        openModal('modal-pet-folder');
      }
    }
  });

  // Trocar de aba dentro do Modal de Pasta do Pet
  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-folder-switch-tab]');
    if (tabBtn) {
      const targetTab = tabBtn.getAttribute('data-folder-switch-tab');
      if (targetTab && currentActivePetFolderId) {
        currentActivePetFolderTab = targetTab;
        renderPetFolderModal(state, currentActivePetFolderId, targetTab);
      }
    }
  });

  // Remover foto do pet pela Pasta do Pet (aba Dados Cadastrais)
  document.addEventListener('click', (e) => {
    const removePhotoBtn = e.target.closest('[data-remove-pet-photo]');
    if (!removePhotoBtn) return;
    const petId = removePhotoBtn.getAttribute('data-remove-pet-photo');
    if (!petId) return;
    if (!confirm('Remover a foto deste pet?')) return;
    const removido = removePetPhoto(state, petId, 0);
    if (!removido) return;
    saveState(state);
    triggerAutoSyncIfEnabled();
    renderPetFolderModal(state, petId, 'cadastrais');
    currentTab = 'pets';
    renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
    refreshAllUI();
    showToast('Foto do pet removida.', 'info');
  });

  // Abrir modal de edição de Pet (suporta data-open-edit-pet e data-edit-pet)
  document.addEventListener('click', (e) => {
    const editBtn = e.target.closest('[data-open-edit-pet]') || e.target.closest('[data-edit-pet]');
    if (editBtn) {
      const petId = editBtn.getAttribute('data-open-edit-pet') || editBtn.getAttribute('data-edit-pet');
      const pet = (state.pets || []).find(p => p.id === petId);
      if (pet) {
        const idEl = document.getElementById('edit-pet-id');
        const nomeEl = document.getElementById('edit-pet-nome');
        const espEl = document.getElementById('edit-pet-especie');
        const sexoEl = document.getElementById('edit-pet-sexo');
        const nascEl = document.getElementById('edit-pet-nascimento');
        const pesoEl = document.getElementById('edit-pet-peso');
        const racaEl = document.getElementById('edit-pet-raca');
        const apelidoEl = document.getElementById('edit-pet-apelido');
        const vacStatusEl = document.getElementById('edit-pet-vacinas-status');
        const obsEl = document.getElementById('edit-pet-observacoes');

        if (idEl) idEl.value = pet.id;
        if (nomeEl) nomeEl.value = pet.nome || '';
        if (espEl) espEl.value = pet.especie || 'cachorro';
        if (sexoEl) sexoEl.value = pet.sexo || 'femea';
        if (nascEl) nascEl.value = pet.dataNascimento || '';
        if (pesoEl) pesoEl.value = pet.pesoKg || pet.peso || '';
        if (racaEl) racaEl.value = pet.raca || '';
        if (apelidoEl) apelidoEl.value = pet.apelido || '';
        if (vacStatusEl) vacStatusEl.checked = pet.vacinacaoEmDia !== false;
        if (obsEl) obsEl.value = pet.observacoes || '';

        // Foto no modal de edição
        tempEditPetPhotoDataUrl = null;
        const editPreviewWrap = document.getElementById('edit-pet-photo-preview-wrap');
        const editPreviewImg = document.getElementById('edit-pet-photo-img');
        const editFeedback = document.getElementById('edit-pet-photo-feedback');
        const petPhoto = getPetAvatarUrl(pet);
        const editRemoveBtn = document.getElementById('edit-pet-remove-photo');
        if (editPreviewWrap && editPreviewImg) {
          if (petPhoto) {
            editPreviewImg.src = petPhoto;
            editPreviewWrap.style.display = 'block';
          } else {
            editPreviewImg.removeAttribute('src');
            editPreviewWrap.style.display = 'none';
          }
        }
        if (editRemoveBtn) editRemoveBtn.style.display = petPhoto ? 'inline-flex' : 'none';
        if (editFeedback) editFeedback.textContent = '';

        openModal('modal-edit-pet');
      }
    }
  });

  // Remover foto no modal de edição
  const btnRemoveEditPhoto = document.getElementById('edit-pet-remove-photo');
  if (btnRemoveEditPhoto) {
    btnRemoveEditPhoto.addEventListener('click', () => {
      tempEditPetPhotoDataUrl = ''; // string vazia indica remoção da foto
      const editPreviewWrap = document.getElementById('edit-pet-photo-preview-wrap');
      const editPreviewImg = document.getElementById('edit-pet-photo-img');
      const editFeedback = document.getElementById('edit-pet-photo-feedback');
      if (editPreviewWrap) editPreviewWrap.style.display = 'none';
      if (editPreviewImg) editPreviewImg.removeAttribute('src');
      if (editFeedback) editFeedback.textContent = 'Foto removida (salve para confirmar).';
      btnRemoveEditPhoto.style.display = 'none';
    });
  }

  // Upload de Foto de Pet na Criação (Câmera & Galeria)
  setupPetPhotoUpload('add-pet-camera', 'add-pet-gallery', (dataUrl) => {
    tempPetPhotoDataUrl = dataUrl;
    const previewWrap = document.getElementById('add-pet-photo-preview-wrap');
    const previewImg = document.getElementById('add-pet-photo-img');
    const feedback = document.getElementById('add-pet-photo-feedback');
    if (previewWrap && previewImg) {
      previewImg.src = dataUrl;
      previewWrap.style.display = 'block';
    }
    if (feedback) feedback.textContent = '✓ Foto anexada com sucesso!';
  });

  // Upload de Foto de Pet na Edição (Câmera & Galeria)
  setupPetPhotoUpload('edit-pet-camera', 'edit-pet-gallery', (dataUrl) => {
    tempEditPetPhotoDataUrl = dataUrl;
    const previewWrap = document.getElementById('edit-pet-photo-preview-wrap');
    const previewImg = document.getElementById('edit-pet-photo-img');
    const feedback = document.getElementById('edit-pet-photo-feedback');
    const removeBtn = document.getElementById('edit-pet-remove-photo');
    if (previewWrap && previewImg) {
      previewImg.src = dataUrl;
      previewWrap.style.display = 'block';
    }
    if (removeBtn) removeBtn.style.display = 'inline-flex';
    if (feedback) feedback.textContent = '✓ Nova foto pronta para salvar!';
  });

  // Upload de Foto de Exame / Consulta do Pet (Câmera & Galeria)
  let tempPetExamePhotoDataUrl = null;
  setupPetPhotoUpload('pet-exame-camera', 'pet-exame-gallery', (dataUrl) => {
    tempPetExamePhotoDataUrl = dataUrl;
    const feedback = document.getElementById('pet-exame-photo-feedback');
    if (feedback) feedback.textContent = '✓ Foto do laudo/receita anexada!';
  });

  // Upload de Foto de Item / Acessório do Pet (Câmera & Galeria)
  let tempPetItemPhotoDataUrl = null;
  setupPetPhotoUpload('pet-item-camera', 'pet-item-gallery', (dataUrl) => {
    tempPetItemPhotoDataUrl = dataUrl;
    const feedback = document.getElementById('pet-item-photo-feedback');
    if (feedback) feedback.textContent = '✓ Foto do item anexada!';
  });

  // Excluir Pet
  document.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-delete-pet]');
    if (delBtn) {
      const petId = delBtn.getAttribute('data-delete-pet');
      const pet = (state.pets || []).find(p => p.id === petId);
      const petName = pet ? pet.nome : 'este animal';
      if (confirm(`Tem certeza que deseja remover o cadastro de ${petName}? Todos os registros de saúde serão apagados.`)) {
        deletePet(state, petId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        closeModal('modal-pet-folder');
        refreshAllUI();
        showToast(`Cadastro de ${petName} removido.`, 'info');
      }
    }
  });

  // Formulário: Cadastrar Novo Pet
  const formAddPet = document.getElementById('form-add-pet');
  if (formAddPet) {
    formAddPet.addEventListener('submit', (e) => {
      e.preventDefault();
      const nome = document.getElementById('add-pet-nome')?.value?.trim();
      if (!nome) return;

      const especie = document.getElementById('add-pet-especie')?.value || 'cachorro';
      const sexo = document.getElementById('add-pet-sexo')?.value || 'femea';
      const dataNascimento = document.getElementById('add-pet-nascimento')?.value || '';
      const peso = parseFloat(document.getElementById('add-pet-peso')?.value) || 0;
      const raca = document.getElementById('add-pet-raca')?.value?.trim() || '';
      const apelido = document.getElementById('add-pet-apelido')?.value?.trim() || '';
      const vacinacaoEmDia = document.getElementById('add-pet-vacinas-status')?.checked !== false;
      const observacoes = document.getElementById('add-pet-observacoes')?.value?.trim() || '';

      const photos = tempPetPhotoDataUrl ? [tempPetPhotoDataUrl] : [];

      const newPet = addPet(state, {
        nome,
        especie,
        sexo,
        dataNascimento,
        peso,
        raca,
        apelido,
        vacinacaoEmDia,
        observacoes,
        fotos: photos,
        photos: photos
      });

      saveState(state);
      triggerAutoSyncIfEnabled();

      formAddPet.reset();
      tempPetPhotoDataUrl = null;
      const previewWrap = document.getElementById('add-pet-photo-preview-wrap');
      const feedback = document.getElementById('add-pet-photo-feedback');
      if (previewWrap) previewWrap.style.display = 'none';
      if (feedback) feedback.textContent = '';

      closeModal('modal-add-pet');
      refreshAllUI();
      showToast(`🐾 ${newPet.nome} cadastrado(a) com sucesso!`, 'success');
    });
  }

  // Formulário: Editar Pet
  const formEditPet = document.getElementById('form-edit-pet');
  if (formEditPet) {
    formEditPet.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('edit-pet-id')?.value;
      if (!petId) return;

      const nome = document.getElementById('edit-pet-nome')?.value?.trim();
      const especie = document.getElementById('edit-pet-especie')?.value || 'cachorro';
      const sexo = document.getElementById('edit-pet-sexo')?.value || 'femea';
      const dataNascimento = document.getElementById('edit-pet-nascimento')?.value || '';
      const peso = parseFloat(document.getElementById('edit-pet-peso')?.value) || 0;
      const raca = document.getElementById('edit-pet-raca')?.value?.trim() || '';
      const apelido = document.getElementById('edit-pet-apelido')?.value?.trim() || '';
      const vacinacaoEmDia = document.getElementById('edit-pet-vacinas-status')?.checked !== false;
      const observacoes = document.getElementById('edit-pet-observacoes')?.value?.trim() || '';

      const updateData = {
        nome,
        especie,
        sexo,
        dataNascimento,
        peso,
        raca,
        apelido,
        vacinacaoEmDia,
        observacoes
      };

      if (tempEditPetPhotoDataUrl !== null) {
        if (tempEditPetPhotoDataUrl === '') {
          updateData.fotos = [];
          updateData.photos = [];
        } else {
          updateData.fotos = [tempEditPetPhotoDataUrl];
          updateData.photos = [tempEditPetPhotoDataUrl];
        }
      }

      updatePet(state, petId, updateData);

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet');
      tempEditPetPhotoDataUrl = null;
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, currentActivePetFolderTab);
      }
      refreshAllUI();
      showToast('Dados do pet atualizados com sucesso!', 'success');
    });
  }

  // Gatilhos de Abertura de Modais de Sub-registros (Suporta botões gerais, sub-abas e pastas de pet)
  document.addEventListener('click', (e) => {
    const modalBtn = e.target.closest('[data-open-sub-modal]') ||
                     e.target.closest('[data-open-modal]') ||
                     e.target.closest('[data-open-add-pet-racao]') ||
                     e.target.closest('[data-action-add-racao]') ||
                     e.target.closest('[data-open-add-pet-areia]') ||
                     e.target.closest('[data-action-add-areia]') ||
                     e.target.closest('[data-open-add-pet-banho]') ||
                     e.target.closest('[data-open-add-pet-vacina]') ||
                     e.target.closest('[data-open-add-pet-vermifugo]') ||
                     e.target.closest('[data-open-add-pet-exame]') ||
                     e.target.closest('[data-open-add-pet-item]') ||
                     e.target.closest('[data-action-add-item]');
    if (!modalBtn) return;

    let modalId = modalBtn.getAttribute('data-open-modal') || modalBtn.getAttribute('data-open-sub-modal');
    if (!modalId) {
      if (modalBtn.hasAttribute('data-open-add-pet-racao') || modalBtn.hasAttribute('data-action-add-racao')) modalId = 'modal-add-pet-racao';
      else if (modalBtn.hasAttribute('data-open-add-pet-areia') || modalBtn.hasAttribute('data-action-add-areia')) modalId = 'modal-add-pet-areia';
      else if (modalBtn.hasAttribute('data-open-add-pet-banho')) modalId = 'modal-add-pet-banho';
      else if (modalBtn.hasAttribute('data-open-add-pet-vacina')) modalId = 'modal-add-pet-vacina';
      else if (modalBtn.hasAttribute('data-open-add-pet-vermifugo')) modalId = 'modal-add-pet-vermifugo';
      else if (modalBtn.hasAttribute('data-open-add-pet-exame')) modalId = 'modal-add-pet-exame';
      else if (modalBtn.hasAttribute('data-open-add-pet-item') || modalBtn.hasAttribute('data-action-add-item')) modalId = 'modal-add-pet-item';
    }

    const petModalIds = [
      'modal-add-pet-racao',
      'modal-add-pet-areia',
      'modal-add-pet-banho',
      'modal-add-pet-vacina',
      'modal-add-pet-vermifugo',
      'modal-add-pet-exame',
      'modal-add-pet-item'
    ];

    if (!modalId || !petModalIds.includes(modalId)) return;

    const targetPetId = modalBtn.getAttribute('data-target-pet') ||
                        modalBtn.getAttribute('data-pet-id') ||
                        modalBtn.getAttribute('data-action-add-item') ||
                        modalBtn.getAttribute('data-open-add-pet-item') ||
                        modalBtn.getAttribute('data-open-add-pet-racao') ||
                        modalBtn.getAttribute('data-open-add-pet-areia') ||
                        modalBtn.getAttribute('data-open-add-pet-banho') ||
                        modalBtn.getAttribute('data-open-add-pet-vacina') ||
                        modalBtn.getAttribute('data-open-add-pet-vermifugo') ||
                        modalBtn.getAttribute('data-open-add-pet-exame') ||
                        currentPetFilterId ||
                        currentActivePetFolderId ||
                        (state.pets && state.pets.length > 0 ? state.pets[0].id : null);

    const modal = document.getElementById(modalId);
    if (modal) {
      const selects = modal.querySelectorAll('.select-pet-target');
      selects.forEach(sel => {
        sel.innerHTML = (state.pets || []).map(p => `
          <option value="${p.id}" ${p.id === targetPetId ? 'selected' : ''}>
            ${p.especie === 'gato' ? '🐱' : '🐶'} ${escapeHtmlText(p.nome)}
          </option>
        `).join('');
        if (targetPetId) sel.value = targetPetId;
      });

      const dateInputs = modal.querySelectorAll('input[type="date"]');
      dateInputs.forEach(inp => {
        if (!inp.value) inp.value = getLocalDateString();
      });

      if (modalId === 'modal-add-pet-vermifugo') {
        const pet = (state.pets || []).find(p => p.id === targetPetId);
        const pesoInput = document.getElementById('pet-vermifugo-peso');
        const doseInput = document.getElementById('pet-vermifugo-dose');
        const proxInput = document.getElementById('pet-vermifugo-proxima-data');
        const pesoPet = pet ? (parseFloat(pet.pesoKg || pet.peso) || 0) : 0;
        if (pesoPet > 0) {
          if (pesoInput && !pesoInput.value) pesoInput.value = pesoPet;
          if (doseInput && !doseInput.value) doseInput.value = formatPetDoseVermifugo(pesoPet);
        }
        // Vermifugação é semestral por padrão (mesma regra de pets.js)
        if (proxInput && !proxInput.value) proxInput.value = addDaysToDateStr(getLocalDateString(), 180);
      } else if (modalId === 'modal-add-pet-vacina') {
        const proxInput = document.getElementById('pet-vacina-proxima-data');
        if (proxInput && !proxInput.value) proxInput.value = addDaysToDateStr(getLocalDateString(), 365);
      }

      openModal(modalId);
    }
  });

  // Cálculo dinâmico da dose de vermífugo ao alterar o peso no formulário
  const vermPesoInput = document.getElementById('pet-vermifugo-peso');
  const vermDoseInput = document.getElementById('pet-vermifugo-dose');
  if (vermPesoInput && vermDoseInput) {
    vermPesoInput.addEventListener('input', () => {
      const p = parseFloat(vermPesoInput.value);
      if (p > 0) {
        vermDoseInput.value = formatPetDoseVermifugo(p);
      }
    });
  }

  // Previsão dinâmica no modal de ração
  const racaoDataInput = document.getElementById('pet-racao-data');
  const racaoKgInput = document.getElementById('pet-racao-kg');
  const racaoConsumoInput = document.getElementById('pet-racao-consumo-g');
  const racaoDuracaoInput = document.getElementById('pet-racao-duracao-dias');
  const racaoPreview = document.getElementById('pet-racao-previsao-preview');

  const updateRacaoPreview = () => {
    if (!racaoPreview) return;
    const kg = parseFloat(racaoKgInput?.value) || 0;
    const consumo = parseFloat(racaoConsumoInput?.value) || 0;
    const dt = racaoDataInput?.value || getLocalDateString();

    let duracao = parseInt(racaoDuracaoInput?.value, 10) || 0;
    if (kg > 0 && consumo > 0 && !racaoDuracaoInput?.value) {
      duracao = Math.floor((kg * 1000) / consumo);
    }

    if (duracao > 0) {
      const prox = addDaysToDateStr(dt, duracao);
      const [y, m, d] = prox.split('-');
      racaoPreview.textContent = `📅 Data provável da próxima compra: ${d}/${m}/${y} (~${duracao} dias de duração)`;
    } else {
      racaoPreview.textContent = '📅 Data provável da próxima compra: informe os dados para estimar';
    }
  };

  [racaoDataInput, racaoKgInput, racaoConsumoInput, racaoDuracaoInput].forEach(el => {
    if (el) el.addEventListener('input', updateRacaoPreview);
  });

  // Submissão Ração
  const formAddRacao = document.getElementById('form-add-pet-racao');
  if (formAddRacao) {
    formAddRacao.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-racao-pet-id')?.value;
      if (!petId) return;

      const dataCompra = document.getElementById('pet-racao-data')?.value || getLocalDateString();
      const marca = document.getElementById('pet-racao-marca')?.value?.trim() || '';
      const quantidadeKg = parseFloat(document.getElementById('pet-racao-kg')?.value) || 1;
      const consumoDiarioGramas = parseFloat(document.getElementById('pet-racao-consumo-g')?.value) || 0;
      const duracaoDiasEstimada = parseInt(document.getElementById('pet-racao-duracao-dias')?.value, 10) || (consumoDiarioGramas > 0 ? Math.floor((quantidadeKg * 1000) / consumoDiarioGramas) : 30);
      const valor = parseCurrency(document.getElementById('pet-racao-valor')?.value);
      const notas = document.getElementById('pet-racao-notas')?.value?.trim() || '';

      addPetRacaoPurchase(state, petId, {
        dataCompra,
        marca,
        quantidadeKg,
        consumoDiarioGramas,
        duracaoDiasEstimada,
        valor,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddRacao.reset();
      closeModal('modal-add-pet-racao');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'racao');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🥣 Compra de ração registrada!', 'success');
    });
  }

  // Submissão Areia
  const formAddAreia = document.getElementById('form-add-pet-areia');
  if (formAddAreia) {
    formAddAreia.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-areia-pet-id')?.value;
      if (!petId) return;

      const dataCompra = document.getElementById('pet-areia-data')?.value || getLocalDateString();
      const marca = document.getElementById('pet-areia-marca')?.value?.trim() || '';
      const quantidadeKg = parseFloat(document.getElementById('pet-areia-kg')?.value) || 4;
      const duracaoDiasEstimada = parseInt(document.getElementById('pet-areia-duracao-dias')?.value, 10) || 25;
      const valor = parseCurrency(document.getElementById('pet-areia-valor')?.value);
      const notas = document.getElementById('pet-areia-notas')?.value?.trim() || '';

      addPetAreiaPurchase(state, petId, {
        dataCompra,
        marca,
        quantidadeKg,
        duracaoDiasEstimada,
        valor,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddAreia.reset();
      closeModal('modal-add-pet-areia');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'areia');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🏖️ Compra de areia registrada!', 'success');
    });
  }

  // Submissão Banho
  const formAddBanho = document.getElementById('form-add-pet-banho');
  if (formAddBanho) {
    formAddBanho.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-banho-pet-id')?.value;
      if (!petId) return;

      const data = document.getElementById('pet-banho-data')?.value || getLocalDateString();
      const tipo = document.getElementById('pet-banho-tipo')?.value || 'casa';
      const local = document.getElementById('pet-banho-local')?.value?.trim() || '';
      const valor = parseCurrency(document.getElementById('pet-banho-valor')?.value);
      const notas = document.getElementById('pet-banho-notas')?.value?.trim() || '';

      addPetBanho(state, petId, {
        data,
        tipo,
        local,
        valor,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddBanho.reset();
      closeModal('modal-add-pet-banho');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'higiene');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🛁 Banho registrado!', 'success');
    });
  }

  // Submissão Vacina
  const formAddVacina = document.getElementById('form-add-pet-vacina');
  if (formAddVacina) {
    formAddVacina.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-vacina-pet-id')?.value;
      if (!petId) return;

      const nome = document.getElementById('pet-vacina-nome')?.value?.trim() || 'Vacina';
      const dataAplicacao = document.getElementById('pet-vacina-data')?.value || getLocalDateString();
      const proximaData = document.getElementById('pet-vacina-proxima-data')?.value || addDaysToDateStr(dataAplicacao, 365);
      const lote = document.getElementById('pet-vacina-lote')?.value?.trim() || '';
      const clinica = document.getElementById('pet-vacina-clinica')?.value?.trim() || '';
      const notas = document.getElementById('pet-vacina-notas')?.value?.trim() || '';

      addPetVacina(state, petId, {
        nome,
        dataAplicacao,
        proximaData,
        lote,
        clinica,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddVacina.reset();
      closeModal('modal-add-pet-vacina');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'vacinas');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('💉 Vacina registrada com sucesso!', 'success');
    });
  }

  // Submissão Vermífugo
  const formAddVermifugo = document.getElementById('form-add-pet-vermifugo');
  if (formAddVermifugo) {
    formAddVermifugo.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-vermifugo-pet-id')?.value;
      if (!petId) return;

      const medicamento = document.getElementById('pet-vermifugo-nome')?.value?.trim() || 'Vermífugo';
      const dataAplicacao = document.getElementById('pet-vermifugo-data')?.value || getLocalDateString();
      const pesoKg = parseFloat(document.getElementById('pet-vermifugo-peso')?.value) || 0;
      const dose = document.getElementById('pet-vermifugo-dose')?.value?.trim() || formatPetDoseVermifugo(pesoKg);
      const proximaData = document.getElementById('pet-vermifugo-proxima-data')?.value || addDaysToDateStr(dataAplicacao, 365);
      const notas = document.getElementById('pet-vermifugo-notas')?.value?.trim() || '';

      addPetVermifugo(state, petId, {
        medicamento,
        dataAplicacao,
        pesoKg,
        dose,
        proximaData,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddVermifugo.reset();
      closeModal('modal-add-pet-vermifugo');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'vacinas');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('💊 Vermifugação registrada!', 'success');
    });
  }

  // Submissão Exame
  const formAddExame = document.getElementById('form-add-pet-exame');
  if (formAddExame) {
    formAddExame.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-exame-pet-id')?.value;
      if (!petId) return;

      const data = document.getElementById('pet-exame-data')?.value || getLocalDateString();
      const tipo = document.getElementById('pet-exame-tipo')?.value || 'Consulta';
      const clinica = document.getElementById('pet-exame-clinica')?.value?.trim() || '';
      const veterinario = document.getElementById('pet-exame-veterinario')?.value?.trim() || '';
      const descricao = document.getElementById('pet-exame-descricao')?.value?.trim() || '';
      const pendencias = document.getElementById('pet-exame-pendencias')?.value?.trim() || '';

      addPetExame(state, petId, {
        data,
        tipo,
        clinica,
        veterinario,
        descricao,
        pendencias,
        foto: tempPetExamePhotoDataUrl || ''
      });
      tempPetExamePhotoDataUrl = null;
      const exameFeedback = document.getElementById('pet-exame-photo-feedback');
      if (exameFeedback) exameFeedback.textContent = '';

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddExame.reset();
      closeModal('modal-add-pet-exame');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'exames');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🩺 Atendimento veterinário salvo!', 'success');
    });
  }

  // Submissão Item / Acessório
  const formAddItem = document.getElementById('form-add-pet-item');
  if (formAddItem) {
    formAddItem.addEventListener('submit', (e) => {
      e.preventDefault();
      const petId = document.getElementById('pet-item-pet-id')?.value;
      if (!petId) return;

      const nome = document.getElementById('pet-item-nome')?.value?.trim();
      if (!nome) return;
      const tipo = document.getElementById('pet-item-tipo')?.value || 'comedouro';
      const dataCompra = document.getElementById('pet-item-data')?.value || getLocalDateString();
      const valor = parseCurrency(document.getElementById('pet-item-valor')?.value);
      const loja = document.getElementById('pet-item-loja')?.value?.trim() || '';
      const observacoes = document.getElementById('pet-item-observacoes')?.value?.trim() || '';

      addPetItem(state, petId, {
        nome,
        tipo,
        dataCompra,
        valor,
        loja,
        observacoes,
        foto: tempPetItemPhotoDataUrl || ''
      });
      tempPetItemPhotoDataUrl = null;
      const itemFeedback = document.getElementById('pet-item-photo-feedback');
      if (itemFeedback) itemFeedback.textContent = '';

      saveState(state);
      triggerAutoSyncIfEnabled();
      formAddItem.reset();
      closeModal('modal-add-pet-item');
      if (currentActivePetFolderId === petId) {
        renderPetFolderModal(state, petId, 'itens');
      }
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🦴 Item/acessório salvo com sucesso!', 'success');
    });
  }

  // =========================================================
  // EDIÇÃO DE SUB-REGISTROS DE PETS (RAÇÃO, AREIA, BANHOS, ETC)
  // =========================================================

  function populatePetSelect(selectEl, selectedPetId) {
    if (!selectEl) return;
    selectEl.innerHTML = (state.pets || []).map(p => `
      <option value="${p.id}" ${p.id === selectedPetId ? 'selected' : ''}>
        ${p.especie === 'gato' ? '🐱' : '🐶'} ${escapeHtmlText(p.nome)}
      </option>
    `).join('');
    if (selectedPetId) selectEl.value = selectedPetId;
  }

  // Preview dinâmico para edição de ração
  const editRacaoPreview = document.getElementById('edit-pet-racao-previsao-preview');
  const editRacaoKg = document.getElementById('edit-pet-racao-kg');
  const editRacaoConsumo = document.getElementById('edit-pet-racao-consumo-g');
  const editRacaoDuracao = document.getElementById('edit-pet-racao-duracao-dias');
  const editRacaoData = document.getElementById('edit-pet-racao-data');

  const updateEditRacaoPreview = () => {
    if (!editRacaoPreview) return;
    const dt = editRacaoData?.value || getLocalDateString();
    const kg = parseFloat(editRacaoKg?.value) || 0;
    const consumo = parseFloat(editRacaoConsumo?.value) || 0;
    let duracao = parseInt(editRacaoDuracao?.value, 10) || 0;

    if (duracao <= 0 && kg > 0 && consumo > 0) {
      duracao = Math.floor((kg * 1000) / consumo);
      if (editRacaoDuracao) editRacaoDuracao.value = duracao;
    }
    if (duracao > 0) {
      const prox = addDaysToDateStr(dt, duracao);
      const [y, m, d] = prox.split('-');
      editRacaoPreview.textContent = `📅 Data provável da próxima compra: ${d}/${m}/${y} (~${duracao} dias de duração)`;
    } else {
      editRacaoPreview.textContent = '📅 Data provável da próxima compra: informe os dados para estimar';
    }
  };

  [editRacaoKg, editRacaoConsumo, editRacaoDuracao, editRacaoData].forEach(el => {
    if (el) el.addEventListener('input', updateEditRacaoPreview);
  });

  // Upload de foto no modal de edição de exame
  let tempEditPetExamePhotoDataUrl = null;
  setupPetPhotoUpload('edit-pet-exame-camera', 'edit-pet-exame-gallery', (dataUrl) => {
    tempEditPetExamePhotoDataUrl = dataUrl;
    const feedback = document.getElementById('edit-pet-exame-photo-feedback');
    if (feedback) feedback.textContent = '✓ Nova foto pronta para salvar!';
  });

  let editPetExameCurrentPhotos = [];
  function renderEditExamePhotosList() {
    const box = document.getElementById('edit-pet-exame-existing-photos');
    if (!box) return;
    if (editPetExameCurrentPhotos.length === 0) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = editPetExameCurrentPhotos.map((src, i) => `
      <div style="position: relative; display: inline-block;">
        <img src="${src}" alt="Foto" style="width: 54px; height: 54px; border-radius: 6px; object-fit: cover; border: 1px solid var(--border-color);" />
        <button type="button" class="btn btn-icon btn-xs" data-remove-edit-exame-photo="${i}" style="position: absolute; top: -6px; right: -6px; background: #ef4444; color: #fff; width: 20px; height: 20px; border-radius: 50%; padding: 0; font-size: 11px; line-height: 1;">✕</button>
      </div>
    `).join('');
  }

  document.addEventListener('click', (e) => {
    const rmExamePhoto = e.target.closest('[data-remove-edit-exame-photo]');
    if (rmExamePhoto) {
      const idx = parseInt(rmExamePhoto.getAttribute('data-remove-edit-exame-photo'), 10);
      if (!isNaN(idx) && idx >= 0 && idx < editPetExameCurrentPhotos.length) {
        editPetExameCurrentPhotos.splice(idx, 1);
        renderEditExamePhotosList();
      }
    }
  });

  // Upload de foto no modal de edição de item
  let tempEditPetItemPhotoDataUrl = null;
  setupPetPhotoUpload('edit-pet-item-camera', 'edit-pet-item-gallery', (dataUrl) => {
    tempEditPetItemPhotoDataUrl = dataUrl;
    const feedback = document.getElementById('edit-pet-item-photo-feedback');
    if (feedback) feedback.textContent = '✓ Nova foto pronta para salvar!';
  });

  let editPetItemCurrentPhotos = [];
  function renderEditItemPhotosList() {
    const box = document.getElementById('edit-pet-item-existing-photos');
    if (!box) return;
    if (editPetItemCurrentPhotos.length === 0) {
      box.innerHTML = '';
      return;
    }
    box.innerHTML = editPetItemCurrentPhotos.map((src, i) => `
      <div style="position: relative; display: inline-block;">
        <img src="${src}" alt="Foto" style="width: 54px; height: 54px; border-radius: 6px; object-fit: cover; border: 1px solid var(--border-color);" />
        <button type="button" class="btn btn-icon btn-xs" data-remove-edit-item-photo="${i}" style="position: absolute; top: -6px; right: -6px; background: #ef4444; color: #fff; width: 20px; height: 20px; border-radius: 50%; padding: 0; font-size: 11px; line-height: 1;">✕</button>
      </div>
    `).join('');
  }

  document.addEventListener('click', (e) => {
    const rmItemPhoto = e.target.closest('[data-remove-edit-item-photo]');
    if (rmItemPhoto) {
      const idx = parseInt(rmItemPhoto.getAttribute('data-remove-edit-item-photo'), 10);
      if (!isNaN(idx) && idx >= 0 && idx < editPetItemCurrentPhotos.length) {
        editPetItemCurrentPhotos.splice(idx, 1);
        renderEditItemPhotosList();
      }
    }
  });

  // Funções de abertura dos modais de edição
  function openEditPetRacaoModal(petId, racaoId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.racao || []).some(r => r.id === racaoId));
    if (!pet) return;
    const entry = (pet.racao || []).find(r => r.id === racaoId);
    if (!entry) return;

    document.getElementById('edit-pet-racao-id').value = entry.id;
    document.getElementById('edit-pet-racao-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-racao-pet-id'), pet.id);
    document.getElementById('edit-pet-racao-data').value = entry.dataCompra || '';
    document.getElementById('edit-pet-racao-marca').value = entry.marca || '';
    document.getElementById('edit-pet-racao-kg').value = entry.quantidadeKg || '';
    document.getElementById('edit-pet-racao-consumo-g').value = entry.consumoDiarioG || '';
    document.getElementById('edit-pet-racao-duracao-dias').value = entry.duracaoDias || '';
    document.getElementById('edit-pet-racao-valor').value = entry.valor ? formatCurrency(entry.valor) : '';
    document.getElementById('edit-pet-racao-notas').value = entry.notas || '';

    updateEditRacaoPreview();
    openModal('modal-edit-pet-racao');
  }

  function openEditPetAreiaModal(petId, areiaId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.areia || []).some(a => a.id === areiaId));
    if (!pet) return;
    const entry = (pet.areia || []).find(a => a.id === areiaId);
    if (!entry) return;

    document.getElementById('edit-pet-areia-id').value = entry.id;
    document.getElementById('edit-pet-areia-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-areia-pet-id'), pet.id);
    document.getElementById('edit-pet-areia-data').value = entry.dataCompra || '';
    document.getElementById('edit-pet-areia-marca').value = entry.marca || '';
    document.getElementById('edit-pet-areia-kg').value = entry.quantidadeKg || '';
    document.getElementById('edit-pet-areia-duracao-dias').value = entry.duracaoDias || 25;
    document.getElementById('edit-pet-areia-valor').value = entry.valor ? formatCurrency(entry.valor) : '';
    document.getElementById('edit-pet-areia-notas').value = entry.notas || '';

    openModal('modal-edit-pet-areia');
  }

  function openEditPetBanhoModal(petId, banhoId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.higiene || []).some(h => h.id === banhoId));
    if (!pet) return;
    const entry = (pet.higiene || []).find(h => h.id === banhoId);
    if (!entry) return;

    document.getElementById('edit-pet-banho-id').value = entry.id;
    document.getElementById('edit-pet-banho-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-banho-pet-id'), pet.id);
    document.getElementById('edit-pet-banho-data').value = entry.data || '';
    document.getElementById('edit-pet-banho-tipo').value = entry.tipo || 'casa';
    document.getElementById('edit-pet-banho-valor').value = entry.valor ? formatCurrency(entry.valor) : '';
    document.getElementById('edit-pet-banho-local').value = entry.local || '';
    document.getElementById('edit-pet-banho-notas').value = entry.notas || '';

    openModal('modal-edit-pet-banho');
  }

  let editPetVacinaOriginal = null;

  function openEditPetVacinaModal(petId, vacinaId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.vacinas || []).some(v => v.id === vacinaId));
    if (!pet) return;
    const entry = (pet.vacinas || []).find(v => v.id === vacinaId);
    if (!entry) return;

    editPetVacinaOriginal = {
      dataAplicacao: entry.dataAplicacao || '',
      dataProximaDose: entry.dataProximaDose || ''
    };

    document.getElementById('edit-pet-vacina-id').value = entry.id;
    document.getElementById('edit-pet-vacina-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-vacina-pet-id'), pet.id);
    document.getElementById('edit-pet-vacina-nome').value = entry.vacina || entry.nome || entry.tipoVacina || '';
    document.getElementById('edit-pet-vacina-data').value = entry.dataAplicacao || '';
    document.getElementById('edit-pet-vacina-proxima-data').value = entry.dataProximaDose || '';
    document.getElementById('edit-pet-vacina-lote').value = entry.lote || '';
    document.getElementById('edit-pet-vacina-clinica').value = entry.clinica || '';
    document.getElementById('edit-pet-vacina-notas').value = entry.notas || '';

    openModal('modal-edit-pet-vacina');
  }

  let editPetVermifugoOriginal = null;

  function openEditPetVermifugoModal(petId, vermId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.vermifugos || []).some(v => v.id === vermId));
    if (!pet) return;
    const entry = (pet.vermifugos || []).find(v => v.id === vermId);
    if (!entry) return;

    editPetVermifugoOriginal = {
      dataAplicacao: entry.dataAplicacao || '',
      dataProximaDose: entry.dataProximaDose || ''
    };

    document.getElementById('edit-pet-vermifugo-id').value = entry.id;
    document.getElementById('edit-pet-vermifugo-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-vermifugo-pet-id'), pet.id);
    document.getElementById('edit-pet-vermifugo-nome').value = entry.nome || entry.medicamento || 'Vermífugo';
    document.getElementById('edit-pet-vermifugo-data').value = entry.dataAplicacao || '';
    document.getElementById('edit-pet-vermifugo-peso').value = entry.pesoAnimalKg || entry.pesoKg || '';
    document.getElementById('edit-pet-vermifugo-dose').value = entry.dose || '';
    document.getElementById('edit-pet-vermifugo-proxima-data').value = entry.dataProximaDose || '';
    document.getElementById('edit-pet-vermifugo-notas').value = entry.notas || '';

    openModal('modal-edit-pet-vermifugo');
  }

  function openEditPetExameModal(petId, exameId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.exames || []).some(e => e.id === exameId));
    if (!pet) return;
    const entry = (pet.exames || []).find(e => e.id === exameId);
    if (!entry) return;

    document.getElementById('edit-pet-exame-id').value = entry.id;
    document.getElementById('edit-pet-exame-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-exame-pet-id'), pet.id);
    document.getElementById('edit-pet-exame-data').value = entry.data || '';
    document.getElementById('edit-pet-exame-tipo').value = entry.tipo || 'Consulta de Rotina';
    document.getElementById('edit-pet-exame-clinica').value = entry.clinica || '';
    document.getElementById('edit-pet-exame-veterinario').value = entry.veterinario || '';
    document.getElementById('edit-pet-exame-descricao').value = entry.descricao || '';
    document.getElementById('edit-pet-exame-pendencias').value = entry.pendencias || '';

    tempEditPetExamePhotoDataUrl = null;
    const fb = document.getElementById('edit-pet-exame-photo-feedback');
    if (fb) fb.textContent = '';

    editPetExameCurrentPhotos = Array.isArray(entry.fotos) ? [...entry.fotos] : (entry.foto ? [entry.foto] : []);
    renderEditExamePhotosList();

    openModal('modal-edit-pet-exame');
  }

  function openEditPetItemModal(petId, itemId) {
    let pet = (state.pets || []).find(p => p.id === petId);
    if (!pet) pet = (state.pets || []).find(p => (p.itens || []).some(it => it.id === itemId));
    if (!pet) return;
    const entry = (pet.itens || []).find(it => it.id === itemId);
    if (!entry) return;

    document.getElementById('edit-pet-item-id').value = entry.id;
    document.getElementById('edit-pet-item-pet-orig').value = pet.id;
    populatePetSelect(document.getElementById('edit-pet-item-pet-id'), pet.id);
    document.getElementById('edit-pet-item-tipo').value = entry.tipo || 'comedouro';
    document.getElementById('edit-pet-item-data').value = entry.dataCompra || '';
    document.getElementById('edit-pet-item-nome').value = entry.nome || entry.titulo || '';
    document.getElementById('edit-pet-item-valor').value = entry.valor ? formatCurrency(entry.valor) : '';
    document.getElementById('edit-pet-item-loja').value = entry.loja || '';
    document.getElementById('edit-pet-item-observacoes').value = entry.observacoes || '';

    tempEditPetItemPhotoDataUrl = null;
    const fb = document.getElementById('edit-pet-item-photo-feedback');
    if (fb) fb.textContent = '';

    editPetItemCurrentPhotos = Array.isArray(entry.fotos) ? [...entry.fotos] : (entry.foto ? [entry.foto] : []);
    renderEditItemPhotosList();

    openModal('modal-edit-pet-item');
  }

  // Submissão Edição Ração
  const formEditRacao = document.getElementById('form-edit-pet-racao');
  if (formEditRacao) {
    formEditRacao.addEventListener('submit', (e) => {
      e.preventDefault();
      const racaoId = document.getElementById('edit-pet-racao-id')?.value;
      const petOrig = document.getElementById('edit-pet-racao-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-racao-pet-id')?.value;
      if (!racaoId || !petId) return;

      const dataCompra = document.getElementById('edit-pet-racao-data')?.value || getLocalDateString();
      const marca = document.getElementById('edit-pet-racao-marca')?.value?.trim() || '';
      const quantidadeKg = parseFloat(document.getElementById('edit-pet-racao-kg')?.value) || 1;
      const consumoDiarioG = parseFloat(document.getElementById('edit-pet-racao-consumo-g')?.value) || 0;
      const duracaoDias = parseInt(document.getElementById('edit-pet-racao-duracao-dias')?.value, 10) || (consumoDiarioG > 0 ? Math.floor((quantidadeKg * 1000) / consumoDiarioG) : 30);
      const valor = parseCurrency(document.getElementById('edit-pet-racao-valor')?.value);
      const notas = document.getElementById('edit-pet-racao-notas')?.value?.trim() || '';

      updatePetRacaoPurchase(state, petOrig || petId, racaoId, {
        petId,
        dataCompra,
        marca,
        quantidadeKg,
        consumoDiarioG,
        duracaoDias,
        valor,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-racao');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'racao');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🥣 Compra de ração atualizada!', 'success');
    });
  }

  // Submissão Edição Areia
  const formEditAreia = document.getElementById('form-edit-pet-areia');
  if (formEditAreia) {
    formEditAreia.addEventListener('submit', (e) => {
      e.preventDefault();
      const areiaId = document.getElementById('edit-pet-areia-id')?.value;
      const petOrig = document.getElementById('edit-pet-areia-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-areia-pet-id')?.value;
      if (!areiaId || !petId) return;

      const dataCompra = document.getElementById('edit-pet-areia-data')?.value || getLocalDateString();
      const marca = document.getElementById('edit-pet-areia-marca')?.value?.trim() || '';
      const quantidadeKg = parseFloat(document.getElementById('edit-pet-areia-kg')?.value) || 4;
      const duracaoDias = parseInt(document.getElementById('edit-pet-areia-duracao-dias')?.value, 10) || 25;
      const valor = parseCurrency(document.getElementById('edit-pet-areia-valor')?.value);
      const notas = document.getElementById('edit-pet-areia-notas')?.value?.trim() || '';

      updatePetAreiaPurchase(state, petOrig || petId, areiaId, {
        petId,
        dataCompra,
        marca,
        quantidadeKg,
        duracaoDias,
        valor,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-areia');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'areia');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🏖️ Compra de areia atualizada!', 'success');
    });
  }

  // Submissão Edição Banho
  const formEditBanho = document.getElementById('form-edit-pet-banho');
  if (formEditBanho) {
    formEditBanho.addEventListener('submit', (e) => {
      e.preventDefault();
      const banhoId = document.getElementById('edit-pet-banho-id')?.value;
      const petOrig = document.getElementById('edit-pet-banho-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-banho-pet-id')?.value;
      if (!banhoId || !petId) return;

      const data = document.getElementById('edit-pet-banho-data')?.value || getLocalDateString();
      const tipo = document.getElementById('edit-pet-banho-tipo')?.value || 'casa';
      const valor = parseCurrency(document.getElementById('edit-pet-banho-valor')?.value);
      const local = document.getElementById('edit-pet-banho-local')?.value?.trim() || '';
      const notas = document.getElementById('edit-pet-banho-notas')?.value?.trim() || '';

      updatePetBanho(state, petOrig || petId, banhoId, {
        petId,
        data,
        tipo,
        valor,
        local,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-banho');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'higiene');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🛁 Registro de banho atualizado!', 'success');
    });
  }

  // Submissão Edição Vacina
  const formEditVacina = document.getElementById('form-edit-pet-vacina');
  if (formEditVacina) {
    formEditVacina.addEventListener('submit', (e) => {
      e.preventDefault();
      const vacinaId = document.getElementById('edit-pet-vacina-id')?.value;
      const petOrig = document.getElementById('edit-pet-vacina-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-vacina-pet-id')?.value;
      if (!vacinaId || !petId) return;

      const vacina = document.getElementById('edit-pet-vacina-nome')?.value?.trim() || 'Vacina';
      const dataAplicacao = document.getElementById('edit-pet-vacina-data')?.value || getLocalDateString();
      const proximaInput = document.getElementById('edit-pet-vacina-proxima-data');
      let dataProximaDose = proximaInput?.value || '';
      // Vacinas são anuais: se o usuário mudou a data de aplicação e não tocou na
      // próxima dose, recalcula em vez de manter a data antiga (que podia ficar
      // anterior à aplicação e marcar a carteira como vencida).
      if (!dataProximaDose) {
        dataProximaDose = addDaysToDateStr(dataAplicacao, 365);
      } else if (editPetVacinaOriginal &&
                 dataProximaDose === editPetVacinaOriginal.dataProximaDose &&
                 dataAplicacao !== editPetVacinaOriginal.dataAplicacao) {
        dataProximaDose = addDaysToDateStr(dataAplicacao, 365);
      }
      const lote = document.getElementById('edit-pet-vacina-lote')?.value?.trim() || '';
      const clinica = document.getElementById('edit-pet-vacina-clinica')?.value?.trim() || '';
      const notas = document.getElementById('edit-pet-vacina-notas')?.value?.trim() || '';

      updatePetVacina(state, petOrig || petId, vacinaId, {
        petId,
        vacina,
        dataAplicacao,
        dataProximaDose,
        lote,
        clinica,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-vacina');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'vacinas');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('💉 Vacina atualizada com sucesso!', 'success');
    });
  }

  // Submissão Edição Vermífugo
  const formEditVermifugo = document.getElementById('form-edit-pet-vermifugo');
  if (formEditVermifugo) {
    formEditVermifugo.addEventListener('submit', (e) => {
      e.preventDefault();
      const vermId = document.getElementById('edit-pet-vermifugo-id')?.value;
      const petOrig = document.getElementById('edit-pet-vermifugo-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-vermifugo-pet-id')?.value;
      if (!vermId || !petId) return;

      const nome = document.getElementById('edit-pet-vermifugo-nome')?.value?.trim() || 'Vermífugo';
      const dataAplicacao = document.getElementById('edit-pet-vermifugo-data')?.value || getLocalDateString();
      const pesoAnimalKg = parseFloat(document.getElementById('edit-pet-vermifugo-peso')?.value) || 0;
      const dose = document.getElementById('edit-pet-vermifugo-dose')?.value?.trim() || formatPetDoseVermifugo(pesoAnimalKg);
      const proximaInput = document.getElementById('edit-pet-vermifugo-proxima-data');
      let dataProximaDose = proximaInput?.value || '';
      // Vermifugação é semestral (180 dias) por padrão em pets.js; antes o fallback
      // da edição usava 365 dias, divergindo do restante do app.
      if (!dataProximaDose) {
        dataProximaDose = addDaysToDateStr(dataAplicacao, 180);
      } else if (editPetVermifugoOriginal &&
                 dataProximaDose === editPetVermifugoOriginal.dataProximaDose &&
                 dataAplicacao !== editPetVermifugoOriginal.dataAplicacao) {
        dataProximaDose = addDaysToDateStr(dataAplicacao, 180);
      }
      const notas = document.getElementById('edit-pet-vermifugo-notas')?.value?.trim() || '';

      updatePetVermifugo(state, petOrig || petId, vermId, {
        petId,
        nome,
        dataAplicacao,
        pesoAnimalKg,
        dose,
        dataProximaDose,
        notas
      });

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-vermifugo');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'vacinas');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('💊 Vermifugação atualizada!', 'success');
    });
  }

  // Submissão Edição Exame
  const formEditExame = document.getElementById('form-edit-pet-exame');
  if (formEditExame) {
    formEditExame.addEventListener('submit', (e) => {
      e.preventDefault();
      const exameId = document.getElementById('edit-pet-exame-id')?.value;
      const petOrig = document.getElementById('edit-pet-exame-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-exame-pet-id')?.value;
      if (!exameId || !petId) return;

      const data = document.getElementById('edit-pet-exame-data')?.value || getLocalDateString();
      const tipo = document.getElementById('edit-pet-exame-tipo')?.value || 'Consulta de Rotina';
      const clinica = document.getElementById('edit-pet-exame-clinica')?.value?.trim() || '';
      const veterinario = document.getElementById('edit-pet-exame-veterinario')?.value?.trim() || '';
      const descricao = document.getElementById('edit-pet-exame-descricao')?.value?.trim() || '';
      const pendencias = document.getElementById('edit-pet-exame-pendencias')?.value?.trim() || '';

      const updatedFotos = [...editPetExameCurrentPhotos];
      if (tempEditPetExamePhotoDataUrl) {
        updatedFotos.unshift(tempEditPetExamePhotoDataUrl);
      }

      updatePetExame(state, petOrig || petId, exameId, {
        petId,
        data,
        tipo,
        clinica,
        veterinario,
        descricao,
        pendencias,
        fotos: updatedFotos
      });
      tempEditPetExamePhotoDataUrl = null;
      editPetExameCurrentPhotos = [];
      const fb = document.getElementById('edit-pet-exame-photo-feedback');
      if (fb) fb.textContent = '';

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-exame');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'exames');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🩺 Atendimento veterinário atualizado!', 'success');
    });
  }

  // Submissão Edição Item
  const formEditItem = document.getElementById('form-edit-pet-item');
  if (formEditItem) {
    formEditItem.addEventListener('submit', (e) => {
      e.preventDefault();
      const itemId = document.getElementById('edit-pet-item-id')?.value;
      const petOrig = document.getElementById('edit-pet-item-pet-orig')?.value;
      const petId = document.getElementById('edit-pet-item-pet-id')?.value;
      if (!itemId || !petId) return;

      const nome = document.getElementById('edit-pet-item-nome')?.value?.trim();
      if (!nome) return;
      const tipo = document.getElementById('edit-pet-item-tipo')?.value || 'comedouro';
      const dataCompra = document.getElementById('edit-pet-item-data')?.value || getLocalDateString();
      const valor = parseCurrency(document.getElementById('edit-pet-item-valor')?.value);
      const loja = document.getElementById('edit-pet-item-loja')?.value?.trim() || '';
      const observacoes = document.getElementById('edit-pet-item-observacoes')?.value?.trim() || '';

      const updatedFotos = [...editPetItemCurrentPhotos];
      if (tempEditPetItemPhotoDataUrl) {
        updatedFotos.unshift(tempEditPetItemPhotoDataUrl);
      }

      updatePetItem(state, petOrig || petId, itemId, {
        petId,
        nome,
        tipo,
        dataCompra,
        valor,
        loja,
        observacoes,
        fotos: updatedFotos
      });
      tempEditPetItemPhotoDataUrl = null;
      editPetItemCurrentPhotos = [];
      const fb = document.getElementById('edit-pet-item-photo-feedback');
      if (fb) fb.textContent = '';

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-edit-pet-item');
      if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'itens');
      currentTab = 'pets';
      renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
      refreshAllUI();
      showToast('🦴 Item/acessório atualizado com sucesso!', 'success');
    });
  }

  // Delegação de cliques para botões de edição de sub-registros pets
  document.addEventListener('click', (e) => {
    const editRacao = e.target.closest('[data-edit-racao]');
    if (editRacao) {
      const racaoId = editRacao.getAttribute('data-edit-racao');
      const petId = editRacao.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetRacaoModal(petId, racaoId);
      return;
    }

    const editAreia = e.target.closest('[data-edit-areia]');
    if (editAreia) {
      const areiaId = editAreia.getAttribute('data-edit-areia');
      const petId = editAreia.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetAreiaModal(petId, areiaId);
      return;
    }

    const editBanho = e.target.closest('[data-edit-banho]');
    if (editBanho) {
      const banhoId = editBanho.getAttribute('data-edit-banho');
      const petId = editBanho.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetBanhoModal(petId, banhoId);
      return;
    }

    const editVacina = e.target.closest('[data-edit-vacina]');
    if (editVacina) {
      const vacinaId = editVacina.getAttribute('data-edit-vacina');
      const petId = editVacina.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetVacinaModal(petId, vacinaId);
      return;
    }

    const editVerm = e.target.closest('[data-edit-vermifugo]');
    if (editVerm) {
      const vermId = editVerm.getAttribute('data-edit-vermifugo');
      const petId = editVerm.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetVermifugoModal(petId, vermId);
      return;
    }

    const editExame = e.target.closest('[data-edit-exame]');
    if (editExame) {
      const exameId = editExame.getAttribute('data-edit-exame');
      const petId = editExame.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetExameModal(petId, exameId);
      return;
    }

    const editItem = e.target.closest('[data-edit-pet-item]');
    if (editItem) {
      const itemId = editItem.getAttribute('data-edit-pet-item');
      const petId = editItem.getAttribute('data-pet-id') || currentActivePetFolderId;
      openEditPetItemModal(petId, itemId);
      return;
    }
  });


  // Exclusões de Sub-registros (suporta tanto modais quanto telas de categoria)
  document.addEventListener('click', (e) => {
    const delRacao = e.target.closest('[data-delete-pet-racao]') || e.target.closest('[data-del-racao]');
    if (delRacao) {
      const racaoId = delRacao.getAttribute('data-delete-pet-racao') || delRacao.getAttribute('data-del-racao');
      const petId = delRacao.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este lançamento de ração?')) {
        deletePetRacaoPurchase(state, petId, racaoId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'racao');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Lançamento de ração excluído.', 'info');
      }
      return;
    }

    const delAreia = e.target.closest('[data-delete-pet-areia]') || e.target.closest('[data-del-areia]');
    if (delAreia) {
      const areiaId = delAreia.getAttribute('data-delete-pet-areia') || delAreia.getAttribute('data-del-areia');
      const petId = delAreia.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este lançamento de areia?')) {
        deletePetAreiaPurchase(state, petId, areiaId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'areia');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Lançamento de areia excluído.', 'info');
      }
      return;
    }

    const delBanho = e.target.closest('[data-delete-pet-banho]') || e.target.closest('[data-del-banho]');
    if (delBanho) {
      const banhoId = delBanho.getAttribute('data-delete-pet-banho') || delBanho.getAttribute('data-del-banho');
      const petId = delBanho.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este registro de banho?')) {
        deletePetBanho(state, petId, banhoId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'higiene');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Registro de banho excluído.', 'info');
      }
      return;
    }

    const delVacina = e.target.closest('[data-delete-pet-vacina]') || e.target.closest('[data-del-vacina]');
    if (delVacina) {
      const vacinaId = delVacina.getAttribute('data-delete-pet-vacina') || delVacina.getAttribute('data-del-vacina');
      const petId = delVacina.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este registro de vacina?')) {
        deletePetVacina(state, petId, vacinaId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'vacinas');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Registro de vacina excluído.', 'info');
      }
      return;
    }

    const delVerm = e.target.closest('[data-delete-pet-vermifugo]') || e.target.closest('[data-del-vermifugo]');
    if (delVerm) {
      const vermId = delVerm.getAttribute('data-delete-pet-vermifugo') || delVerm.getAttribute('data-del-vermifugo');
      const petId = delVerm.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este registro de vermífugo?')) {
        deletePetVermifugo(state, petId, vermId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'vacinas');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Registro de vermífugo excluído.', 'info');
      }
      return;
    }

    const delExame = e.target.closest('[data-delete-pet-exame]') || e.target.closest('[data-del-exame]');
    if (delExame) {
      const exameId = delExame.getAttribute('data-delete-pet-exame') || delExame.getAttribute('data-del-exame');
      const petId = delExame.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este atendimento veterinário?')) {
        deletePetExame(state, petId, exameId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'exames');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Atendimento veterinário excluído.', 'info');
      }
      return;
    }

    const delItem = e.target.closest('[data-delete-pet-item]') || e.target.closest('[data-del-pet-item]');
    if (delItem) {
      const itemId = delItem.getAttribute('data-delete-pet-item') || delItem.getAttribute('data-del-pet-item');
      const petId = delItem.getAttribute('data-pet-id') || currentActivePetFolderId;
      if (confirm('Excluir este item/acessório?')) {
        deletePetItem(state, petId, itemId);
        saveState(state);
        triggerAutoSyncIfEnabled();
        if (currentActivePetFolderId) renderPetFolderModal(state, currentActivePetFolderId, 'itens');
        currentTab = 'pets';
        renderPetsTab(state, currentPetSubTab, currentPetFilterId, currentPetsSpeciesFilter, currentPetsSearchQuery);
        refreshAllUI();
        showToast('Item/acessório excluído.', 'info');
      }
      return;
    }
  });
}

// CONTROLE INTELIGENTE DE MODAIS (Anti-Fechamento / Suporte ao Voltar do Celular)
// -------------------------------------------------------------
const activeModalStack = [];
let isHandlingPopstate = false;

// Trava o scroll do fundo enquanto houver modal aberto (evita o "scroll bleed"
// no celular, em que a tela de trás rola ao arrastar sobre o modal).
function syncBodyScrollLock() {
  if (typeof document === 'undefined' || !document.body) return;
  document.body.classList.toggle('modal-open', activeModalStack.length > 0);
}

function initModals() {
  document.addEventListener('click', (e) => {
    // Gatilho universal Câmera / Galeria
    const pickBtn = e.target.closest('[data-pick-file]');
    if (pickBtn) {
      e.preventDefault();
      const inputId = pickBtn.getAttribute('data-pick-file');
      const inputEl = document.getElementById(inputId);
      if (inputEl) {
        inputEl.value = '';
        inputEl.click();
      }
      return;
    }

    const openBtn = e.target.closest('[data-open-modal]');
    if (openBtn) {
      e.preventDefault();
      try {
        if (typeof populateCategorySelects === 'function' && state) {
          populateCategorySelects(state);
        }
      } catch (err) {}
      const modalId = openBtn.getAttribute('data-open-modal');
      // O QR tem fluxo próprio (liga a câmera); initQrCodeScanner cuida da abertura.
      if (modalId === 'modal-qr-scanner') return;
      if (modalId) {
        openModal(modalId);
      }
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      e.preventDefault();
      const modal = closeBtn.closest('.modal-overlay');
      if (modal && modal.id) {
        closeModal(modal.id);
      } else {
        const modalIdAttr = closeBtn.getAttribute('data-close-modal');
        if (modalIdAttr) closeModal(modalIdAttr);
      }
      return;
    }

    if (e.target.classList.contains('modal-overlay')) {
      closeModal(e.target.id);
    }
  });

  // Atualiza z-index de cada modal aberto de acordo com a profundidade da pilha
  function updateModalStackZIndexes() {
    const baseZIndex = 1000;
    activeModalStack.forEach((modalId, idx) => {
      const el = document.getElementById(modalId);
      if (el) {
        el.style.zIndex = String(baseZIndex + (idx * 20));
      }
    });
  }

  // Intercepta botão Voltar do celular (Android Back / Gestos) para fechar o modal aberto sem fechar o app
  window.addEventListener('popstate', (e) => {
    // Fechamentos programáticos (ex.: salvar a edição de um pet aberta a partir da
    // Pasta do Pet) chamam history.back(); ao voltar, o estado é o de um modal que
    // continua aberto — fechá-lo faria a pasta sumir junto com o modal de edição.
    const stateModal = e.state && e.state.maracajuModal;
    const topModal = activeModalStack[activeModalStack.length - 1];
    if (stateModal && stateModal === topModal) {
      updateModalStackZIndexes();
      return;
    }

    if (activeModalStack.length > 0) {
      isHandlingPopstate = true;
      try {
        const topModalId = activeModalStack.pop();
        const modal = document.getElementById(topModalId);
        if (modal) {
          modal.classList.remove('active');
          modal.style.zIndex = '';
          playSubtleClick(state?.settings?.soundEnabled);
        }
        updateModalStackZIndexes();
        syncBodyScrollLock();
      } finally {
        setTimeout(() => {
          isHandlingPopstate = false;
        }, 60);
      }
    }
  });

  // Tecla Escape no desktop
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && activeModalStack.length > 0) {
      const topModalId = activeModalStack[activeModalStack.length - 1];
      closeModal(topModalId);
    }
  });
}

function openModal(id) {
  if (id === 'modal-adjust-benefits') prepareBenefitsModal();
  if (id === 'modal-benefits-history' && typeof renderBenefitsHistoryModal === 'function') renderBenefitsHistoryModal(state);
  if (id === 'modal-add-carro') setChecklistEditorItems('add-carro', []);
  if (id === 'modal-add-reforma') setChecklistEditorItems('add-reforma', []);
  if (id === 'modal-add-sonho') setChecklistEditorItems('add-sonho', []);
  const modal = document.getElementById(id);
  if (modal) {
    // Se o modal já estava na pilha, remove da posição anterior para ficar no topo
    const existingIdx = activeModalStack.indexOf(id);
    const alreadyOpen = existingIdx !== -1;
    if (alreadyOpen) {
      activeModalStack.splice(existingIdx, 1);
    }
    modal.classList.add('active');
    activeModalStack.push(id);
    // Aplica z-index dinâmico baseado na ordem de abertura para nunca ficar atrás de outro modal
    const baseZIndex = 1000;
    activeModalStack.forEach((modalId, idx) => {
      const el = document.getElementById(modalId);
      if (el) {
        el.style.zIndex = String(baseZIndex + (idx * 20));
      }
    });
    // Só empilha um estado de histórico por modal aberto: handlers duplicados
    // (ex: clique em Editar registrado em dois listeners) chamavam openModal duas
    // vezes e deixavam um estado "fantasma", exigindo 2 toques no Voltar do Android.
    if (!alreadyOpen) {
      try {
        window.history.pushState({ maracajuModal: id }, '');
      } catch (err) {}
    }
    syncBodyScrollLock();
    playSubtleClick(state?.settings?.soundEnabled);
  }
}

function closeModal(id, fromPopstate = false) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
    modal.style.zIndex = '';
  }

  const stackIdx = activeModalStack.lastIndexOf(id);
  if (stackIdx !== -1) {
    activeModalStack.splice(stackIdx, 1);
  }

  const baseZIndex = 1000;
  activeModalStack.forEach((modalId, idx) => {
    const el = document.getElementById(modalId);
    if (el) {
      el.style.zIndex = String(baseZIndex + (idx * 20));
    }
  });
  syncBodyScrollLock();

  // Se o fechamento foi pelo botão/backdrop (e não pelo popstate), limpa o histórico
  if (!fromPopstate && !isHandlingPopstate) {
    try {
      if (window.history.state && window.history.state.maracajuModal) {
        window.history.back();
      }
    } catch (err) {}
  }
}

// ============================================================
// MÓDULO MARMITAS & CARDÁPIO DA NUTRICIONISTA
// ============================================================
function initMarmitasModule() {
  const marmitasTab = document.getElementById('tab-marmitas');
  if (!marmitasTab) return;

  let pendingNutritionPhotoDataUrl = '';

  const syncMarmitasAria = () => {
    // Os alternadores usam classe (btn-primary/is-selected) como estado visual;
    // expõe o mesmo estado para leitores de tela.
    try {
      marmitasTab.querySelectorAll('[data-marmitas-person],[data-marmitas-calc-mode],[data-marmitas-scope],[data-marmitas-preset],[data-marmitas-toggle-group],[data-marmitas-spec-item],[data-marmitas-spec-dir],[data-marmitas-meat-mode],[data-marmitas-horti-toggle]').forEach(btn => {
        const active = btn.classList.contains('btn-primary') || btn.classList.contains('is-selected');
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    } catch (e) {}
  };

  const rerenderMarmitas = (focusSelector = null) => {
    // O render recria o innerHTML; sem devolver o foco, quem navega por teclado
    // perde o botão a cada clique. Guarda o seletor do elemento focado antes.
    let selector = focusSelector;
    try {
      const active = document.activeElement;
      if (!selector && active && marmitasTab.contains(active)) {
        const attrs = ['data-marmitas-person', 'data-marmitas-period', 'data-marmitas-scope', 'data-marmitas-toggle-group', 'data-marmitas-calc-mode', 'data-marmitas-spec-item', 'data-marmitas-spec-dir', 'data-marmitas-preset', 'data-marmitas-days-step'];
        const attr = attrs.find(a => active.hasAttribute && active.hasAttribute(a));
        if (attr) selector = `[${attr}="${active.getAttribute(attr)}"]`;
        else if (active.id) selector = `#${active.id}`;
      }
    } catch (e) {}

    renderMarmitasTab(state, currentMarmitasPerson, currentMarmitasPeriod, currentMarmitasScope, currentMarmitasExpandedRaw, currentMarmitasCalcOpts);
    syncMarmitasAria();

    if (selector) {
      try {
        const el = marmitasTab.querySelector(selector);
        if (el && typeof el.focus === 'function') {
          el.focus({ preventScroll: true });
        }
      } catch (e) {}
    }
  };

  // Garante pré-renderização imediata na inicialização
  try {
    rerenderMarmitas();
  } catch (err) {
    console.warn('[Maracaju] Erro ao renderizar marmitas na inicialização:', err);
  }

  const setDiaryModalPhotoPreview = (photoUrl = '') => {
    pendingNutritionPhotoDataUrl = photoUrl || '';
    const box = document.getElementById('nutrition-diary-photo-preview-container');
    const img = document.getElementById('nutrition-diary-photo-preview-img');
    if (box && img) {
      if (pendingNutritionPhotoDataUrl) {
        img.src = pendingNutritionPhotoDataUrl;
        box.style.display = 'block';
      } else {
        img.src = '';
        box.style.display = 'none';
      }
    }
  };

  const setDiaryFeedback = (message, type = 'info') => {
    const fb = document.getElementById('nutrition-diary-parse-feedback');
    if (!fb) return;
    fb.textContent = message || '';
    fb.classList.toggle('is-error', type === 'error');
    fb.classList.toggle('is-success', type === 'success');
    fb.classList.toggle('is-info', type !== 'error' && type !== 'success');
  };

  const fillDiaryModalFields = (meals, rawText = '', sourceName = '', feedbackMsg = '', photoUrl = undefined) => {
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.value = val !== undefined && val !== null ? String(val) : '';
    };

    setVal('nutrition-diary-source-name', sourceName || '');
    setVal('nutrition-diary-raw-text', rawText || '');
    if (photoUrl !== undefined) {
      setDiaryModalPhotoPreview(photoUrl);
    }

    setVal('nutri-manha-desc', meals?.manha?.descricao || '');
    setVal('nutri-manha-paes', meals?.manha?.paes ?? 0);
    setVal('nutri-manha-frutas', meals?.manha?.frutas ?? 0);
    setVal('nutri-manha-ovos', meals?.manha?.ovos ?? 0);
    setVal('nutri-manha-queijo', meals?.manha?.queijoG ?? 0);
    setVal('nutri-manha-requeijao', meals?.manha?.requeijaoG ?? 0);

    setVal('nutri-almoco-desc', meals?.almoco?.descricao || '');
    setVal('nutri-almoco-arroz', meals?.almoco?.arrozProntoG ?? 0);
    setVal('nutri-almoco-feijao', meals?.almoco?.feijaoProntoG ?? 0);
    setVal('nutri-almoco-carne', meals?.almoco?.carneProntaG ?? 0);

    setVal('nutri-tarde-desc', meals?.tarde?.descricao || '');
    setVal('nutri-tarde-frutas', meals?.tarde?.frutas ?? 0);
    setVal('nutri-tarde-yopro', meals?.tarde?.yopro ?? 0);
    setVal('nutri-tarde-whey', meals?.tarde?.wheyG ?? 0);
    setVal('nutri-tarde-leite', meals?.tarde?.leiteEmPoG ?? 0);

    setVal('nutri-noite-desc', meals?.noite?.descricao || '');
    setVal('nutri-noite-paes', meals?.noite?.paes ?? 0);
    setVal('nutri-noite-carne', meals?.noite?.carneProntaG ?? 0);

    const fb = document.getElementById('nutrition-diary-parse-feedback');
    if (fb) {
      setDiaryFeedback(feedbackMsg || '', /^✅/.test(feedbackMsg || '') ? 'success' : 'info');
    }
  };

  const openNutritionDiaryModal = (person, parsedOverride = null, sourceOverride = null, feedbackMsg = '', photoOverride = undefined) => {
    const personKey = person === 'scarlet' ? 'scarlet' : 'matheus';
    const label = personKey === 'scarlet' ? 'Scarlet' : 'Matheus';
    const avatar = personKey === 'scarlet' ? '👩‍💼' : '👨‍💻';

    const titleEl = document.getElementById('nutrition-diary-modal-title');
    if (titleEl) titleEl.textContent = `${avatar} Diário Alimentar — ${label}`;

    const personInput = document.getElementById('nutrition-diary-person');
    if (personInput) personInput.value = personKey;

    const current = getNutritionState(state)[personKey];
    const resolvedPhoto = photoOverride !== undefined ? photoOverride : (current.photo || '');

    if (parsedOverride) {
      fillDiaryModalFields(
        parsedOverride.meals,
        parsedOverride.rawText,
        sourceOverride || '',
        feedbackMsg,
        resolvedPhoto
      );
    } else {
      fillDiaryModalFields(
        current.meals,
        current.rawText || '',
        current.sourceName || '',
        feedbackMsg,
        resolvedPhoto
      );
    }

    openModal('modal-nutrition-diary');
    // Foco inicial no diálogo (sem abrir o teclado no textarea ao revisar).
    setTimeout(() => {
      try {
        const modal = document.getElementById('modal-nutrition-diary');
        const closeBtn = modal && modal.querySelector('[data-close-modal]');
        if (closeBtn && typeof closeBtn.focus === 'function') closeBtn.focus({ preventScroll: true });
      } catch (e) {}
    }, 120);
  };

  const handleNutritionFileUpload = async (file, personKey) => {
    if (!file) return;
    const label = personKey === 'scarlet' ? 'Scarlet' : 'Matheus';
    showToast(`⏳ Lendo arquivo do diário de ${label}...`, 'info', 2500);

    try {
      let extractedText = '';
      if (file.type === 'text/plain' || /\.txt$/i.test(file.name || '')) {
        extractedText = await file.text();
      } else {
        const result = await extractTextFromPdfFile(file);
        extractedText = String(result || '');
      }

      const parsed = parseNutritionDiaryText(extractedText, personKey);
      const feedback = parsed.detectedMealsCount > 0
        ? `✅ PDF lido (${file.name}): ${parsed.detectedMealsCount} refeições identificadas automaticamente. Confira abaixo e clique em Salvar!`
        : `📄 PDF lido (${file.name}). Confira o texto extraído e ajuste as quantidades antes de salvar.`;

      openNutritionDiaryModal(personKey, parsed, file.name || 'PDF importado', feedback);
    } catch (err) {
      console.error('[Maracaju] Erro ao ler PDF do diário alimentar:', err);
      showToast(err.message || 'Não foi possível ler o PDF. Você pode colar o texto manualmente.', 'error', 5000);
      openNutritionDiaryModal(personKey, null, '', '⚠️ Não foi possível extrair texto automático deste PDF. Cole o texto abaixo se preferir.');
      setDiaryFeedback('⚠️ Não foi possível extrair texto automático deste PDF. Cole o texto abaixo se preferir.', 'error');
    }
  };

  const handleNutritionPhotoUpload = async (file, personKey) => {
    if (!file) return;
    const label = personKey === 'scarlet' ? 'Scarlet' : 'Matheus';
    showToast(`📸 Processando foto do diário de ${label}...`, 'info', 2500);

    let compressedPhoto = '';
    try {
      compressedPhoto = await compressImageFile(file, 1024, 0.8);
    } catch (imgErr) {
      console.warn('[Maracaju] Falha ao comprimir foto do diário:', imgErr);
    }

    const modalEl = document.getElementById('modal-nutrition-diary');
    const modalAlreadyOpen = modalEl && modalEl.classList.contains('active');
    if (modalAlreadyOpen) {
      setDiaryModalPhotoPreview(compressedPhoto);
      const sourceInput = document.getElementById('nutrition-diary-source-name');
      if (sourceInput && !sourceInput.value) sourceInput.value = file.name || 'Foto da Nutri';
      setDiaryFeedback('🔍 Lendo texto da foto (OCR)...', 'info');
    } else {
      openNutritionDiaryModal(
        personKey,
        null,
        file.name || 'Foto da Nutri',
        '🔍 Lendo texto da foto (OCR)...',
        compressedPhoto
      );
    }

    try {
      const preprocessed = await preprocessImageForOcr(file);
      const ocrText = await recognizeWithTesseract(
        preprocessed,
        (msg) => {
          const fb = document.getElementById('nutrition-diary-parse-feedback');
          if (fb) fb.textContent = msg;
        },
        'diário alimentar'      );

      if (ocrText && ocrText.trim().length >= 12) {
        const parsed = parseNutritionDiaryText(ocrText, personKey);
        const feedback = parsed.detectedMealsCount > 0
          ? `✅ Foto lida! ${parsed.detectedMealsCount} refeições identificadas automaticamente. Confira abaixo e salve!`
          : '📷 Foto anexada e texto extraído! Revise o texto/quantidades abaixo e clique em Salvar.';
        fillDiaryModalFields(
          parsed.meals,
          ocrText.trim(),
          file.name || 'Foto da Nutri',
          feedback,
          compressedPhoto
        );
      } else {
        setDiaryFeedback('📷 Foto anexada! Se a imagem tiver letra manuscrita ou tabela, ajuste os valores abaixo e clique em Salvar.', 'info');
      }
    } catch (errOcr) {
      console.warn('[Maracaju] OCR da foto do diário falhou (foto mantida):', errOcr);
      setDiaryFeedback('⚠️ Foto anexada, mas não foi possível ler o texto automaticamente. Preencha ou ajuste os campos abaixo e salve.', 'error');
    }
  };

  // Listeners nos inputs de PDF e Foto separados (Matheus, Scarlet e dentro do modal)
  const bindFileInput = (id, fn) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) fn(file);
      // Permite escolher o MESMO arquivo de novo (sem isso o change não dispara).
      e.target.value = '';
    });
  };

  const getModalPersonKey = () => {
    const personInput = document.getElementById('nutrition-diary-person');
    return (personInput && personInput.value === 'scarlet') ? 'scarlet' : 'matheus';
  };

  bindFileInput('input-nutrition-pdf-matheus', (file) => handleNutritionFileUpload(file, 'matheus'));
  bindFileInput('input-nutrition-pdf-scarlet', (file) => handleNutritionFileUpload(file, 'scarlet'));
  bindFileInput('input-nutrition-pdf-modal', (file) => handleNutritionFileUpload(file, getModalPersonKey()));

  bindFileInput('input-nutrition-photo-camera-matheus', (file) => handleNutritionPhotoUpload(file, 'matheus'));
  bindFileInput('input-nutrition-photo-gallery-matheus', (file) => handleNutritionPhotoUpload(file, 'matheus'));
  bindFileInput('input-nutrition-photo-camera-scarlet', (file) => handleNutritionPhotoUpload(file, 'scarlet'));
  bindFileInput('input-nutrition-photo-gallery-scarlet', (file) => handleNutritionPhotoUpload(file, 'scarlet'));
  bindFileInput('input-nutrition-photo-camera-modal', (file) => handleNutritionPhotoUpload(file, getModalPersonKey()));
  bindFileInput('input-nutrition-photo-gallery-modal', (file) => handleNutritionPhotoUpload(file, getModalPersonKey()));

  const btnRemovePhoto = document.getElementById('btn-remove-nutrition-photo');
  if (btnRemovePhoto) {
    btnRemovePhoto.addEventListener('click', () => {
      setDiaryModalPhotoPreview('');
    });
  }

  const parseTextBtn = document.getElementById('btn-parse-nutrition-text');
  if (parseTextBtn) {
    parseTextBtn.addEventListener('click', () => {
      playSubtleClick(state?.settings?.soundEnabled);
      const rawInput = document.getElementById('nutrition-diary-raw-text');
      const sourceInput = document.getElementById('nutrition-diary-source-name');
      const personKey = getModalPersonKey();
      const text = rawInput ? rawInput.value : '';

      if (!text.trim()) {
        showToast('Cole o texto ou suba um PDF/foto antes de interpretar.', 'warning', 3000);
        return;
      }

      const parsed = parseNutritionDiaryText(text, personKey);
      const feedback = parsed.detectedMealsCount > 0
        ? `✅ ${parsed.detectedMealsCount} refeições extraídas do texto! Confira os campos e salve.`
        : 'ℹ️ Não encontramos títulos como Manhã/Almoço/Tarde/Noite no texto; preencha ou ajuste os campos abaixo.';

      fillDiaryModalFields(
        parsed.meals,
        text,
        (sourceInput && sourceInput.value) ? sourceInput.value : 'Texto colado',
        feedback
      );
    });
  }

  const diaryForm = document.getElementById('form-nutrition-diary');
  if (diaryForm) {
    diaryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const num = (id) => {
        const el = document.getElementById(id);
        const val = parseFloat(el ? el.value : 0);
        return Number.isFinite(val) && val >= 0 ? val : 0;
      };
      const str = (id) => {
        const el = document.getElementById(id);
        return el ? el.value.trim() : '';
      };

      const personKey = str('nutrition-diary-person') === 'scarlet' ? 'scarlet' : 'matheus';
      const label = personKey === 'scarlet' ? 'Scarlet' : 'Matheus';
      const rawText = str('nutrition-diary-raw-text');
      const sourceName = str('nutrition-diary-source-name') || (pendingNutritionPhotoDataUrl ? 'Foto da Nutri' : (rawText ? 'Texto da Nutri' : 'Editado manualmente'));

      if (!state.nutrition || typeof state.nutrition !== 'object') {
        state.nutrition = {};
      }

      state.nutrition[personKey] = {
        sourceName,
        rawText: rawText.slice(0, 6000),
        photo: pendingNutritionPhotoDataUrl || '',
        updatedAt: new Date().toISOString(),
        meals: {
          manha: {
            descricao: str('nutri-manha-desc'),
            paes: num('nutri-manha-paes'),
            frutas: num('nutri-manha-frutas'),
            ovos: num('nutri-manha-ovos'),
            queijoG: num('nutri-manha-queijo'),
            requeijaoG: num('nutri-manha-requeijao')
          },
          almoco: {
            descricao: str('nutri-almoco-desc'),
            arrozProntoG: num('nutri-almoco-arroz'),
            feijaoProntoG: num('nutri-almoco-feijao'),
            carneProntaG: num('nutri-almoco-carne')
          },
          tarde: {
            descricao: str('nutri-tarde-desc'),
            frutas: num('nutri-tarde-frutas'),
            yopro: num('nutri-tarde-yopro'),
            wheyG: num('nutri-tarde-whey'),
            leiteEmPoG: num('nutri-tarde-leite')
          },
          noite: {
            descricao: str('nutri-noite-desc'),
            paes: num('nutri-noite-paes'),
            carneProntaG: num('nutri-noite-carne')
          }
        }
      };

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-nutrition-diary');
      rerenderMarmitas();
      showToast(`✅ Diário alimentar de ${label} salvo e calculadora atualizada!`, 'success', 3500);
    });
  }

  marmitasTab.addEventListener('click', (e) => {
    const personBtn = e.target.closest('[data-marmitas-person]');
    if (personBtn) {
      currentMarmitasPerson = personBtn.getAttribute('data-marmitas-person') || 'casal';
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const editBtn = e.target.closest('[data-marmitas-edit-diary]');
    if (editBtn) {
      const personKey = editBtn.getAttribute('data-marmitas-edit-diary') === 'scarlet' ? 'scarlet' : 'matheus';
      playSubtleClick(state?.settings?.soundEnabled);
      openNutritionDiaryModal(personKey);
      return;
    }

    const quickEditBtn = e.target.closest('[data-marmitas-quick-edit]');
    if (quickEditBtn) {
      const personKey = quickEditBtn.getAttribute('data-marmitas-quick-edit') === 'scarlet' ? 'scarlet' : 'matheus';
      const flagKey = `quickEdit_${personKey}`;
      currentMarmitasExpandedRaw[flagKey] = !currentMarmitasExpandedRaw[flagKey];
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const quickPresetBtn = e.target.closest('[data-marmitas-quick-preset]');
    if (quickPresetBtn) {
      const raw = quickPresetBtn.getAttribute('data-marmitas-quick-preset') || '';
      const [pKey, preset] = raw.split(':');
      const personKey = pKey === 'scarlet' ? 'scarlet' : 'matheus';
      const box = marmitasTab.querySelector(`[data-quick-edit-box="${personKey}"]`);
      if (!box) return;
      const setField = (meal, field, val) => {
        const input = box.querySelector(`[data-qe-field="${personKey}:${meal}:${field}"]`);
        if (input) input.value = String(val);
      };
      const baseAlm = DEFAULT_NUTRITION_MEALS[personKey].almoco;
      if (preset === 'arroz_padrao') {
        setField('almoco', 'arrozProntoG', baseAlm.arrozProntoG);
        setField('almoco', 'macarraoProntoG', 0);
        setField('almoco', 'batataDoceProntaG', 0);
      } else if (preset === 'trocar_macarrao') {
        setField('almoco', 'arrozProntoG', 0);
        setField('almoco', 'macarraoProntoG', baseAlm.arrozProntoG + 20);
        setField('almoco', 'batataDoceProntaG', 0);
      } else if (preset === 'trocar_batata') {
        setField('almoco', 'arrozProntoG', 0);
        setField('almoco', 'macarraoProntoG', 0);
        setField('almoco', 'batataDoceProntaG', baseAlm.arrozProntoG + 30);
      } else if (preset === 'manha_ovos') {
        setField('manha', 'ovos', 2);
        setField('manha', 'queijoG', 0);
      } else if (preset === 'manha_queijo') {
        setField('manha', 'ovos', 0);
        setField('manha', 'queijoG', 40);
      }
      playSubtleClick(state?.settings?.soundEnabled);
      showToast('⚡ Substituição aplicada nos campos! Clique em Salvar para confirmar.', 'info', 2200);
      return;
    }

    const quickSaveBtn = e.target.closest('[data-marmitas-quick-save]');
    if (quickSaveBtn) {
      const personKey = quickSaveBtn.getAttribute('data-marmitas-quick-save') === 'scarlet' ? 'scarlet' : 'matheus';
      const label = personKey === 'scarlet' ? 'Scarlet' : 'Matheus';
      const box = marmitasTab.querySelector(`[data-quick-edit-box="${personKey}"]`);
      if (!box) return;

      const readNum = (meal, field) => {
        const input = box.querySelector(`[data-qe-field="${personKey}:${meal}:${field}"]`);
        const v = parseFloat(input ? input.value : 0);
        return Number.isFinite(v) && v >= 0 ? Math.round(v) : 0;
      };

      const currentPerson = getNutritionState(state)[personKey];
      const nextMeals = {
        manha: {
          paes: readNum('manha', 'paes'),
          frutas: readNum('manha', 'frutas'),
          ovos: readNum('manha', 'ovos'),
          queijoG: readNum('manha', 'queijoG'),
          requeijaoG: readNum('manha', 'requeijaoG')
        },
        almoco: {
          arrozProntoG: readNum('almoco', 'arrozProntoG'),
          feijaoProntoG: readNum('almoco', 'feijaoProntoG'),
          carneProntaG: readNum('almoco', 'carneProntaG'),
          macarraoProntoG: readNum('almoco', 'macarraoProntoG'),
          batataDoceProntaG: readNum('almoco', 'batataDoceProntaG'),
          legumesProntoG: readNum('almoco', 'legumesProntoG')
        },
        tarde: {
          frutas: readNum('tarde', 'frutas'),
          yopro: readNum('tarde', 'yopro'),
          wheyG: readNum('tarde', 'wheyG'),
          leiteEmPoG: readNum('tarde', 'leiteEmPoG')
        },
        noite: {
          paes: readNum('noite', 'paes'),
          carneProntaG: readNum('noite', 'carneProntaG')
        }
      };

      const descs = buildAutoMealDescriptions(nextMeals, personKey);
      nextMeals.manha.descricao = descs.manha;
      nextMeals.almoco.descricao = descs.almoco;
      nextMeals.tarde.descricao = descs.tarde;
      nextMeals.noite.descricao = descs.noite;

      if (!state.nutrition || typeof state.nutrition !== 'object') {
        state.nutrition = {};
      }
      state.nutrition[personKey] = {
        sourceName: currentPerson.sourceName || 'Editado no card',
        rawText: currentPerson.rawText || '',
        photo: currentPerson.photo || '',
        updatedAt: new Date().toISOString(),
        meals: nextMeals
      };

      currentMarmitasExpandedRaw[`quickEdit_${personKey}`] = false;
      saveState(state);
      triggerAutoSyncIfEnabled();
      rerenderMarmitas();
      showToast(`✅ Cardápio de ${label} atualizado! Calculadora e potes recalculados.`, 'success', 3200);
      return;
    }

    const meatModeBtn = e.target.closest('[data-marmitas-meat-mode]');
    if (meatModeBtn) {
      const mode = meatModeBtn.getAttribute('data-marmitas-meat-mode') || 'padrao';
      if (mode === 'almoco_frango_janta_bovina') {
        currentMarmitasCalcOpts.meatSplit = {
          mode,
          splitByMeal: true,
          almoco: { mode: 'so_frango' },
          jantar: { mode: 'so_bovina' }
        };
      } else if (mode === 'almoco_bovina_janta_frango') {
        currentMarmitasCalcOpts.meatSplit = {
          mode,
          splitByMeal: true,
          almoco: { mode: 'so_bovina' },
          jantar: { mode: 'so_frango' }
        };
      } else if (mode === 'split_meal') {
        const cur = currentMarmitasCalcOpts.meatSplit || {};
        currentMarmitasCalcOpts.meatSplit = {
          mode: 'split_meal',
          splitByMeal: true,
          almoco: cur.almoco || { mode: 'so_frango' },
          jantar: cur.jantar || { mode: 'so_bovina' }
        };
      } else {
        currentMarmitasCalcOpts.meatSplit = { mode, splitByMeal: false };
      }
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const mealMeatPresetBtn = e.target.closest('[data-marmitas-meal-meat-preset]');
    if (mealMeatPresetBtn) {
      const raw = mealMeatPresetBtn.getAttribute('data-marmitas-meal-meat-preset') || '';
      const [mealKey, presetMode] = raw.split(':');
      const cur = currentMarmitasCalcOpts.meatSplit || {};
      const next = {
        mode: 'split_meal',
        splitByMeal: true,
        almoco: cur.almoco || { mode: 'so_frango' },
        jantar: cur.jantar || { mode: 'so_bovina' }
      };
      if (mealKey === 'almoco' || mealKey === 'jantar') {
        next[mealKey] = { mode: presetMode || 'so_frango' };
      }
      currentMarmitasCalcOpts.meatSplit = next;
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const mealMeatStepBtn = e.target.closest('[data-marmitas-meal-meat-step]');
    if (mealMeatStepBtn) {
      const raw = mealMeatStepBtn.getAttribute('data-marmitas-meal-meat-step') || '';
      const [mealKey, meatType, deltaStr] = raw.split(':');
      const delta = parseInt(deltaStr, 10) || 0;
      const cur = currentMarmitasCalcOpts.meatSplit || {};
      const curAlmoco = resolveMeatDaysSplit(currentMarmitasPeriod, cur.almoco || { mode: 'so_frango' });
      const curJantar = resolveMeatDaysSplit(currentMarmitasPeriod, cur.jantar || { mode: 'so_bovina' });
      const targetSplit = mealKey === 'jantar' ? curJantar : curAlmoco;
      const updatedMeal = {
        mode: 'custom',
        bovinaDays: targetSplit.bovinaDays,
        frangoDays: targetSplit.frangoDays,
        suinaDays: targetSplit.suinaDays
      };
      if (meatType === 'bovina') updatedMeal.bovinaDays = Math.max(0, updatedMeal.bovinaDays + delta);
      else if (meatType === 'frango') updatedMeal.frangoDays = Math.max(0, updatedMeal.frangoDays + delta);
      else if (meatType === 'suina') updatedMeal.suinaDays = Math.max(0, updatedMeal.suinaDays + delta);

      currentMarmitasCalcOpts.meatSplit = {
        mode: 'split_meal',
        splitByMeal: true,
        almoco: mealKey === 'almoco' ? updatedMeal : curAlmoco,
        jantar: mealKey === 'jantar' ? updatedMeal : curJantar
      };
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const meatStepBtn = e.target.closest('[data-marmitas-meat-step]');
    if (meatStepBtn) {
      const raw = meatStepBtn.getAttribute('data-marmitas-meat-step') || '';
      const [meatType, deltaStr] = raw.split(':');
      const delta = parseInt(deltaStr, 10) || 0;
      const curSplit = resolveMeatDaysSplit(currentMarmitasPeriod, currentMarmitasCalcOpts.meatSplit);
      const next = {
        mode: 'custom',
        bovinaDays: curSplit.bovinaDays,
        frangoDays: curSplit.frangoDays,
        suinaDays: curSplit.suinaDays
      };
      if (meatType === 'bovina') next.bovinaDays = Math.max(0, next.bovinaDays + delta);
      else if (meatType === 'frango') next.frangoDays = Math.max(0, next.frangoDays + delta);
      else if (meatType === 'suina') next.suinaDays = Math.max(0, next.suinaDays + delta);

      const sumDays = next.bovinaDays + next.frangoDays + next.suinaDays;
      if (sumDays > 0) {
        currentMarmitasPeriod = sumDays;
      } else {
        next.bovinaDays = 1;
        currentMarmitasPeriod = 1;
      }
      currentMarmitasCalcOpts.meatSplit = next;
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const carbModeBtn = e.target.closest('[data-marmitas-carb-mode]');
    if (carbModeBtn) {
      const mode = carbModeBtn.getAttribute('data-marmitas-carb-mode') || 'padrao';
      currentMarmitasCalcOpts.carbSplit = { mode };
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const carbStepBtn = e.target.closest('[data-marmitas-carb-step]');
    if (carbStepBtn) {
      const raw = carbStepBtn.getAttribute('data-marmitas-carb-step') || '';
      const [carbType, deltaStr] = raw.split(':');
      const delta = parseInt(deltaStr, 10) || 0;
      const curSplit = resolveCarbDaysSplit(currentMarmitasPeriod, currentMarmitasCalcOpts.carbSplit);
      const next = {
        mode: 'custom',
        arrozDays: curSplit.arrozDays,
        macarraoDays: curSplit.macarraoDays,
        batataDoceDays: curSplit.batataDoceDays
      };
      if (carbType === 'arroz') next.arrozDays = Math.max(0, next.arrozDays + delta);
      else if (carbType === 'macarrao') next.macarraoDays = Math.max(0, next.macarraoDays + delta);
      else if (carbType === 'batata_doce') next.batataDoceDays = Math.max(0, next.batataDoceDays + delta);

      const sumDays = next.arrozDays + next.macarraoDays + next.batataDoceDays;
      if (sumDays > 0) {
        currentMarmitasPeriod = sumDays;
      } else {
        next.arrozDays = 1;
        currentMarmitasPeriod = 1;
      }
      currentMarmitasCalcOpts.carbSplit = next;
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const breadModeBtn = e.target.closest('[data-marmitas-bread-mode]');
    if (breadModeBtn) {
      const mode = breadModeBtn.getAttribute('data-marmitas-bread-mode') || 'padrao';
      currentMarmitasCalcOpts.breadOpt = { mode };
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const breadStepBtn = e.target.closest('[data-marmitas-bread-step]');
    if (breadStepBtn) {
      const raw = breadStepBtn.getAttribute('data-marmitas-bread-step') || '';
      const [who, deltaStr] = raw.split(':');
      const delta = parseInt(deltaStr, 10) || 0;
      const effectiveMeals = getEffectiveNutritionMeals(state);
      const curBread = resolveBreadPlan(currentMarmitasPeriod, effectiveMeals, currentMarmitasPerson, currentMarmitasCalcOpts.breadOpt);
      const next = {
        mode: 'custom',
        matheusPaes: curBread.matheusPaes,
        scarletPaes: curBread.scarletPaes
      };
      if (who === 'scarlet') next.scarletPaes = Math.max(0, next.scarletPaes + delta);
      else if (who === 'matheus') next.matheusPaes = Math.max(0, next.matheusPaes + delta);
      currentMarmitasCalcOpts.breadOpt = next;
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const hortiToggleBtn = e.target.closest('[data-marmitas-horti-toggle]');
    if (hortiToggleBtn) {
      const hortiId = hortiToggleBtn.getAttribute('data-marmitas-horti-toggle');
      const curSet = new Set(Array.isArray(currentMarmitasCalcOpts.selectedHortifruti) ? currentMarmitasCalcOpts.selectedHortifruti : DEFAULT_HORTIFRUTI_IDS);
      if (curSet.has(hortiId)) curSet.delete(hortiId);
      else curSet.add(hortiId);
      currentMarmitasCalcOpts.selectedHortifruti = Array.from(curSet);
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const resetPrepBtn = e.target.closest('#btn-marmitas-reset-prep');
    if (resetPrepBtn) {
      if (!state.nutrition || typeof state.nutrition !== 'object') state.nutrition = {};
      state.nutrition.prepChecklist = {};
      saveState(state);
      triggerAutoSyncIfEnabled();
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      showToast('🔄 Checklist de preparo reiniciado para a nova fornada!', 'info', 2500);
      return;
    }

    const viewPhotoBtn = e.target.closest('[data-marmitas-view-photo]');
    if (viewPhotoBtn) {
      const personKey = viewPhotoBtn.getAttribute('data-marmitas-view-photo') === 'scarlet' ? 'scarlet' : 'matheus';
      const personData = getNutritionState(state)[personKey];
      if (personData && personData.photo) {
        const titleEl = document.getElementById('shopping-photo-viewer-title');
        const imgEl = document.getElementById('shopping-photo-viewer-img');
        if (titleEl) titleEl.textContent = `Diário Alimentar — ${personData.nome}`;
        if (imgEl) imgEl.src = personData.photo;
        openModal('modal-shopping-photo-viewer');
      }
      return;
    }

    const toggleRawBtn = e.target.closest('[data-marmitas-toggle-raw]');
    if (toggleRawBtn) {
      const personKey = toggleRawBtn.getAttribute('data-marmitas-toggle-raw') === 'scarlet' ? 'scarlet' : 'matheus';
      playSubtleClick(state?.settings?.soundEnabled);
      currentMarmitasExpandedRaw[personKey] = !currentMarmitasExpandedRaw[personKey];
      rerenderMarmitas();
      return;
    }

    const resetBtn = e.target.closest('[data-marmitas-reset]');
    if (resetBtn) {
      const personKey = resetBtn.getAttribute('data-marmitas-reset') === 'scarlet' ? 'scarlet' : 'matheus';
      const label = personKey === 'scarlet' ? 'Scarlet' : 'Matheus';
      playSubtleClick(state?.settings?.soundEnabled);
      // Ação destrutiva: sem confirmação, um toque acidental apagava o diário.
      if (!confirm(`Restaurar o diário de ${label} para o cardápio padrão?\n\nO texto, a foto e as quantidades personalizadas serão removidos.`)) {
        return;
      }
      if (!state.nutrition || typeof state.nutrition !== 'object') {
        state.nutrition = {};
      }
      state.nutrition[personKey] = {
        reset: true,
        updatedAt: new Date().toISOString()
      };
      currentMarmitasExpandedRaw[personKey] = false;
      saveState(state);
      triggerAutoSyncIfEnabled();
      rerenderMarmitas();
      showToast(`↩️ Diário de ${label} restaurado para o padrão.`, 'info', 3000);
      return;
    }

    const calcModeBtn = e.target.closest('[data-marmitas-calc-mode]');
    if (calcModeBtn) {
      currentMarmitasCalcOpts.calcMode = calcModeBtn.getAttribute('data-marmitas-calc-mode') === 'especifico' ? 'especifico' : 'periodo';
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const periodBtn = e.target.closest('[data-marmitas-period]');
    if (periodBtn) {
      currentMarmitasPeriod = Math.max(1, Math.min(365, parseInt(periodBtn.getAttribute('data-marmitas-period'), 10) || 7));
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const stepBtn = e.target.closest('[data-marmitas-days-step]');
    if (stepBtn) {
      const delta = parseInt(stepBtn.getAttribute('data-marmitas-days-step'), 10) || 0;
      currentMarmitasPeriod = Math.max(1, Math.min(365, (parseInt(currentMarmitasPeriod, 10) || 7) + delta));
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const scopeBtn = e.target.closest('[data-marmitas-scope]');
    if (scopeBtn) {
      currentMarmitasScope = scopeBtn.getAttribute('data-marmitas-scope') || 'completo';
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const presetBtn = e.target.closest('[data-marmitas-preset]');
    if (presetBtn) {
      const preset = presetBtn.getAttribute('data-marmitas-preset');
      if (preset === 'todos') currentMarmitasCalcOpts.selectedGroups = [...MARMITAS_ITEM_GROUPS];
      else if (preset === 'marmita') currentMarmitasCalcOpts.selectedGroups = ['carne', 'arroz', 'feijao'];
      else if (preset === 'carne' || preset === 'arroz' || preset === 'feijao') currentMarmitasCalcOpts.selectedGroups = [preset];
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const toggleGroupCard = e.target.closest('[data-marmitas-toggle-group]');
    if (toggleGroupCard) {
      const grp = toggleGroupCard.getAttribute('data-marmitas-toggle-group');
      const cur = new Set(currentMarmitasCalcOpts.selectedGroups || MARMITAS_ITEM_GROUPS);
      if (cur.has(grp)) cur.delete(grp);
      else cur.add(grp);
      currentMarmitasCalcOpts.selectedGroups = Array.from(cur);
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const specItemBtn = e.target.closest('[data-marmitas-spec-item]');
    if (specItemBtn) {
      currentMarmitasCalcOpts.specificItem = specItemBtn.getAttribute('data-marmitas-spec-item') || 'carne_vermelha';
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const specDirBtn = e.target.closest('[data-marmitas-spec-dir]');
    if (specDirBtn) {
      currentMarmitasCalcOpts.specificDirection = specDirBtn.getAttribute('data-marmitas-spec-dir') || 'pronto_para_cru';
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const specPresetBtn = e.target.closest('[data-marmitas-spec-preset]');
    if (specPresetBtn) {
      currentMarmitasCalcOpts.specificGrams = Math.max(1, parseInt(specPresetBtn.getAttribute('data-marmitas-spec-preset'), 10) || 500);
      playSubtleClick(state?.settings?.soundEnabled);
      rerenderMarmitas();
      return;
    }

    const upsertMarmitasShoppingItems = (itemsToSend, toastMsg) => {
      if (!Array.isArray(itemsToSend) || itemsToSend.length === 0) return;
      if (!Array.isArray(state.compras)) state.compras = [];

      for (const item of itemsToSend) {
        const existingIdx = state.compras.findIndex(i => (i.name || i.title || '').toLowerCase() === item.name.toLowerCase() && !i.bought);
        if (existingIdx !== -1) {
          const existing = state.compras[existingIdx];
          existing.quantity = item.quantity;
          existing.qty = item.quantity;
          existing.notes = item.notes;
          if (item.storeSuggestion) existing.store = item.storeSuggestion;
          if (item.title) existing.title = item.title;
          if (item.estimatedUnitPrice) {
            existing.price = item.estimatedUnitPrice;
            // Mantém unitPrice e totalPrice coerentes (getItemTotalPrice lê os dois).
            existing.unitPrice = item.estimatedUnitPrice;
            existing.totalPrice = 0;
          }
        } else {
          state.compras.push({
            id: 'marmita_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7),
            name: item.name,
            title: item.title,
            category: item.category || 'mercado',
            store: item.storeSuggestion || '',
            quantity: item.quantity,
            price: item.estimatedUnitPrice || 0,
            unitPrice: item.estimatedUnitPrice || 0,
            notes: item.notes,
            suggestedBy: currentMarmitasPerson === 'casal' ? 'casal' : currentMarmitasPerson,
            bought: false,
            createdAt: new Date().toISOString()
          });
        }
      }

      saveState(state);
      triggerAutoSyncIfEnabled();
      showToast(toastMsg, 'success', 4000);

      if (typeof renderComprasTab === 'function') {
        renderComprasTab(state, currentComprasCategory, currentComprasView);
      }
    };

    const sendHortiBtn = e.target.closest('#btn-send-hortifruti-to-market');
    if (sendHortiBtn) {
      playSubtleClick(state?.settings?.soundEnabled);
      const effectiveMeals = getEffectiveNutritionMeals(state);
      const plan = calculateMarmitasPlan(
        currentMarmitasPeriod,
        'completo',
        effectiveMeals,
        COOKING_FACTORS,
        currentMarmitasPerson,
        ['paes_frutas'],
        currentMarmitasCalcOpts.meatSplit,
        currentMarmitasCalcOpts.selectedHortifruti
      );
      const hortiOnly = (plan.allShoppingItems || []).filter(it => it && it.hortiId);
      if (hortiOnly.length === 0) {
        showToast('Selecione ao menos 1 salada, legume ou fruta para enviar.', 'warning', 3000);
        return;
      }
      upsertMarmitasShoppingItems(
        hortiOnly,
        `🥗🍌 ${hortiOnly.length} ${hortiOnly.length === 1 ? 'item de hortifrúti enviado' : 'itens de hortifrúti (saladas, legumes e frutas) enviados'} para a Lista de Mercado!`
      );
      return;
    }

    const sendBtn = e.target.closest('#btn-send-marmitas-to-market');
    if (sendBtn) {
      playSubtleClick(state?.settings?.soundEnabled);
      const effectiveMeals = getEffectiveNutritionMeals(state);
      const plan = calculateMarmitasPlan(
        currentMarmitasPeriod,
        currentMarmitasScope,
        effectiveMeals,
        COOKING_FACTORS,
        currentMarmitasPerson,
        currentMarmitasCalcOpts.selectedGroups,
        currentMarmitasCalcOpts.meatSplit,
        currentMarmitasCalcOpts.selectedHortifruti,
        currentMarmitasCalcOpts.carbSplit,
        currentMarmitasCalcOpts.breadOpt
      );
      if (!plan || !plan.shoppingItems || plan.shoppingItems.length === 0) {
        showToast('Selecione ao menos 1 alimento nos cartões para enviar.', 'warning', 3000);
        return;
      }
      upsertMarmitasShoppingItems(
        plan.shoppingItems,
        `🛒 ${plan.shoppingItems.length} ${plan.shoppingItems.length === 1 ? 'item' : 'itens'} (${currentMarmitasPeriod} ${currentMarmitasPeriod === 1 ? 'dia' : 'dias'}) enviado(s) para a Lista de Mercado!`
      );
      return;
    }

    const sendSpecBtn = e.target.closest('#btn-send-specific-to-market');
    if (sendSpecBtn) {
      playSubtleClick(state?.settings?.soundEnabled);
      const effectiveMeals = getEffectiveNutritionMeals(state);
      const res = calculateCustomQuantityConversion({
        item: currentMarmitasCalcOpts.specificItem,
        mode: currentMarmitasCalcOpts.specificDirection,
        grams: currentMarmitasCalcOpts.specificGrams,
        meals: effectiveMeals,
        factors: COOKING_FACTORS,
        person: currentMarmitasPerson
      });
      upsertMarmitasShoppingItems(
        [res.shoppingItem],
        `🛒 ${res.label} (${res.cruG >= 1000 ? `${res.cruKgStr} kg` : `${res.cruG}g`} in natura) enviado para a Lista de Mercado!`
      );
      return;
    }
  });

  // Inputs numéricos personalizados (dias, gramas específicas e checklist de preparo): preserva o foco ao digitar
  marmitasTab.addEventListener('change', (e) => {
    if (e.target && e.target.hasAttribute && e.target.hasAttribute('data-marmitas-prep-check')) {
      const stepId = e.target.getAttribute('data-marmitas-prep-check');
      if (!state.nutrition || typeof state.nutrition !== 'object') state.nutrition = {};
      if (!state.nutrition.prepChecklist || typeof state.nutrition.prepChecklist !== 'object') {
        state.nutrition.prepChecklist = {};
      }
      if (e.target.checked) {
        state.nutrition.prepChecklist[stepId] = true;
        playTaskCompleteSound(state?.settings?.soundEnabled);
      } else {
        delete state.nutrition.prepChecklist[stepId];
        playSubtleClick(state?.settings?.soundEnabled);
      }
      saveState(state);
      triggerAutoSyncIfEnabled();
      rerenderMarmitas();
      return;
    }
    if (e.target && e.target.id === 'input-marmitas-custom-days') {
      const val = parseInt(e.target.value, 10);
      if (Number.isFinite(val) && val >= 1) {
        currentMarmitasPeriod = Math.min(365, val);
        rerenderMarmitas();
      }
    }
    if (e.target && e.target.id === 'input-marmitas-custom-bread') {
      const val = parseInt(e.target.value, 10);
      if (Number.isFinite(val) && val >= 0) {
        currentMarmitasCalcOpts.breadOpt = {
          mode: 'custom',
          totalPaes: Math.min(500, val)
        };
        rerenderMarmitas();
      }
    }
    if (e.target && e.target.id === 'input-marmitas-specific-grams') {
      const val = parseInt(e.target.value, 10);
      if (Number.isFinite(val) && val >= 1) {
        currentMarmitasCalcOpts.specificGrams = Math.min(50000, val);
        rerenderMarmitas();
      }
    }
  });

  marmitasTab.addEventListener('input', (e) => {
    if (e.target && e.target.id === 'input-marmitas-specific-grams') {
      const val = parseInt(e.target.value, 10);
      if (Number.isFinite(val) && val >= 1) {
        currentMarmitasCalcOpts.specificGrams = Math.min(50000, val);
        const effectiveMeals = getEffectiveNutritionMeals(state);
        const res = calculateCustomQuantityConversion({
          item: currentMarmitasCalcOpts.specificItem,
          mode: currentMarmitasCalcOpts.specificDirection,
          grams: currentMarmitasCalcOpts.specificGrams,
          meals: effectiveMeals,
          factors: COOKING_FACTORS,
          person: currentMarmitasPerson
        });
        const resultBox = marmitasTab.querySelector('.marmitas-specific-result');
        const sendSpecBtn = marmitasTab.querySelector('#btn-send-specific-to-market');
        const personScopeLabel = currentMarmitasPerson === 'matheus' ? 'Matheus' : (currentMarmitasPerson === 'scarlet' ? 'Scarlet' : 'Casal');
        if (resultBox) {
          resultBox.innerHTML = `
            <div>
              <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted);">🌾 Peso In Natura (Cru)</div>
              <div style="font-size: 1.35rem; font-weight: 800; color: var(--brand-forest);">
                ${res.cruG >= 1000 ? `${res.cruKgStr} kg` : `${res.cruG}g`}
              </div>
              <div style="font-size: 0.7rem; color: var(--text-secondary);">${res.cruG}g • ${res.factorLabel}</div>
            </div>
            <div>
              <div style="font-size: 0.72rem; font-weight: 700; color: var(--text-muted);">🍽️ Rendimento Pronto (Cozido)</div>
              <div style="font-size: 1.35rem; font-weight: 800; color: #0f766e;">
                ${res.prontoG >= 1000 ? `${res.prontoKgStr} kg` : `${res.prontoG}g`}
              </div>
              <div style="font-size: 0.7rem; color: var(--text-secondary);">~<strong>${res.almocosEquivalentes}</strong> almoços de ${personScopeLabel}</div>
            </div>
          `;
        }
        if (sendSpecBtn) {
          sendSpecBtn.innerHTML = `<span>🛒</span> Enviar ${res.icon} ${res.label} (${res.cruG >= 1000 ? `${res.cruKgStr} kg` : `${res.cruG}g`}) para a Lista`;
        }
      }
    }
  });
}

// ============================================================
// EXPORTAR LISTA DE MERCADO (CHECKLIST / ENQUETE NO WHATSAPP)
// ============================================================
function initShoppingListExport() {
  const openBtn = document.getElementById('btn-export-shopping-list');
  const modal = document.getElementById('modal-export-shopping');
  const textarea = document.getElementById('export-shopping-text');
  const hint = document.getElementById('export-shopping-hint');
  const pricesCheckbox = document.getElementById('export-include-prices');
  const whatsappBtn = document.getElementById('btn-export-whatsapp');
  const copyBtn = document.getElementById('btn-copy-export');
  if (!openBtn || !modal || !textarea) return;

  let exportFormat = 'checklist';

  const copyExportText = async (text) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {}
    try {
      textarea.focus();
      textarea.select();
      return document.execCommand('copy');
    } catch (e) {
      return false;
    }
  };

  // Navegação externa por âncora: mais confiável que window.open em PWA
  // instalada no celular (o window.open era bloqueado e nada abria).
  const openExternalLink = (url) => {
    try {
      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      setTimeout(() => link.remove(), 800);
      return true;
    } catch (e) {
      return false;
    }
  };

  const renderExportPreview = () => {
    const text = buildShoppingListExportText(state, exportFormat, {
      includePrices: pricesCheckbox ? pricesCheckbox.checked : true
    });
    textarea.value = text;
    if (hint) {
      hint.textContent = exportFormat === 'poll'
        ? 'O WhatsApp não cria enquete por link: use Anexo → Enquete, cole as opções acima e ative “Permitir várias respostas” (máximo 12 opções).'
        : 'No WhatsApp, troque ⬜ por ✅ conforme for comprando. A mensagem é um retrato do momento; marque também no app.';
    }
    if (whatsappBtn) {
      whatsappBtn.textContent = exportFormat === 'poll'
        ? '📲 Abrir WhatsApp e copiar opções'
        : '📲 Enviar no WhatsApp';
    }
    modal.querySelectorAll('[data-export-format]').forEach(btn => {
      const active = btn.getAttribute('data-export-format') === exportFormat;
      btn.classList.toggle('btn-primary', active);
      btn.classList.toggle('btn-secondary', !active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  openBtn.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    renderExportPreview();
    openModal('modal-export-shopping');
  });

  modal.addEventListener('click', (e) => {
    const formatBtn = e.target.closest('[data-export-format]');
    if (formatBtn) {
      exportFormat = formatBtn.getAttribute('data-export-format') === 'poll' ? 'poll' : 'checklist';
      playSubtleClick(state?.settings?.soundEnabled);
      renderExportPreview();
    }
  });

  if (pricesCheckbox) pricesCheckbox.addEventListener('change', renderExportPreview);

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const ok = await copyExportText(textarea.value);
      showToast(ok ? '📋 Lista copiada!' : 'Selecione o texto e copie manualmente.', ok ? 'success' : 'warning', 3000);
    });
  }

  if (whatsappBtn) {
    whatsappBtn.addEventListener('click', async () => {
      const text = (textarea.value || '').trim();
      if (!text) return;
      playSubtleClick(state?.settings?.soundEnabled);

      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');

      // Enquete: o WhatsApp não aceita criar enquete por link. Copiamos só as
      // opções numeradas e abrimos o WhatsApp para colar em Anexo → Enquete.
      if (exportFormat === 'poll') {
        const pollOptions = text.split('\n').filter(line => /^\d+\.\s/.test(line)).join('\n');
        if (pollOptions) {
          const pollQuestion = '📊 Enquete da lista — o que já compramos?';
          // Dispara a cópia e chama o share no MESMO tick do clique: se der
          // await antes, o navegador perde a ativação do usuário e o
          // navigator.share rejeita ("must be handling a user gesture").
          const copyPromise = copyExportText(pollOptions);

          if (isMobile && navigator.share) {
            try {
              await navigator.share({ title: 'Enquete da lista — Casa Maracaju', text: pollQuestion });
              const copied = await copyPromise;
              showToast(copied
                ? '📋 Opções copiadas! No WhatsApp: Anexo → Enquete → cole e ative “Permitir várias respostas”.'
                : 'No WhatsApp: Anexo → Enquete e cole as opções da enquete.', 'info', 6500);
              return;
            } catch (err) {
              if (err && err.name === 'AbortError') {
                await copyPromise;
                return;
              }
            }
          }

          openExternalLink('https://api.whatsapp.com/send?text=' + encodeURIComponent(pollQuestion));
          const copied = await copyPromise;
          showToast(copied
            ? '📋 Opções copiadas! No WhatsApp: Anexo → Enquete → cole e ative “Permitir várias respostas”.'
            : 'No WhatsApp: Anexo → Enquete e cole as opções da enquete.', 'info', 6500);
          return;
        }
      }

      if (isMobile && navigator.share) {
        try {
          await navigator.share({ title: 'Lista de Mercado — Casa Maracaju', text });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }

      const encoded = encodeURIComponent(text);
      if (encoded.length > 1800) {
        // URL longa demais para o wa.me: abre o WhatsApp e copia para colar.
        openExternalLink('https://api.whatsapp.com/send?text=' + encodeURIComponent('🛒 Lista de mercado — texto copiado, cole aqui.'));
        const copied = await copyExportText(text);
        showToast(copied ? '📋 Lista copiada! Cole no WhatsApp.' : 'Lista longa: abra o WhatsApp e cole o texto manualmente.', 'info', 5000);
        return;
      }
      window.open(`https://wa.me/?text=${encoded}`, '_blank');
    });
  }
}

// ============================================================
// MÓDULO SHOPPING: ROUPAS, ELETRODOMÉSTICOS & DESEJOS DO CASAL
// ============================================================
function initShoppingModule() {
  const searchInput = document.getElementById('input-search-shopping') || document.getElementById('shopping-search-input');
  const sortSelect = document.getElementById('shopping-sort-select');
  const categoryChips = document.getElementById('shopping-category-chips');
  const statusFilters = document.getElementById('shopping-status-filters');
  const personFilters = document.getElementById('shopping-person-filters');
  const itemsGrid = document.getElementById('shopping-items-grid');
  const formShopping = document.getElementById('form-shopping-item');
  const modalShopping = document.getElementById('modal-shopping-item');

  // Input de foto
  const inputCamera = document.getElementById('shopping-input-camera');
  const inputGallery = document.getElementById('shopping-input-gallery');
  const photoFeedback = document.getElementById('shopping-photo-feedback');
  const previewContainer = document.getElementById('shopping-photo-preview-container');
  const previewImg = document.getElementById('shopping-photo-preview-img');
  const btnRemovePreview = document.getElementById('btn-remove-shopping-preview-photo');

  // Campo de preço monetário com máscara inteligente
  const inputPrice = document.getElementById('shopping-input-price');
  if (inputPrice) {
    inputPrice.addEventListener('blur', () => {
      const v = parseCurrency(inputPrice.value);
      if (v > 0) {
        inputPrice.value = formatCurrency(v);
      }
    });
  }

  // 1. Busca em tempo real
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentShoppingSearch = (e.target.value || '').trim();
      if (currentTab === 'shopping') {
        renderShoppingTab(state, currentShoppingCategory, currentShoppingStatus, currentShoppingForWhom, currentShoppingSearch, currentShoppingSort);
      }
    });
  }

  // 1.1 Ordenação (prioridade, preço, mais recentes)
  if (sortSelect) {
    sortSelect.value = currentShoppingSort;
    sortSelect.addEventListener('change', (e) => {
      currentShoppingSort = e.target.value || 'priority';
      if (currentTab === 'shopping') {
        renderShoppingTab(state, currentShoppingCategory, currentShoppingStatus, currentShoppingForWhom, currentShoppingSearch, currentShoppingSort);
      }
    });
  }

  // 2. Filtro por Categoria
  if (categoryChips) {
    categoryChips.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-shopping-category]');
      if (!chip) return;
      currentShoppingCategory = chip.getAttribute('data-shopping-category') || 'todos';
      playSubtleClick(state.settings.soundEnabled);
      renderShoppingTab(state, currentShoppingCategory, currentShoppingStatus, currentShoppingForWhom, currentShoppingSearch, currentShoppingSort);
    });
  }

  // 3. Filtro por Status
  if (statusFilters) {
    statusFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-shopping-status]');
      if (!chip) return;
      currentShoppingStatus = chip.getAttribute('data-shopping-status') || 'todos';
      playSubtleClick(state.settings.soundEnabled);
      renderShoppingTab(state, currentShoppingCategory, currentShoppingStatus, currentShoppingForWhom, currentShoppingSearch, currentShoppingSort);
    });
  }

  // 4. Filtro por Destinatário
  if (personFilters) {
    personFilters.addEventListener('click', (e) => {
      const chip = e.target.closest('[data-shopping-for-whom]');
      if (!chip) return;
      currentShoppingForWhom = chip.getAttribute('data-shopping-for-whom') || 'todos';
      playSubtleClick(state.settings.soundEnabled);
      renderShoppingTab(state, currentShoppingCategory, currentShoppingStatus, currentShoppingForWhom, currentShoppingSearch, currentShoppingSort);
    });
  }

  // Função auxiliar para resetar formulário
  function openNewShoppingModal() {
    if (!formShopping) return;
    formShopping.reset();
    document.getElementById('shopping-item-id').value = '';
    document.getElementById('shopping-modal-title').textContent = '🛍️ Novo Item de Shopping';
    currentShoppingPendingPhoto = null;
    if (previewContainer) previewContainer.style.display = 'none';
    if (previewImg) previewImg.src = '';
    if (photoFeedback) photoFeedback.textContent = '';
    openModal('modal-shopping-item');
    const inputTitle = formShopping.querySelector('#shopping-wishlist-title, #shopping-input-title');
    if (inputTitle) {
      inputTitle.classList.remove('input-error');
      setTimeout(() => {
        inputTitle.focus();
        inputTitle.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }

  // Botões de Adicionar Novo Item
  document.querySelectorAll('#btn-open-add-shopping-item, #btn-quick-add-shopping, #btn-fab-add-shopping, #btn-empty-add-shopping-item, #btn-open-add-shopping-fab').forEach(btn => {
    btn.addEventListener('click', (e) => {
      // Evita que o abridor genérico de modais ([data-open-modal]) abra o mesmo
      // modal de novo sem limpar o formulário — era assim que o FAB reabria o
      // último item editado e salvava por cima dele.
      e.stopPropagation();
      openNewShoppingModal();
    });
  });

  // Processamento de Fotos (Câmera ou Galeria)
  async function handlePhotoFile(file) {
    if (!file) return;
    try {
      if (photoFeedback) photoFeedback.textContent = 'Otimizando foto...';
      const compressedBase64 = await compressImageFile(file, 1024, 0.78);
      currentShoppingPendingPhoto = compressedBase64;
      if (previewContainer && previewImg) {
        previewImg.src = compressedBase64;
        previewContainer.style.display = 'block';
      }
      if (photoFeedback) photoFeedback.textContent = '✅ Foto anexada!';
    } catch (err) {
      console.warn('Erro ao processar foto do item:', err);
      showToast('Erro ao carregar foto.', 'error');
      if (photoFeedback) photoFeedback.textContent = '';
    }
  }

  if (inputCamera) {
    inputCamera.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      handlePhotoFile(file);
    });
  }

  if (inputGallery) {
    inputGallery.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      handlePhotoFile(file);
    });
  }

  if (btnRemovePreview) {
    btnRemovePreview.addEventListener('click', () => {
      currentShoppingPendingPhoto = null;
      if (previewContainer) previewContainer.style.display = 'none';
      if (previewImg) previewImg.src = '';
      if (photoFeedback) photoFeedback.textContent = '';
      if (inputCamera) inputCamera.value = '';
      if (inputGallery) inputGallery.value = '';
    });
  }

  // 5. Salvar Item de Shopping (Criação e Edição)
  if (formShopping) {
    formShopping.addEventListener('submit', (e) => {
      e.preventDefault();
      const getField = (id1, id2) => formShopping.querySelector(`#${id1}`) || formShopping.querySelector(`#${id2}`);
      const itemId = (document.getElementById('shopping-item-id')?.value || '').trim();
      const inputTitleEl = getField('shopping-wishlist-title', 'shopping-input-title');
      const inputCatEl = getField('shopping-wishlist-category', 'shopping-input-category');
      const inputPriceEl = getField('shopping-wishlist-price', 'shopping-input-price');
      const inputStoreEl = getField('shopping-wishlist-store', 'shopping-input-store');
      const inputForWhomEl = getField('shopping-wishlist-for-whom', 'shopping-input-for-whom');
      const inputPriorityEl = getField('shopping-wishlist-priority', 'shopping-input-priority');
      const inputStatusEl = getField('shopping-wishlist-status', 'shopping-input-status');
      const inputLinkEl = getField('shopping-wishlist-link', 'shopping-input-link');
      const inputNotesEl = getField('shopping-wishlist-notes', 'shopping-input-notes');

      let title = (inputTitleEl?.value || '').trim();
      const category = inputCatEl?.value || 'roupas_calcados';
      const price = parseCurrency(inputPriceEl?.value);
      const store = (inputStoreEl?.value || '').trim();
      const forWhom = inputForWhomEl?.value || 'casal';
      const priority = inputPriorityEl?.value || 'media';
      const status = inputStatusEl?.value || 'desejado';
      const link = (inputLinkEl?.value || '').trim();
      const notes = (inputNotesEl?.value || '').trim();

      if (!title) {
        if (store) {
          title = store;
          if (inputTitleEl) inputTitleEl.value = title;
        } else {
          showToast('Informe o nome do item de shopping.', 'warning');
          if (inputTitleEl) {
            inputTitleEl.classList.add('input-error');
            inputTitleEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
            inputTitleEl.focus();
            setTimeout(() => inputTitleEl.classList.remove('input-error'), 2500);
          }
          return;
        }
      }

      if (itemId) {
        // Atualização de item existente
        const existing = listShoppingItems(state).find(it => it.id === itemId);
        const photos = existing && Array.isArray(existing.photos) ? [...existing.photos] : [];
        if (currentShoppingPendingPhoto && !photos.includes(currentShoppingPendingPhoto)) {
          photos.unshift(currentShoppingPendingPhoto);
        }

        updateShoppingWishlistItem(state, itemId, {
          title,
          category,
          price,
          store,
          forWhom,
          priority,
          status,
          link,
          notes,
          photos
        });
        showToast('Item de shopping atualizado! 🛍️', 'success');
      } else {
        // Novo item
        const photos = currentShoppingPendingPhoto ? [currentShoppingPendingPhoto] : [];
        addShoppingWishlistItem(state, {
          title,
          category,
          price,
          store,
          forWhom,
          priority,
          status,
          link,
          notes,
          photos
        }, state.activeUserId);

        triggerConfetti();
        playTaskCompleteSound(state.settings.soundEnabled);
        showToast('🎉 Item adicionado à sua lista de shopping!', 'success');
      }

      saveState(state);
      triggerAutoSyncIfEnabled();
      closeModal('modal-shopping-item');
      formShopping.reset();
      currentShoppingPendingPhoto = null;
      refreshAllUI();
    });
  }

  // 6. Delegação de Ações no Grid de Itens
  const mainEl = document.getElementById('tab-shopping');
  if (mainEl) {
    mainEl.addEventListener('click', (e) => {
      // Botão vazio "Adicionar Primeiro Item"
      if (e.target.closest('#btn-empty-add-shopping-item')) {
        openNewShoppingModal();
        return;
      }

      // Alternar Comprado
      const btnToggle = e.target.closest('[data-shopping-toggle-bought]');
      if (btnToggle) {
        const id = btnToggle.getAttribute('data-shopping-toggle-bought');
        const updated = toggleShoppingItemBought(state, id);
        if (updated) {
          saveState(state);
          triggerAutoSyncIfEnabled();
          if (updated.status === 'comprado') {
            triggerConfetti();
            playTaskCompleteSound(state.settings.soundEnabled);
            showToast(`🎉 Parabéns pela compra de "${updated.title}"! ✅`, 'success');
          } else {
            playSubtleClick(state.settings.soundEnabled);
            showToast('Item retornado para a lista de desejos.', 'info');
          }
          refreshAllUI();
        }
        return;
      }

      // Editar Item
      const btnEdit = e.target.closest('[data-shopping-edit]');
      if (btnEdit) {
        const id = btnEdit.getAttribute('data-shopping-edit');
        const item = listShoppingItems(state).find(it => it.id === id);
        if (!item) return;

        document.getElementById('shopping-modal-title').textContent = '✏️ Editar Item de Shopping';
        document.getElementById('shopping-item-id').value = item.id;
        const setVal = (id1, id2, val) => {
          const el = formShopping.querySelector(`#${id1}`) || formShopping.querySelector(`#${id2}`);
          if (el) el.value = val;
        };
        setVal('shopping-wishlist-title', 'shopping-input-title', item.title || '');
        setVal('shopping-wishlist-category', 'shopping-input-category', item.category || 'roupas_calcados');
        setVal('shopping-wishlist-price', 'shopping-input-price', item.price > 0 ? formatCurrency(item.price) : '');
        setVal('shopping-wishlist-store', 'shopping-input-store', item.store || '');
        setVal('shopping-wishlist-for-whom', 'shopping-input-for-whom', item.forWhom || 'casal');
        setVal('shopping-wishlist-priority', 'shopping-input-priority', item.priority || 'media');
        setVal('shopping-wishlist-status', 'shopping-input-status', item.status || 'desejado');
        setVal('shopping-wishlist-link', 'shopping-input-link', item.link || '');
        setVal('shopping-wishlist-notes', 'shopping-input-notes', item.notes || '');

        currentShoppingPendingPhoto = null;
        if (Array.isArray(item.photos) && item.photos.length > 0) {
          if (previewImg) previewImg.src = item.photos[0];
          if (previewContainer) previewContainer.style.display = 'block';
          if (photoFeedback) photoFeedback.textContent = `${item.photos.length} foto(s) anexada(s)`;
        } else {
          if (previewContainer) previewContainer.style.display = 'none';
          if (previewImg) previewImg.src = '';
          if (photoFeedback) photoFeedback.textContent = '';
        }

        openModal('modal-shopping-item');
        return;
      }

      // Excluir Item
      const btnDel = e.target.closest('[data-shopping-delete]');
      if (btnDel) {
        const id = btnDel.getAttribute('data-shopping-delete');
        const item = listShoppingItems(state).find(it => it.id === id);
        if (!item) return;

        if (confirm(`Deseja realmente remover "${item.title}" da lista de shopping?`)) {
          markDeleted(state, 'shoppingWishlist', id);
          deleteShoppingWishlistItem(state, id);
          saveState(state);
          triggerAutoSyncIfEnabled();
          playSubtleClick(state.settings.soundEnabled);
          showToast('Item removido da lista.', 'info');
          refreshAllUI();
        }
        return;
      }

      // Adicionar Foto Direta
      const btnAddPhoto = e.target.closest('[data-shopping-add-photo]');
      if (btnAddPhoto) {
        const id = btnAddPhoto.getAttribute('data-shopping-add-photo');
        currentActiveShoppingPhotoItem = id;
        if (inputCamera) inputCamera.click();
        return;
      }

      // Ver Foto Ampliada
      const viewPhotoBox = e.target.closest('[data-shopping-view-photo]');
      if (viewPhotoBox) {
        const id = viewPhotoBox.getAttribute('data-shopping-view-photo');
        const item = listShoppingItems(state).find(it => it.id === id);
        if (item && Array.isArray(item.photos) && item.photos.length > 0) {
          const viewerImg = document.getElementById('shopping-photo-viewer-img');
          const viewerTitle = document.getElementById('shopping-photo-viewer-title');
          if (viewerImg) viewerImg.src = item.photos[0];
          if (viewerTitle) viewerTitle.textContent = `📷 ${item.title}`;
          openModal('modal-shopping-photo-viewer');
        }
        return;
      }
    });
  }
}
