# Festive Boutique Refresh

## Goal

Refresh Silai Studio's customer facing experience with a confident festive Indian boutique look and place every reusable UI component under `src/components`, while keeping route files in `src/app` and feature state and business logic in `src/features`.

## Audience and success

Customers should quickly understand that they can browse ready to order suits or book custom tailoring. The homepage, collection, suit detail, and booking pages should feel like one carefully art directed boutique, remain usable on mobile, and preserve the existing catalog, purchase, and appointment flows.

## Visual direction

- Use a warm ivory foundation with peacock teal, rani pink, marigold, and antique gold as a restrained festive palette.
- Keep the existing Cormorant Garamond and Plus Jakarta Sans pairing; strengthen display hierarchy, spacing, and contrast.
- Use existing SVG suit illustrations and tailor artwork. Do not imply photographic assets or add unverified product imagery.
- Use decorative textile details sparingly, keep motion respectful of reduced motion, and preserve clear focus indicators and readable contrast.

## Page experience

- Homepage: present a decisive shop or book choice, boutique credentials and location, suit collection, tailoring services, and existing local FAQ content in a clear editorial flow.
- Collection: retain category filtering, sorting, loading/error/empty states, quick view, and WhatsApp purchase actions while refining hierarchy and product-card presentation.
- Suit detail: retain gallery, price, stock state, purchase request, WhatsApp actions, structured data, and related suits; clarify the image, product details, and purchase actions.
- Booking: retain service selection, field validation, accessible errors, pending/success states, and submission behavior; frame it with clear expectations and boutique reassurance.
- Shared shell: one navbar and one footer per page, with responsive navigation and existing contact information.

## Structure and routing

- Keep Next.js route entry points and route metadata under `src/app`.
- Keep reusable visual components under `src/components/{layout,sections,booking,suits,svg,ui}`.
- Keep Redux slices, service definitions, data access, and business rules under `src/features`.
- Move booking and suit components currently nested under `src/features/*/components` into the corresponding `src/components` domain folder; update all imports.
- Use the root `/` page as the only homepage entry. Remove the duplicate route-group homepage and route-group shell, and move the booking page to `src/app/book/page.tsx`, so the root shell owns shared navigation and footer exactly once.

## Constraints

- Preserve all existing API contracts, catalog filtering/sorting semantics, booking and purchase validation, query parameters, SEO metadata, JSON-LD, and contact details.
- Add no dependencies, fabricated testimonials, invented business claims, or new product imagery.
- Keep keyboard support, semantic landmarks, accessible labels, reduced-motion behavior, and mobile layout.

## Out of scope

- New commerce, payment, account, inventory, or booking capabilities.
- Rewriting Redux or server/API behavior.
- Replacing existing artwork with generated or stock photography.

## Acceptance criteria

1. No reusable React UI components remain under `src/features`.
2. `/`, `/book`, and `/suits/[id]` each use the shared navbar and footer once.
3. All existing catalog, purchase, and booking interactions remain wired to their current logic.
4. The visual system is consistent, festive, legible, responsive, and respects reduced motion.
5. Production compilation succeeds and the changed pages can be visually inspected locally.
