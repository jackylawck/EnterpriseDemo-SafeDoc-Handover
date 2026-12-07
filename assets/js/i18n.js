(() => {
  "use strict";

  function deepFreeze(obj) {
    if (obj && typeof obj === "object" && !Object.isFrozen(obj)) {
      Object.freeze(obj);
      Object.keys(obj).forEach((key) => deepFreeze(obj[key]));
    }
    return obj;
  }

  const SAFEDOC_DATA = {
    i18n: {
      zh: {
        pageTitle: "M365 文件安全交接與留痕範本 | EnterpriseDemo-SafeDoc-Handover",
        pageDesc:
          "無需額外授權、純規則驅動（非 AI）的 Microsoft 365 文件安全交接與留痕參考實作。透過 SharePoint 五態狀態鎖定、雙版本快照與不歸點防重機制，取代共用資料夾與電郵附件交接。",
        toggleBtn: "English",
        brandTitle: "M365 文件安全交接與留痕範本",
        eyebrow: "企業管治與流程自動化・非 AI 確定性參考實作",
        heroTitle: "取代共用資料夾與電郵附件：實現版本可追溯、異常不重發的文件交接機制",
        heroLead:
          "本專案為一套基於 Microsoft 365 原生組件的參考實作原型（Reference Implementation）。無需額外採購第三方授權，亦不含任何 AI 推論組件，僅運用 SharePoint Online、Power Automate 與 Teams，即可確保每份待批文件在提交版本、通知時間與異常復原上皆具備完整審計軌跡。",
        chipControl: "Control-Mapped: ISO 27001 / 27701",
        chipNonAi: "確定性規則引擎・非 AI",
        painTitle: "傳統檔案交接的常見風險",
        pain1: "透過共用資料夾（Shared Drive）或電郵附件來回傳送文件，事後難以舉證審閱人當時檢視的修訂版本。",
        pain2: "自動化通知中途發生異常時，檔案狀態容易卡死，或因重試機制導致重複發送通知。",
        pain3: "缺乏統一的結構化交接紀錄，難以滿足內部審計與合規覆核的追溯要求。",
        solTitle: "本參考架構的治理機制",
        sol1: "五態狀態鎖定：文件提交送審後自動鎖定狀態，避免審批期間遭意外覆寫或重複觸發流程。",
        sol2: "雙版本同步留痕：於審計清單同步記錄「鎖定前內容版本」與「鎖定後庫版本」，建立清晰版本演進軌跡。",
        sol3: "不歸點防重機制（Point of No Return）：通知一旦成功送達，即使後續更新審計日誌失敗亦不回滾狀態，避免重複通知審閱人。",
        simTitle: "互動沙盒模擬器：正常交付與故障注入復原驗證",
        simSub:
          "點選下列四項沙盒實測情境，檢視文件狀態轉換、工作流執行軌跡、審計清單紀錄與系統警報輸出（純瀏覽器端確定性模擬，無資料傳輸）。",
        btnT1: "Test 1：正常交接",
        btnT2: "Test 2：狀態鎖定失敗與檔案鎖定",
        btnT3: "Test 3：Teams 通知失敗安全回滾",
        btnT4: "Test 4：審計更新失敗（不歸點防重）",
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
        lblPlainTakeaway: "治理與業務重點：",
        lblTechTakeaway: "工程實作與審計機制：",
        deepTitle: "技術架構、法規適用性與資安邊界",
        det1Title: "1. 脫敏技術藍圖與管治文件（Schemas, Flows & Compliance）",
        det1Desc: "所有真實租戶 ID、員工電郵與內部表單編號均已替換為通用 Demo 佔位符，僅保留可驗證的資料結構與工作流表達式：",
        linkDocSchema: "五態文件庫欄位與版本控制定義",
        linkLogSchema: "交付審計清單結構（雙版本與唯一識別碼）",
        linkFlow: "v4.1 容錯工作流脫敏 JSON 藍圖",
        linkGovDoc: "法規適用性評估、非 AI 聲明與責任邊界文件",
        linkSecDoc: "資安防護配置與代管平台邊界聲明",
        det2Title: "2. 國際標準與法規適用性矩陣",
        det2Disclaimer:
          "本專案為純確定性、非 AI 之技術參考實作（Reference Implementation），並非已獲認證之管理體系。以下客觀列明各項中外標準與法規之控制項對齊參考與不適用範圍：",
        thFramework: "法規／標準",
        thApplicability: "適用定性",
        thRationale: "控制項對齊與責任邊界說明",
        fw1Name: "ISO/IEC 27001:2022（資訊安全）",
        fw1Status: "控制目標對齊參考",
        fw1Note:
          "技術架構支援存取隔離（A.5.15）與日誌留痕（A.8.15）；認證屬於組織整體 ISMS 範疇，採用方仍須配置 Entra ID 條件式存取與網站權限治理。",
        fw2Name: "ISO/IEC 27701 / 香港 PDPO / 歐盟 GDPR",
        fw2Status: "設計支援／部署端適用",
        fw2Note:
          "本靜態展示頁不收集任何個人資料；企業部署至生產環境時，審計清單僅記錄最小必要操作欄位，採用方（Data User / Controller）須負責 Microsoft Purview 保留期、清單防刪權限及私隱通知。",
        fw3Name: "EU AI Act / ISO/IEC 42001:2023",
        fw3Status: "明確不適用（非 AI）",
        fw3Note:
          "全流程屬確定性規則狀態機，不含機器學習或推論組件，不屬於 EU AI Act 第 3(1) 條定義之 AI 系統；僅於日後二次開發接入 Copilot 或 LLM 時始須重新啟動 AI 風險評估。",
        fw4Name: "國家網信辦（CAC）生成式 AI／算法規定",
        fw4Status: "明確不適用（Out of Scope）",
        fw4Note:
          "不含生成式 AI 與算法推薦，亦非面向內地公眾服務；若跨國企業於內地部署涉及人員資料跨境傳輸，由採用方另行評估《個保法》合規路徑。",
        det3Title: "3. 展示頁資安防護與代管平台邊界（Security Posture）",
        sec1: "嚴格內容安全政策（CSP）：設定 default-src 'none' 並顯式封鎖 connect-src、object-src 與 media-src，無 unsafe-inline，亦無任何外部 CDN、字體或追蹤請求。",
        sec2: "無伺服器端狀態與 DOM 防護：不設 Cookie 或持久化儲存；多語系字典經深層凍結（Object.freeze）唯讀，且全站僅使用 textContent 與 DOM API，無 innerHTML 注入面。",
        sec3: "已知代管平台邊界：GitHub Pages 靜態代管不支援自訂 HTTP 回應標頭（如 frame-ancestors 與 Permissions-Policy），故不於 <meta> 標籤宣告無效指令以免產生瀏覽器警告；企業內網自行部署時應於反向代理層補齊 HTTP 安全標頭。",
        footerLeft: "© 2026 EnterpriseDemo-SafeDoc-Handover • Sanitized Non-AI Reference Prototype (v4.1) • MIT License",
        footerDisclaimer:
          "免責聲明：本專案為企業管治與低代碼架構研究而設之脫敏參考實作（Enterprise Demo），所有資料、帳號與網址均為虛擬佔位符，不構成法律、合規或審計意見。",
        footerLink: "查看 GitHub 原始碼與合規文件"
      },
      en: {
        pageTitle: "M365 Safe Document Handover | EnterpriseDemo-SafeDoc-Handover",
        pageDesc:
          "Zero-extra-license, strictly non-AI Microsoft 365 reference implementation replacing Shared Drives and email attachments with a 5-state SharePoint handover vault, dual-version logging, and Point-of-No-Return fault resilience.",
        toggleBtn: "繁體中文",
        brandTitle: "M365 Safe Document Handover",
        eyebrow: "Enterprise Governance & Workflow Automation • Deterministic Non-AI Reference",
        heroTitle: "Replace Shared Drives & Email Attachments with Verifiable, No-Duplicate Document Handover",
        heroLead:
          "A sanitized reference implementation built solely on native Microsoft 365 services (SharePoint Online, Power Automate, Teams, Outlook) with no additional licenses and no AI inference components. Every handover maintains an auditable record of the submitted version, notification timing, and safe error recovery.",
        chipControl: "Control-Mapped: ISO 27001 / 27701",
        chipNonAi: "Deterministic • Non-AI",
        painTitle: "Common Risks in Legacy Handover Workflows",
        pain1: "Files shared via Shared Drives or email attachments make it difficult to verify which exact revision a reviewer inspected.",
        pain2: "Mid-flight automation errors can leave documents stuck or trigger duplicate notification storms.",
        pain3: "Informal handovers lack a structured, version-bound audit trail for internal audit and compliance review.",
        solTitle: "Governance Controls in This Reference Architecture",
        sol1: "5-State Locking: Automatically locks document status upon submission to prevent mid-review edits or self-trigger loops.",
        sol2: "Dual-Version Audit Trail: Logs both pre-lock content version and post-lock library version in one audit record.",
        sol3: "Point-of-No-Return Guard: Once Teams notification succeeds, late audit-logging errors do not roll back status or resend alerts.",
        simTitle: "Interactive Sandbox Simulator: Normal Handover & Fault-Injection Verification",
        simSub:
          "Select any of the four sandbox-verified scenarios below to inspect state transitions, execution steps, and audit outputs (deterministic client-side simulation with no data transmission).",
        btnT1: "Test 1: Normal Handover",
        btnT2: "Test 2: Lock Failure & File Lock",
        btnT3: "Test 3: Teams Failure Safe Rollback",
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
        lblPlainTakeaway: "Governance & Operational Takeaway:",
        lblTechTakeaway: "Engineering & Audit Mechanics:",
        deepTitle: "Technical Architecture, Regulatory Applicability & Security Boundaries",
        det1Title: "1. Sanitized Blueprints & Governance Docs (Schemas, Flows & Compliance)",
        det1Desc: "All real tenant IDs, employee emails, and internal form codes have been sanitized to generic Demo placeholders while preserving verified structures and expressions:",
        linkDocSchema: "5-state document library column and versioning schema",
        linkLogSchema: "Append-oriented delivery audit log schema (dual version + unique ID)",
        linkFlow: "Sanitized v4.1 resilient Power Automate workflow JSON blueprint",
        linkGovDoc: "Regulatory applicability assessment, Non-AI determination, and legal boundary statement",
        linkSecDoc: "Security posture details and static hosting boundaries",
        det2Title: "2. International Standards & Regulatory Applicability Matrix",
        det2Disclaimer:
          "This project is a deterministic, strictly Non-AI technical Reference Implementation—not a certified management system. Control alignments and explicit out-of-scope boundaries are stated below:",
        thFramework: "Framework / Statute",
        thApplicability: "Applicability",
        thRationale: "Control Alignment & Responsibility Boundaries",
        fw1Name: "ISO/IEC 27001:2022 (Information Security)",
        fw1Status: "Control-Mapped Reference",
        fw1Note:
          "Supports technical objectives aligned with Access Control (A.5.15) and Logging (A.8.15); certification applies to an organization's ISMS, requiring adopter Entra ID Conditional Access and site governance.",
        fw2Name: "ISO/IEC 27701 / HK PDPO / EU GDPR",
        fw2Status: "Design Support / Adopter Scope",
        fw2Note:
          "Static demo collects no personal data. In production, the audit list minimizes logged fields; the adopting Data User / Controller must configure Microsoft Purview retention, list deletion restrictions, and privacy notices.",
        fw3Name: "EU AI Act / ISO/IEC 42001:2023",
        fw3Status: "Explicitly Not Applicable (Non-AI)",
        fw3Note:
          "Strictly deterministic rule-based state machine with no ML inference, falling outside EU AI Act Art. 3(1). Re-assessment is triggered only if derivative builds integrate Copilot or LLMs.",
        fw4Name: "China CAC GenAI / Algorithm Rules",
        fw4Status: "Explicitly Not Applicable (Out of Scope)",
        fw4Note:
          "Contains no generative AI or algorithmic recommendation and is not a public Mainland service. Cross-border PIPL obligations remain the adopting enterprise's responsibility if deployed in Mainland China.",
        det3Title: "3. Static Demo Security Posture & Hosting Platform Boundaries",
        sec1: "Strict Content Security Policy (CSP): Enforces default-src 'none' with explicit connect-src, object-src, and media-src blocks, no unsafe-inline, and no external CDNs, fonts, or trackers.",
        sec2: "Stateless & DOM-Hardened: Sets no cookies or persistent storage; runtime data is deeply frozen via Object.freeze and UI updates rely solely on textContent and DOM APIs without innerHTML.",
        sec3: "Platform Boundary: GitHub Pages static hosting does not support custom HTTP response headers (e.g., frame-ancestors or Permissions-Policy); ineffective <meta> directives are omitted to keep browser consoles warning-free, while internal deployments should enforce them at the reverse proxy layer.",
        footerLeft: "© 2026 EnterpriseDemo-SafeDoc-Handover • Sanitized Non-AI Reference Prototype (v4.1) • MIT License",
        footerDisclaimer:
          "Disclaimer: This repository is a sanitized Enterprise Demo created for governance and low-code architecture research. All records, identities, and URLs are fictional placeholders and do not constitute legal, regulatory, or audit advice.",
        footerLink: "View GitHub Repository & Compliance Docs"
      }
    },
    scenarios: {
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
          plain: "標準交接順利完成：系統自動鎖定檔案狀態、向審閱人發送單一連結通知並記錄完整雙版本快照，且不會產生重複觸發。",
          tech: "Trigger Condition 僅攔截 Ready for Review；LockInReview 原生回傳更新後庫版本號（v2.0），與鎖定前內容快照（v1.0）形成完整版本對照。"
        },
        en: {
          fileLock: "None (Office tab closed)",
          alert: "Teams notification delivered; no error alerts",
          steps: [
            "[✓] DeliverySnapshot: Captured filename, note, and v1.0",
            "[✓] LockInReview: Locked status to In Review (library v2.0)",
            "[✓] CreateAuditAttempted: Logged initial Attempted row",
            "[✓] NotifyReviewer: Teams alert sent (Point of No Return)",
            "[✓] UpdateAuditNotified: Closed audit record as Notified"
          ],
          plain: "Standard handover completes cleanly: the document status locks, the reviewer receives a single link notification, and both version numbers are logged without re-triggering.",
          tech: "Trigger Condition filters strictly on Ready for Review; LockInReview natively returns the post-lock library version (v2.0) alongside the pre-lock content snapshot (v1.0)."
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
          fileLock: "偵測到 SharePoint 共用鎖定（模擬開啟 Excel 網頁分頁）",
          alert: "Outlook 觸發二級警報：狀態回滾失敗，需管理員人手重置",
          steps: [
            "[✓] DeliverySnapshot：凍結快照",
            "[✗] LockInReview：故障注入（無效 ID 99999）",
            "[-] CreateAuditAttempted：安全跳過（Skipped）",
            "[!] ScopeRollback：CheckAttemptedId 輸出整數 0 → 備援分支補寫 Failed 紀錄",
            "[!] RollbackDeliveryFailed：遭檔案鎖定拒絕 → SendFailureAlert 發出二級人工介入警告"
          ],
          plain: "當首個鎖定動作失敗且檔案正被使用者開啟編輯時，系統仍會補寫失敗紀錄並透過二級警報通知管理員介入，避免異常被靜默忽略。",
          tech: "驗證 CreateAuditAttempted 被跳過時 int(if(...)) 安全輸出 0；同時捕獲 SharePoint Shared Lock 邊界，觸發 SendFailureAlert 的二級動態告警分支。"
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
          plain: "Even when initial locking fails while an active editor tab holds a file lock, the workflow logs the failure and escalates a secondary alert to an administrator rather than failing silently.",
          tech: "Validates Skipped-action resilience via int(if(...)) returning 0, while proving dynamic inspection of RollbackDeliveryFailed status handles real SharePoint Shared Locks."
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
            "[✓] ScopeRollback 右分支：CheckAttemptedId > 0 → 原地更新為 Failed（無重複列）"
          ],
          plain: "當 Teams 通知發送失敗時，系統將檔案安全切換至「交付失敗」狀態、原地更新同一筆審計紀錄並通知管理員，有效防止無限重試循環。",
          tech: "左分支切換為獨立終態 Delivery Failed 以避開 Trigger Condition；右分支透過整數轉型與 > 0 條件判斷，以同一 DeliveryId 原地更新審計列，避免產生重複紀錄。"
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
          plain: "When Teams delivery fails, the document transitions safely to Delivery Failed, the existing audit log updates in-place, and retry storms are prevented.",
          tech: "Isolates Delivery Failed from the Ready for Review trigger; integer-cast CheckAttemptedId routes to an in-place update so a single DeliveryId avoids duplicate rows."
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
            "[✓] Point of No Return 防護：不進入 ScopeRollback，狀態維持 In Review",
            "[!] SendAuditWarning：寄出補記提醒電郵並附帶唯一 DeliveryId",
            "[✗] TerminateAuditWarn：Run History 如實標記為 Failed"
          ],
          plain: "只要審閱人已收到 Teams 通知，即使最後更新審計日誌出錯，系統亦不會回滾檔案狀態，避免重複通知審閱人，改由管理員憑識別碼人工補記。",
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
          plain: "Once the reviewer receives the Teams alert, a late audit-logging error will not reset the document or trigger duplicate messages; administrators reconcile via DeliveryId.",
          tech: "Places UpdateAuditNotified outside ScopeCoreDelivery so post-notification failures branch strictly into SendAuditWarning without triggering state rollback."
        }
      }
    }
  };

  Object.defineProperty(window, "SAFEDOC_DATA", {
    value: deepFreeze(SAFEDOC_DATA),
    writable: false,
    configurable: false
  });
})();
