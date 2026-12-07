(() => {
  "use strict";

  const DATA = window.SAFEDOC_DATA;
  if (!DATA) {
    return;
  }

  const ALLOWED_LANGS = new Set(["zh", "en"]);
  const ALLOWED_CASES = new Set(["t1", "t2", "t3", "t4"]);

  const params = new URLSearchParams(window.location.search);
  const initialLang = params.get("lang");
  const initialCase = params.get("case");

  let currentLang = ALLOWED_LANGS.has(initialLang) ? initialLang : "zh";
  let currentScenario = ALLOWED_CASES.has(initialCase) ? initialCase : "t1";

  const elements = {
    toggle: document.getElementById("langToggle"),
    metaDesc: document.querySelector('meta[name="description"]'),
    docStatus: document.getElementById("simDocStatus"),
    fileLock: document.getElementById("simFileLock"),
    versions: document.getElementById("simVersions"),
    steps: document.getElementById("simSteps"),
    deliveryId: document.getElementById("simDeliveryId"),
    auditStatus: document.getElementById("simAuditStatus"),
    alertText: document.getElementById("simAlertText"),
    plain: document.getElementById("simPlain"),
    tech: document.getElementById("simTech"),
    scenarioBtns: Array.from(document.querySelectorAll(".scenario-btn"))
  };

  function syncUrlState() {
    if (!window.history || typeof window.history.replaceState !== "function") {
      return;
    }
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("lang", currentLang);
    nextUrl.searchParams.set("case", currentScenario);
    window.history.replaceState(null, "", nextUrl.toString());
  }

  function setPill(el, text, tone) {
    el.textContent = text;
    const toneClass =
      tone === "ok" ? "pill-ok" : tone === "warn" ? "pill-warn" : "pill-fail";
    el.className = "pill " + toneClass;
  }

  function renderLanguage() {
    const dict = DATA.i18n[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-HK" : "en";
    document.title = dict.pageTitle;
    if (elements.metaDesc) {
      elements.metaDesc.setAttribute("content", dict.pageDesc);
    }
    elements.toggle.textContent = dict.toggleBtn;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        node.textContent = dict[key];
      }
    });

    renderScenario();
  }

  function renderScenario() {
    const data = DATA.scenarios[currentScenario];
    const localized = data[currentLang];

    setPill(elements.docStatus, data.docStatus, data.docTone);
    setPill(elements.auditStatus, data.auditStatus, data.auditTone);
    elements.fileLock.textContent = localized.fileLock;
    elements.versions.textContent = data.versions;
    elements.deliveryId.textContent = data.deliveryId;
    elements.alertText.textContent = localized.alert;
    elements.plain.textContent = localized.plain;
    elements.tech.textContent = localized.tech;

    while (elements.steps.firstChild) {
      elements.steps.removeChild(elements.steps.firstChild);
    }
    localized.steps.forEach((stepText) => {
      const li = document.createElement("li");
      li.textContent = stepText;
      elements.steps.appendChild(li);
    });

    elements.scenarioBtns.forEach((btn) => {
      const isActive = btn.getAttribute("data-scenario") === currentScenario;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  elements.toggle.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    renderLanguage();
    syncUrlState();
  });

  elements.scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-scenario");
      if (ALLOWED_CASES.has(next)) {
        currentScenario = next;
        renderScenario();
        syncUrlState();
      }
    });
  });

  renderLanguage();
})();
