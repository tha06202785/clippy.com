## 2025-05-22 - Modernizing Feedback Patterns
**Learning:** Browser-native `alert()` calls are disruptive to the user flow and feel outdated in modern web applications. Replacing them with non-blocking, styled toast notifications significantly improves perceived quality and provides a more cohesive UX.
**Action:** Always prefer `use-toast` (or equivalent design system component) over native `alert()`. Ensure global notification providers (like `<Toaster />`) are integrated into the root layout to support this pattern across the entire app.
