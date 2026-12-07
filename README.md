# EnterpriseDemo-M365-SafeDoc-Handover
### M365 文件安全交接與留痕範本 | M365 Safe Document Handover

[繁體中文](#繁體中文) | [English](#english)

> **Reference Implementation (v4.1 • Non-AI Deterministic Prototype)**  
> 🔗 **Interactive Bilingual Simulator (GitHub Pages):** `https://jackylawck.github.io/EnterpriseDemo-M365-SafeDoc-Handover/`  
> 📜 **Governance & Legal Boundaries:** [`GOVERNANCE_AND_COMPLIANCE.md`](./GOVERNANCE_AND_COMPLIANCE.md) · [`SECURITY.md`](./SECURITY.md)

---

## 繁體中文

### 1. 白話簡介（一般同事 30 秒看懂）

在日常 HR、行政或管理層文件審批中，透過共用資料夾（Shared Drive）或電郵附件來回傳送重要檔案，常出現三個實務問題：

1. **版本難以對帳：** 事後難以舉證審閱人當時檢視的究竟是哪一個版本。
2. **流程異常造成混亂：** 自動通知中途出錯時，檔案狀態卡死，或反覆重試造成重複通知。
3. **工具成本門檻：** 部門未必具備預算採購額外的第三方文件管理或合規系統。

**本範本的做法：** 僅使用現有 Microsoft 365 原生組件（**SharePoint Online、Power Automate、Microsoft Teams、Outlook**），不依賴外部授權，亦不含任何 AI／大語言模型組件：

1. 提交人填寫交接備註（`Demo-Form`），將檔案的 `DocStatus` 切換為 `Ready for Review`。
2. 自動化工作流凍結檔案快照、將狀態鎖定為 `In Review`，並於審計清單同步記下**鎖定前內容版**與**鎖定後庫版本**。
3. 審閱人於 Teams 收到唯一連結（不複製附件）。
4. **不歸點設計（Point of No Return）：** 通知一旦送出，即使後續更新審計清單失敗，系統亦絕不回滾檔案狀態，避免重複通知審閱人，改為發送警告電郵供管理員憑 `DeliveryId` 人工補記。

---

### 2. 專案目錄與脫敏工件

本儲存庫為脫敏示範（Enterprise Demo），所有真實公司網域、Tenant ID、員工電郵及內部行政表單編號均已移除並替換為通用佔位符（`Demo-Form`、`user@companydemo.com`、`https://demo-tenant.sharepoint.com`）：

```text
EnterpriseDemo-M365-SafeDoc-Handover/
├── index.html                                       # 雙語互動展示入口（嚴格 CSP、零外連）
├── assets/
│   ├── css/style.css                                # 獨立樣式表（零外部 CDN／字體）
│   └── js/
│       ├── i18n.js                                  # 雙語字典與沙盒實測資料（深層凍結唯讀）
│       └── app.js                                   # 前端互動與狀態渲染邏輯（無 innerHTML）
├── schemas/
│   ├── document-library-schema.json                 # SharePoint 五態文件庫欄位定義
│   └── governance-delivery-log-schema.json          # 交付審計清單結構定義
├── flows/
│   └── safedoc-handover-workflow.sanitized.json     # v4.1 容錯工作流脫敏邏輯藍圖
├── GOVERNANCE_AND_COMPLIANCE.md                     # 法規適用性評估、非 AI 聲明與責任邊界
├── SECURITY.md                                      # 展示頁資安配置與平台限制說明
└── LICENSE                                          # MIT 開源授權條款
```

---

### 3. 底層核心機制（架構師與審計員視角）

* **五態狀態機與防自觸發：** 透過 `Draft` / `Ready for Review` / `In Review` / `Delivery Failed` / `Finalized` 五種狀態搭配觸發條件 `@equals(triggerOutputs()?['body/DocStatus/Value'], 'Ready for Review')`，避免流程寫回 `In Review` 或 `Delivery Failed` 時引發無限循環。
* **雙版本對照留痕：** 同一筆 `Governance_Delivery_Log` 紀錄同時保存 `DeliveryContentVersion`（觸發時快照）與 `LibraryVersionAfterLock`（`LockInReview` 執行後回傳版本），輔以 Power Automate 執行識別碼作為唯一 `DeliveryId`。
* **冪等式異常收斂：** 回滾容器 `ScopeRollback` 內透過 `int(if(equals(actions('CreateAuditAttempted')?['status'], 'Succeeded'), outputs('CreateAuditAttempted')?['body/ID'], 0))` 區分審計紀錄是否已建立——已建立則原地更新為 `Failed`（不產生重複列），若前序動作已跳過（Skipped）則由備援分支補寫 `Failed`。

---

### 4. 沙盒故障注入實測紀錄（Sandbox Fault Injection）

於脫敏前，本原型已在獨立沙盒租戶執行正向交付與三項刻意故障注入測試：

| 測試編號 | 注入情境 | 實測觀察結果 | 工程與運維發現 |
| :--- | :--- | :--- | :--- |
| **Test 1** | 標準提交（`Ready for Review`） | 狀態鎖定為 `In Review`；Teams 送達；審計紀錄更新為 `Notified`；無二次觸發。 | 實測 `LockInReview` 原生回傳更新後庫版本號，無需額外呼叫中繼資料動作。 |
| **Test 2** | `LockInReview` 強制失敗（無效 ID `99999`）且開啟 Excel 網頁分頁 | `CreateAuditAttempted` 安全跳過；`CheckAttemptedId` 輸出 `0` 並補寫 `Failed`；Outlook 發出二級人工介入警報。 | **實測邊界發現：** Office 網頁編輯分頁未關閉時會觸發 SharePoint 共用鎖定（Shared Lock）阻斷自動回滾，二級動態警報成功升級通知管理員。 |
| **Test 3** | `NotifyReviewer` 注入無效收件人 | 檔案安全切換為 `Delivery Failed`（無重試風暴）；既有審計列由 `Attempted` 原地更新為 `Failed`。 | 確認整數轉型與 `> 0` 條件可消除重複審計紀錄。 |
| **Test 4** | `UpdateAuditNotified` 強制失敗（無效 ID `99999`） | Teams 通知成功送達；**檔案維持鎖定於 `In Review` 未回滾**；Outlook 寄出附 `DeliveryId` 之補記警告。 | 驗證不歸點隔離設計能防止重複通知，同時保留人工對帳軌跡。 |

---

### 5. 控制目標對齊與明確不適用範圍

> **反過度定性聲明：** 本儲存庫僅屬技術性**參考實作原型（Reference Implementation）**，並非已獲認證之管理體系。ISO 等國際標準的認證對象為組織整體管理體系與營運流程，單純的開源範本或低代碼工作流僅能「支援特定控制目標」。

| 規範／標準 | 適用定性 | 簡要說明（詳見 [`GOVERNANCE_AND_COMPLIANCE.md`](./GOVERNANCE_AND_COMPLIANCE.md)） |
| :--- | :--- | :--- |
| **ISO/IEC 27001:2022** | 控制目標對齊參考 | 技術上支援存取隔離（A.5.15）與日誌留痕（A.8.15）；採用方仍須自設 Entra ID 條件式存取與網站權限治理。 |
| **ISO/IEC 27701 / 香港 PDPO / 歐盟 GDPR** | 設計支援／部署端適用 | 靜態展示頁零收集、零 Cookie；企業部署至生產環境時，採用方（Data User / Controller）須負責 Purview 保留期、清單防刪權限及私隱通知。 |
| **EU AI Act / ISO/IEC 42001:2023** | **明確不適用（非 AI）** | 全流程屬確定性規則狀態機，不含機器學習或推論組件；僅於日後二次開發接入 Copilot／LLM 時始須重新評估。 |
| **國家網信辦（CAC）生成式 AI／算法規定** | **明確不適用** | 不含生成式 AI 與算法推薦，亦非面向內地公眾服務；若跨國企業於內地部署涉及人員資料跨境傳輸，由採用方另行評估《個保法》合規要求。 |

---

### 6. 已知限制與免責聲明

* **SharePoint 檔案鎖定限制：** 提交人切換 `DocStatus` 前必須關閉瀏覽器或桌面版 Office 編輯視窗，否則共用鎖定將阻斷自動狀態更新與回滾。
* **審計清單不可竄改性：** 生產環境採用方須打破 `Governance_Delivery_Log` 權限繼承、限制一般用戶刪除權限，並配合 Microsoft Purview 保留原則。
* **靜態代管標頭邊界：** GitHub Pages 不支援自訂 HTTP 回應標頭（如 `frame-ancestors`、`Permissions-Policy`）；展示頁已採用嚴格 `<meta>` CSP 並移除所有外部請求，若自建內網代管應於反向代理層補齊 HTTP 標頭。
* **授權與免責：** 本專案依 [MIT License](./LICENSE) 「按現狀（AS IS）」釋出，不構成法律、合規或審計意見；採用方對任何生產環境配置與法定合規負完全責任。

---

## English

### 1. Plain-Language Overview

Sharing sensitive HR, administrative, or executive review files through Shared Drives or email attachments typically creates three operational problems:

1. **Version Ambiguity:** It is difficult to prove which exact draft leadership reviewed.
2. **Broken Automation Loops:** Mid-flight delivery failures can leave documents stuck or trigger duplicate notification storms.
3. **Licensing Overhead:** Departments often lack budget for dedicated third-party document management systems.

**How This Template Works:** Built solely on native Microsoft 365 components (**SharePoint Online, Power Automate, Microsoft Teams, Outlook**) with no additional licenses and no AI/LLM inference:

1. The submitter enters a note (`Demo-Form`) and sets `DocStatus` to `Ready for Review`.
2. The workflow freezes a metadata snapshot, locks the document to `In Review`, and records both the **pre-lock content version** and **post-lock library version** in an audit list.
3. The reviewer receives a single direct Teams link (no file duplication).
4. **Point-of-No-Return Guard:** Once the Teams alert is delivered, any subsequent audit-logging error will never roll back the document status—preventing duplicate notifications while emailing an admin with the exact `DeliveryId` for manual reconciliation.

---

### 2. Repository Structure & Sanitized Artifacts

All tenant IDs, real domains, employee emails, and internal form codes have been replaced with generic placeholders (`Demo-Form`, `user@companydemo.com`, `https://demo-tenant.sharepoint.com`):

```text
EnterpriseDemo-M365-SafeDoc-Handover/
├── index.html                                       # Bilingual interactive demo (Strict CSP, zero external calls)
├── assets/
│   ├── css/style.css                                # Local stylesheet (zero CDNs / external fonts)
│   └── js/
│       ├── i18n.js                                  # Deep-frozen bilingual dictionary & scenario dataset
│       └── app.js                                   # Deterministic client-side simulator (no innerHTML)
├── schemas/
│   ├── document-library-schema.json                 # SharePoint 5-state document library schema
│   └── governance-delivery-log-schema.json          # Delivery audit list schema
├── flows/
│   └── safedoc-handover-workflow.sanitized.json     # Sanitized v4.1 resilient Power Automate blueprint
├── GOVERNANCE_AND_COMPLIANCE.md                     # Regulatory applicability, Non-AI scope & boundaries
├── SECURITY.md                                      # Static demo security posture & hosting limits
└── LICENSE                                          # MIT License
```

---

### 3. Underlying Engineering Mechanics

* **5-State Machine & Loop Prevention:** Uses five states (`Draft`, `Ready for Review`, `In Review`, `Delivery Failed`, `Finalized`) paired with trigger condition `@equals(triggerOutputs()?['body/DocStatus/Value'], 'Ready for Review')` so automated writes to `In Review` or `Delivery Failed` never self-trigger.
* **Dual-Version Traceability:** Captures `DeliveryContentVersion` (pre-lock snapshot) alongside `LibraryVersionAfterLock` (post-lock version returned by `LockInReview`), bound to the Power Automate run ID as `DeliveryId`.
* **Idempotent Recovery:** Inside `ScopeRollback`, `int(if(equals(actions('CreateAuditAttempted')?['status'], 'Succeeded'), outputs('CreateAuditAttempted')?['body/ID'], 0))` checks whether an initial audit row exists—updating it in-place to `Failed` when present, or creating a fallback `Failed` row if the prior step was skipped.

---

### 4. Sandbox Fault-Injection Verification

Prior to sanitization, four end-to-end positive and negative scenarios were executed in an isolated sandbox tenant:

| Test | Injected Scenario | Verified Outcome | Engineering & Operational Finding |
| :--- | :--- | :--- | :--- |
| **Test 1** | Normal submission (`Ready for Review`) | Locked to `In Review`; Teams sent; Audit closed as `Notified`; no re-trigger. | Confirmed `LockInReview` natively returns incremented post-lock library version without an extra metadata call. |
| **Test 2** | Forced `LockInReview` failure (`ID=99999`) with active Excel Web tab | `CreateAuditAttempted` skipped safely; `CheckAttemptedId` returned `0` and created fallback `Failed` row; secondary alert sent. | **Operational Discovery:** Open Office Web tabs impose a SharePoint Shared Lock blocking automated rollback; secondary alert escalated to admin as designed. |
| **Test 3** | Invalid Teams recipient in `NotifyReviewer` | Rolled back to `Delivery Failed` (no retry storm); existing audit row updated in-place from `Attempted` to `Failed`. | Verified integer-cast `> 0` check eliminates duplicate audit rows. |
| **Test 4** | Forced `UpdateAuditNotified` failure (`ID=99999`) | Teams delivered; **status remained locked in `In Review`**; `Audit Warning` email dispatched with `DeliveryId`. | Confirmed Point-of-No-Return boundary prevents duplicate alerts while retaining reconciliation traceability. |

---

### 5. Control Mapping & Explicit Out-of-Scope Frameworks

> **Anti-Overclaiming Notice:** This repository is a technical **Reference Implementation**, not a certified management system. Standards such as ISO/IEC 27001 certify organizational management systems and operational processes—standalone templates only support specific control objectives.

| Framework / Statute | Applicability | Summary (see [`GOVERNANCE_AND_COMPLIANCE.md`](./GOVERNANCE_AND_COMPLIANCE.md)) |
| :--- | :--- | :--- |
| **ISO/IEC 27001:2022** | Control-Mapped Reference | Technically supports access isolation (A.5.15) and logging (A.8.15); adopters remain responsible for Entra ID Conditional Access and site governance. |
| **ISO/IEC 27701 / HK PDPO / EU GDPR** | Design Support / Adopter Scope | Static demo collects zero data and sets zero cookies. In production, the adopting Data User / Controller must configure Purview retention, list deletion restrictions, and privacy notices. |
| **EU AI Act / ISO/IEC 42001:2023** | **Explicitly Not Applicable (Non-AI)** | Strictly deterministic rule-based workflow with zero ML/AI inference; re-assessment is only required if derivative builds add Copilot or LLMs. |
| **China CAC GenAI / Algorithm Rules** | **Explicitly Not Applicable** | Contains no generative AI or algorithmic recommendation and is not a public Mainland service; cross-border PIPL obligations remain the adopter's responsibility if deployed in Mainland China. |

---

### 6. Known Operational Limits & Disclaimer

* **SharePoint File Locking:** Submitters must close browser/desktop Office editors before switching `DocStatus` to `Ready for Review`, otherwise SharePoint Shared Locks will block automated property updates and rollbacks.
* **Audit Log Immutability:** Production adopters must break permission inheritance on `Governance_Delivery_Log`, restrict delete permissions for standard users, and enforce Microsoft Purview retention policies.
* **Static Hosting Headers:** GitHub Pages does not allow custom HTTP response headers (e.g., `frame-ancestors`, `Permissions-Policy`). The demo enforces strict `<meta>` CSP with zero third-party requests; internal self-hosted deployments should add HTTP security headers at the reverse proxy layer.
* **License & Warranty:** Released under the [MIT License](./LICENSE) on an "AS IS" basis without warranty. Nothing in this repository constitutes legal, regulatory, or audit advice.
