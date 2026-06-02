## 2024-05-22 - [Navbar Mobile Accessibility & Animations]
**Learning:** Adding ARIA attributes to mobile menu toggles is often overlooked but critical for screen readers to understand UI state. Combining this with Tailwind's animate-in classes provides both accessibility and a polished feel with minimal code.
**Action:** Always include aria-expanded and aria-controls when implementing toggles, and use tailwindcss-animate for smooth entry/exit states.

## 2024-05-22 - [Replacing Native Alerts with Toasts]
**Learning:** Native browser alerts are intrusive and lack consistent styling. Using a centralized Toaster in the root layout allows for a unified, non-blocking notification system.
**Action:** Prefer Shadcn/Radix Toast for all user-facing feedback messages.
