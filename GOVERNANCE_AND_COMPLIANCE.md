# Governance, Regulatory Applicability & Legal Boundary Statement
# 管治、法規適用性評估與責任邊界聲明

> **Document Purpose（文件目的）：**  
> To provide auditors, CISOs, legal counsel, and technical adopters with a candid, non-overclaiming assessment of which international standards and statutory frameworks are relevant to `EnterpriseDemo-M365-SafeDoc-Handover`, which are **explicitly not applicable**, and where operational responsibilities lie.  
> 本文件旨在為審計師、資訊安全官（CISO）、法律顧問及採用方提供坦誠、不誇飾的合規評估，清晰區分本參考原型「對齊哪些控制目標」、「明確不適用哪些法規」以及「採用方應承擔的營運責任」。

---

## 1. Architecture Nature Declaration（架構性質聲明）

* **System Type:** Deterministic, rule-based low-code document workflow blueprint (SharePoint Online + Power Automate + Microsoft Teams + Outlook) accompanied by a static client-side HTML/CSS/JS demonstration page.
* **AI / Automated Decision-Making Status:** **NONE（無 AI 組件）.** No generative AI, machine learning inference, predictive scoring, or automated profiling is used in either the static demo or the M365 workflow blueprint.
* **Demo Data Status:** 100% sanitized placeholders (`Demo-Form`, `user@companydemo.com`, `https://demo-tenant.sharepoint.com`). Zero production or personal data is stored in this repository.

---

## 2. Global Regulatory & Standards Applicability Matrix（全球法規與標準適用性矩陣）

### A. Applicable as Technical Control-Mapping / Deployment-Level Considerations（具技術對齊參考或部署端適用性）

| Framework / Law | Applicability Status | Scope & Practical Alignment | Adopter Responsibility (Boundary) |
| :--- | :--- | :--- | :--- |
| **ISO/IEC 27001:2022**<br>*(Information Security)* | **Control-Mapped Reference Only**<br>（僅作控制項對齊參考，非認證） | Supports technical objectives aligned with **A.5.15** (Access Control via isolated site), **A.8.15** (Logging via dual-version `Governance_Delivery_Log`), and operational error resilience (verified via fault injection). | Certification covers organizational ISMS. Adopters must configure Entra ID Conditional Access, SharePoint site permissions, DLP, and incident response SOPs. |
| **ISO/IEC 27701 (2019 / 2025)**<br>*(Privacy Information Management)* | **Privacy-by-Design Reference**<br>（私隱設計參考） | Static demo collects zero personal data. Production workflow restricts logged metadata strictly to operational fields (`SubmittedBy`, filename, version, timestamp). | Adopter acts as PII Controller/Processor and must incorporate the workflow into its PIMS, RoPA, and data subject rights procedures. |
| **Hong Kong PDPO (Cap. 486)**<br>*(《個人資料（私隱）條例》)* | **Static Demo: N/A**<br>**Production M365: Applicable to Adopter** | Aligns with **DPP1** (purpose-limited minimal fields), **DPP2** (version accuracy), **DPP3** (controlled review use), and **DPP4** (site-level security & link-only handover avoiding email attachment sprawl). | Adopter is the **Data User（資料使用者）** and must define retention periods (DPP2(2)) via Microsoft Purview and issue internal Personal Information Collection Statements (PICS) where required. |
| **EU / UK GDPR** | **Static Demo: N/A**<br>**Production M365: Applicable if EU/UK staff/data involved** | Supports **Art. 5(1)(c)** (data minimisation), **Art. 5(1)(f)** (integrity & confidentiality), and **Art. 25** (Data Protection by Design and by Default). | Adopter is the **Data Controller** responsible for lawful basis (Art. 6), DPIA (if processing special category HR/board documents), Microsoft DPA/SCCs, and retention schedules. |

### B. Explicitly Not Applicable — Out of Scope（明確不適用 — 避免過度定性）

| Framework / Law | Applicability Status | Objective Rationale（不適用之客觀理據） | Re-Assessment Trigger（重新評估觸發條件） |
| :--- | :--- | :--- | :--- |
| **EU AI Act**<br>*(Regulation (EU) 2024/1689)* | **Not Applicable**<br>（明確不適用） | The workflow executes strictly deterministic boolean/state expressions (`if`, `equals`, `int`) triggered by explicit human clicks. It does not perform machine-based inference and falls outside the **Art. 3(1)** definition of an "AI system". | Mandatory re-assessment if an adopter integrates Microsoft 365 Copilot, Azure OpenAI, or automated document classification/scoring into the flow. |
| **ISO/IEC 42001:2023**<br>*(AI Management System)* | **Not Applicable**<br>（明確不適用） | ISO/IEC 42001 governs organizational AI Management Systems (AIMS). Claiming alignment for a non-AI SharePoint state machine would constitute misleading compliance overclaiming. | Relevant only if derivative deployments introduce AI-assisted summarization, triage, or decision support. |
| **China CAC Regulations**<br>*(國家網信辦《生成式人工智能服務管理暫行辦法》／《算法推薦管理規定》)* | **Not Applicable**<br>（明確不適用） | Contains no generative AI model, no algorithmic content recommendation, and does not provide public-facing internet information services in Mainland China. | If an adopting enterprise deploys M365 across Mainland China and overseas entities processing Mainland personal data, the adopter must independently assess **PIPL（《個人信息保護法》）** and **DSL（《數據安全法》）** cross-border transfer mechanisms. |

---

## 3. Known Technical & Operational Boundaries（已知技術與運維邊界）

1. **SharePoint Shared File Lock:** As empirically observed in Sandbox Test 2, if a submitter keeps an Office document open in a browser/desktop editor when changing `DocStatus` to `Ready for Review`, SharePoint enforces a write lock that blocks automated status updates/rollbacks. Operational SOPs must instruct users to close editors prior to handover, supported by the secondary escalation email alert.
2. **Audit Log Immutability:** Standard SharePoint Lists permit site owners/members with Edit rights to modify or delete items. Production adopters **must** break inheritance on `Governance_Delivery_Log`, restrict standard users to Read/No-Delete, and apply Microsoft Purview retention labels/locks.
3. **Static Hosting Header Boundary:** The interactive demo hosted on GitHub Pages enforces strict client-side CSP via `<meta>` tags, but static GitHub Pages does not support custom HTTP response headers (such as `frame-ancestors` or custom HSTS policies).

---

## 4. Legal & Liability Disclaimer（法律與免責聲明）

* **No Legal or Audit Advice:** Nothing in this repository constitutes legal advice, regulatory certification, or a guarantee of statutory compliance in any jurisdiction.
* **No Warranty ("AS IS"):** All blueprints, JSON schemas, workflow definitions, and front-end demonstration code are provided under the **MIT License** on an "AS IS" basis without express or implied warranties.
* **Adopter Sole Responsibility:** Any organization adapting these templates for production use assumes sole responsibility for security testing, tenant configuration, access governance, statutory filings, and ongoing compliance monitoring.
