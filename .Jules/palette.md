## 2026-05-26 - Mobile Menu Accessibility & Animation
**Learning:** Mobile menu toggles frequently lack the necessary ARIA attributes for screen readers to understand the state change. Adding `aria-expanded` and `aria-controls` ensures users know when the menu is open and what element it controls. Additionally, using Tailwind's `animate-in` classes provides a more polished feel during state transitions.
**Action:** Always include `aria-label`, `aria-expanded`, and `aria-controls` on mobile menu buttons. Use `animate-in slide-in-from-top-X` for entry animations.
