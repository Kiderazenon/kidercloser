## 2024-05-31 - Missing SRI Hashes on Third-Party Scripts
**Vulnerability:** External CDN scripts/styles (Tailwind CSS, FontAwesome) lacked version pinning and SRI hashes.
**Learning:** Third-party scripts must be secured to prevent malicious code execution if the CDN is compromised (supply-chain attack). The Tailwind standalone CDN script is notoriously difficult to pin with an SRI hash because it lacks the necessary CORS headers (as noted in our memory constraints), so version pinning is the best we can do for it.
**Prevention:** Pin all CDN resources to specific versions. Where supported (e.g., cdnjs for FontAwesome), enforce Subresource Integrity with `integrity` and `crossorigin="anonymous"`.
