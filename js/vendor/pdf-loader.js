(function () {
  var scriptEl = document.currentScript;
  var scriptSrc = scriptEl && scriptEl.src ? scriptEl.src : '';
  window.pdfjsLibReady = import('./pdf.min.mjs').then(function (mod) {
    var lib = mod.default || mod;
    if (lib.GlobalWorkerOptions) {
      try {
        lib.GlobalWorkerOptions.workerSrc = scriptSrc
          ? new URL('pdf.worker.min.mjs', scriptSrc).href
          : new URL('js/vendor/pdf.worker.min.mjs', window.location.href).href;
      } catch (e) {}
    }
    window.pdfjsLib = lib;
    return lib;
  }).catch(function (err) {
    try { console.error('Falha ao carregar PDF.js:', err); } catch (e) {}
    return null;
  });
})();
