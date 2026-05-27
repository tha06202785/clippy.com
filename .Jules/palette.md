## 2025-05-14 - [Mobile Menu Accessibility]
**Learning:** Standard icon-only toggles for mobile menus often lack the necessary ARIA attributes (`aria-label`, `aria-expanded`, `aria-controls`) and explicit IDs for the menu container, making them inaccessible to screen readers and difficult to verify in automated tests.
**Action:** Always include `aria-label`, `aria-expanded`, and `aria-controls` on menu toggles, and ensure the target menu has a matching `id`. This follows WAI-ARIA design patterns for disclosure widgets.
