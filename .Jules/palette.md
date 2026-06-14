## 2026-06-14 - [Missing Global Toaster Integration]
**Learning:** Even if a project has Shadcn Toast components and hooks, they won't render unless the `<Toaster />` component is explicitly included in the root layout. This can lead to silent failures where toast calls are made but never displayed to the user.
**Action:** Always verify the presence of `<Toaster />` in `app/layout.tsx` when refactoring from native alerts to toast notifications.
