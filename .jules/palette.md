## 2024-05-15 - ARIA Labels for Responsive Hidden Text
**Learning:** When using Tailwind classes like `hidden md:inline` to hide text on mobile devices, screen readers may lose context if the text is the only descriptive element of a button.
**Action:** Always provide a fallback `aria-label` on the container and `aria-hidden="true"` on any decorative icons within such buttons to ensure accessibility across all viewports.
