## 2025-05-15 - [Mobile Menu Accessibility & Animation]
**Learning:** Standard mobile menu toggles often lack critical ARIA attributes (`aria-expanded`, `aria-controls`) and semantic links (`id`), making them inaccessible to screen readers. Adding subtle entry animations with `tailwindcss-animate` provides a much more polished feel for very little code.
**Action:** Always ensure mobile menu buttons have `aria-label`, `aria-expanded`, and `aria-controls` matching the menu's `id`. Use `animate-in slide-in-from-top-X fade-in` for polished transitions.
