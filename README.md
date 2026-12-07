# EnterpriseDemo-SafeDoc-Handover

**M365 文件安全交接與留痕範本 | M365 Safe Document Handover Reference**

[繁體中文](#繁體中文) · [English](#english) · [互動模擬器 (Live Demo)](https://jackylawck.github.io/EnterpriseDemo-SafeDoc-Handover/) · [合規與邊界聲明](./GOVERNANCE_AND_COMPLIANCE.md) · [資安政策](./SECURITY.md)

---

## 繁體中文

### 1. 專案背景與核心價值

在企業日常運作中，跨部門或向管理層提交重要文件審批時，若依賴共用資料夾（Shared Drive）或電郵附件傳遞，往往會衍生三個治理風險：

1. **版本難以對帳：** 事後難以舉證審閱人當時檢視的究竟是哪一個修訂版本。
2. **流程異常造成混亂：** 自動化通知中途出錯時，檔案狀態容易卡死，或因重試機制而重複發送通知。
3. **系統建置門檻：** 一般部門未必具備預算採購額外的第三方文件管理（DMS）或合規系統。

**解決方案：** 本專案為一套零額外授權、純規則驅動（非 AI）的 Microsoft 365 參考實作原型（Reference Implementation），僅運用現有的 **SharePoint Online、Power Automate、Microsoft Teams 與 Outlook**，建立受控的文件交接閉環：

* **狀態鎖定防改寫：** 提交審閱後自動鎖定檔案狀態，避免審批期間被意外修改或重複觸發流程。
* **雙版本同步留痕：** 每次交接均於審計清單記錄「鎖定前內容版本」與「鎖定後庫版本」，並綁定唯一識別碼（`DeliveryId`）。
* **單一連結分發：** 透過 Teams 發送唯一直達連結，避免附件在電郵之間多次複製流轉。
* **不歸點防重機制（Point of No Return）：** 通知一旦成功送達審閱人，即使後續審計日誌更新失敗，系統亦不會回滾檔案狀態，從而避免重複發送通知，改為發出警告電郵供管理員憑 `DeliveryId` 人工補記。

---

### 2. 運作流程

1. **提交送審：** 提交人填寫交接摘要（`Demo-Form`），將 SharePoint 文件庫中的 `DocStatus` 切換為 `Ready for Review`。
2. **凍結快照與鎖定：** Power Automate 擷取檔案中繼資料快照，將狀態更新為 `In Review`，並寫入初始 `Attempted` 審計紀錄。
3. **發送審閱通知：** 系統透過 Teams 向指定審閱人發送包含摘要與連結的通知卡片。
4. **審計閉環或異常收斂：**
   * 若通知成功，審計紀錄更新為 `Notified`；若此時更新日誌失敗，則觸發 `Audit Warning` 提醒管理員對帳。
   * 若通知前發生異常，流程自動進入 `ScopeRollback` 容錯容器，將檔案狀態安全切換至 `Delivery Failed` 並通知管理員排錯。

---

### 3. 專案目錄與脫敏藍圖

本儲存庫為脫敏示範（Enterprise Demo），所有真實公司網域、Tenant ID、員工電郵及內部表單編號均已移除，並替換為通用佔位符（`Demo-Form`、`user@companydemo.com`、`https://demo-tenant.sharepoint.com`）：

```text
EnterpriseDemo-SafeDoc-Handover/
├── index.html                                       # 雙語互動展示頁（嚴格 CSP、零外部連線）
├── assets/
│   ├── css/style.css                                # 獨立樣式表（零外部 CDN 或字體依賴）
│   └── js/
│       ├── i18n.js                                  # 雙語字典與沙盒實測資料（深層凍結唯讀）
│       └── app.js                                   # 前端互動與狀態渲染邏輯（無 innerHTML）
├── schemas/
│   ├── document-library-schema.json                 # SharePoint 五態文件庫欄位結構定義
│   └── governance-delivery-log-schema.json          # 交付審計清單欄位結構定義
├── flows/
│   └── safedoc-handover-workflow.sanitized.json     # v4.1 容錯工作流脫敏邏輯藍圖
├── GOVERNANCE_AND_COMPLIANCE.md                     # 法規適用性評估、非 AI 聲明與責任邊界
├── SECURITY.md                                      # 展示頁資安配置與代管平台邊界說明
└── LICENSE                                          # MIT 開源授權條款
```

---

### 4. 核心工程設計

* **五態狀態機與防自觸發：** 採用 `Draft`、`Ready for Review`、`In Review`、`Delivery Failed`、`Finalized` 五種狀態，並於觸發層設定條件 `@equals(triggerOutputs()?['body/DocStatus/Value'], 'Ready for Review')`，確保工作流更新狀態為 `In Review` 或 `Delivery Failed` 時不會引發無限循環。
* **雙版本對照快照：** 同一筆 `Governance_Delivery_Log` 紀錄同時保存 `DeliveryContentVersion`（觸發時版本）與 `LibraryVersionAfterLock`（`LockInReview` 執行後回傳版本），為內部審計提供清晰的版本演進軌跡。
* **冪等式異常收斂：** `ScopeRollback` 透過表達式 `int(if(equals(actions('CreateAuditAttempted')?['status'], 'Succeeded'), outputs('CreateAuditAttempted')?['body/ID'], 0))` 判斷初始審計列是否已建立——已建立則原地更新為 `Failed`（避免產生重複紀錄），若前序動作已被跳過（Skipped）則由備援分支補寫 `Failed`。

---

### 5. 沙盒實測與故障注入紀錄

在進行資料脫敏前，本原型已於獨立沙盒租戶完成正向交付及三項刻意故障注入（Fault Injection）端到端測試：

| 測試項目 | 測試情境 | 實測結果 | 工程與運維觀察 |
| :--- | :--- | :--- | :--- |
| **Test 1** | 標準提交（`Ready for Review`） | 狀態鎖定為 `In Review`；Teams 成功送達；審計紀錄更新為 `Notified`；無二次觸發。 | `LockInReview` 原生回傳更新後庫版本號，無需額外讀取中繼資料。 |
| **Test 2** | `LockInReview` 強制失敗（無效 ID `99999`）且開啟 Excel 網頁分頁 | `CreateAuditAttempted` 安全跳過；`CheckAttemptedId` 輸出 `0` 並補寫 `Failed`；Outlook 發出二級人工介入警報。 | **實測邊界發現：** Office 網頁編輯分頁未關閉時會觸發 SharePoint 共用鎖定（Shared Lock）阻斷自動回滾，二級動態警報成功升級通知管理員。 |
| **Test 3** | `NotifyReviewer` 注入無效收件人 | 檔案安全切換為 `Delivery Failed`（無重試風暴）；既有審計列由 `Attempted` 原地更新為 `Failed`。 | 整數轉型與 `> 0` 條件判斷有效避免重複寫入審計列。 |
| **Test 4** | `UpdateAuditNotified` 強制失敗（無效 ID `99999`） | Teams 通知成功送達；**檔案維持鎖定於 `In Review` 未回滾**；Outlook 寄出附 `DeliveryId` 之補記警告。 | 驗證不歸點隔離設計能防止重複通知，同時保留人工對帳軌跡。 |

---

### 6. 合規對齊與適用範圍聲明

> **定性邊界聲明：** 本儲存庫為技術性**參考實作原型（Reference Implementation）**，並非已獲認證之管理體系。ISO 等國際標準的認證對象為組織整體管理體系與營運流程，開源範本或低代碼工作流僅支援特定控制目標的技術落地。

| 規範／標準 | 適用定性 | 說明（詳見 [`GOVERNANCE_AND_COMPLIANCE.md`](./GOVERNANCE_AND_COMPLIANCE.md)） |
| :--- | :--- | :--- |
| **ISO/IEC 27001:2022** | 控制目標對齊參考 | 技術架構支援存取隔離（A.5.15）與日誌留痕（A.8.15）；採用方仍須自設 Entra ID 條件式存取與網站權限治理。 |
| **ISO/IEC 27701 / 香港 PDPO / 歐盟 GDPR** | 設計支援／部署端適用 | 靜態展示頁零收集、零 Cookie；企業部署至生產環境時，採用方（Data User / Controller）須負責 Purview 保留期、清單防刪權限及私隱通知。 |
| **EU AI Act / ISO/IEC 42001:2023** | **明確不適用（非 AI）** | 全流程屬確定性規則狀態機，不含機器學習或推論組件；僅於日後二次開發接入 Copilot 或 LLM 時始須重新評估。 |
| **國家網信辦（CAC）生成式 AI／算法規定** | **明確不適用** | 不含生成式 AI 與算法推薦，亦非面向內地公眾服務；若跨國企業於內地部署涉及人員資料跨境傳輸，由採用方另行評估《個保法》合規要求。 |

---

### 7. 已知限制與免責聲明

* **SharePoint 檔案鎖定限制：** 提交人切換 `DocStatus` 前必須關閉瀏覽器或桌面版 Office 編輯視窗，否則共用鎖定將阻斷自動狀態更新與回滾。
* **審計清單不可竄改性：** 生產環境採用方須打破 `Governance_Delivery_Log` 權限繼承、限制一般用戶刪除權限，並配合 Microsoft Purview 保留原則。
* **靜態代管標頭邊界：** GitHub Pages 不支援自訂 HTTP 回應標頭（如 `frame-ancestors`、`Permissions-Policy`）；展示頁已採用嚴格 `<meta>` CSP 並移除所有外部請求，若自建內網代管應於反向代理層補齊 HTTP 標頭。
* **授權與免責：** 本專案依 [MIT License](./LICENSE) 「按現狀（AS IS）」釋出，不構成法律、合規或審計意見；採用方對任何生產環境配置與法定合規負完全責任。

---

## English

### 1. Overview & Value Proposition

Sharing sensitive HR, administrative, or executive review documents via Shared Drives or email attachments typically introduces three governance risks:

1. **Version Ambiguity:** It is difficult to verify which exact revision a reviewer inspected.
2. **Fragile Error Handling:** Mid-flight automation errors can leave documents stuck or trigger duplicate notification storms.
3. **Licensing Overhead:** Departments often lack budget for dedicated third-party document management systems.

**The Approach:** Built solely on native Microsoft 365 services (**SharePoint Online, Power Automate, Microsoft Teams, Outlook**) with no additional licenses and no AI/LLM components, this reference implementation enforces a deterministic handover lifecycle:

* **State Locking:** Automatically locks document status upon submission to prevent mid-review edits or self-trigger loops.
* **Dual-Version Audit Trail:** Logs both the pre-lock content version and post-lock library version in an audit list under a unique `DeliveryId`.
* **Single-Link Distribution:** Delivers a single direct link via Teams rather than duplicating file attachments.
* **Point-of-No-Return Guard:** Once the Teams alert is delivered, any subsequent audit-logging error will not roll back the document status—avoiding duplicate notifications while emailing an admin with the `DeliveryId` for manual reconciliation.

---

### 2. How It Works

1. **Submission:** The submitter enters a handover note (`Demo-Form`) and sets `DocStatus` to `Ready for Review`.
2. **Snapshot & Lock:** Power Automate captures a metadata snapshot, transitions `DocStatus` to `In Review`, and logs an initial `Attempted` entry.
3. **Reviewer Notification:** A Teams message with the handover summary and direct file link is dispatched to the designated reviewer.
4. **Closure or Safe Recovery:**
   * If notification succeeds, the audit row updates to `Notified` (or triggers an `Audit Warning` email if late log closure fails).
   * If a pre-notification step fails, `ScopeRollback` shifts the document status to `Delivery Failed` and alerts an administrator.

---

### 3. Repository Structure & Sanitized Artifacts

All tenant IDs, real domains, employee emails, and internal form codes have been sanitized to generic placeholders (`Demo-Form`, `user@companydemo.com`, `https://demo-tenant.sharepoint.com`):

```text
EnterpriseDemo-SafeDoc-Handover/
├── index.html                                       # Bilingual interactive demo (Strict CSP, zero external calls)
├── assets/
│   ├── css/style.css                                # Local stylesheet (zero CDNs or external fonts)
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

### 4. Core Engineering Design

* **5-State Machine & Loop Prevention:** Uses `Draft`, `Ready for Review`, `In Review`, `Delivery Failed`, and `Finalized` paired with trigger condition `@equals(triggerOutputs()?['body/DocStatus/Value'], 'Ready for Review')` so automated writes to `In Review` or `Delivery Failed` do not re-trigger the workflow.
* **Dual-Version Traceability:** Records `DeliveryContentVersion` (pre-lock snapshot) alongside `LibraryVersionAfterLock` (post-lock version returned by `LockInReview`) in a single `Governance_Delivery_Log` item.
* **Idempotent Recovery:** Inside `ScopeRollback`, `int(if(equals(actions('CreateAuditAttempted')?['status'], 'Succeeded'), outputs('CreateAuditAttempted')?['body/ID'], 0))` checks whether an initial audit row exists—updating it in-place to `Failed` when present, or creating a fallback `Failed` row if the prior step was skipped.

---

### 5. Sandbox Verification & Fault Injection

Prior to sanitization, four end-to-end positive and negative scenarios were executed in an isolated sandbox tenant:

| Test | Scenario | Verified Outcome | Engineering & Operational Finding |
| :--- | :--- | :--- | :--- |
| **Test 1** | Normal submission (`Ready for Review`) | Locked to `In Review`; Teams sent; Audit closed as `Notified`; no re-trigger. | `LockInReview` natively returns the incremented post-lock library version without an extra metadata call. |
| **Test 2** | Forced `LockInReview` failure (`ID=99999`) with active Excel Web tab | `CreateAuditAttempted` skipped safely; `CheckAttemptedId` returned `0` and created fallback `Failed` row; secondary alert sent. | **Operational Discovery:** Open Office Web tabs impose a SharePoint Shared Lock blocking automated rollback; secondary alert escalated to admin as designed. |
| **Test 3** | Invalid Teams recipient in `NotifyReviewer` | Rolled back to `Delivery Failed` (no retry storm); existing audit row updated in-place from `Attempted` to `Failed`. | Integer-cast `> 0` check prevented duplicate audit rows. |
| **Test 4** | Forced `UpdateAuditNotified` failure (`ID=99999`) | Teams delivered; **status remained locked in `In Review`**; `Audit Warning` email dispatched with `DeliveryId`. | Confirmed Point-of-No-Return boundary prevents duplicate alerts while preserving reconciliation traceability. |

---

### 6. Compliance Alignment & Scope Boundaries

> **Scope Statement:** This repository is a technical **Reference Implementation**, not a certified management system. Standards such as ISO/IEC 27001 certify organizational management systems and operational processes—standalone templates only support specific control objectives.

| Framework / Statute | Applicability | Summary (see [`GOVERNANCE_AND_COMPLIANCE.md`](./GOVERNANCE_AND_COMPLIANCE.md)) |
| :--- | :--- | :--- |
| **ISO/IEC 27001:2022** | Control-Mapped Reference | Technically supports access isolation (A.5.15) and logging (A.8.15); adopters remain responsible for Entra ID Conditional Access and site governance. |
| **ISO/IEC 27701 / HK PDPO / EU GDPR** | Design Support / Adopter Scope | Static demo collects zero data and sets zero cookies. In production, the adopting Data User / Controller must configure Purview retention, list deletion restrictions, and privacy notices. |
| **EU AI Act / ISO/IEC 42001:2023** | **Explicitly Not Applicable (Non-AI)** | Strictly deterministic rule-based workflow with zero ML/AI inference; re-assessment is only required if derivative builds add Copilot or LLMs. |
| **China CAC GenAI / Algorithm Rules** | **Explicitly Not Applicable** | Contains no generative AI or algorithmic recommendation and is not a public Mainland service; cross-border PIPL obligations remain the adopter's responsibility if deployed in Mainland China. |

---

### 7. Known Operational Limits & Disclaimer

* **SharePoint File Locking:** Submitters must close browser/desktop Office editors before switching `DocStatus` to `Ready for Review`, otherwise SharePoint Shared Locks will block automated property updates and rollbacks.
* **Audit Log Immutability:** Production adopters must break permission inheritance on `Governance_Delivery_Log`, restrict delete permissions for standard users, and enforce Microsoft Purview retention policies.
* **Static Hosting Headers:** GitHub Pages does not allow custom HTTP response headers (e.g., `frame-ancestors`, `Permissions-Policy`). The demo enforces strict `<meta>` CSP with zero third-party requests; internal self-hosted deployments should add HTTP security headers at the reverse proxy layer.
* **License & Warranty:** Released under the [MIT License](./LICENSE) on an "AS IS" basis without warranty. Nothing in this repository constitutes legal, regulatory, or audit advice.
