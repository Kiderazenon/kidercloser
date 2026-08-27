## 2024-08-27 - Mobile Hidden Text Fallback ARIA Labels
**Learning:** When using responsive utility classes (like `hidden md:inline`) to hide text on mobile, a fallback `aria-label` is needed on the container and `aria-hidden="true"` on the icon to ensure screen reader accessibility across all viewports.
**Action:** Always explicitly provide a fallback `aria-label` on the container and `aria-hidden="true"` on the icon when text is conditionally hidden via CSS.
