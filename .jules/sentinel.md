## 2026-08-22 - Securing External CDNs
**Vulnerability:** External CDNs (Tailwind CSS, FontAwesome) were loaded without version pinning or Subresource Integrity (SRI).
**Learning:** Using 'latest' or unversioned CDNs can lead to unexpected breakages or supply chain attacks if the CDN is compromised.
**Prevention:** Always pin external dependencies to a specific version and use SRI hashes with crossorigin="anonymous" where supported.
