## 2026-06-04 - Accessible Mobile Menu Pattern
**Learning:** Mobile menu toggles were missing ARIA attributes (aria-expanded, aria-controls), and the menu container lacked a matching ID, making them inaccessible to screen readers.
**Action:** Always ensure mobile toggles have `aria-label`, `aria-expanded`, and `aria-controls`, and the menu container has a matching `id`. Use `tailwindcss-animate` for smooth state transitions.
