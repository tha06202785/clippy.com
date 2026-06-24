## 2025-05-14 - Replace alerts with toasts
**Learning:** Browser alerts are intrusive and halt user flow; replacing them with toasts in async AI actions significantly improves perceived responsiveness and delight.
**Action:** Use the global `Toaster` component and `useToast` hook for all async feedback, especially for AI-driven features.

## 2025-05-14 - Robust component props
**Learning:** Components receiving data from AI or external APIs should always use default props and optional chaining to prevent runtime crashes when data is null or undefined.
**Action:** Always use `tags = []` and `tags?.map` pattern for list components.
