## 2025-05-14 - [Mobile Menu Accessibility]
**Learning:** Mobile menu toggles often lack proper ARIA attributes, making them inaccessible to screen readers. Specifically, they need `aria-label`, `aria-expanded`, and `aria-controls` to communicate state and relationship to the menu container.
**Action:** Always ensure mobile menu buttons have these three attributes and that the menu container has a matching `id`. Use `tailwindcss-animate` for entry animations to improve the feel of the transition.
