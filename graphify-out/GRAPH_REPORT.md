# Graph Report - tailor-site  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 282 nodes · 595 edges · 12 communities
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `01b55046`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Community 5
- Community 6
- Community 7
- Community 8
- Community 9
- Community 10
- Community 11

## God Nodes (most connected - your core abstractions)
1. `next` - 21 edges
2. `SuitGrid()` - 16 edges
3. `compilerOptions` - 16 edges
4. `lucide-react` - 15 edges
5. `react` - 14 edges
6. `connectDB()` - 13 edges
7. `WhatsAppIcon()` - 13 edges
8. `BookingForm()` - 12 edges
9. `buildSuitOrderWhatsAppUrl()` - 11 edges
10. `PurchaseRequestButton()` - 10 edges

## Surprising Connections (you probably didn't know these)
- `POST()` --calls--> `connectDB()`  [EXTRACTED]
  src/app/api/bookings/route.ts → src/lib/db.ts
- `POST()` --calls--> `sendRequestReceivedMessage()`  [EXTRACTED]
  src/app/api/purchase-requests/route.ts → src/lib/whatsappNotify.ts
- `GET()` --calls--> `connectDB()`  [EXTRACTED]
  src/app/api/suits/[id]/route.ts → src/lib/db.ts
- `sitemap()` --calls--> `connectDB()`  [EXTRACTED]
  src/app/sitemap.ts → src/lib/db.ts
- `getSuitAndRelated()` --calls--> `connectDB()`  [EXTRACTED]
  src/app/suits/[id]/page.tsx → src/lib/db.ts

## Import Cycles
- None detected.

## Communities (12 total, 0 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.05
Nodes (48): eslintConfig, dependencies, bcryptjs@^3.0.2, class-variance-authority@^0.7.1, jose@^6.1.0, lucide-react@^1.86.0, mongoose@^9.13.1, next@16.4.6 (+40 more)

### Community 1 - "Community 1"
Cohesion: 0.11
Nodes (19): nextConfig, mongoose, next, POST(), clean(), POST(), GET(), ensureSeeded() (+11 more)

### Community 2 - "Community 2"
Cohesion: 0.11
Nodes (11): @base-ui/react@^1.9.0, cn@^0.5.2, @base-ui/react, cn, lucide-react, react, Button(), buttonVariants (+3 more)

### Community 3 - "Community 3"
Cohesion: 0.13
Nodes (17): cormorant, defaultOgImages, localBusinessJsonLd, metadata, ogImageUrl, plusJakarta, RootLayout(), viewport (+9 more)

### Community 4 - "Community 4"
Cohesion: 0.15
Nodes (16): @reduxjs/toolkit, Draft, empty, slice, submitBooking, BookingForm(), handleSubmit(), FieldErrors (+8 more)

### Community 5 - "Community 5"
Cohesion: 0.21
Nodes (16): SuitDetailsPage(), WhatsAppIcon(), CategoryFilter(), SuitCard(), SuitGrid(), SuitPurchaseActions(), fetchSuits, final() (+8 more)

### Community 6 - "Community 6"
Cohesion: 0.09
Nodes (21): aliases, components, hooks, lib, ui, utils, iconLibrary, menuAccent (+13 more)

### Community 7 - "Community 7"
Cohesion: 0.19
Nodes (15): FAQ_ITEMS, faqJsonLd, Home(), metadata, BookPage(), Home(), Services(), getReducedMotionServerSnapshot() (+7 more)

### Community 8 - "Community 8"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "Community 9"
Cohesion: 0.24
Nodes (9): metadata, generateMetadata(), getSuitAndRelated(), SuitDoc, SuitGallery(), buildOgImages(), getOgImageUrl(), resolvedSiteUrl (+1 more)

### Community 10 - "Community 10"
Cohesion: 0.33
Nodes (8): API_VERSION(), HINTS, inr(), post(), RequestReceivedInfo, sendRequestReceivedMessage(), toWaNumber(), WaResult

### Community 11 - "Community 11"
Cohesion: 0.60
Nodes (4): clean(), list(), ParsedSuit, parseSuitInput()

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Community 1` to `Community 0`, `Community 2`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 9`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.053877551020408164 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Community 2` to `Community 0`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 9`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.11290322580645161 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `Community 2` to `Community 0`, `Community 3`, `Community 4`, `Community 5`, `Community 7`, `Community 9`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._
- **Should `Community 2` be split into smaller, more focused modules?**
  _Cohesion score 0.10591133004926108 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.13227513227513227 - nodes in this community are weakly interconnected._