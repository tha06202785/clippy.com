## 2024-06-27 - Standardized AI Feedback & Mobile Accessibility
**Learning:** AI-driven features benefit from context-specific loading states (e.g., 'Working Magic...') to manage user expectations and add brand personality. Additionally, mobile menu toggles require explicit ARIA attributes (label, expanded, controls) and smooth entry animations (e.g., slide-in-from-top) to feel polished and accessible.
**Action:** Always implement `aria-label`, `aria-expanded`, and `aria-controls` for mobile toggles. Use Shadcn Toast for AI completion feedback instead of generic alerts.
