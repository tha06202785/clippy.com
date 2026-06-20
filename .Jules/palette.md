## 2025-05-14 - Standardizing Feedback with Toasts
**Learning:** The application was using native browser `alert()` calls for critical feedback in AI-driven components, which disrupts the user flow and lacks the visual polish of the existing design system.
**Action:** Always prefer the `use-toast` hook (integrated with Shadcn Toast) over native `alert()` to provide non-intrusive, styled, and accessible notifications. Ensure `<Toaster />` is present in the `RootLayout`.
