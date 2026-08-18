## 2025-05-15 - ARIA Labels on Responsive Elements
**Learning:** Elements using responsive visibility classes (like `hidden md:inline` to hide text on mobile) become completely inaccessible to screen readers on smaller viewports unless the container is given an explicit `aria-label`.
**Action:** Always verify that responsive components have a fallback `aria-label` on their wrapper container and `aria-hidden="true"` on non-text elements (like icons) to ensure a consistent accessibility tree across all device sizes.
