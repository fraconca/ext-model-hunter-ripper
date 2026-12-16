(function () {
  "use strict";

  const STORAGE_KEY = "downloadHistory";

  const currentUrlCard = document.getElementById("currentUrlCard");
  const urlStatusBadge = document.getElementById("urlStatusBadge");
  const currentUrlText = document.getElementById("currentUrlText");
  const urlStatusDetail = document.getElementById("urlStatusDetail");
  const totalCount = document.getElementById("totalCount");
  const historyList = document.getElementById("historyList");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");

  let allHistory = [];

  function normalizeUrl(rawUrl) {
    try {
      const u = new URL(rawUrl);
      return (u.origin + u.pathname).replace(/\/+$/, "");
    } catch {
      return rawUrl || "";
    }
  }

  function formatDate(ts) {
    if (!ts) return "";
    return new Date(ts).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      hour: "2-digit",
      minute: "2-digit"
    });
  }

  function updateCurrentUrlStatus(tabUrl, history) {
    if (!tabUrl) {
      currentUrlText.textContent = "URL indisponível";
      urlStatusBadge.textContent = "Sem histórico";
      urlStatusBadge.className = "status-badge neutral";
      urlStatusDetail.textContent = "";
      return;
    }

    currentUrlText.textContent = tabUrl;
    const norm = normalizeUrl(tabUrl);
    const matches = history.filter(
      (item) => (item.normalizedUrl || normalizeUrl(item.url)) === norm
    );

    if (matches.length > 0) {
      currentUrlCard.classList.add("has-history");
      urlStatusBadge.textContent = "Já baixado";
      urlStatusBadge.className = "status-badge success";
      urlStatusDetail.textContent = `${matches.length} arquivo(s) baixado(s) desta URL • Último: ${formatDate(matches[0].timestamp)}`;
    } else {
      currentUrlCard.classList.remove("has-history");
      urlStatusBadge.textContent = "Sem histórico";
      urlStatusBadge.className = "status-badge neutral";
      urlStatusDetail.textContent = "Nenhum download registrado nesta URL pela extensão.";
    }
  }

  function renderHistory(items) {
    historyList.innerHTML = "";
    totalCount.textContent = String(allHistory.length);

    if (items.length === 0) {
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      const li = document.createElement("li");
      li.className = "history-item";

      const top = document.createElement("div");
      top.className = "item-top";

      const name = document.createElement("span");
      name.className = "item-name";
      name.textContent = item.fileName || item.modelName || "arquivo.zip";
      name.title = name.textContent;

      const type = document.createElement("span");
      type.className = "item-type";
      type.textContent = item.fileType === "texture" ? "Textura" : "3D";

      top.appendChild(name);
      top.appendChild(type);

      const meta = document.createElement("div");
      meta.className = "item-meta";

      const link = document.createElement("a");
      link.className = "item-url";
      link.href = item.url || "#";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = item.url ? item.url.replace(/^https?:\/\//, "") : "—";
      link.title = item.url || "";

      const date = document.createElement("span");
      date.textContent = formatDate(item.timestamp);

      meta.appendChild(link);
      meta.appendChild(date);

      li.appendChild(top);
      li.appendChild(meta);
      fragment.appendChild(li);
    });

    historyList.appendChild(fragment);
  }

  function applyFilter() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      renderHistory(allHistory);
      return;
    }
    const filtered = allHistory.filter((item) => {
      const hay = `${item.fileName || ""} ${item.modelName || ""} ${item.url || ""}`.toLowerCase();
      return hay.includes(q);
    });
    renderHistory(filtered);
  }

  function loadState() {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeUrl = tabs && tabs[0] ? tabs[0].url : "";
      chrome.storage.local.get([STORAGE_KEY], (result) => {
        allHistory = Array.isArray(result[STORAGE_KEY]) ? result[STORAGE_KEY] : [];
        updateCurrentUrlStatus(activeUrl, allHistory);
        applyFilter();
      });
    });
  }

  searchInput.addEventListener("input", applyFilter);

  clearHistoryBtn.addEventListener("click", () => {
    chrome.storage.local.set({ [STORAGE_KEY]: [] }, () => {
      allHistory = [];
      loadState();
    });
  });

  document.addEventListener("DOMContentLoaded", loadState);
})();
