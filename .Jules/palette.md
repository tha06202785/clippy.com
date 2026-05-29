## 2026-05-29 - [Mobile Menu Accessibility Pattern]
**Learning:** Mobile menu toggles often lack proper ARIA attributes, making them inaccessible to screen readers. Specifically, `aria-expanded` and `aria-controls` are essential for communicating the state and relationship of the menu to the trigger.
**Action:** Always implement `aria-label`, `aria-expanded`, and `aria-controls` on mobile menu buttons. Ensure the menu container has a matching `id` and uses smooth transitions like `animate-in slide-in-from-top-5` to provide visual feedback for state changes.
