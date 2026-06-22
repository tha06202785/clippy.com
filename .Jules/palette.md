## 2025-05-22 - AI Feedback Pattern
**Learning:** For asynchronous AI-driven actions (like listing generation), browser alerts are intrusive. Using Shadcn's `use-toast` with distinct success and error states provides a polished, non-blocking feedback loop that aligns with the project's design system.
**Action:** Always replace browser `alert()` with `useToast()` for any async operation feedback to maintain a professional UX.
