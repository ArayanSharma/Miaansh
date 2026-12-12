# 12. UI Design Guidelines

This document governs visual design fidelity, component usage, typography, color tokens, and responsiveness across `client/` and `admin/`.

---

## 1. Figma Fidelity & Pending Token Verification

> [!WARNING]
> **Figma Design Tokens: TBD (Pending Verification)**  
> The Figma design file is not included inside this repository. Exact brand hex colors, font families, type scale, border radii, shadows, and section spacing must be verified directly from the approved Figma file before Phase 4/Phase 5 UI styling begins. Do **not** invent or hardcode arbitrary brand tokens as final.

---

## 2. UI Component & Styling Standards

| Aspect | Standard |
| :--- | :--- |
| **CSS Framework** | Tailwind CSS utility classes + CSS custom properties in `src/index.css` |
| **Component Primitives** | `shadcn/ui` primitives inside `src/components/ui/` |
| **Icon Library** | `lucide-react` exclusively (no `react-icons`) |
| **Animation** | `framer-motion` only if explicitly needed for Figma-specified transitions |
| **Notifications** | Inline `Alert` or `Dialog` components (`shadcn/ui`) — **never `sonner`** |

---

## 3. Provisional Design Tokens (Pending Figma Dev Mode Verification)

> [!NOTE]
> Direct Figma Dev Mode / file API inspection is unavailable in this workspace. While a prototype preview screenshot shows a light/warm off-white canvas, italic dark hero display typography, coral-red pill CTA button (`Request a Charter`), and rounded hero imagery, **all exact hex values, font families, type scale, radii, shadows, and container dimensions below are provisional** in `client/src/assets/styles/tokens.css` and `client/src/index.css` until verified directly in Figma Dev Mode.

```text
--brand-primary         : #123d3d (Provisional)
--brand-primary-hover   : #0b2e2e (Provisional)
--brand-secondary       : #287c7a (Provisional)
--brand-secondary-hover : #206664 (Provisional)
--brand-accent          : #d94f45 (Provisional)
--brand-accent-hover    : #bd3c33 (Provisional)
--text-heading          : #171717 (Provisional)
--text-body             : #666666 (Provisional)
--text-muted            : #737373 (Provisional)
--surface-white         : #ffffff (Provisional)
--surface-light         : #f7f7f5 (Provisional)
--border-default        : #e5e7eb (Provisional)
--font-heading-family   : DM Sans, Arial, sans-serif
--font-body-family      : DM Sans, Arial, sans-serif (Regular 400 default)
--container-max-width   : 1280px (Provisional)
```

---

The homepage uses screenshot-derived colors scoped in `client/src/assets/styles/home.css`. Deep teal is `#034B5C`, medium teal `#327F91`, coral `#FF3E4D`, light cyan `#EDF9FB`, off-white `#F5F6F0`, headings `#080808`, descriptions `#626262`, and progress bars `#59C9D0`. The public website uses locally hosted DM Sans with Arial fallback. Regular 400 is the default, and headings and emphasis retain their existing weight and style. Exact Figma color values remain unverified.

## 4. Responsiveness & Layout Rules

- **Mobile-first approach:** Author base styles for mobile (`>= 320px`) and progressively enhance using Tailwind breakpoints (`sm`, `md`, `lg`, `xl`, `2xl`).
- **Container discipline (`client/`):** Wrap section content in `shared/components/Container.jsx` to maintain consistent max-width and horizontal padding matching the Figma grid.
- **Navigation adaptation:**
  - `client/`: Desktop `Navbar.jsx` collapses into `MobileNavbar.jsx` (`Sheet` drawer) on smaller viewports.
  - `admin/`: Desktop `Sidebar.jsx` collapses into `MobileSidebar.jsx` (`Sheet` drawer) on mobile/tablet viewports.
- **Data tables (`admin/`):** Wrap tables in horizontal scroll containers (`overflow-x-auto`) or responsive card summaries on narrow screens.

---

## 5. Accessibility & Media Guidelines

- **Keyboard & Screen Readers:** Leverage Radix-backed `shadcn/ui` primitives (`Dialog`, `Sheet`, `Select`, `Accordion`) for focus trapping, `Escape` closing, and ARIA attributes.
- **Images:** Render via `OptimizedImage.jsx` on `client/` with meaningful `alt` text sourced from the `Media` document (`altText`) and explicit aspect ratios to avoid Cumulative Layout Shift (CLS).
- **Contrast & Interactive Targets:** Ensure text/background contrast meets WCAG AA (`>= 4.5:1` for normal text) and touch targets are comfortably sized (`>= 40px` height for primary buttons/inputs).
