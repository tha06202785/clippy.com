## 2024-06-16 - Accessible Mobile Navigation
**Learning:** Mobile menu toggles frequently lack ARIA attributes (aria-expanded, aria-controls, aria-label) in quick-start templates, making them inaccessible to screen reader users.
**Action:** Always verify that icon-only toggles have descriptive aria-labels and that their state (expanded/collapsed) is programmatically exposed.
