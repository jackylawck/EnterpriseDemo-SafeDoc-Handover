(() => {
  "use strict";

  const I18N = {
    zh: {
      toggleBtn: "English",
      brandTitle: "M365 文件安全交接與留痕範本",
      eyebrow: "表層說人話・底層留專業・純規則非 AI 原生態",
      heroTitle: "告別混亂的共用資料夾與電郵附件：讓重要文件交接「有憑有據、出錯不重發」",
      heroLead:
        "這是一個以 Microsoft 365 原生組件打造的參考實作範本（Reference Implementation）。不買額外授權、亦不依賴黑盒 AI，只靠 SharePoint、Power Automate 與 Teams，就能讓每份待批文件「交出哪一版、何時通知、失敗如何安全止損」都有清楚紀錄。",
      painTitle: "傳統做法常見痛點（日常白話）",
      pain1: "檔案放在 Shared Drive 或經電郵附件來回傳送，事後難以釐清管理層當時看的是哪一版。",
      pain2: "通知流程中途出錯，檔案狀態卡死或陷入無限重試，重複轟炸審閱人。",
      pain3: "單靠口頭交接，缺乏可供內部審計對帳的結構化版本紀錄。",
      solTitle: "本參考範本的解決方式",
      sol1: "五態鎖定流程：提交送審後自動鎖定狀態，避免未審完被覆寫或重複觸發。",
      sol2: "雙版本留痕：同步記錄「鎖定前內容版」與「鎖定後庫版本」，方便日後稽核回溯。",
      sol3: "不歸點防護（Point of No Return）：通知一旦送出，即使後續記帳失敗也絕不回滾重發。",
      simTitle: "互動沙盒模擬器：30 秒看懂正向交接與故障止損",
      simSub: "點選下方四種沙盒實測情境，即時觀察文件狀態、節點軌跡、審計清單與警報輸出（100% 瀏覽器端確定性模擬，無資料上傳）。",
      btnT1: "Test 1：正常交接",
      btnT2: "Test 2：鎖狀態失敗＋檔案鎖定",
      btnT3: "Test 3：Teams 失敗安全回滾",
      btnT4: "Test 4：記帳失敗（不歸點防重）",
      panelDoc: "1. SharePoint 文件庫狀態",
      lblFile: "示範檔案",
      lblStatus: "最終 DocStatus",
      lblFileLock: "線上編輯鎖定",
      lblVersions: "雙版本快照",
      panelFlow: "2. 自動化節點執行軌跡",
      panelAudit: "3. 審計清單與警報結果",
      lblDeliveryId: "DeliveryId",
      lblAuditStatus: "DeliveryStatus",
      lblAlert: "系統輸出訊號",
      lblPlainTakeaway: "白話重點：",
      lblTechTakeaway: "底層工程與稽核原理：",
      deepTitle: "底層專業視角（架構師、法務與審計員查閱）",
      det1Title: "1. 脫敏技術藍圖與管治文件（Schemas, Flows & Compliance）",
      det1Desc: "所有真實租戶 ID、員工電郵與內部表單編號均已替換為 Demo 佔位符，僅保留可驗證的結構與表達式：",
      linkDocSchema: "五態文件庫欄位與版本控制定義",
      linkLogSchema: "交付審計清單結構（雙版本＋唯一識別碼）",
      linkFlow: "v4.1 容錯工作流脫敏 JSON 藍圖",
      linkGovDoc: "完整法規適用性評估、非 AI 聲明與責任邊界文件",
      det2Title: "2. 全球法規與標準適用性矩陣（反過度定性・不適用項目誠實列明）",
      det2Disclaimer:
        "本專案為純確定性、非 AI 之技術參考實作（Reference Implementation），不代表組織已獲任何 ISO 認證或法定合規背書。以下如實反映各項中外標準與法規之適用邊界：",
      thFramework: "法規／標準",
      thApplicability: "適用狀態",
      thRationale: "實質對齊與邊界說明",
      fw1Name: "ISO/IEC 27001:2022（資訊安全）",
      fw1Status: "控制項對齊參考",
      fw1Note: "技術架構支援 A.5.15（存取控制）與 A.8.15（日誌留痕）；認證屬於組織 ISMS 範疇，需由採用方補齊租戶權限與運維制度。",
      fw2Name: "ISO/IEC 27701 / 香港 PDPO / 歐盟 GDPR",
      fw2Status: "設計支援／部署端適用",
      fw2Note: "本靜態展示頁零收集、零 Cookie；企業部署至生產環境時，審計清單僅記最小必要操作欄位，採用方（Data User / Controller）須設定 Purview 保留期與存取限制。",
      fw3Name: "EU AI Act / ISO/IEC 42001:2023",
      fw3Status: "明確不適用（非 AI）",
      fw3Note: "全流程屬規則式狀態機，不含機器學習推論或 AI 系統，不屬於 EU AI Act 第 3(1) 條規制範圍；若日後二次開發接入 Copilot／LLM 始須重啟 AI 風險評估。",
      fw4Name: "國家網信辦（CAC）生成式 AI／算法規定",
      fw4Status: "明確不適用（Out of Scope）",
      fw4Note: "不含生成式 AI 或算法推薦，亦非面向內地公眾服務；若跨國企業於內地部署涉跨境人員資料傳輸，則由採用方獨立評估《個保法》合規路徑。",
      det3Title: "3. 展示頁資安防護與已知平台邊界（Security Posture）",
      sec1: "嚴格 CSP（default-src 'none'；無 unsafe-inline；零外部 CDN、字體或追蹤腳本）。",
      sec2: "零伺服器依賴、零 Cookie、零資料留存；互動模擬全部採用 textContent 與 DOM API，無 innerHTML 注入風險。",
      sec3: "已知平台邊界：GitHub Pages 靜態代管無法自訂 HTTP 回應標頭（如 frame-ancestors 與自訂 HSTS），如於企業內網自行部署，應於反向代理層補齊。",
      footerLeft: "EnterpriseDemo-M365-SafeDoc-Handover • Sanitized Non-AI Reference Prototype (v4.1)",
      footerLink: "查看 GitHub 原始碼、合規文件與 MIT 授權"
    },
    en: {
      toggleBtn: "繁體中文",
      brandTitle: "M365 Safe Document Handover",
      eyebrow: "Plain Language on Surface • Rigorous Underneath • Deterministic Non-AI M365 Native",
      heroTitle: "Replace Risky Shared Drives & Email Attachments with Verifiable, No-Duplicate Document Handover",
      heroLead:
        "A sanitized reference implementation built solely on native Microsoft 365 tools (SharePoint, Power Automate, Teams, Outlook) with zero extra licenses and zero black-box AI. Track exactly which version was submitted, when reviewers were notified, and how errors recover safely.",
      painTitle: "Everyday Pain Points in Legacy Workflows",
      pain1: "Files shared over Shared Drives or email attachments make it hard to prove which exact draft leadership reviewed.",
      pain2: "Mid-flight automation errors either leave files stuck indefinitely or trigger duplicate notification storms.",
      pain3: "Informal handovers lack a structured, version-bound audit trail for governance review.",
      solTitle: "How This Reference Template Helps",
      sol1: "5-State Locking: Automatically locks status upon submission, preventing mid-review edits and self-trigger loops.",
      sol2: "Dual-Version Audit Trail: Logs both pre-lock content version and post-lock library version in one record.",
      sol3: "Point-of-No-Return Guard: Once Teams notification succeeds, late logging errors never roll back or resend alerts.",
      simTitle: "Interactive Sandbox Simulator: Normal Flow & Fault-Injection Resilience",
      simSub: "Select any of the four sandbox-verified scenarios below to inspect document state, execution steps, and audit logs (100% client-side deterministic simulation, zero data uploaded).",
      btnT1: "Test 1: Happy Path",
      btnT2: "Test 2: Lock Failure + File Lock",
      btnT3: "Test 3: Teams Failure Rollback",
      btnT4: "Test 4: Audit Failure (Point of No Return)",
      panelDoc: "1. SharePoint Library State",
      lblFile: "Demo File",
      lblStatus: "Final DocStatus",
      lblFileLock: "Office Web File Lock",
      lblVersions: "Dual Version Snapshot",
      panelFlow: "2. Workflow Execution Trace",
      panelAudit: "3. Audit Log & Alert Output",
      lblDeliveryId: "DeliveryId",
      lblAuditStatus: "DeliveryStatus",
      lblAlert: "System Output",
      lblPlainTakeaway: "Plain-Language Takeaway:",
      lblTechTakeaway: "Underlying Engineering & Audit Logic:",
      deepTitle: "Deep-Dive Technical, Legal & Governance Specification",
      det1Title: "1. Sanitized Blueprints & Governance Docs (Schemas, Flows & Compliance)",
      det1Desc: "All real tenant IDs, employee emails, and internal form codes have been sanitized to Demo placeholders while preserving verified logic:",
      linkDocSchema: "5-state document library column and versioning schema",
      linkLogSchema: "Append-oriented delivery audit log schema (dual version + unique ID)",
      linkFlow: "Sanitized v4.1 resilient Power Automate workflow JSON blueprint",
      linkGovDoc: "Full regulatory applicability matrix, Non-AI determination, and legal boundary statement",
      det2Title: "2. Global Regulatory & Standards Applicability Matrix (Anti-Overclaiming)",
      det2Disclaimer:
        "This project is a deterministic, strictly Non-AI technical Reference Implementation—not an ISO-certified system or legal guarantee. Applicability boundaries across international frameworks are stated transparently below:",
      thFramework: "Framework / Law",
      thApplicability: "Status",
      thRationale: "Practical Alignment & Explicit Boundaries",
      fw1Name: "ISO/IEC 27001:2022 (Information Security)",
      fw1Status: "Control-Mapped Reference",
      fw1Note: "Supports technical objectives aligned with A.5.15 (Access Control) and A.8.15 (Logging); certification applies to an organization's ISMS, requiring adopter tenant and operational controls.",
      fw2Name: "ISO/IEC 27701 / HK PDPO / EU GDPR",
      fw2Status: "Design Support / Adopter Scope",
      fw2Note: "Static demo collects zero data and sets zero cookies. In production, the audit list minimizes logged fields; the adopting Data User / Controller must configure Purview retention and access controls.",
      fw3Name: "EU AI Act / ISO/IEC 42001:2023",
      fw3Status: "Not Applicable (Non-AI)",
      fw3Note: "Purely deterministic rule-based state machine with zero ML inference, falling outside EU AI Act Art. 3(1). Re-assessment is triggered only if adopters integrate Copilot or LLMs.",
      fw4Name: "China CAC GenAI / Algorithm Rules",
      fw4Status: "Not Applicable (Out of Scope)",
      fw4Note: "Contains no generative AI, no algorithmic recommendation, and no public Mainland service. Cross-border PIPL/DSL assessments remain the adopting enterprise's responsibility if deployed in Mainland China.",
      det3Title: "3. Static Demo Security Posture & Known Platform Boundaries",
      sec1: "Strict Content Security Policy (default-src 'none'; no unsafe-inline; zero external CDNs, fonts, or trackers).",
      sec2: "Zero backend, zero cookies, zero data retention; UI updates rely solely on textContent and DOM APIs without innerHTML.",
      sec3: "Platform boundary: GitHub Pages does not allow custom HTTP response headers (e.g., frame-ancestors or custom HSTS); internal self-hosted deployments should enforce them at the reverse proxy layer.",
      footerLeft: "EnterpriseDemo-M365-SafeDoc-Handover • Sanitized Non-AI Reference Prototype (v4.1)",
      footerLink: "View GitHub Repository, Compliance Docs & MIT License"
    }
  };

  const SCENARIOS = {
    t1: {
      docStatus: "In Review",
      docTone: "ok",
      auditStatus: "Notified",
      auditTone: "ok",
      deliveryId: "08584000000000000CU01",
      versions: "v1.0 → v2.0",
      zh: {
        fileLock: "無（已關閉編輯分頁）",
        alert: "Teams 收到唯一連結通知，無錯誤警報",
        steps: [
          "[✓] DeliverySnapshot：凍結檔名、備註與版本 v1.0",
          "[✓] LockInReview：狀態鎖定為 In Review（庫版本升至 v2.0）",
          "[✓] CreateAuditAttempted：寫入初始 Attempted 紀錄",
          "[✓] NotifyReviewer：Teams 通知送達（跨過不歸點）",
          "[✓] UpdateAuditNotified：審計原地更新為 Notified"
        ],
        plain: "最順暢的標準交接：系統鎖定檔案、發送通知並留下完整雙版本紀錄，且不會重複觸發自己。",
        tech: "Trigger Condition 僅攔截 Ready for Review；LockInReview 實測即時回傳更新後版本號（v2.0），與鎖定前快照（v1.0）形成完整版本對照。"
      },
      en: {
        fileLock: "None (Office tab closed)",
        alert: "Teams notification delivered; zero error alerts",
        steps: [
          "[✓] DeliverySnapshot: Captured filename, note, and v1.0",
          "[✓] LockInReview: Locked status to In Review (library v2.0)",
          "[✓] CreateAuditAttempted: Logged initial Attempted row",
          "[✓] NotifyReviewer: Teams alert sent (Point of No Return)",
          "[✓] UpdateAuditNotified: Closed audit record as Notified"
        ],
        plain: "Standard handover succeeds cleanly: the file locks, the reviewer is notified once, and both versions are logged.",
        tech: "Trigger Condition filters strictly on Ready for Review; LockInReview natively returns post-lock version (v2.0) alongside pre-lock content snapshot (v1.0)."
      }
    },
    t2: {
      docStatus: "Ready for Review (Locked)",
      docTone: "warn",
      auditStatus: "Failed",
      auditTone: "fail",
      deliveryId: "08584000000000000CU02",
      versions: "v2.0 → N/A",
      zh: {
        fileLock: "偵測到 SharePoint 共用鎖定（模擬開著 Excel 網頁）",
        alert: "Outlook 觸發二級警報：狀態回滾失敗，需管理員人手重置",
        steps: [
          "[✓] DeliverySnapshot：凍結快照",
          "[✗] LockInReview：故障注入（無效 ID 99999）",
          "[-] CreateAuditAttempted：自動跳過（Skipped）",
          "[!] ScopeRollback：CheckAttemptedId 輸出整數 0 → 假分支補寫 Failed 紀錄",
          "[!] RollbackDeliveryFailed：遭檔案鎖定拒絕 → SendFailureAlert 發出二級人工介入警告"
        ],
        plain: "即使第一步出錯、連檔案還被使用者開著鎖住，系統依然會補寫失敗紀錄並通知管理員介入，絕不靜默失蹤。",
        tech: "驗證 CreateAuditAttempted 被跳過時 int(if(...)) 不拋出運算式崩潰；同時實測捕獲 SharePoint Shared Lock 邊界，觸發 SendFailureAlert 的二級動態告警分支。"
      },
      en: {
        fileLock: "Active SharePoint Shared Lock (Excel Web tab open)",
        alert: "Outlook secondary alert: State rollback failed; manual admin reset required",
        steps: [
          "[✓] DeliverySnapshot: Captured snapshot",
          "[✗] LockInReview: Fault injected (invalid ID 99999)",
          "[-] CreateAuditAttempted: Skipped safely",
          "[!] ScopeRollback: CheckAttemptedId returned 0 → Fallback branch created Failed row",
          "[!] RollbackDeliveryFailed: Blocked by file lock → Secondary escalation email sent"
        ],
        plain: "Even when step 1 fails and an open spreadsheet blocks automated recovery, the system still logs the failure and alerts an administrator.",
        tech: "Validates Skipped-action resilience via int(if(...)) returning 0, while proving dynamic inspection of RollbackDeliveryFailed status handles real SharePoint file locks."
      }
    },
    t3: {
      docStatus: "Delivery Failed",
      docTone: "fail",
      auditStatus: "Failed",
      auditTone: "fail",
      deliveryId: "08584000000000000CU03",
      versions: "v3.0 → v4.0",
      zh: {
        fileLock: "無",
        alert: "Outlook 警報：狀態已安全切換至 Delivery Failed，請排錯後人手重試",
        steps: [
          "[✓] LockInReview：鎖定成功（v3.0 → v4.0）",
          "[✓] CreateAuditAttempted：已寫入初始 Attempted 紀錄",
          "[✗] NotifyReviewer：故障注入（無效收件人地址）",
          "[✓] ScopeRollback 左分支：檔案狀態安全回滾至 Delivery Failed",
          "[✓] ScopeRollback 右分支：CheckAttemptedId > 0 → 原地更新為 Failed（零重複列）"
        ],
        plain: "通知發不出去時，系統會自動把文件退回「交付失敗」狀態、更新同一筆紀錄並通知管理員，且不會陷入無限重試風暴。",
        tech: "左分支切換為獨立終態 Delivery Failed 避開 Trigger Condition；右分支透過整數轉型與 > 0 條件判斷，以同一 DeliveryId 原地更新審計列，杜絕重複紀錄。"
      },
      en: {
        fileLock: "None",
        alert: "Outlook alert: Status safely rolled back to Delivery Failed for manual retry",
        steps: [
          "[✓] LockInReview: Locked successfully (v3.0 → v4.0)",
          "[✓] CreateAuditAttempted: Initial Attempted row created",
          "[✗] NotifyReviewer: Fault injected (invalid recipient)",
          "[✓] ScopeRollback Left: Rolled document back to Delivery Failed",
          "[✓] ScopeRollback Right: CheckAttemptedId > 0 → Updated same audit row in-place to Failed"
        ],
        plain: "When Teams delivery fails, the file safely shifts to Delivery Failed, the existing log updates cleanly, and no retry storm occurs.",
        tech: "Isolates Delivery Failed from the Ready for Review trigger; integer-cast CheckAttemptedId routes to in-place update so a single DeliveryId never creates duplicate rows."
      }
    },
    t4: {
      docStatus: "In Review",
      docTone: "ok",
      auditStatus: "Attempted",
      auditTone: "warn",
      deliveryId: "08584000000000000CU04",
      versions: "v4.0 → v5.0",
      zh: {
        fileLock: "無",
        alert: "Teams 已送達 ＋ Outlook Audit Warning（附 DeliveryId 供人工補記）",
        steps: [
          "[✓] ScopeCoreDelivery：鎖定、初始記帳與 Teams 通知全部成功",
          "[✗] UpdateAuditNotified：故障注入（無效清單 ID 99999）",
          "[✓] Point of No Return 防護：絕不進入 ScopeRollback，狀態維持 In Review",
          "[!] SendAuditWarning：寄出補記提醒電郵並附帶唯一 DeliveryId",
          "[✗] TerminateAuditWarn：Run History 如實標記為 Failed"
        ],
        plain: "只要審閱人已經收到 Teams 通知，就算最後更新日誌出錯，系統也絕不把檔案退回重發，只請管理員憑編號補記帳。",
        tech: "將非關鍵審計閉環抽離至 ScopeCoreDelivery 外部，以 Run After (Failed/TimedOut) 獨立導向 SendAuditWarning，兼顧防重複通知與可對帳性。"
      },
      en: {
        fileLock: "None",
        alert: "Teams delivered + Outlook Audit Warning (with DeliveryId for manual reconciliation)",
        steps: [
          "[✓] ScopeCoreDelivery: Lock, initial audit, and Teams notification all succeeded",
          "[✗] UpdateAuditNotified: Fault injected (invalid list ID 99999)",
          "[✓] Point-of-No-Return Guard: ScopeRollback bypassed; status remains In Review",
          "[!] SendAuditWarning: Sent reconciliation email containing exact DeliveryId",
          "[✗] TerminateAuditWarn: Marked Run History truthfully as Failed"
        ],
        plain: "Once the reviewer receives the Teams alert, a late logging error will never reset the file or spam duplicate messages; admins reconcile via DeliveryId.",
        tech: "Places UpdateAuditNotified outside ScopeCoreDelivery so post-notification failures branch strictly into SendAuditWarning without triggering state rollback."
      }
    }
  };

  let currentLang = "zh";
  let currentScenario = "t1";

  const elements = {
    toggle: document.getElementById("langToggle"),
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

  function setPill(el, text, tone) {
    el.textContent = text;
    el.className = "pill " + (tone === "ok" ? "pill-ok" : tone === "warn" ? "pill-warn" : "pill-fail");
  }

  function renderLanguage() {
    const dict = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-Hant" : "en";
    elements.toggle.textContent = dict.toggleBtn;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (dict[key]) {
        node.textContent = dict[key];
      }
    });
    renderScenario();
  }

  function renderScenario() {
    const data = SCENARIOS[currentScenario];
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
      btn.classList.toggle("active", btn.getAttribute("data-scenario") === currentScenario);
    });
  }

  elements.toggle.addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    renderLanguage();
  });

  elements.scenarioBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentScenario = btn.getAttribute("data-scenario");
      renderScenario();
    });
  });

  renderLanguage();
})();
