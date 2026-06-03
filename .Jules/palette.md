## 2025-05-15 - Mobile Menu Accessibility and Motion
**Learning:** Mobile menu toggles often lack proper ARIA attributes (`aria-expanded`, `aria-controls`), making them difficult for screen reader users to navigate. Additionally, abrupt state changes can be jarring; using subtle animations improves perceived quality.
**Action:** Always include ARIA-expanded/controls on toggles and use `animate-in fade-in slide-in-from-top-X` for mobile overlays to provide clear visual and semantic cues.
