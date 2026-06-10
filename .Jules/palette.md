# Palette's UX Journal

This journal tracks critical UX and accessibility learnings discovered during development.

## 2026-06-10 - Mobile Navigation Accessibility
**Learning:** Icon-only toggles like mobile menus frequently miss critical ARIA attributes (`aria-expanded`, `aria-controls`), making them difficult for screen reader users to understand the state of the UI.
**Action:** Always pair mobile menu toggles with `aria-expanded` tied to the state and `aria-controls` pointing to the menu container ID. Add subtle entrance animations to provide visual feedback for the state transition.
