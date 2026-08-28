## 2024-05-24 - Accessibility for Mobile Hidden Text
**Learning:** When using responsive utility classes (like `hidden md:inline`) to hide text on mobile within a button (like a floating CTA), the button can become a meaningless icon-only element to screen readers on those viewports.
**Action:** Explicitly provide a fallback `aria-label` on the button container and add `aria-hidden="true"` on the icon to ensure screen reader accessibility across all viewports.
