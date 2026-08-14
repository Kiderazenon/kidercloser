## 2026-08-14 - Unpinned and Unverified External CDNs
**Vulnerability:** External CDNs (Tailwind CSS, Font Awesome) were included via unpinned URLs without Subresource Integrity (SRI) hashes or secure CORS configurations.
**Learning:** This exposes the application to supply-chain attacks if the CDN is compromised, allowing arbitrary script execution or styling manipulation.
**Prevention:** Always pin external resources to a specific version, include their corresponding SRI hash (`integrity` attribute), and set `crossorigin="anonymous"` and `referrerpolicy="no-referrer"`.
