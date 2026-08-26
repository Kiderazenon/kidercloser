# Palette UX Journal

## 2024-05-24 - Interactive Component Accessibility
**Learning:** For floating, fixed-position components like floating CTAs that rely on responsive hidden text (`hidden md:inline`), relying strictly on visual styling can break screen reader access on mobile.
**Action:** Always provide explicit ARIA labels on parent containers of such interactive responsive elements and use `aria-hidden="true"` on their purely decorative child icons.
