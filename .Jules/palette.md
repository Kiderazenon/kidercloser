## 2026-08-14 - Interactive Elements Accessibility
**Learning:** Found multiple interactive elements lacking basic accessibility features, specifically an email input without a descriptive label, and icon-only buttons (close modal, mobile CTA) without ARIA labels or visual focus states.
**Action:** Always ensure `aria-label` and `focus-visible` utility classes (e.g., `focus-visible:ring-2`) are applied to icon-only buttons and form inputs lacking explicit `<label>` elements, while ensuring screen readers ignore purely decorative icons via `aria-hidden="true"`.
