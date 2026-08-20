## 2024-08-20 - Ensure screen reader accessibility for conditionally hidden responsive text
**Learning:** When text inside a button is hidden on mobile viewports using responsive utility classes (like `hidden md:inline`), screen readers will not announce the button's purpose on smaller devices if the remaining visible content is just an icon.
**Action:** Always provide a fallback `aria-label` on the container element (the button) and apply `aria-hidden="true"` on the decorative icon to ensure the button is accessible across all viewport sizes.
