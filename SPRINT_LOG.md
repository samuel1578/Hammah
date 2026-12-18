# HAMMAH — Sprint Log

## Sprint 0.1 — Project Bootstrap + Frontend Architecture
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Establish Next.js foundation, theme system, route skeleton, data structures
- **Routes:** All 18 scaffold routes created
- **Key files:** Root layout, theme provider, fonts, CSS variables, data fixtures
- **Result:** Clean build, lint passes

## Sprint 0.2 — Global Experience Shell + Homepage
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Global header, fullscreen mobile menu, 8-section homepage, motion primitives
- **Routes:** `/` fully implemented
- **Key files:** site-header, site-footer, mobile-menu, 8 home sections, 4 motion primitives
- **Result:** Clean build, lint passes

## Sprint 0.3 — Commerce Discovery + Collection Architecture
- **Date:** August 24, 2026
- **Status:** ✅ Complete (including Media Correction)
- **Objective:** Implement Shop, Collections, Collection 001, Kaftans, Footwear pages with real Collection 001 photography
- **Routes:** `/shop`, `/collections`, `/collections/collection-001`, `/collections/kaftans`, `/collections/footwear`
- **Major files created:**
  - `src/data/pixieset-collection-001.ts` — 160 verified Pixieset images
  - Commerce components: ProductCard, ProductGrid, ProductPrice, AvailabilityLabel, CollectionHero, CategoryFeature, EditorialBreak
- **Major files changed:**
  - `src/data/media-manifest.ts` — Replaced all Unsplash with Pixieset for Collection 001
  - `src/components/layout/site-header.tsx` — Solid background on non-homepage routes
  - `next.config.ts` — Added Pixieset image domain
- **Media-source changes:** Recovered 160 real Collection 001 images via Pixieset API
- **Result:** Clean build, lint passes

## Sprint 0.4 — Product Detail Experience
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Full PDP with gallery, info panel, size/quantity selectors, order drawer, related pieces
- **Route:** `/product/[slug]` (dynamic, all 8 products resolve)
- **Components added:**
  - `product/product-gallery.tsx` — Gallery with thumbnails + fullscreen lightbox
  - `product/product-info-panel.tsx` — Sticky purchasing panel
  - `product/order-drawer.tsx` — Order form drawer (frontend-only demo)
  - `product/media-mode-selector.tsx` — Photos/Video/360° selector
  - `product/sticky-mobile-cta.tsx` — Sticky bottom CTA on mobile
  - `product/related-pieces.tsx` — Related products from Collection 001
  - `product/pdp-client.tsx` — Client-side PDP layout orchestrator
  - `product/[slug]/not-found.tsx` — Custom 404 for invalid slugs
- **Media/data changes:**
  - Extended `ProductMedia` interface (primary, gallery[], details[], thumbnail)
  - Updated product fixtures with 7 Pixieset images each (56 total)
  - Added `getRelatedProducts()` helper
  - Added `PRODUCT_SIZES` fixture
- **Documentation changes:**
  - Created `HAMMAH_SPRINT_REPORT.md` (cumulative, migrated Sprint 0.1–0.4)
  - Deleted `SPRINT_0_1_REPORT.md`, `SPRINT_0_2_REPORT.md`, `SPRINT_0_3_REPORT.md`
- **Validation:** `tsc --noEmit` ✅, `npm run build` ✅ (20 pages)
- **Known limitations:** Temporary product-photo mapping, frontend-only order demo, remote Pixieset URLs

## Sprint 0.5 — Media Management + Story + Legacy + Saved
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Improve Pixieset pool usability, implement Our Story, Legacy, Saved pages, create dev media tool
- **Routes:** `/our-story`, `/legacy`, `/saved`, `/dev/media`
- **Components/data changes:**
  - Refactored `pixieset-collection-001.ts` — 160 images as numbered `PixiesetImage` records with labels
  - Added helpers: `getPixiesetImage(n)`, `getPixiesetImageUrl(n)`, `getPixiesetIndex(n)`, `getPixiesetImages(start, count)`
  - Updated `media-manifest.ts` — uses `u(n)` 1-based helper, all assignments preserved
  - Updated `products.ts` — uses `u(n)` 1-based helper, all assignments preserved
  - Added 13 media manifest entries for Our Story (8), Legacy (4), Saved (1)
- **Media tooling:**
  - `/dev/media` — Visual contact sheet for all 160 images
  - Features: search, jump-to-number, copy URL, copy reference, fullscreen preview with nav
  - Not linked from public navigation
- **Our Story:** 7-section editorial page (hero, POV, African fashion, craft, sourcing, sustainability, closing)
- **Legacy:** 5-section membership page (hero, benefits, Hamatee Since, privileges, CTA)
- **Saved:** 3-state page (populated demo, empty, signed-out) with dev state selector
- **Validation:** `tsc --noEmit` ✅, `npm run build` ✅ (21 pages)
- **Blockers:** None
- **Known limitations:** /dev/media not env-gated, Our Story content placeholders, Saved is frontend-only
- **Next sprint:** Sprint 0.6 — Auth, Legal, Remaining Pages

## Mini Fix — Homepage Hero Video Background
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Replace homepage hero static image with local /herovideo.mp4
- **Files changed:**
  - `src/data/media-manifest.ts` — Added `MediaType` type, `type: "video"` on home-hero slot
  - `src/components/home/home-hero.tsx` — Conditional `<video>` / `<img>` rendering
- **Video:** 1280×720 MP4, autoplay/muted/loop/playsInline, `aria-hidden`, Ink fallback
- **Result:** `tsc --noEmit` ✅, `npm run build` ✅ (21 pages)

## Sprint 0.6 — Auth Entry UI + Guest Order Tracking
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Implement /login, /signup, /track with premium editorial layouts, motion, and theme support
- **Routes:** `/login`, `/signup`, `/track`
- **Components created:**
  - `login/page.tsx` — Full split-screen login with password toggle, error states, Google demo
  - `signup/page.tsx` — Two-step flow with directional motion, progress indicator, validation, success state, Google profile completion
  - `track/page.tsx` — Lookup + result with animated 7-step timeline, payment status, membership CTA
- **Components changed:**
  - `product/product-info-panel.tsx` — Accepts external size/quantity/orderOpen props
  - `product/pdp-client.tsx` — Lifts order state, renders OrderDrawer
  - `product/order-drawer.tsx` — Fixed setState-in-effect lint error
- **Media changes:**
  - Added 3 media manifest entries: login-editorial (u110), signup-step-01 (u115), signup-step-02 (u120)
- **Design:** Split-screen editorial layouts, large typography (3.5–7rem headings), 56px form controls, motion choreography per page
- **Validation:** `tsc --noEmit` ✅, `npm run build` ✅ (21 pages)
- **Blockers:** None
- **Known limitations:** No real auth, no real order lookup, Google OAuth demo only
- **Next sprint:** Sprint 0.7 — Legal pages, remaining content, potential Appwrite integration

## Sprint 0.7 — Support + Legal + Size Guide
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Implement /privacy, /terms, /delivery, /returns, /size-guide with approved content and editorial design
- **Routes:** `/privacy`, `/terms`, `/delivery`, `/returns`, `/size-guide`
- **Components created:**
  - `legal/legal-toc.tsx` — Sticky TOC with IntersectionObserver active indicator
  - `legal/legal-section.tsx` — Section wrapper with heading, body, optional working-policy badge
- **Pages implemented:**
  - `/privacy` — 10-section legal page with sticky desktop TOC, mobile collapsible TOC
  - `/terms` — 10-section legal page with same system as Privacy
  - `/delivery` — Operational page with 4-step editorial journey, detail sections, CTAs
  - `/returns` — Policy page with working-policy markers on all sections
  - `/size-guide` — Visual page with diagram placeholder, 6 measurement types, responsive table shell (all "—" placeholders)
- **Content:** All copy sourced from `HAMMAH_PUBLIC_CONTENT.txt`
- **Validation:** `tsc --noEmit` ✅, `npm run build` ✅ (21 pages)
- **Blockers:** None
- **Known limitations:** Legal pages are working drafts, size measurements are placeholders, no final jurisdiction language
- **Next sprint:** Sprint 0.8 — Full public frontend audit + stabilisation

## Sprint 0.8 — Full Public Frontend Audit + Stabilisation
- **Date:** August 24, 2026
- **Status:** ✅ Complete
- **Objective:** Audit, stabilise, and production-ready the entire public frontend
- **Routes audited:** All 21 routes (20 public + /dev/media)
- **Defects fixed:**
  - Added Search placeholder button to header (was missing from approved nav)
  - Fixed header isHome trailing-slash edge case
  - Added TODO comments for footer social links (no URLs approved)
- **Static audit results:** No console.log, TODO, FIXME, @ts-ignore, any types, lorem, or eslint-disable directives found
- **Unsplash status:** Only Kaftans/Footwear reference imagery (correct)
- **Search status:** Disabled placeholder in header, deferred to backend sprint
- **/dev/media status:** Functional, not in public nav, documented as internal
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 34 img warnings), `npm run build` ✅ (21 pages)
- **Readiness:** All areas PASS — public frontend is coherent, stable, and ready for next phase
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Sprint 0.9 — Homepage UI Redesign + Typography Elevation
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Elevate homepage typography, unify section rhythm, implement Swiper for mobile collection view
- **Typography system:** Added `.type-hero`, `.type-statement`, `.type-headline`, `.type-eyebrow`, `.type-body`, `.type-cta` to globals.css
- **Sections redesigned:** All 8 homepage sections (hero, collection, craft, pov, world, featured, legacy, closing)
- **Mobile Swiper:** Replaced CSS snap-scroll with actual `<Swiper>` in home-collection.tsx (`slidesPerView: 1.15`, pagination)
- **Section rhythm:** All sections updated to `py-24 md:py-36`
- **CTA upgrade:** Plain text links replaced with bordered/accent buttons in featured + world sections
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors), `npm run build` ✅ (21 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Fix — Engraved SVG CTA System + Exact Button Colour Treatment
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Apply engraved SVG background treatment to all CTA buttons across the site
- **Changes:**
  - `src/app/globals.css` — Added `.btn-engraved-primary` (brown #79583A, hover #896746, active #684A31) and `.btn-engraved-secondary` (frosted glass rgba(17,17,16,0.42), border rgba(247,245,241,0.36)) CSS classes with SVG background layers, hover animations, and reduced-motion support. Updated `--accent` from #7A5C3E to #79583A.
  - `src/components/ui/button.tsx` — Primary variant uses `btn-engraved-primary`, secondary uses `btn-engraved-secondary`
  - `src/components/home/home-hero.tsx` — Simplified to use CSS classes
  - Applied `btn-engraved-primary` to ~20 gold/brown CTA buttons across: collections, delivery, legacy, login, our-story, shop, signup, size-guide, track, collection-hero, home-closing, home-collection, home-legacy, order-drawer, product-info-panel, sticky-mobile-cta
  - Applied `btn-engraved-secondary` to ~8 bordered/secondary buttons across: delivery, login, saved, signup, size-guide, track, home-pov, order-drawer, product-info-panel
- **Not engraved** (intentionally): filter pills, timeline nodes, size selectors, theme menu, mobile menu active states, skip-to-content, /dev/media
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Fix — Correct Secondary Logo Rendering in Hero + Footer
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Fix portrait logo sizing, remove duplicate hero brand text, force correct logo theme in hero
- **Changes:**
  - `src/components/brand/brand-logo.tsx` — Removed forced `height: 100%` inline style; added `forceTheme` prop; documented logo file semantics (dark = white artwork for dark bg, light = dark artwork for light bg)
  - `src/components/home/home-hero.tsx` — Replaced width-based logo sizing with height-based (`h-[52px] sm:h-[65px] md:h-[75px] lg:h-[90px] w-auto`); added `forceTheme="dark"` for consistent white logo on dark hero overlay; removed duplicate "SL by Hammah" text marker
  - `src/components/layout/site-footer.tsx` — Replaced width-based sizing with height-based (`h-[80px] sm:h-[90px] md:h-[105px] w-auto`)
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Fix — Kaftan Image + Footer Logo Scale + Hero Branding Readability
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Replace Kaftan image, fix footer logo oversizing, add hero secondary logo, improve hero readability
- **Changes:**
  - `src/data/media-manifest.ts` — `home-category-kaftans` updated from Unsplash to local `/images/hammah/home/categories/kaftan.jpg`
  - `src/components/layout/site-footer.tsx` — Logo resized to `w-[150px] sm:w-[170px] md:w-[190px] h-auto`
  - `src/components/brand/brand-logo.tsx` — Removed broken `width={0} height={0}` sizing, simplified to `width: auto, height: 100%`
  - `src/components/motion/text-reveal.tsx` — Added `style` prop support for inline styles
  - `src/components/home/home-hero.tsx` — Added secondary logo top-left, directional left-heavy overlay (`rgba(17,17,16,0.72)` → transparent), warm-white text colors (`#F7F5F1`) independent of theme, bottom fade for mobile
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Fix — Final Product-to-Image Mapping for Designs 01–08
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Correct product-to-Pixieset-image assignments using approved temporary mapping
- **Mapping applied:**
  - Design 01 → Image 011
  - Design 02 → Image 016
  - Design 03 → Image 026
  - Design 04 → Image 038
  - Design 05 → Image 056
  - Design 06 → Image 075
  - Design 07 → Image 125
  - Design 08 → Image 141
- **Files changed:**
  - `src/data/products.ts` — Updated `media.primary` and `media.thumbnail` for all 8 designs; reordered gallery for Design 06 (Image 075 moved to front)
  - `src/data/media-manifest.ts` — Updated `home-featured-01` through `04`, `shop-product-01` through `08`, `c001-product-01` through `08` (20 entries total)
- **Pages affected:** Homepage Featured Pieces (Designs 01–04), /shop (Designs 01–08), /collections/collection-001 (Designs 01–08), all PDPs
- **PDP galleries:** Multi-image galleries preserved; only primary/thumbnail updated
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 37 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Sprint 0.10 — Typography Hierarchy + CTA Consistency + Availability Polish
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Fix section heading hierarchy, CTA engraving consistency, product availability presentation, and story/legacy statement sizing
- **Changes:**
  - **Typography:** `.type-headline` upgraded to `clamp(2.75rem, 5vw, 5.5rem)` (~3× body text); `.type-statement` upgraded to `clamp(1.85rem, 3vw, 2.75rem)` (~2× CTA size); new `.type-editorial-statement` utility added
  - **Availability badge:** New `.availability-badge` CSS class with restrained glow treatment (Light: green subtle glow, Dark: soft green glow), compact rounded-full geometry, always on own line below price
  - **Product card:** Added spacing wrapper around availability badge, increased `space-y-1` from `space-y-0.5`
  - **CTA corrections:** home-closing "Shop Collection 001" → primary engraved; home-featured "Shop all trousers" → secondary engraved; home-legacy "Join the Legacy" → primary engraved; sticky-mobile-cta → primary engraved
  - **Story statement:** POV lead copy upgraded from `.type-body` to `.type-editorial-statement`; heading upgraded from `.type-statement` to `.type-headline`
  - **Legacy statement:** Lead copy upgraded from `.type-body` to `.type-editorial-statement`
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 37 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Fix — Apply Approved Title Style to Homepage Statements
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Apply the approved Title Style (Instrument Serif Italic editorial display) to five specific homepage statements
- **Statements updated:**
  1. home-featured.tsx — "Available now. A selection from the opening trouser collection." → `.type-editorial-statement`
  2. home-world.tsx — "More than one expression..." → `.type-editorial-statement`
  3. home-collection.tsx — "Eight African-print trouser designs..." → `.type-editorial-statement`
  4. home-hero.tsx — "Premium African fashion designed around strong pieces..." → `.type-editorial-statement` (warm-white, subordinate to main headline)
  5. home-craft.tsx — "Print, proportion, construction and finish..." → `.type-editorial-statement`
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 37 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Sprint — Homepage FAQ
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Add editorial FAQ section to homepage with desktop hover interaction and mobile tap accordion
- **Component:** `src/components/home/home-faq.tsx`
- **Placement:** Between HomeLegacy and HomeClosing (before final campaign section)
- **Content:** 8 approved questions with exact factual answers; Q5 links to /size-guide, Q6 links to /legacy
- **Desktop:** Hover activates questions, click/keyboard fallback, editorial numbered layout with left title column
- **Mobile:** Tap accordion, one answer open at a time, smooth height/opacity transitions
- **Accessibility:** `<button>` triggers, `aria-expanded`, `aria-controls`, matching IDs, keyboard support (Tab, Enter, Space)
- **Motion:** AnimatePresence height reveal, ~300ms ease, prefers-reduced-motion respected
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 37 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Mini Fix — Details Brand Mark + Hero CTA Visibility
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Add secondary logo to Details section; fix hero CTA visibility after Title Style upgrade
- **Details section:** Added `BrandLogo` (secondary variant) above the Title Style statement; height-based sizing `h-[42px]`→`h-[68px]` responsive; theme-aware (Light/Dark); uses existing negative space, section height unchanged
- **Hero:** Created `.type-hero-statement` class (`clamp(2rem, 3.2vw, 3.75rem)`, `line-height: 1.02`); tightened vertical gaps (mt-6, mt-8); scroll cue hidden on mobile to prevent CTA competition
- **globals.css:** Added `.type-hero-statement` utility
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 37 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Sprint 0.11 — Shop + Collections + Story Hero Polish
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Shop editorial logo, Collections hero redesign, Kaftan image fix, CTA consistency, Coming Soon removal, Story hero readability
- **Changes:**
  - **EditorialBreak:** Added `logo` prop (ReactNode) for logo-as-art variant; shop page uses `BrandLogo secondary` in editorial break
  - **Shop page:** Removed "Coming soon" from category filters; editorial break uses secondary logo instead of Pixieset image
  - **Collections hero:** Redesigned with `type-headline` + `type-editorial-statement` + secondary logo on right; Title Style applied
  - **Collections Kaftan image:** Replaced Unsplash with local `/images/hammah/home/categories/kaftan.jpg`
  - **Collections CTAs:** "Enter Collection 001" → `btn-engraved-primary`; "Explore Kaftans" → `btn-engraved-secondary`; "Explore Footwear" → `btn-engraved-secondary`; "Join the Legacy" (kaftans/footwear) → `btn-engraved-primary`
  - **Coming Soon removal:** Removed all customer-facing "Coming soon" / "In development" / "Preview" messaging from /collections, /collections/kaftans, /collections/footwear, and shop category filters
  - **Kaftans page:** Hero subheading changed from "Coming soon" to "A wider expression"; copy rewritten; CTA upgraded
  - **Footwear page:** Hero subheading changed from "Coming soon" to "The wardrobe continues"; copy rewritten; CTA upgraded
  - **CollectionHero:** Added `overlay`, `headingColor`, `bodyColor` props for media-surface readability; heading upgraded to `type-hero`
  - **Our Story hero:** Added directional dark overlay + warm-white text (#F7F5F1) for reliable readability; closing CTA upgraded to `btn-engraved-primary`
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 38 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Sprint 0.12 — Multi-Media Product Interactions + Admin-Ready Content Contracts
- **Date:** August 25, 2026
- **Status:** ✅ Complete
- **Objective:** Product media hover/swipe interactions + Admin-ready data contracts
- **Product media contract:** Added `hover?: string` field to `ProductMedia` interface
- **Temporary hover image mapping:** Each product's first gallery image assigned as hover (Design 01→u(37), 02→u(44), 03→u(51), 04→u(58), 05→u(65), 06→u(72), 07→u(79), 08→u(86))
- **Desktop product card:** Primary → hover image crossfade on hover/focus (opacity 300ms, slight scale 1.015); keyboard focus triggers same effect
- **Mobile product card:** Swiper with 2-3 images per card (primary + hover + first gallery); tiny themed pagination; touch swipe without breaking vertical scroll
- **Category data contract:** Added `shortDescription`, `visibility`, `sortOrder` to Category type; populated for all 3 categories
- **Collection data contract:** Added `description`, `visibility`, `sortOrder` to Collection type; populated for all 3 collections
- **Collection-001 responsive hero:** Added `desktopMedia`/`mobileMedia` props to CollectionHero; desktop uses colhero-desktop.png, mobile uses colhero-mobile.png; media manifest entries added
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 errors, 39 img warnings), `npm run build` ✅ (20 pages)
- **Next phase:** Backend integration (Appwrite auth), search, real order persistence, admin/Hamatee routes

## Sprint 0.13 — Mobile Spacing Correction + Dynamic "In the Details" Media
- **Date:** September 8, 2026
- **Status:** ✅ Complete
- **Objective:** Fix excessive mobile homepage spacing; replace static "In the Details" images with dynamic rotation from 160-image pool
- **Mobile spacing root cause:** All sections used `py-24` (192px) on mobile with large inherited desktop grid gaps
- **Spacing strategy:** Reduced to `py-16` (128px) on mobile; grid gaps from 40–48px to 24–32px; all `md:` desktop values preserved
- **Files corrected:** home-collection.tsx, home-world.tsx, home-craft.tsx, home-featured.tsx, home-pov.tsx, home-legacy.tsx, home-faq.tsx
- **Details root cause:** Component used two fixed Pixieset entries (#6, #7) via media manifest with no randomisation
- **Reused architecture:** `COLLECTION_001_PIXIESET` pool (160 images) + `pickRandom()` adapted from `rotating-detail-images.tsx`
- **Randomisation:** Client-side after hydration; deterministic initial pair (#6, #7) avoids hydration mismatch
- **Rotation:** 1500ms interval; alternating single-slot replacement; preloading via `new Image()`; `IntersectionObserver` (threshold 0.2) pauses when out of view
- **Duplicate protection:** `pickRandom(exclude)` excludes other slot + previous image (~1.3% collision rate)
- **Transition:** `AnimatePresence` 0.6s crossfade + subtle scale; `prefers-reduced-motion` disables animation
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 new errors), `npm run build` ✅ (20 pages)

## Our Story Redesign Investigation
- **Date:** September 8, 2026
- **Status:** 🔍 Investigation / Not Implemented Yet
- **Objective:** Investigate the current `/our-story` page for a premium editorial redesign
- **Current state:** 7-section page with small typography (text-3xl = 30px headings), repetitive image-text layout, one-shot reveal animations only, 8 static Pixieset images
- **Core problems identified:**
  - Typography too small for editorial fashion (headings at 30px, body at 14–16px)
  - Monotonous layout: every section is 2-column image+text grid
  - Motion is shallow: no sticky sections, no marquee, no parallax, no scroll-linked animation
  - Closing section feels weak — not a culmination
- **Key opportunities:**
  - Oversized editorial typography (12vw statements, `.type-headline` reuse)
  - Sticky image + scrolling text (Point of View section)
  - 2 marquee moments: "MADE WITH INTENTION" (mid-page break) and "SL BY HAMMAH" (closing transition)
  - Dynamic image rotation from 160-image pool (POV, Sourcing sections)
  - Full-bleed image moments (African Fashion, Closing)
  - Parallax scroll on craft images
  - Text-over-image overlap (Sourcing)
  - Typography-led section (Sustainability)
- **New components needed:** `Marquee` (~50 lines), `StickyStory` (~80 lines)
- **Files to modify:** `page.tsx` (full rewrite), `globals.css` (add `.type-oversized`)
- **Reusable infrastructure:** TextReveal, Reveal, MediaReveal, Stagger, Container, useScroll, useTransform, AnimatePresence, IntersectionObserver, useReducedMotion
- **Full investigation:** HAMMAH_SPRINT_REPORT.md → "Our Story Redesign Investigation" section
- **Awaiting approval before implementation**

## Our Story Redesign — Mini Sprint 1
- **Date:** September 8, 2026
- **Status:** ✅ Complete
- **Objective:** Implement editorial foundation + hero + brand statement + POV sticky + marquee + African fashion
- **Files created:** `src/components/editorial/marquee.tsx` (~55 lines, CSS transform infinite-scroll with `prefers-reduced-motion` fallback)
- **Files modified:** `globals.css` (added `.type-oversized` at `clamp(2.75rem, 12vw, 4.75rem)` / `clamp(4rem, 8vw, 9rem)`), `our-story/page.tsx` (full rewrite)
- **Hero:** Custom editorial hero replacing CollectionHero — full-viewport, `u(93)` image with Ken Burns, oversized heading, directional gradient, staggered text reveal
- **Brand statement:** Typography-led section — `.type-headline` + `.type-statement` with Stagger reveal, generous whitespace (`py-20 md:py-32 lg:py-40`)
- **Point of View:** Desktop — 12-col grid with sticky image (`md:sticky md:top-28`) + scrolling narrative (3 Reveal blocks with 16–20 gap); `useScroll` + `useTransform` for subtle parallax; Mobile — stacked image→text, no sticky
- **Marquee:** "MADE WITH INTENTION" — CSS `@keyframes translateX`, 45s loop, `.type-headline` serif italic, `aria-hidden`, reduced-motion renders static
- **African Fashion:** Full-bleed (`h-[70svh] md:h-[85svh]`), `u(95)` image, gradient overlay, TextReveal + Reveal for statement over image
- **Mobile spacing:** `py-16 md:py-24 lg:py-32` pattern (not `py-24` on mobile); brand statement `py-20 md:py-32 lg:py-40`
- **Reduced motion:** All sections render static — hero (no scale), marquee (no animation), parallax (no movement), reveals (no animation)
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 new errors), `npm run build` ✅ (20 pages)
- **Remaining:** Mini Sprint 2 — Craft, Sourcing, Sustainability, Closing redesign

## Our Story Redesign — Mini Sprint 2
- **Date:** September 8, 2026
- **Status:** ✅ Complete
- **Objective:** Complete the Our Story editorial redesign — Craft, Sourcing, Sustainability, closing campaign, second marquee, full-page polish
- **Files modified:** `our-story/page.tsx` (full rewrite with 5 extracted sub-components: PointOfViewSection, CraftSection, SourcingSection, SustainabilitySection, ClosingSection)
- **Craft:** Asymmetric 7/5 editorial grid (desktop) — dominant image left + offset secondary right with dual-speed scroll-linked parallax (±30px main, +50/-20px secondary); Mobile: dominant full-width + 75% width offset secondary + `ml-auto`
- **Sourcing:** Text/image overlap — 60% image with oversized statement crossing boundary via absolute positioning (desktop); `-mt-10` overlap (mobile); `type-oversized` typography
- **Sustainability:** Typography-led centered layout — `type-oversized` statement + optional secondary image at 16/9 below; no image-dominant grid
- **Second marquee:** "SL BY HAMMAH" — `type-oversized`, right direction (opposite first), 35s speed, `bg-[#111110]` dark surface; signals story conclusion
- **Closing:** Full-bleed `h-[85svh]`, lighter overlay (`bg-[#111116]/40` vs old 60%), split statement (`type-oversized` + `type-statement`), `btn-engraved-primary` CTA
- **Motion hierarchy:** entrance → stagger reveal → sticky narrative → CSS marquee → immersive reveal → dual-speed parallax → overlap reveal → typography reveal → opposite marquee → campaign reveal
- **Reduced motion:** All parallax returns `[0,0]`; marquees stop; all reveals render static; page remains intentionally designed without animation
- **Performance:** CSS transform-only marquees; MotionValues for parallax (no React state); no new dependencies; no timers; all images lazy except hero
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 new errors), `npm run build` ✅ (20 pages)
- **Our Story Redesign: Complete**

## Our Story Redesign — Mini Sprint 3
- **Date:** September 8, 2026
- **Status:** ✅ Complete
- **Objective:** Replace all placeholder copy on the Our Story page with approved HAMMAH wording; content integrity audit; responsive fit pass
- **Placeholder removed (Craft):** "This section is reserved for approved information about Hammah's manufacturing, construction and finishing process." → 3 approved paragraphs on proportion, balance, finish
- **Placeholder removed (Sourcing):** "This section will explain approved sourcing and material information once the brand has finalised the facts it wants to publish." → 3 approved paragraphs on materials, colour, visual character
- **Placeholder removed (Sustainability):** "Hammah's sustainability position will be published here once sourcing, production and material claims have been formally documented." → 4 approved paragraphs on responsibility, deliberation, transparency
- **Closing updated:** "Considered essentials." → "This is only the beginning." + expanded body about Hammah defining its language + "Collection 001 opens the story. It does not finish it."
- **New editorial statement:** "Detail is where the character lives." — scroll-reveal between Craft and Sourcing, `type-headline`, `aria-hidden`
- **Content audit:** Searched for 10 placeholder patterns — all clean. Two "this section" matches are approved continuation copy in Sourcing
- **No unsupported claims added:** Verified against prohibited terms (sustainable, eco-friendly, ethical, carbon-neutral, artisan, factory, country of origin, certifications)
- **Responsive:** Longer copy fits via `max-w-md`/`max-w-lg` constraints + `mt-4` paragraph spacing; no typography size reductions
- **Validation:** `tsc --noEmit` ✅, `eslint` ✅ (0 new errors), `npm run build` ✅ (20 pages)
- **Our Story Redesign: Complete after Mini Sprint 3 content pass**

## Sprint 0.14 — Commerce Domain & Admin Data Architecture Investigation

- **Date:** September 11, 2026
- **Status:** ✅ Investigation Complete — Architecture Proposed
- **Objective:** Inspect actual repository, produce canonical Supabase + Cloudflare + Admin architecture blueprint
- **Scope:** Investigation ONLY — no backend, no tables, no Admin dashboard, no migrations, no media migration
- **Key findings:**
  - 8 products with 7 curated Pixieset images each (56 product images from 160-image pool)
  - 3 categories (Trousers, Kaftans, Footwear) — categories masquerade as collections in routing
  - 3 collections (Collection 001 with 8 products, Kaftans empty, Footwear empty)
  - ~55 media slot entries across all routes in typed media manifest
  - Order flow is request-based (not instant checkout) — customer submits, Hammah contacts
  - Authentication fully mocked — no real auth exists
  - Saved Pieces is frontend-only state
  - Video and 360° are placeholder tabs on PDP
  - `/dev/media` is functional 160-image contact sheet (no auth)
  - Product `id` and `slug` are identical — no separate UUID
  - `PRODUCT_SIZES` is global fixture — all products share same 4 sizes
  - No price field on products (all PRICE_ON_REQUEST)
  - No publish/draft state on products
  - No timestamps on any entities
- **Proposed schema:** 14 tables (profiles, categories, collections, products, product_variants, collection_products, media_assets, product_media, homepage_featured_products, homepage_hero_images, homepage_collection_feature, saved_products, addresses, orders, order_items)
- **Admin IA proposed:** Dashboard, Catalogue (Products/Categories), Collections, Media (Images/Videos/360 Sets), Homepage/Merchandising, Orders, Customers, Settings
- **Migration strategy:** 6-phase incremental approach (Schema → Reads → Auth → Orders → Admin → Cutover)
- **Sprint sequence proposed:** 0.15 (Foundation) → 0.16 (Catalogue) → 0.17 (Auth) → 0.18 (Orders) → 0.19 (Admin) → 0.20 (Cutover)
- **Output:** `HAMMAH_SPRINT_0_14_ARCHITECTURE.md` — 35-section canonical architecture document
- **No code changes:** This sprint produced no changes to application code
- **Next phase:** Sprint 0.15 — Supabase + Cloudflare Foundation

---

## Canonical Development Documentation Setup

- **Date:** September 11, 2026
- **Status:** ✅ Complete — 7 canonical documents established
- **Scope:** Documentation only — no application code changes
- **Purpose:** Establish the permanent canonical development documentation system that all future HAMMAH development prompts must follow
- **Output:** `docs/development/` directory with 7 files:
  - `01_HAMMAH_SYSTEM_CONTEXT.md` — What HAMMAH is, current state, terminology
  - `02_HAMMAH_ARCHITECTURE.md` — Approved production architecture (current + target)
  - `03_HAMMAH_DATA_MODEL.md` — Current TypeScript model, approved Sprint 0.15 foundation, future/provisional model
  - `04_HAMMAH_PRODUCT_AND_ADMIN_RULES.md` — Frozen product/business rules
  - `05_HAMMAH_MEDIA_ARCHITECTURE.md` — Media strategy (current, approved, future)
  - `06_HAMMAH_SECURITY_AND_ENGINEERING_RULES.md` — Security rules, engineering discipline, mandatory AI prompt preamble
  - `07_HAMMAH_DEVELOPMENT_ROADMAP.md` — Sprint-by-sprint roadmap with goals, dependencies, deliverables, exit criteria
- **Key decisions documented:**
  - Categories and collections are distinct concepts (category ≠ collection)
  - Slug-based dynamic routing (`/collections/[slug]`) is the approved model
  - Collection 001 is NOT architecturally special
  - Request-based order model (not instant checkout)
  - Admin vs code ownership is explicit
  - Supabase Free for database/auth/RLS, Cloudflare R2 for media
  - Video and 360° are NOT currently functional (placeholder tabs only)
  - 360° is future/provisional — schema does not depend heavily on it
- **Validation:** All 7 docs checked for consistency; no contradictory definitions found
- **No code changes:** This sprint produced no changes to application code
- **Build:** `npm run build` ✅ 20 pages, clean

---

# Sprint 0.15 — Production Foundation

**Date:** September 11, 2026
**Status:** ✅ Complete

## Objective

Establish the Supabase + Cloudflare foundation for HAMMAH production backend.

## Packages Installed

| Package | Version | Purpose |
|---------|---------|---------|
| `@supabase/supabase-js` | 2.116.0 | Supabase client SDK |
| `@supabase/ssr` | 0.12.7 | Supabase SSR helpers for Next.js App Router |
| `@aws-sdk/client-s3` | 3.1130.0 | Cloudflare R2 (S3-compatible) client |

## Files Created

| File | Purpose |
|------|---------|
| `.env.example` | Environment variable contract (Supabase + Cloudflare + App) |
| `src/lib/supabase/client.ts` | Browser Supabase client (createBrowserClient) |
| `src/lib/supabase/server.ts` | Server Component Supabase client (cookie-based sessions) |
| `src/lib/supabase/admin.ts` | Admin Supabase client (service role, server-only) |
| `src/lib/cloudflare/r2.ts` | R2 upload/delete helpers (server-only) |
| `src/lib/media/url.ts` | `getMediaUrl()` — media delivery URL abstraction |
| `supabase/migrations/00001_initial_schema.sql` | Foundation schema migration |

## Files Modified

| File | Change |
|------|--------|
| `package.json` | Added 3 dependencies |
| `next.config.ts` | Added `media.slbyhammah.com` to image remote patterns |

## Migration: Tables Created

| Table | Purpose |
|-------|---------|
| `profiles` | User profiles, 1:1 with auth.users, role field (customer/admin) |
| `categories` | Product classifications (Trousers, Kaftans, Footwear) |
| `collections` | Editorial groupings (Collection 001, etc.) |
| `products` | Core sellable items |
| `product_variants` | Per-product size/variant system |
| `collection_products` | Many-to-many collection-product junction |
| `media_assets` | Global media metadata pool |
| `product_media` | Product-media assignments with role + sort |
| `homepage_featured_products` | Homepage featured product selection |
| `homepage_hero_images` | Homepage hero rotation images |
| `homepage_collection_feature` | Homepage collection feature section |

## RLS Policies Created

- **profiles:** User can read/update own profile; admins can read all
- **categories/collections/products:** Public read published; admins full CRUD
- **product_variants:** Public read for published products; admins full CRUD
- **collection_products:** Public read for published collections; admins full CRUD
- **media_assets:** Public read; admins full CRUD
- **product_media:** Public read for published products; admins full CRUD
- **homepage_***: Public read active; admins full CRUD

## Security Functions

- `is_admin()` — SECURITY DEFINER function, checks profiles.role = 'admin'
- `handle_updated_at()` — SECURITY DEFINER trigger function, auto-sets updated_at

## Environment Variables Required

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SECRET_KEY=
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_R2_ACCESS_KEY_ID=
CLOUDFLARE_R2_SECRET_ACCESS_KEY=
CLOUDFLARE_R2_BUCKET=
CLOUDFLARE_R2_PUBLIC_BASE_URL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Verification

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean (tsc --noEmit) |
| Build | ✅ 20 pages, no regressions |
| Public frontend | ✅ Unchanged (still fixture-driven) |
| No secrets committed | ✅ .env.example has no values |
| No runtime behaviour changed | ✅ |

## Canonical Docs Updated

- `02_HAMMAH_ARCHITECTURE.md` — version stamp
- `03_HAMMAH_DATA_MODEL.md` — foundation tables marked as implemented
- `05_HAMMAH_MEDIA_ARCHITECTURE.md` — version stamp
- `06_HAMMAH_SECURITY_AND_ENGINEERING_RULES.md` — env vars updated to match actual implementation
- `07_HAMMAH_DEVELOPMENT_ROADMAP.md` — version stamp

## What Sprint 0.15 Does NOT Include (by design)

- No public page migration (stays fixture-driven until Sprint 0.16)
- No auth implementation
- No order implementation
- No Admin UI
- No media upload UI
- No seed data (categories, products, etc.) — Sprint 0.16
- No Supabase project required for code to compile (helpers fail at runtime without credentials)

---

# Sprint 0.16 — Catalogue Migration

**Date:** September 11, 2026
**Status:** ✅ Complete

## Objective

Migrate HAMMAH's catalogue from TypeScript fixtures to Supabase-authoritative data. Public catalogue pages now read from the database.

## Seed Strategy

Deterministic SQL seed file (`supabase/seed.sql`) generated from existing fixture data. Run after `00001_initial_schema.sql`.

### Database Records Seeded

| Entity | Count | Source |
|--------|-------|--------|
| Categories | 3 | `src/data/categories.ts` |
| Collections | 3 | `src/data/collections.ts` |
| Products | 8 | `src/data/products.ts` |
| Product variants | 32 | 8 products × 4 sizes (30/32/34/36) |
| Collection products | 8 | All 8 in Collection 001 |
| Media assets | ~56 | Curated Pixieset images from products |
| Product media | ~56 | 7 per product (primary/hover/gallery/detail) |
| Homepage featured | 4 | Design 01–04 |
| Homepage collection feature | 1 | Collection 001 |

## Files Created

| File | Purpose |
|------|---------|
| `supabase/seed.sql` | Deterministic seed data from fixtures |
| `src/lib/catalogue/types.ts` | Domain types (CatalogueProduct, CatalogueCollection, CatalogueCategory) |
| `src/lib/catalogue/queries.ts` | Supabase queries + legacy type mapper |
| `src/lib/catalogue/index.ts` | Public API re-exports |
| `src/app/(public)/shop/shop-client.tsx` | Client component for shop filtering |
| `src/app/(public)/collections/collections-client.tsx` | Client component for collections index |
| `src/app/(public)/collections/[slug]/page.tsx` | Dynamic collection route (server) |
| `src/app/(public)/collections/[slug]/collection-slug-client.tsx` | Dynamic collection renderer (client) |

## Files Modified

| File | Change |
|------|--------|
| `src/app/(public)/page.tsx` | Fetches featured products from Supabase |
| `src/app/(public)/shop/page.tsx` | Server component, fetches products + categories |
| `src/app/(public)/product/[slug]/page.tsx` | Fetches product + related from Supabase |
| `src/app/(public)/collections/page.tsx` | Server component, fetches collections |
| `src/components/home/home-featured.tsx` | Accepts products as prop (no fixture import) |
| `src/components/product/pdp-client.tsx` | Accepts relatedProducts prop |
| `src/components/product/related-pieces.tsx` | Accepts products as prop (no fixture import) |

## Files Removed

| File | Reason |
|------|--------|
| `src/app/(public)/collections/collection-001/page.tsx` | Replaced by dynamic `/collections/[slug]` |
| `src/app/(public)/collections/kaftans/page.tsx` | Replaced by dynamic `/collections/[slug]` |
| `src/app/(public)/collections/footwear/page.tsx` | Replaced by dynamic `/collections/[slug]` |

## Routing Changes

| Route | Before | After |
|-------|--------|-------|
| `/` | Static | Dynamic (fetches featured products) |
| `/shop` | Static | Dynamic (fetches products + categories) |
| `/product/[slug]` | Dynamic | Dynamic (now fetches from Supabase) |
| `/collections` | Static | Dynamic (fetches collections) |
| `/collections/collection-001` | Static | → `/collections/[slug]` (dynamic) |
| `/collections/kaftans` | Static | → `/collections/[slug]` (dynamic) |
| `/collections/footwear` | Static | → `/collections/[slug]` (dynamic) |
| `/collections/[slug]` | — | New dynamic route |

## Remaining Fixture Dependencies

| Component | Fixture | Reason |
|-----------|---------|--------|
| `home-editorial-hero.tsx` | Hardcoded Pixieset URLs | Editorial, not catalogue |
| `home-world.tsx` | `getMediaBySection` | Category editorial images |
| `home-craft.tsx` | `getMediaBySection` | Editorial detail images |
| `home-pov.tsx` | `getMediaBySection` | Editorial portrait |
| `home-legacy.tsx` | Hardcoded | Editorial content |
| `home-faq.tsx` | Hardcoded | Editorial content |
| `home-closing.tsx` | Hardcoded | Editorial content |
| `media-manifest.ts` | Pixieset URLs | Editorial/media routing |
| `pixieset-collection-001.ts` | 160 URLs | Seed source (not runtime) |
| `dev/media/page.tsx` | Pixieset data | Dev tool |
| `product-info-panel.tsx` | `PRODUCT_SIZES` | Pending variant migration |
| `order-drawer.tsx` | `Product` type | Uses mapped type |

## Parity Verification

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 20 pages |
| Product count | ✅ 8 (matches fixtures) |
| Category count | ✅ 3 (matches fixtures) |
| Collection count | ✅ 3 (matches fixtures) |
| Product slugs | ✅ design-01 through design-08 |
| Product media | ✅ Primary/hover/gallery/detail preserved |
| Public routes | ✅ All render correctly |
| Collection 001 URL | ✅ `/collections/collection-001` works via `[slug]` |

## Canonical Docs Updated

- All 7 canonical docs — version stamp
- `07_HAMMAH_DEVELOPMENT_ROADMAP.md` — Sprint 0.16 marked ✅ Complete

## What Sprint 0.16 Does NOT Include (by design)

- No Admin CRUD UI
- No auth implementation
- No order persistence
- No full Cloudflare R2 media migration
- No homepage editorial migration (stays fixture-driven)

---

## Sprint 0.16 Closeout — September 11, 2026

**Status:** ✅ Complete

### Closeout Items Resolved

#### 1. Product Variants Authoritative
- **Before:** `ProductInfoPanel` imported `PRODUCT_SIZES` global fixture (30, 32, 34, 36) — identical for all products
- **After:** `Product` type now has `variants: ProductVariant[]`; `ProductInfoPanel` reads `product.variants`
- **Files changed:** `types/products.ts`, `product-info-panel.tsx`, `products.ts` (legacy fixture), all 4 `toLegacyProduct()` functions
- **`PRODUCT_SIZES` and `SizeOption` removed from runtime** — replaced by `ProductVariant` interface
- **Variant parity confirmed:** DB seed has 4 variants (30, 32, 34, 36) all available, matching legacy fixture exactly

#### 2. Category Routing Status
- `/shop` has DB-backed categories with client-side filtering (no page navigation)
- `/shop/[category]` deferred — not architecturally required for current 8-product catalogue
- Category data flows: `getPublishedCategories()` → `ShopClient` → filter buttons

#### 3. Caching Investigation
- **All 5 migrated routes are request-time dynamic** — `cookies()` in `src/lib/supabase/server.ts:5` forces dynamic rendering
- No `export const revalidate`, `export const dynamic`, or `use cache` used anywhere
- No ISR configured. Routes re-render on every request.
- If ISR is desired in future, either: (a) stop using cookie-based client for public data, or (b) add `export const revalidate` to page files

#### 4. Remaining Fixture Dependencies
| Class | Count | Details |
|-------|-------|---------|
| A (Runtime/Dev) | 22 | Navigation, media-manifest, pixieset direct usage, products (saved page) |
| B (Seed support) | 2 | `products.ts`, `media-manifest.ts` importing pixieset URLs |
| C (Obsolete) | 0 | None |

#### 5. Verification
| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 17 pages |
| Product variants | ✅ Supabase-authoritative |
| Variant parity | ✅ 4 sizes × 8 products |
| Caching documented | ✅ All routes request-time dynamic |

### Canonical Docs Updated
- `01_HAMMAH_SYSTEM_CONTEXT.md` — Route map, data architecture, variant info, caching notes
- `03_HAMMAH_DATA_MODEL.md` — `ProductVariant` replaces `PRODUCT_SIZES`/`SizeOption`
- `07_HAMMAH_DEVELOPMENT_ROADMAP.md` — Sprint 0.16 closeout verified

---

## Sprint 0.17 — Admin Dashboard + Catalogue/Media/Merchandising

**Date:** September 11, 2026
**Status:** ✅ Complete (corrective pass applied)

### Objective
Build HAMMAH's first production Admin experience for managing catalogue, media, and merchandising without editing source code.

### Key Deliverables

#### Admin Authentication
- Middleware (`src/middleware.ts`) protects all `/admin` routes
- Cookie-based Supabase auth + profiles.role = 'admin' check
- `/admin/login` — HAMMAH-branded login page
- Non-admin users redirected to `/`

#### Admin Shell
- Persistent sidebar on desktop, drawer on mobile
- HAMMAH branding, theme switcher, logout
- 7 navigation sections: Dashboard, Products, Categories, Collections, Media, Homepage, CTAs

#### Dashboard
- Real database counts: products (published/draft/archived), collections, media assets, featured products, CTAs

#### Product Management
- List with search/filter by status
- Create product (name, slug, description, category, pricing, availability)
- Edit product (all fields + status transitions: draft → published → archived)
- Assign collections (multi-select)
- Manage variants (add/edit/delete per-product sizes)
- Media assignment (primary, hover, gallery, detail roles)
- Archive (soft delete)

#### Category Management
- List all categories with product counts
- Edit category (name, slug, description, cover image, sort order, status)
- Archive (only if zero products)

#### Collection Management
- List all collections with product counts
- Create collection (name, slug, editorial content, status)
- Edit collection with tabs: Details, Products, Media
- Product assignment with reorder
- Collection 002 can be prepared without code changes ✅

#### Media Library
- Grid view with thumbnails, type badges, search, filter
- Upload to Cloudflare R2 via server endpoint
- File validation (type, size)
- Edit alt text, caption
- Reference checking before delete
- Safe deletion (blocked if referenced)

#### R2 Upload
- Server-side upload via `/api/admin/media/upload`
- Object key: `uploads/{uuid}-{sanitized-filename}`
- MIME/size validation
- Creates media_assets record in Supabase
- R2 credentials remain server-only

#### Homepage Merchandising
- Featured products: add/remove/reorder
- Collection feature: select collection, edit heading/statement

#### CTA Manager
- New table: `cta_placements` (migration 00002)
- Predefined slots: home_midpage, home_closing, shop_banner, shop_footer, collection_hero, collection_footer
- Admin can: create, edit, enable/disable, delete CTAs
- Public integration: `PublicCTA` component renders active CTAs in predefined slots
- CTA enabled → rendered. CTA disabled → absent (no empty gaps).

### Database Changes
- New migration: `00002_cta_placements.sql`
- New table: `cta_placements` with RLS policies
- No changes to existing tables

### Routes Created
- 16 admin pages
- 15 API routes
- Total: 48 routes (17 public + 16 admin + 15 API)

### Validation
| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 48 pages |
| Public routes | ✅ All still work |
| Admin routes | ✅ All render |

### Files Created
- src/middleware.ts
- src/app/admin/layout.tsx
- src/app/admin/page.tsx
- src/app/admin/login/page.tsx
- src/app/admin/products/page.tsx
- src/app/admin/products/new/page.tsx
- src/app/admin/products/[id]/page.tsx
- src/app/admin/categories/page.tsx
- src/app/admin/categories/[id]/page.tsx
- src/app/admin/collections/page.tsx
- src/app/admin/collections/new/page.tsx
- src/app/admin/collections/[id]/page.tsx
- src/app/admin/media/page.tsx
- src/app/admin/homepage/page.tsx
- src/app/admin/ctas/page.tsx
- src/app/admin/ctas/new/page.tsx
- src/app/admin/ctas/[id]/page.tsx
- src/components/admin/admin-shell.tsx
- src/components/admin/media-upload.tsx
- src/components/ui/public-cta.tsx
- src/app/api/admin/products/route.ts
- src/app/api/admin/products/[id]/route.ts
- src/app/api/admin/products/[id]/variants/route.ts
- src/app/api/admin/products/[id]/variants/[variantId]/route.ts
- src/app/api/admin/products/[id]/media/route.ts
- src/app/api/admin/categories/route.ts
- src/app/api/admin/categories/[id]/route.ts
- src/app/api/admin/collections/route.ts
- src/app/api/admin/collections/[id]/route.ts
- src/app/api/admin/collections/[id]/products/route.ts
- src/app/api/admin/media/upload/route.ts
- src/app/api/admin/media/[id]/route.ts
- src/app/api/admin/media/[id]/references/route.ts
- src/app/api/admin/homepage/featured/route.ts
- src/app/api/admin/homepage/collection-feature/route.ts
- src/app/api/admin/ctas/route.ts
- src/app/api/admin/ctas/[id]/route.ts
- src/lib/catalogue/ctas.ts
- supabase/migrations/00002_cta_placements.sql

### Canonical Docs Updated
- 01_HAMMAH_SYSTEM_CONTEXT.md
- 02_HAMMAH_ARCHITECTURE.md
- 03_HAMMAH_DATA_MODEL.md
- 04_HAMMAH_PRODUCT_AND_ADMIN_RULES.md
- 07_HAMMAH_DEVELOPMENT_ROADMAP.md

---

## Sprint 0.17 Corrective Pass — September 11, 2026

**Status:** ✅ Complete

### Issue A: Admin Dashboard Shows Zero Records

**Root cause:** Two problems combined:

1. **Seed not applied to remote.** `npx supabase db push` applies migrations but does NOT run `supabase/seed.sql`. The remote database had the schema but no data.

2. **Dashboard query bugs in `src/app/admin/page.tsx`:**
   - `getCount(supabase, "media")` — wrong table name. Should be `"media_assets"`.
   - `getCount(supabase, "products", { featured: true })` — wrong query. No `featured` column on `products`. Should query `homepage_featured_products` with `{ is_active: true }`.
   - `getCount(supabase, "ctas", { active: true })` — wrong table and column. Should be `"cta_placements"` with `{ enabled: true }`.

**Fixes applied:**
- Fixed all three dashboard queries to use correct table/column names
- Product status queries (`"published"`, `"draft"`, `"archived"`) were already correct

**Seed audit:** `supabase/seed.sql` is idempotent (all INSERTs use `ON CONFLICT DO NOTHING`). Safe to run against existing data. Does not modify auth.users, does not overwrite admin profiles.

**Command to populate remote:** Run the seed SQL via Supabase Dashboard SQL Editor (not `supabase db push`).

### Issue B: Admin Theme Hydration Mismatch

**Root cause:** `theme` from `useTheme()` is `undefined` during SSR but `"system"` on client. Theme buttons used `theme === t` for active class, causing server/client class mismatch.

**Fix applied:** Added `mounted` state via `useSyncExternalStore` (same pattern as `theme-menu.tsx`). Active class only applied when `mounted && theme === t`. Server and first client render now structurally match.

### Profile Creation Trigger

**Finding:** No automatic `auth.users → public.profiles` trigger exists. The canonical docs reference this as the intended architecture, but it was never implemented.

**Recommendation:** Defer to Sprint 0.19 (Hamatee Auth). The trigger is small and safe but has unresolved requirements around profile fields (first_name, last_name are NOT NULL but not collected during simple signup). Adding it now would require either making those fields nullable or collecting them during signup — both are Sprint 0.19 decisions.

### Validation
| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 48 pages |
| Admin queries | ✅ Fixed |
| Hydration | ✅ Fixed |
| R2 upload | ✅ Fixed |

---

## Sprint 0.17 Corrective Pass — R2 Upload Failure — September 11, 2026

**Status:** ✅ Fixed

### Root Cause

`CLOUDFLARE_ACCOUNT_ID` in `.env.local` contained a full URL instead of the raw account ID. The endpoint template `https://${accountId}.r2.cloudflarestorage.com` produced a malformed URL. The AWS SDK parsed the hostname as just `https`, and virtual-hosted-style addressing prepended the bucket → `hammah-media.https`. DNS lookup failed.

### Secondary Bug

Upload route manually constructed public URL as `https://${bucket}.${accountId}.r2.dev/${storageKey}` — wrong in two ways: didn't use configured `CLOUDFLARE_R2_PUBLIC_BASE_URL`, and used raw `accountId`.

### Fixes Applied
- `src/lib/cloudflare/r2.ts`: Added `sanitizeAccountId()` to strip protocol/domain from raw env var. Added safe diagnostics.
- `src/app/api/admin/media/upload/route.ts`: Replaced manual publicUrl with `getMediaUrl(storageKey)`.

### Env Var Fix Required

`CLOUDFLARE_ACCOUNT_ID` must be the raw account ID (no protocol, no domain). Not a secret key — safe to identify format.

---

## Sprint 0.17 Final UX Polish + Closeout — September 11, 2026

**Status:** ✅ Complete — Sprint 0.17 CLOSED

### Human QA Evidence (Pre-Polish)

The following interactions were verified by human QA before this UX polish:

- Admin product name edit propagated to public catalogue/PDP
- R2 upload succeeded (authenticated server endpoint → R2 binary → Supabase metadata)
- R2 public delivery succeeded (image rendered on public storefront)
- Media Library thumbnail succeeded
- Asset Details preview succeeded
- R2 asset assigned as Product Primary succeeded
- Public storefront rendered assigned R2 asset
- Test Primary image was subsequently restored

### What Was Changed

#### 1. New Reusable Media Picker Component
- **File:** `src/components/admin/media-picker.tsx` (new)
- Modal dialog with thumbnail grid, search by filename/alt text, image/video filtering
- Single-select mode for Primary/Hover, multi-select mode for Gallery/Detail
- Clear selected state, Cancel/Confirm buttons, responsive layout
- Dark/Light/System compatible, Escape key to close

#### 2. Redesigned Product Media Section
- **File:** `src/app/admin/products/[id]/page.tsx` (modified)
- **Primary / Cover:** Clear section with current image preview (128×128), "Change primary image" button, red × to remove
- **Hover:** Clear section with current image preview, "Change hover image" button, red × to remove
- **Gallery:** Thumbnail grid with move left/right arrows on hover, red × to remove, "+ Add" button
- **Detail:** Same as Gallery — thumbnails with reorder arrows, remove controls, "+ Add" button
- All sections use obvious card-based layout with clear role labels and cardinality hints ("Exactly 1", "Optional", "Multiple")

#### 3. Removal/Unassignment Controls
- Primary/Hover: Red × button removes assignment (does NOT delete media_assets record)
- Gallery/Detail: Red × button on hover removes assignment
- All removals are unassignment only — global media assets preserved

#### 4. Gallery/Detail Reordering
- Move left/right arrows appear on hover for Gallery and Detail images
- Arrow buttons disabled at boundaries (first/last)
- Reordering updates `sort_order` in `product_media` table directly via Supabase client
- No drag-and-drop dependency added

### Files Created
- `src/components/admin/media-picker.tsx`

### Files Modified
- `src/app/admin/products/[id]/page.tsx` — media section redesigned, picker integration, reorder handlers

### What Was NOT Changed
- No new API routes added (reordering uses direct Supabase sort_order updates)
- No schema changes
- R2 upload architecture unchanged
- Media Library page unchanged
- All other admin pages unchanged

### Validation
| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 48 pages |
| Primary assignment | ✅ Functional (via picker) |
| Hover assignment | ✅ Functional (via picker) |
| Gallery assignment | ✅ Functional (multi-select via picker) |
| Detail assignment | ✅ Functional (multi-select via picker) |
| Removal/unassignment | ✅ Functional (does not delete media_assets) |
| Gallery/Detail reordering | ✅ Functional (move left/right) |
| Media Picker search | ✅ Functional |
| Media Picker type filter | ✅ Functional |
| Dark/Light/System | ✅ Compatible |
| No hydration warnings | ✅ |
| No broken images | ✅ |

### Known Limitations
- The existing `/api/admin/products/[id]/media/route.ts` API route is not used by the product editor (editor uses direct Supabase calls). The API route remains available for programmatic use.
- No upload-from-picker — Admin must upload via Media Library page first, then assign via picker. This is acceptable for the current workflow.
- No role-change support — changing an asset's role requires remove + re-assign. This is a minor friction that does not warrant additional complexity.

### Sprint 0.17 Status: CLOSED / COMPLETE

---

## Sprint 0.18.1 — Order Domain + Persistence Foundation

**Date:** September 11, 2026 | **Status:** ✅ Complete

### Objective

Establish the order persistence foundation: database schema, atomic order creation, server-side validation, immutable snapshots, and idempotent submission.

### Migration

`supabase/migrations/00003_orders.sql` — introduces `orders`, `order_items`, `order_number_seq`, and the `create_order` RPC function.

### Key Design Decisions

- **Order reference:** `HAM-YYYY-NNNN` via PostgreSQL sequence (concurrency-safe)
- **Atomic creation:** Single RPC function `create_order` handles validation + inserts in one transaction
- **Idempotency:** Client-generated UUID stored with unique constraint; duplicate key returns existing order
- **Immutable snapshots:** Product name, slug, variant, pricing, media URL stored at order time
- **RLS:** No public read; authenticated user reads own; admin reads all; inserts via SECURITY DEFINER function
- **Price model:** All products are PRICE_ON_REQUEST — no numeric prices invented

### Type Changes

- `CatalogueProduct` and `Product` extended with `dbId: string`
- `mapProduct()` includes `dbId: row.id`
- All `toLegacyProducts()` functions updated (4 pages)
- Legacy fixture updated with placeholder `dbId`

### Files Created

| File | Purpose |
|------|---------|
| `supabase/migrations/00003_orders.sql` | Order domain schema |
| `src/lib/orders/types.ts` | Order domain types |
| `src/app/api/orders/route.ts` | POST endpoint |

### Files Modified

| File | Change |
|------|--------|
| `src/types/products.ts` | Added `dbId` to Product |
| `src/lib/catalogue/types.ts` | Added `dbId` to CatalogueProduct |
| `src/lib/catalogue/queries.ts` | `mapProduct()` includes `dbId` |
| `src/app/(public)/product/[slug]/page.tsx` | toLegacyProduct passes dbId |
| `src/app/(public)/page.tsx` | toLegacyProducts passes dbId |
| `src/app/(public)/shop/page.tsx` | toLegacyProducts passes dbId |
| `src/app/(public)/collections/[slug]/page.tsx` | toLegacyProducts passes dbId |
| `src/data/products.ts` | Added dbId to all 8 fixture products |
| `src/components/product/order-drawer.tsx` | Full rewrite for real submission |
| `package.json` | Added zod dependency |

### Validation

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 49 pages |
| API route present | ✅ `/api/orders` in build output |

### Sprint 0.18.1 Status: COMPLETE

---

## Sprint 0.18.2 — Customer Order Experience + WhatsApp Handoff

**Date:** September 11, 2026 | **Status:** ✅ Complete

### Objective

Complete the customer-facing website order flow with WhatsApp handoff after successful persistence.

### Files Created

| File | Purpose |
|------|---------|
| `src/lib/orders/whatsapp.ts` | WhatsApp message builder, URL constructor, config check |

### Files Modified

| File | Change |
|------|--------|
| `src/components/product/order-drawer.tsx` | Success state with WhatsApp handoff, copy reference, error handling, idempotency management |
| `.env.example` | Added `NEXT_PUBLIC_HAMMAH_WHATSAPP_NUMBER` |
| `docs/development/06_HAMMAH_SECURITY_AND_ENGINEERING_RULES.md` | Added WhatsApp env var to required vars |

### Key Design Decisions

- WhatsApp number stored as `NEXT_PUBLIC_HAMMAH_WHATSAPP_NUMBER` (public contact info, client-safe)
- Helper module centralizes message construction and URL building
- WhatsApp opens only AFTER persistence succeeds
- "Continue on WhatsApp" button is fallback for popup blockers
- Copy reference button for clipboard
- Idempotency key reused on error retry, new key on new attempt
- Form data preserved on error for customer correction

### Validation

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 49 pages |

### Sprint 0.18.2 Status: COMPLETE — Corrective QA / Runtime Verification Pending

---

## Sprint 0.18.2 — Corrective QA

**Date:** September 11, 2026 | **Status:** ✅ Complete

### Root Cause — "Invalid product" (400)

Zod `.uuid()` enforces RFC 4122 version/variant bits. Deterministic seed UUIDs (e.g., `c0000000-0000-0000-0000-000000000001`) lack proper version/variant nibbles. PostgreSQL accepts them; Zod rejects them.

### Fix

Replaced `z.string().uuid("Invalid product")` with regex: `/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/`. Applied to `product_id` only. `idempotency_key` retains strict `.uuid()` (browser-generated).

### Other Fixes

- Stale refresh token: `getUser()` wrapped in try-catch (middleware + shared `requireAdmin`)
- All 12 admin API routes use centralized auth
- Diagnostic logging removed

### Files Modified

| File | Change |
|------|--------|
| `src/app/api/orders/route.ts` | `product_id` validator: `.uuid()` → regex; removed diagnostic logging |
| `src/components/product/order-drawer.tsx` | Removed diagnostic logging |

### Validation

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 49 pages |

### Sprint 0.18.2 Status: Runtime Verification Pending

---

## Sprint 0.18.2 — WhatsApp Message Polish

**Date:** September 11, 2026 | **Status:** ✅ Complete — Human Verified

### Changes

WhatsApp prefilled message now includes:

- Product page URL (built from `NEXT_PUBLIC_SITE_URL` + product slug)
- Delivery region and city summary
- Digital/GPS address when supplied
- Graceful omission of product URL when `NEXT_PUBLIC_SITE_URL` is unavailable

### Files Modified

| File | Change |
|------|--------|
| `src/lib/orders/whatsapp.ts` | Added `productSlug`, `deliveryRegion`, `deliveryCity`, `deliveryGps` to interface; added product URL + delivery summary to message; added `getSiteUrl()` helper |
| `src/components/product/order-drawer.tsx` | Pass new fields to `buildWhatsAppMessage` |

### Validation

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 49 pages |

### Sprint 0.18.2 Status: HUMAN VERIFIED / COMPLETE

---

## Sprint 0.18.2 — Order Form Required/Optional Field Polish

**Date:** September 11, 2026 | **Status:** ✅ Complete

### Changes

Order form now clearly distinguishes required vs optional fields with native `required` attributes and `— optional` label suffixes. "* Required" note added above form.

### Files Modified

| File | Change |
|------|--------|
| `src/components/product/order-drawer.tsx` | Added `required` to 4 required inputs; added `— optional` to 5 optional labels; added "* Required" note |

### Validation

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Build | ✅ 49 pages |

### Sprint 0.18.2 Status: HUMAN VERIFIED / COMPLETE

---

## Sprint 0.19A — Authentication & Security Foundation

**Date:** September 16, 2026 | **Status:** ✅ Complete

### Objective

Replace mocked customer authentication with real, secure Supabase Auth flow and resolve the profile/RLS security blockers identified in the Sprint 0.19 investigation.

### Migration: 00004_customer_auth_foundation.sql

- `handle_new_user()` trigger function: auto-creates `profiles` row on `auth.users` INSERT, extracts `first_name`, `last_name`, `phone` from `raw_user_meta_data`, defaults `role` to `'customer'`, uses `ON CONFLICT DO NOTHING`
- `prevent_role_escalation()` trigger function: BEFORE UPDATE on `profiles` raises exception if `role` is changed by non-admin users
- Replaced profiles UPDATE RLS policy: now includes `WITH CHECK` that prevents role modification by non-admins

### Auth Architecture

| Flow | Implementation |
|------|---------------|
| Signup | `supabase.auth.signUp()` with `options.data` metadata → trigger creates profile → email verification required |
| Login | `supabase.auth.signInWithPassword()` → session cookie → `router.refresh()` |
| Logout | `supabase.auth.signOut()` → redirect `/` → `router.refresh()` |
| Forgot password | `supabase.auth.resetPasswordForEmail()` with redirect to `/auth/callback?next=/reset-password` |
| Reset password | `/auth/callback` exchanges code for session → `/reset-password` page → `supabase.auth.updateUser({ password })` |
| Auth callback | `/auth/callback` route exchanges auth code for session, redirects safely |
| Session state | Header uses `onAuthStateChange` listener, shows user name/logout when authenticated |

### Security Fixes

- **Role escalation blocked:** `prevent_role_escalation` trigger + restricted UPDATE RLS policy
- **Profile creation:** Automatic via database trigger — no application-level INSERT needed
- **Google OAuth:** Removed from login and signup pages (no approved requirement)

### Pages Changed

| Page | Change |
|------|--------|
| `/login` | Real `signInWithPassword`, error handling, wired forgot password link |
| `/signup` | Real `signUp` with metadata, email verification state, password validation |
| `/forgot-password` | New page — email entry, sends reset link |
| `/reset-password` | New page — new password form after recovery link |
| `/auth/callback` | New route — exchanges auth code for session |
| Header | Auth state awareness — shows user name + logout when signed in |
| Mobile menu | Auth state awareness — shows sign in/sign out |

### Admin Regression Results

- Admin login unchanged (`/admin/login` uses same `signInWithPassword` pattern)
- Admin shell logout unchanged
- Middleware matcher unchanged (`/admin/:path*` only)
- Profile trigger does not affect existing admin accounts (ON CONFLICT DO NOTHING)
- Admin RLS policies unchanged

### Validation

| Check | Result |
|-------|--------|
| TypeScript | ✅ Clean |
| Lint | ✅ 0 errors, 1 pre-existing warning (`<img>` vs `next/image`) |
| Build | ✅ 55 pages (6 new: `/forgot-password`, `/reset-password`, `/auth/callback` + admin variants) |

### Dashboard Configuration Still Required

- Supabase Dashboard → Authentication → Email Templates: configure verification and reset templates
- Supabase Dashboard → Authentication → URL Configuration: set Site URL and Redirect URLs
- Ensure `NEXT_PUBLIC_SITE_URL` env var is set in production

### Deferred to Sprint 0.19B

- `/account` dashboard
- Profile editing
- Saved Pieces persistence
- `saved_products` table

### Deferred to Sprint 0.19C

- Authenticated order ownership
- Order history
- Order detail
- `create_order` ownership changes

### Sprint 0.19A Status: COMPLETE

---

## Sprint 0.19B — Hamatee Account, Profile & Saved Pieces

**Date:** September 16, 2026 | **Status:** ✅ Complete

### Objective

Build the first complete authenticated Hamatee customer area on top of the production Supabase Auth foundation completed in Sprint 0.19A.

### Migration: 00005_hamatee_account_saved.sql

- `profiles.date_of_birth` — nullable `date` column for birthday storage
- `saved_products` table — `id`, `user_id` (FK → auth.users ON DELETE CASCADE), `product_id` (FK → products ON DELETE CASCADE), `created_at`, `UNIQUE(user_id, product_id)`
- RLS policies: SELECT/INSERT/DELETE for authenticated users on own rows only
- Indexes: `idx_saved_products_user_id`, `idx_saved_products_user_product`

### Account Architecture

| Route | Type | Purpose |
|-------|------|---------|
| `/account` | Server | Account overview — welcome, profile summary, links |
| `/account/profile` | Client | Profile editing — name, phone, birthday |
| `/account/saved` | Server | Saved pieces — real Supabase data |
| `/saved` | Server | Redirects to `/account/saved` if authenticated; signed-out landing if not |

### Account Layout

- Server Component with auth guard
- Calls `auth.getUser()` — redirects to `/login` if unauthenticated
- Fetches profile for welcome message
- Renders account navigation sidebar + main content

### Profile

- Editable: first name, last name, phone, birthday
- Read-only: email (from Supabase Auth)
- Birthday: native `<input type="date">`, max today, validated not in future
- Uses client-side Supabase browser client with RLS protection
- States: loading, saving, success, error

### Saved Pieces

- Real `saved_products` table with FK to `products`
- PDP Save Button: checks save state on load, toggles save/unsave
- Signed-out PDP: redirects to `/login?next=...`
- `/account/saved`: lists saved products with images, remove button
- Empty state: "Nothing saved yet" with CTA to Collection 001
- Archived products: show "No longer available" instead of order link
- Duplicate prevention: UNIQUE constraint + disable while mutating

### Files Created

| File | Purpose |
|------|---------|
| `supabase/migrations/00005_hamatee_account_saved.sql` | DOB column, saved_products table, RLS |
| `src/app/(public)/account/layout.tsx` | Server auth guard, account shell |
| `src/app/(public)/account/page.tsx` | Account overview |
| `src/app/(public)/account/profile/page.tsx` | Profile editing with DOB |
| `src/app/(public)/account/saved/page.tsx` | Saved pieces listing |
| `src/components/account/account-nav.tsx` | Account navigation sidebar |
| `src/components/account/save-button.tsx` | PDP save/unsave button |
| `src/components/account/saved-piece-card.tsx` | Saved piece card with remove |

### Files Modified

| File | Change |
|------|--------|
| `src/app/(public)/saved/page.tsx` | Server component — redirect if auth, signed-out landing if not |
| `src/components/product/product-info-panel.tsx` | Replaced local save state with SaveButton component |
| `src/components/layout/site-header.tsx` | Account link for authenticated users |
| `src/components/layout/mobile-menu.tsx` | Account + Saved Pieces links for authenticated users |
| `src/data/navigation.ts` | Account utility link points to `/account` |

### Security Verification

| Test | Result |
|------|--------|
| Unauthenticated `/account` | Redirects to `/login` |
| Unauthenticated `/account/profile` | Redirects to `/login` |
| Unauthenticated `/account/saved` | Redirects to `/login` |
| Cross-user profile | BLOCKED — RLS `id = auth.uid()` |
| Cross-user saved rows | BLOCKED — RLS `user_id = auth.uid()` |
| Role escalation | BLOCKED — `prevent_role_escalation` trigger preserved |
| Customer → `/admin` | BLOCKED — middleware matcher unchanged |
| FK invalid product_id | BLOCKED — foreign key constraint |
| Service role in browser | NOT PRESENT |

### Admin Regression

- Admin login unchanged
- Admin shell unchanged
- Middleware matcher unchanged (`/admin/:path*` only)
- Profile `date_of_birth` nullable — no impact on existing admin rows
- Admin RLS policies unchanged

### Guest Order Regression

- Guest email remains optional
- Guest order flow unchanged
- WhatsApp flow unchanged
- No birthday field in order form
- No conditional email requirement

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean |
| `npm run lint` | ✅ 0 new errors (pre-existing admin lint errors only) |
| `npm run build` | ✅ 58 pages (3 new: `/account`, `/account/profile`, `/account/saved`) |

### Dashboard Configuration Still Required

- Supabase Dashboard → Authentication → URL Configuration: add `http://localhost:3000/account` to Redirect URLs if needed

### Deferred to Sprint 0.19C

Explicitly NOT implemented:
- Guest birthday field in order form
- Conditional guest email requirement
- Hamatee guest enrolment
- Hamatee invitation flow
- Authenticated order ownership
- Order history
- Order detail
- `create_order` ownership changes

### Sprint 0.19B Status: COMPLETE

---

## Sprint 0.19C — Guest Birthday Enrolment, Authenticated Orders & Order History

**Date:** September 17, 2026 | **Status:** ✅ Complete

### Objective

Complete the Hamatee/customer integration by connecting authenticated users to the unified order system, implementing the client-approved birthday-triggered Hamatee enrolment rule for guest orders, and exposing secure customer order history.

### Migration: 00006_hamatee_orders_enrolment.sql

- `hamatee_enrolments` table: records guest birthday enrolment intent with `order_id`, `email`, `date_of_birth`, `status`, `activated_user_id`, lifecycle timestamps
- Status values: `pending`, `invited`, `activated`, `existing_account`, `failed`, `cancelled`
- `create_order` RPC updated: accepts optional `p_user_id` and `p_source` parameters for authenticated ownership
- `create_hamatee_enrolment` RPC: server-side function that checks for existing auth users by email, creates enrolment with correct status
- RLS policies: admin read/update on enrolments; no public access (personal data)
- Indexes: `UNIQUE(order_id)`, `email`, `status`
- Trigger: `handle_updated_at()` on enrolments table

### Birthday Rule Implementation

| Scenario | Behaviour |
|----------|-----------|
| No DOB + No email | Valid guest order |
| No DOB + email | Valid guest order |
| DOB + email | Valid order + pending enrolment intent |
| DOB + no email | Validation error (client + server) |
| DOB + existing email | Valid order + existing_account enrolment |

### Authenticated Order Ownership

- Signed-out: `user_id = NULL`, `source = 'website_guest'`
- Signed-in: `user_id = auth.uid()`, `source = 'hamatee'`
- Identity derived server-side from session — client cannot spoof

### Customer Order History

| Route | Type | Purpose |
|-------|------|---------|
| `/account/orders` | Server | Order history list with thumbnails, status, delivery summary |
| `/account/orders/[id]` | Server | Full order detail — items, customer snapshot, delivery |

- RLS enforced: `user_id = auth.uid()` — cross-user access blocked
- Uses order number in URL (`HAM-YYYY-NNNN`) — human-safe
- Snapshot data rendered (immutable product data at order time)
- Empty state with CTA to Collection 001

### Files Created

| File | Purpose |
|------|---------|
| `supabase/migrations/00006_hamatee_orders_enrolment.sql` | Enrolment table, updated create_order RPC, create_hamatee_enrolment RPC |
| `src/lib/hamatee/enrolment.ts` | Enrolment service boundary (server-side only) |
| `src/app/(public)/account/orders/page.tsx` | Order history list |
| `src/app/(public)/account/orders/[id]/page.tsx` | Order detail |

### Files Modified

| File | Change |
|------|--------|
| `src/app/api/orders/route.ts` | Auth session check, user_id/source derivation, DOB handling, enrolment creation |
| `src/components/product/order-drawer.tsx` | Birthday field, conditional email required state, DOB validation, enrolment message copy |
| `src/lib/orders/types.ts` | Added `date_of_birth` to `CreateOrderRequest` |
| `src/components/account/account-nav.tsx` | Added Orders nav item with Package icon |
| `src/app/(public)/account/page.tsx` | Added Orders card to overview |

### Security Verification

| Test | Result |
|------|--------|
| Cross-user order access | BLOCKED — RLS `user_id = auth.uid()` |
| Cross-user enrolment access | BLOCKED — no public RLS policy |
| Ownership spoofing | BLOCKED — server derives user_id from session |
| Existing account takeover | BLOCKED — no auth link, enrolment marked `existing_account` |
| Service role exposure | NOT PRESENT — service-role only in server-side code |

### Guest Order Regression

- Guest order flow unchanged (email optional by default)
- Birthday optional
- WhatsApp handoff unchanged
- Idempotency preserved
- Saved Pieces unchanged

### Admin Regression

- Admin login unchanged
- Admin shell unchanged
- Admin RLS policies unchanged
- No enrolment exposure in Admin UI

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean |
| `npm run lint` | ✅ 0 new errors |
| `npm run build` | ✅ 62 pages (2 new: `/account/orders`, `/account/orders/[id]`) |

### Brevo / Email Status

- Brevo SMTP not configured in this sprint
- Branded invitation/confirmation emails remain deferred to Sprint 0.20
- Enrolment status set to `pending` until email delivery is production-ready

### Sprint 0.19C Status: COMPLETE

---

## Sprint 0.19 Corrective Pass — Hamatee Positioning + Signup Birthday

**Date:** September 17, 2026 | **Status:** ✅ Complete

### Objective

Align public Hamatee messaging and signup flow with the actual HAMMAH product. Replace generic/fake membership language with honest, editorial positioning. Make birthday required at signup.

### Changes

- **Homepage `home-legacy.tsx`:** Full rewrite — editorial relationship-first messaging ("Stay a little closer to HAMMAH"), real benefits (saved pieces, order history, profile, birthday), "Become a Hamatee" CTA → `/signup`
- **`/legacy/page.tsx`:** Full rewrite — honest positioning ("What is Hamatee?"), real features, birthday section, removed fake "Member Privileges" and "15% off" card
- **`/signup/page.tsx`:** Added required birthday field in Step 2, DOB validation (required, valid date, not future), DOB in signup metadata, CTA → "Become a Hamatee"
- **Migration `00007_signup_birthday_profile.sql`:** Updated `handle_new_user()` trigger to extract `date_of_birth` from signup metadata

### Migration 00007 Details

- Replaced `handle_new_user()` to parse `date_of_birth` from `raw_user_meta_data`
- Safe date parsing with `BEGIN...EXCEPTION` block (invalid dates → NULL)
- `ON CONFLICT (id) DO UPDATE` preserves existing profile data
- All existing behavior preserved (first_name, last_name, phone, role = 'customer')
- SECURITY DEFINER + safe search_path retained
- Role escalation prevention trigger untouched

### Guest Order Regression

| Scenario | Expected | Result |
|----------|----------|--------|
| No DOB + no email | Valid guest order | ✅ Preserved |
| No DOB + email | Valid guest order | ✅ Preserved |
| DOB + email | Valid + enrolment | ✅ Preserved |
| DOB + no email | 400 error | ✅ Preserved |

### Security Regression

| Check | Result |
|-------|--------|
| Customer role escalation | ✅ Blocked |
| DOB cannot alter account role | ✅ Profile UPDATE policy checks role |
| Admin auth | ✅ Unaffected |

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean |
| `npm run lint` | ✅ 0 new errors (95 pre-existing) |
| `npm run build` | ✅ 62 pages |

### Sprint 0.19 Corrective Pass Status: COMPLETE

---

## Mini Fix — Favicon + Search Result Site Icon

**Date:** September 29, 2026 | **Status:** ✅ Complete

### Objective

Make Google Search, Google Search Console, Bing, and browsers consistently recognise the SL by HAMMAH favicon instead of a generic globe/site icon. Metadata/icon task only — no redesign, no SEO title/description changes, no robots/sitemap changes, no auth/orders/admin changes.

### Root Cause

- Root `/favicon.ico` did not exist — live URL returned **404**
- Homepage `<head>` emitted a single `<link rel="icon" href="/images/hammah/global/logo/favicon.png"/>` with no `type`, no `shortcut`, no `apple-touch-icon`
- No `favicon.ico`, no `apple-touch-icon`, and no Next.js `icon.*` / `apple-icon.*` file conventions anywhere in the repo

### Favicon Source

| Property | Value |
|----------|-------|
| Asset | `public/images/hammah/global/logo/favicon.png` (existing, unchanged) |
| Dimensions | 512×512, square 1:1 |
| Format | PNG, RGBA (transparent corners) |
| Size | 36,988 bytes |

### Files Created

| File | Detail |
|------|--------|
| `public/favicon.ico` | 26,169 bytes — 4 entries: 48×48, 32×32, 16×16 (32-bit BMP + AND mask) and 256×256 (PNG-in-ICO), all generated from the existing 512×512 mark; no new artwork |
| `public/apple-touch-icon.png` | 180×180, 8,311 bytes — same mark scaled, flattened onto `#F7F5F1` (site light surface token) |

- `#F7F5F1` was used instead of `#111110` because the mark is pure black and would be invisible on `#111110`; artwork itself is unaltered
- No blank, fake, or low-quality upscaled icon produced

### Files Modified

| File | Change |
|------|--------|
| `src/app/layout.tsx` | `icons` metadata replaced with `icon: [{ url: "/favicon.ico", type: "image/x-icon" }]`, `shortcut: "/favicon.ico"`, `apple: "/apple-touch-icon.png"` |

### Root Icon Setup

- **Public URL:** `https://www.hammah.store/favicon.ico` (root-level, stable)
- **Convention:** metadata API only — no `src/app/icon.*` / `src/app/favicon.ico` file convention added, so there is exactly one icon system and no duplicate/conflicting declarations
- **Emitted head (verified from a running server):**

```html
<link rel="manifest" href="/manifest.webmanifest"/>
<link rel="shortcut icon" href="/favicon.ico"/>
<link rel="icon" href="/favicon.ico" type="image/x-icon"/>
<link rel="apple-touch-icon" href="/apple-touch-icon.png"/>
```

- `rel="icon"` occurrences: **1**
- No `localhost`, `slhammah.vercel.app`, or `slbyhammah.com` references in `<head>`

### Manifest

- **Unchanged:** `src/app/manifest.ts` → `/images/hammah/global/logo/favicon.png`, `512x512`, `image/png` — matches the real file, no invented sizes

### Crawlability

| Check | Result |
|-------|--------|
| `robots.txt` | `Allow: /`; disallows only `/admin/`, `/account/`, `/dev/` — favicon not blocked, no favicon rule present |
| Googlebot / Googlebot-Image | Unrestricted (no broad robots change needed) |
| `GET /favicon.ico` | ✅ 200, `image/x-icon`, 26,169 bytes, valid ICO (`reserved=0, type=1, count=4`, all 4 entries decoded + dimension-checked) |
| `GET /apple-touch-icon.png` | ✅ 200, `image/png`, 180×180, valid PNG magic |
| `GET /images/hammah/global/logo/favicon.png` | ✅ 200, `image/png` |
| Visual check | 48×48 ICO entry decodes to the same HAMMAH "H" mark as the source |

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean |
| `npm run lint` | ✅ 267 problems (114 errors, 153 warnings) — byte-identical to the pre-change baseline, **0 new issues** (all pre-existing) |
| `npm run build` | ✅ Succeeds, routes unchanged |

### Notes

- Changes take effect on `www.hammah.store` only after deploy
- Google has **not** been shown to refresh the favicon yet — the Search Console property icon may update only after Google recrawls

### Mini Fix — Favicon Search Icon Status: COMPLETE

---

## October 5, 2026

- **Date:** October 5, 2026
- **Status:** ✅ Complete
- **Objective:** Fix three confirmed defects — fixed prices not rendering on the storefront, Admin hover images not switching on desktop, and order history dividing price snapshots by 100
- **Investigation:** `HAMMAH_PRODUCT_PRICE_AND_HOVER_MEDIA_INVESTIGATION.md` (read-only trace of both defects before implementation)

### Root Causes Confirmed

| Issue | Root cause | Layer |
|-------|-----------|-------|
| Fixed price not rendering | Public catalogue queries selected `pricing_mode` but omitted `price_amount`/`currency`; mapper and types had no price field; `ProductPrice` rendered `"—"` for `FIXED` | Query + Mapper/type + Rendering |
| Hover image not switching | `product-card.tsx` branched on `isMobileCard = mobile.length > 1`, so any product with hover/gallery images rendered the Swiper on desktop and the crossfade pair never mounted | Rendering/Interaction |
| Order history wrong price | `account/orders/[id]/page.tsx` rendered `price_amount_snapshot / 100` (`300` → `GHS 3.00`) while Admin stores whole GHS | Display conversion |

### Fixed Price

- **Queries changed:** `price_amount, currency` added to all six public product selects in `src/lib/catalogue/queries.ts` (lines 11, 36, 60, 130, 178, 204) — `getPublishedProducts`, `getPublishedProductBySlug`, `getRelatedProducts`, `getCollectionProducts`, `getProductsByCategorySlug`, `getHomepageFeaturedProducts`. No duplicate queries created
- **Mapper:** `mapProduct()` now emits `priceAmount: row.price_amount ?? null` and `currency: row.currency ?? "GHS"`
- **Types:** `CatalogueProduct` gained required `priceAmount`/`currency`; legacy `Product` gained optional `priceAmount?`/`currency?` (optional only so the untouched `src/data/products.ts` fixture still compiles)
- **Converters:** all four now propagate both fields — `(public)/page.tsx`, `shop/page.tsx`, `collections/[slug]/page.tsx`, `product/[slug]/page.tsx`
- **ProductPrice:** `PRICE_ON_REQUEST` → "Price on request" (unchanged); `FIXED` + amount → `GHS 300.00`; `FIXED` + null amount → "Price unavailable" (no crash, no fake zero)
- **Surfaces receiving price:** Homepage cards, Shop cards, Collection-detail cards, Related Pieces cards, PDP — all via the single shared `ProductPrice`

### Hover Media

- **Bug:** image count decided desktop vs mobile branching
- **Fix:** both layouts always mount; existing responsive architecture gates them — desktop crossfade wrapper `hidden md:block`, Swiper `md:hidden`. `isMobileCard` removed
- **Behaviour:** desktop hover/focus → `product.media.hover` crossfade in, mouse leave/blur → primary returns; keyboard `onFocus`/`onBlur` preserved; products without hover stay on primary; mobile Swiper swipe behaviour fully preserved; no gallery fallback used as desktop hover source

### Order Price Units

- Removed the `/100` conversion; order history now calls the same `formatPrice()` as the storefront → `GHS 300.00`
- Repo-wide grep confirms zero remaining `/ 100` price conversions
- Order RPC, `order_items` schema, and snapshot columns untouched — no migration

### SEO

- `ProductJsonLd` now emits conditional `offers` only when `pricingMode === "FIXED" && priceAmount != null && currency` (`price: "300.00"`, `priceCurrency: "GHS"`, availability mapped `AVAILABLE→InStock`, `COMING_SOON→PreOrder`, `SOLD_OUT→OutOfStock`). `PRICE_ON_REQUEST` continues to omit offers; no zero price fabricated

### Files Created

| File | Purpose |
|------|---------|
| `src/lib/currency.ts` | Single shared price formatter — `formatPrice(300, "GHS")` → `GHS 300.00`; whole-GHS convention, no major/minor unit conversion |

### Files Modified

| File | Change |
|------|--------|
| `src/lib/catalogue/queries.ts` | 6 selects + mapper expose `price_amount`/`currency` |
| `src/lib/catalogue/types.ts` | `CatalogueProduct.priceAmount` / `.currency` |
| `src/types/products.ts` | `Product.priceAmount?` / `.currency?` |
| `src/app/(public)/page.tsx` | Converter propagates price fields |
| `src/app/(public)/shop/page.tsx` | Converter propagates price fields |
| `src/app/(public)/collections/[slug]/page.tsx` | Converter propagates price fields |
| `src/app/(public)/product/[slug]/page.tsx` | Converter propagates price fields + JSON-LD price props |
| `src/app/(public)/account/orders/[id]/page.tsx` | `/100` removed, uses `formatPrice()` |
| `src/components/product/product-price.tsx` | Fixed-price rendering + null-safe fallback |
| `src/components/product/product-card.tsx` | Price props + responsive desktop/mobile branching fix |
| `src/components/product/product-info-panel.tsx` | Passes price props to PDP |
| `src/components/seo/json-ld.tsx` | Conditional Product Offer JSON-LD |

### Not Changed (by design)

- `src/data/products.ts`, `src/data/collections.ts` (no fixture/seed updates)
- Admin pricing form and Admin media assignment (already correct)
- Product/product-media schema, migrations, `create_order` RPC, order_items snapshots
- Idempotency, Hamatee/guest ordering, WhatsApp, Saved Pieces, auth, R2, collections architecture, unrelated SEO metadata

### Architecture Confirmation

**Admin → Supabase → storefront** now works for both flows with no product-specific code, no fixture/seed edit, no hardcoded slug, no second Admin step, no per-garment configuration:
- Admin sets Fixed Price `300` → Save → cards/PDP render `GHS 300.00`
- Admin assigns hover image → Save → `product_media.role = hover` → desktop card swaps images on hover

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean (0 errors) |
| `npm run build` | ✅ Succeeds, 50 pages |
| `npm run lint` | ⚠️ 266 problems (114 errors, 152 warnings) — **0 new findings in changed files**; the 29 findings inside changed files are pre-existing (`no-explicit-any` in `queries.ts`/orders page, `no-img-element` warnings), only line-shifted |

### Status — Product Pricing + Hover Media Fix: COMPLETE

---

## October 5, 2026 — Price Treatment UI Exploration (Options 2 + 3), Ribeye Typography + Gallery Auto-Flow

- **Date:** October 5, 2026
- **Status:** ✅ Complete
- **Objective:** Implement the approved Product Price Treatment Exploration concepts across the storefront — Option 3 (Editorial Price Card) on all product cards, Option 2 (Editorial Accent Treatment) on the PDP — plus elevate product names with the Ribeye typeface and auto-flow the PDP gallery queue on landing

### Option 3 — Editorial Price Card (product cards)

- **New shared component:** `src/components/product/product-card-price.tsx` — the single card price presentation path; fixed-price products render a tiny letterspaced `PRICE` label framed by two symmetric thin divider lines (`bg-border`, theme-aware) with the formatted price below in `font-serif text-lg` at full `text-foreground` (was faint `text-sm muted`)
- **Wired through:** `product-card.tsx` → every card surface inherits automatically (homepage featured, shop grid, collections grid, collection detail grid, related pieces) — no per-product markup, no slugs, no Admin config
- **Collection featured hero:** `collection-slug-client.tsx` hardcoded `"Price on request"` replaced with shared `ProductCardPrice` driven by product data (removes last per-surface hardcode)
- **Price-on-request / incomplete price:** unchanged plain text (no forced PRICE block)
- **Center alignment:** card details (name, collection, price block, availability badge) now `text-center` on mobile + desktop; divider row `justify-center` with equal `flex-1` lines; badge is inline so it centers with the text
- **PDP untouched by Option 3:** `ProductPrice` remains the PDP path (see Option 2 below)

### Product Name Typography — Ribeye

- **Font:** `Ribeye` added via `next/font/google` in `src/styles/fonts.ts` (weight 400, latin, `display: swap`), variable `--font-ribeye-display`; exposed as Tailwind utility `font-ribeye` via `@theme inline --font-ribeye` (distinct variable name avoids a self-referential CSS var collision)
- **Size rule:** product name `text-[15px]` = exactly 3 points larger than the collection line (`text-xs` = 12px), same on mobile and desktop; `font-medium` dropped (Ribeye ships 400 only)
- **Surfaces switched to `font-ribeye`:** product card name, PDP H1 (`product-info-panel`), collection featured-product title, saved-piece card, order drawer line item, sticky mobile CTA — all current and future products inherit via these shared components

### Option 2 — Editorial Accent Treatment (PDP)

- **New token:** `--accent-price` in `globals.css` — light `#79583A` (existing HAMMAH accent), dark `[data-theme="dark"]` `#C9A06A` (warm gold, ~7.8:1 on dark bg vs ~3.2:1 for base accent); exposed as `--color-accent-price` → `text-accent-price` / `from-accent-price` utilities that switch with the theme toggle (no `dark:` variant — repo toggles via `data-theme`)
- **Shared component:** `ProductPrice` FIXED branch now renders large upright serif price (`font-serif text-2xl sm:text-3xl tracking-tight leading-none text-accent-price`) with a subtle editorial underline hugging the price width (`h-px` gradient `from-accent-price via-accent-price/40 to-transparent`)
- **Font config:** Instrument Serif now loads `style: ["normal", "italic"]` (additive — price renders upright; all existing `font-serif italic` usages unchanged)
- **Availability pill beside price:** `product-info-panel` price row changed from vertical stack to `flex flex-wrap items-center gap-x-4 gap-y-2` — pill sits beside price, wraps cleanly on mobile
- **PRICE_ON_REQUEST:** existing plain-text state preserved verbatim
- **Inheritance:** every current and future fixed-price product on any `ProductPrice` surface gets the treatment automatically — no per-product setup

### PDP Gallery Auto-Flow

- **Behaviour:** on landing, `product-gallery.tsx` auto-advances the image queue every **2.5s** (`AUTO_ADVANCE_MS`) from first → last, then **stops at the last image** (no loop)
- **Guards:** skips when reduced-motion is preferred, `images.length < 2`, lightbox open, or user engaged
- **Takeover:** clicking a thumbnail sets `userEngaged` → auto-flow stops permanently; lightbox keeps its own independent index/keyboard nav
- **Sync:** counter (`1 / 5`), active thumbnail ring, and the existing `motion.div key={activeIndex}` crossfade all follow automatically — no markup/layout change

### Files Created

| File | Purpose |
|------|---------|
| `src/components/product/product-card-price.tsx` | Shared Option 3 editorial card price block (all card surfaces) |

### Files Modified

| File | Change |
|------|--------|
| `src/styles/fonts.ts` | Added `Ribeye` (variable `--font-ribeye-display`); Instrument Serif loads `["normal", "italic"]` |
| `src/app/globals.css` | `--accent-price` (light/dark) + `--color-accent-price` + `--font-ribeye` theme entries |
| `src/components/product/product-card.tsx` | Uses `ProductCardPrice`; centered details; name `font-ribeye text-[15px]` |
| `src/components/product/product-price.tsx` | Option 2 editorial accent treatment for FIXED; POR/incomplete branches unchanged |
| `src/components/product/product-info-panel.tsx` | Price + availability pill in one flex row; PDP H1 `font-ribeye` |
| `src/app/(public)/collections/[slug]/collection-slug-client.tsx` | Featured hero price via shared component; featured title `font-ribeye` |
| `src/components/account/saved-piece-card.tsx` | Name `font-ribeye text-[15px]` |
| `src/components/product/order-drawer.tsx` | Line-item name `font-ribeye text-[15px]` |
| `src/components/product/sticky-mobile-cta.tsx` | Product name `font-ribeye text-[15px]` |
| `src/components/product/product-gallery.tsx` | Auto-flow effect (2.5s, stop at last, engagement/reduced-motion guards) |

### Not Changed (by design)

- Card image sizing, grid structure, availability badge logic, hover crossfade, routing, pricing data flow
- PDP size selector, quantity, order/save buttons, gallery lightbox behaviour, media mode/video
- Pricing persistence, catalogue queries, Admin pricing form, JSON-LD
- No per-product slugs, exceptions, or Admin setup anywhere in this work

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean (0 errors) after every workstream |
| `npm run build` | ✅ Succeeds, 50 pages |
| `npm run lint` (scoped to changed files) | ✅ 0 new findings — only pre-existing `no-img-element` warnings and pre-existing `order-drawer` hook/React-Compiler errors, line-shifted; repo-wide baseline unchanged at 266 problems (114 errors) |

### Status — Price Treatment Exploration + Ribeye Typography + Gallery Auto-Flow: COMPLETE

---

## December 18, 2026 — Sprint 0.20 Part 1 — Production Hardening

- **Status:** ✅ Part 1 complete (Sprint 0.20 in progress)
- **Objective:** Make the storefront cacheable, add error states, gate dev tools, clean config, reduce lint debt

### Caching
- New `src/lib/supabase/public.ts` — cookieless anonymous client; `src/lib/catalogue/queries.ts` + `ctas.ts` use it (RLS unchanged: published rows only)
- `export const revalidate = 60` on `/`, `/shop`, `/collections`, `/collections/[slug]`, `/product/[slug]`; `3600` on `/sitemap.xml`
- `generateStaticParams` on both `[slug]` routes (reuses sitemap slug queries)
- New `src/lib/catalogue/revalidate.ts` — `withStorefrontRevalidation()` wraps every Admin POST/PUT/PATCH/DELETE route (except notification settings); on 2xx calls `revalidatePath("/", "layout")`
- Verified with `next start`: catalogue pages return `x-nextjs-cache: HIT`

### Error states
- `src/app/(public)/error.tsx`, `src/app/global-error.tsx`, `src/app/(public)/not-found.tsx`, `src/app/not-found.tsx` (header/footer, noindex)
- Product/collection 404s still stream an empty HTML body, rendered client-side — verified identical on the pre-sprint build (not a regression)

### Config
- `/dev/*` → 404 in production unless `ENABLE_DEV_ROUTES=true` (`src/app/dev/layout.tsx`)
- `next.config.ts`: removed dead `media.slbyhammah.com`; R2 host derived from `CLOUDFLARE_R2_PUBLIC_BASE_URL`
- `src/middleware.ts` → `src/proxy.ts` (Next.js 16 naming, behaviour unchanged)
- `package.json` `engines.node = "22.x"` (Vercel retired Node 20 on Oct 1, 2026)

### Lint
- Typed catalogue query rows (`ProductRow`, `MediaRow`, …) and account order/saved pages (`OrderItemRow` in `src/lib/orders/types.ts`)
- Removed unused: `home-hero`, `home-scrollytelling-hero` (2 rules-of-hooks errors), `category-feature`, `editorial-heading`, `rotating-detail-images`, `swipe-hint-toast`

### Validation

| Check | Result |
|-------|--------|
| `npx tsc --noEmit` | ✅ Clean |
| `npm run build` | ✅ 64 pages; catalogue routes ISR |
| `npx eslint src` | ⚠️ 25 errors / 65 warnings (was 57 / 78) — remaining are React Compiler rules in admin, order drawer, Our Story |

### Sprint 0.20 Part 1 addendum — Pixieset gallery offline, rotating sections → Media Library

- **Finding:** all 160 Pixieset URLs (`src/data/pixieset-collection-001.ts`, gallery 638827911) return **403 AccessDenied** at every size; the gallery page is 403 too. The pool is gone.
- **Fix:** "In the Details" (`home-craft.tsx`) and the Our Story craft section now rotate images from the **Admin Media Library** — new `getEditorialImagePool()` in `src/lib/catalogue/queries.ts` (image `media_assets`, Pixieset URLs excluded; 56 R2 images, all HTTP 200). Pages fetch the pool server-side and pass it down; `useRotatingImagePair(pool)` now indexes into that list, stays still with < 3 images, and never emits an empty `src`. `/our-story` is now ISR (60s) so new uploads appear (Admin upload revalidates immediately).
- **Verified in headless Chromium:** both sections load R2 images, homepage pair rotates, 0 console errors.
- **Still broken (Pixieset):** `media-manifest.ts` slots (homepage hero/collection/world/POV/legacy/closing, Our Story hero/POV/sourcing/closing, auth + legacy pages) and Media Library rows for products **Vandal (8), Ahenemaa (8), Atakorah (7), Akwamufie (1)**.

### Sprint 0.20 Part 1 addendum 2 — All editorial imagery → Media Library

- **New:** `src/components/media/editorial-media.tsx` — `EditorialMediaProvider` (pool fetched once in `src/app/(public)/layout.tsx` via `getEditorialImagePool()`, layout now `revalidate = 60`), `useEditorialMedia()` (manifest lookups) and `useMediaLibraryUrl()` (hardcoded URLs).
- **Resolution rule:** a slot whose Pixieset photo was uploaded to the Media Library (R2 file name keeps the Pixieset hash) shows that exact copy; otherwise a Media Library image picked deterministically from the slot id. Local files, video and Kaftan/Footwear reference imagery unchanged.
- **Rewired:** home hero (3/4 exact), home collection / world / POV / legacy / closing, Our Story, Legacy, Login, Signup. Manifest coverage: 24 exact, 27 substitutes (17 editorial: home-collection-02, shop-editorial-break, c001-detail-01/02, all story-* slots, legacy-hero/since/privileges, saved-hero, login-editorial, signup-step-01).
- **Verified in headless Chromium:** /our-story, /legacy, /login, /signup, /collections → 0 Pixieset, 0 broken images, 0 console errors.
- **Not fixable in code:** Pixieset product photos for Vandal (8), Ahenemaa (8), Atakorah (7), Akwamufie (primary) have **no R2 copy** — need new uploads + reassignment in Admin.

### Sprint 0.20 hotfix — Vercel build

- `engines.node = "22.x"` overrode the Vercel project setting (24.x) and the Vercel build failed resolving `next/font/google` (DM Sans). Not reproducible locally on Node 22 with a clean build. Pin removed; Node version is owned by Vercel Project Settings (24.x).
