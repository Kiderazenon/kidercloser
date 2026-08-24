## 2024-05-18 - CDN Supply Chain Protection
**Vulnerability:** External CDN resources (FontAwesome) lacked Subresource Integrity (SRI) hashes and crossorigin attributes.
**Learning:** Without SRI, a compromised CDN could serve malicious CSS or scripts that would execute in the context of our application without detection, leading to potential XSS or data exfiltration.
**Prevention:** Always generate and apply SRI hashes (`integrity="sha512-..."`) and set `crossorigin="anonymous"` when loading resources from third-party CDNs to ensure only the exact expected file is executed.
