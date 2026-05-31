# Palette's Journal - Critical UX & Accessibility Learnings

This journal tracks critical UX and accessibility insights discovered during the development of NestAI.

## 2025-05-15 - Improving Mobile Navigation Accessibility
**Learning:** Mobile menus often lack proper ARIA attributes, making them inaccessible to screen reader users who need to know if a menu is expanded and what it controls.
**Action:** Always include `aria-expanded`, `aria-controls`, and `aria-label` on mobile menu toggles, and ensure the menu container has a matching `id`.
