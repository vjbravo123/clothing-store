# Festive Boutique Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Refresh the customer facing boutique UI and keep reusable components in `src/components`.

**Architecture:** Keep route entry points in `src/app`, feature state and business rules in `src/features`, and all reusable UI under `src/components`. Remove duplicate route-shell composition and update imports without changing feature behavior.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Redux Toolkit.

**Spec:** `docs/superpowers/specs/2026-12-08-festive-boutique-refresh-design.md`

## Global Constraints

- Preserve API contracts, validation, booking and purchase flows, query parameters, structured data, metadata, and contact information.
- Add no dependencies or fabricated imagery/claims.
- Preserve accessibility, reduced-motion support, and responsive layouts.

## Review Focus

- Routes: the homepage and booking page must render exactly one shared shell.
- Imports: moved components must resolve their feature state and shared UI imports correctly.
- Catalog: loading, error, empty, filtering, sorting, quick view, and purchase actions must remain connected.
- Booking: service query parameters, validation, pending, success, and error states must remain connected.
- Mobile/accessibility: navigation, focus states, form labels, and reduced motion must remain usable.

---

### Task 1: Normalize route ownership and move UI components

**Files:**
- Move: `src/features/booking/components/BookingForm.tsx` and `ServicePicker.tsx` to `src/components/booking/`
- Move: all six components in `src/features/suits/components/` to `src/components/suits/`
- Modify: imports in `src/app/page.tsx`, `src/app/suits/[id]/page.tsx`, and moved UI components
- Move: `src/app/(site)/book/page.tsx` to `src/app/book/page.tsx`
- Remove: `src/app/(site)/page.tsx` and `src/app/(site)/layout.tsx`

**Interfaces:** UI components continue importing slices, selectors, thunks, service data, and domain types from `src/features`; route URLs remain `/`, `/book`, and `/suits/[id]`.

- [x] Move components and repair imports without changing their behavior.
- [x] Make root layout the sole owner of `Navbar` and `Footer`.
- [x] Confirm by source search that no React UI component remains in `src/features` and no import points to the old component locations.

### Task 2: Apply the festive visual system across public pages

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx`, `src/components/layout/Navbar.tsx`, `Footer.tsx`
- Modify: `src/app/page.tsx`, `src/components/sections/Services.tsx`
- Modify: moved suit and booking components under `src/components/suits/` and `src/components/booking/`
- Modify: `src/app/book/page.tsx`, `src/app/suits/[id]/page.tsx`

**Interfaces:** Preserve all current props, route links, state actions, reducer contracts, API calls, form fields, and product data.

- [x] Establish ivory, peacock teal, rani pink, and antique gold tokens with existing font families.
- [x] Refine homepage hierarchy and catalog/service presentation using existing SVG art.
- [x] Refine suit detail and booking layouts while retaining their existing data and interaction states.
- [x] Keep mobile layout, focus visibility, and reduced-motion behavior.

### Task 3: Refresh project graph and review compiled UI

**Files:**
- Update: `graphify-out/` through the required graphify update command.

- [ ] Run `graphify update .` after code changes. The installed launcher exits before starting with `uv trampoline failed to canonicalize script path`.
- [x] Run `npm run build` and inspect the complete result; the production build and TypeScript pass.
- [ ] Visually inspect the homepage, booking page, and suit detail page at desktop and mobile widths. Homepage and booking were inspected; the local suit API returns HTTP 500 (`Unable to load suits collection`), so a product page could not be rendered.
- [x] Review the final diff for stale paths, route duplication, and accidental changes to business logic.
