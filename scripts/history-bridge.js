(function () {
  "use strict";

  const STORAGE_KEY = "downloadHistory";
  const MAX_RECORDS = 200;

  function normalizeUrl(rawUrl) {
    try {
      const u = new URL(rawUrl);
      return (u.origin + u.pathname).replace(/\/+$/, "");
    } catch {
      return rawUrl || "";
    }
  }

  window.addEventListener("message", (event) => {
    if (event.source !== window) return;
    const data = event.data;
    if (!data || data.source !== "model-hunter-ripper" || data.type !== "DOWNLOAD_RECORD") {
      return;
    }

    const payload = data.payload || {};
    const record = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      url: payload.url || window.location.href,
      normalizedUrl: normalizeUrl(payload.url || window.location.href),
      modelName: payload.modelName || "Sketchfab Model",
      fileName: payload.fileName || "model.zip",
      fileType: payload.fileType || "model",
      timestamp: payload.timestamp || Date.now()
    };

    chrome.storage.local.get([STORAGE_KEY], (result) => {
      const history = Array.isArray(result[STORAGE_KEY]) ? result[STORAGE_KEY] : [];
      history.unshift(record);
      if (history.length > MAX_RECORDS) {
        history.length = MAX_RECORDS;
      }
      chrome.storage.local.set({ [STORAGE_KEY]: history });
    });
  });
})();
