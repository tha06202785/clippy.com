## 2025-05-15 - Accessible Navigation Landmarks
**Learning:** When using `role="region"` for navigation containers (like mobile menus), it MUST have an accessible name (via `aria-label` or `aria-labelledby`) to be useful to screen reader users and pass accessibility audits. Without a name, the landmark role is effectively ignored.
**Action:** Always pair `role="region"` or `role="navigation"` with a descriptive `aria-label` in future components.
