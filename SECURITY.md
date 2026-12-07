# Security Policy | 資訊安全政策

## 1. Static Demo Security Posture（展示頁資安防護）

The interactive GitHub Pages demonstration (`index.html`, `styles.css`, `app.js`) follows a defense-in-depth static architecture:

* **Strict Content Security Policy (CSP):** `default-src 'none'; style-src 'self'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'none';`
* **Zero External Dependencies:** No third-party CDNs, external web fonts, analytics scripts, or tracking pixels.
* **Zero Data Retention:** 100% client-side deterministic execution; zero cookies, zero `localStorage` persistence, and zero network requests.
* **DOM XSS Hardening:** All dynamic UI updates strictly use `textContent` and explicit DOM node creation (`document.createElement`); `innerHTML` is never used.

## 2. Sanitization Guarantee（資料脫敏承諾）

All files in this repository have been reviewed to ensure zero inclusion of:
* Real corporate tenant IDs, SharePoint URLs, or internal administrative form numbers;
* Real employee names, email addresses, or OAuth connection tokens;
* Proprietary business documents or production audit logs.

## 3. Known Hosting Limitations（已知代管平台邊界）

GitHub Pages does not allow repository maintainers to configure custom HTTP response headers (e.g., `Content-Security-Policy: frame-ancestors 'none'`, `X-Content-Type-Options`, or custom `Strict-Transport-Security`). Organizations self-hosting this demonstration internally should enforce those headers at their reverse proxy or CDN layer.

## 4. Reporting a Vulnerability（漏洞回報方式）

If you discover a security weakness in the static demo code or sanitized workflow logic, please open a **GitHub Security Advisory** or contact the repository maintainer via GitHub Issues without posting exploit payloads targeting third-party systems.
