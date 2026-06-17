## 2025-06-17 - Modernizing AI Feedback with Toasts
**Learning:** Replacing blocking browser-native `alert()` calls with non-intrusive toasts improves user flow, especially for asynchronous AI-driven actions. Providing a success toast upon completion of an async process (like AI generation) is a critical "delight" factor that confirms the action's success without interrupting the user.
**Action:** Always prefer `use-toast` over `alert()` for validation and process feedback in modern React applications.
