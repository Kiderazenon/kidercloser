## 2024-05-18 - Added Subresource Integrity (SRI) Hash for Third-Party CDN

**Vulnerability:** Third-party CDN scripts and stylesheets (like FontAwesome loaded via cdnjs) were included without Subresource Integrity (SRI) hashes and `crossorigin` attributes.
**Learning:** If a CDN is compromised, attackers could replace the legitimate file with a malicious one. Without SRI, the browser will execute or apply the manipulated file, leading to potential Cross-Site Scripting (XSS) or defacement.
**Prevention:** Always generate and include the `integrity` attribute (with a SHA hash) and `crossorigin="anonymous"` for all scripts and stylesheets loaded from external CDNs, whenever the CDN supports it.
