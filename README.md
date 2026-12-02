# Silai Studio – Indian Suits + Tailor Booking

## Setup (latest versions, no conflicts)
```
npx create-next-app@latest silai-studio --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd silai-studio
npm i mongoose @reduxjs/toolkit react-redux
npx shadcn@latest init
npx shadcn@latest add button card input
```
Copy this zip's `src/` over the generated `src/` (keep your generated `globals.css`), copy `.env.example` to `.env.local`, set `MONGODB_URI`, run `npm run dev`.

## Description
Two pages plus sections. `/` has an animated hero, a filterable/sortable collection of 10-15 Indian suits (price, discounted price, % off badge) and a tailoring services section. `/book` lets customers book the tailor (the owner's mother) for stitching, alterations, custom designs or blouse/dupatta work. Next.js App Router, MongoDB (Mongoose), Redux Toolkit (one slice per feature), Tailwind + shadcn/ui.

## Theme (for UI design)
Warm, festive, handcrafted boutique. Colors: maroon `#9f1239`, rose-950 footer, saffron-gold `#f59e0b` accents, cream `amber-50` background. Motifs: thread, needle, rangoli, paisley, falling petals. Rounded cards, soft shadows, hover lift, mobile first. Animated SVG everywhere (thread, needle, petals, swaying kurta); add `prefers-reduced-motion` support.

## Folder structure
```
src/
  app/            layout, page (home), book/page, api/suits, api/bookings
  models/         Suit.ts, Booking.ts (Mongoose)
  lib/db.ts       cached Mongo connection
  store/          store.ts, hooks.ts (typed), StoreProvider.tsx
  features/
    suits/        suitsSlice.ts (items, status, category, sort + selectors)
                  components/ SuitGrid, SuitCard, CategoryFilter
    booking/      bookingSlice.ts (form draft, status, submit thunk), services.ts
                  components/ BookingForm, ServicePicker
  components/
    layout/       Navbar, Footer
    svg/          HeroSvg, Petals, ThreadDivider
    sections/     Services
```

## Components (redesign in Google AI Studio; keep props, Redux hooks and file locations)
- **layout/Navbar** – sticky maroon bar, brand, links (Collection, Services), gold "Book Tailor" button. Add mobile menu.
- **layout/Footer** – brand line; add contact, WhatsApp link, hours.
- **svg/HeroSvg** – animated thread path, travelling needle dot, swaying kurta, pulsing sparkle. Make richer (fabric patterns, embroidery).
- **svg/Petals** – floating coloured dots falling behind the hero. Make them real petal shapes.
- **svg/ThreadDivider** – animated stitched wavy line between sections.
- **sections/Services** – four service cards from `services.ts` plus a CTA to `/book`.
- **features/suits/SuitGrid** – fetches suits, shows skeleton loaders, error and empty states, renders cards.
- **features/suits/CategoryFilter** – category pills and sort dropdown (Featured, price asc/desc, biggest discount), all driven by Redux.
- **features/suits/SuitCard** – image zoom on hover, % OFF badge, category, name, fabric, price with strikethrough, "Book stitching" link. Add quick-view.
- **features/booking/ServicePicker** – selectable service cards stored in Redux draft.
- **features/booking/BookingForm** – name, 10-digit phone, date (no past dates), notes, validation, loading/success/error states. Add animated success tick.
