## 2026-06-19 - Navbar Mobile Accessibility & Animation
**Learning:** Mobile navigation toggles often lack the necessary ARIA attributes (`aria-expanded`, `aria-controls`) to inform screen reader users of the menu's state. Adding these, along with a subtle entrance animation, significantly improves both accessibility and perceived quality.
**Action:** Always check mobile menu toggles for `aria-expanded` and `aria-controls`, and use `tailwindcss-animate` for smooth state transitions.
