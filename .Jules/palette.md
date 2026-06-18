## 2025-05-14 - AI Feedback Loop & Accessibility
**Learning:** In AI-driven interfaces, providing non-intrusive feedback (toasts) instead of blocking alerts significantly improves the "magic" feel. Additionally, icon-only buttons like mobile menus often lack the necessary ARIA attributes in initial scaffolding.
**Action:** Always prefer `toast()` for async AI states and ensure `aria-label`/`aria-expanded` are present on all toggleable icon buttons.
