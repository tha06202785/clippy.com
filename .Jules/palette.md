## 2025-05-15 - [Mobile Menu Accessibility & Animation]
**Learning:** Mobile navigation toggles often lack ARIA attributes (aria-expanded, aria-controls) and the menus themselves lack semantic IDs and entrance animations, which degrades the experience for both screen reader users and sighted users.
**Action:** Always include ARIA attributes on mobile menu buttons and use `tailwindcss-animate` for smooth state transitions.
