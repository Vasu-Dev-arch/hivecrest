# UX_DECISIONS.md — Hivecrest Technologies (hivecrest.tech)

**Reference studied:** katomaran.com (home, products overview, VMS product page, contact), 31 Dec 2026, at 1536×730 desktop and 390×730 mobile. "Screens" below = page height ÷ 730px.
**Content source:** `Hivecrest_Content.txt` only. Nothing here adds marketing copy.
**`[UI]`** marks functional labels (nav, buttons, form fields) that are not in the approved content and need sign-off.
**Not carried over:** Katomaran's sections, copy, imagery or blue/light palette.

---

## 1. Katomaran UX mechanics worth borrowing (principles only)

### 1.1 How it separates offerings (the 5-second read)

| Mechanic observed | Principle to borrow |
|---|---|
| Each offering type (Services, Products, Industries) is its own top-level nav item with its own menu | The nav bar is the taxonomy: one top-level item per *kind* of offering |
| Every menu item is icon + name + a plain descriptor of 8 words or fewer | No name appears alone; the descriptor decodes acronyms before any click |
| Each menu opens with an identity panel: group label, one-line summary, "see all" link | Tell the visitor which group they are in before listing its items |
| Header has exactly one filled button (Contact); everything else is text | One visually dominant action per bar |
| Hero is one outcome headline, one sub-line, one button (about 25 words) | Headline + sub-line: 30 words maximum |
| Home product blocks repeat one anatomy: number + category chip, name, 2–3 sentences, one button | Identical anatomy per product lets the eye compare instead of re-learn |
| Detail pages open with a back chip and breadcrumb | Always show the way back to the product set |

### 1.2 How it paces dense detail

- **Fixed section rhythm:** eyebrow chip, H2, one-line intro, then content. Every section scans the same way.
- **Low word count per screen:** most home sections hold 25–110 words per viewport.
- **"Many labels, one body" components:** accordion with a paired image (6 verticals), icon tab row over one panel (7 use cases), FAQ accordion with the first item open, sticky heading on the left with a scrolling list on the right. All item names stay visible; only one body is open.
- **Mobile menu sheds weight:** descriptors are dropped, icon + name kept, rows are 48px.
- **Context travels with the click:** product CTAs link to the contact page with a query parameter, and the form has a topic select.

### 1.3 Mistakes to avoid

| Observed on Katomaran | Hivecrest rule |
|---|---|
| Products start 5.4 screens down on desktop (8.1 on mobile), after five sections about the company | Products are section 2, directly under the hero |
| Hero rotates through industry-specific headlines, so the first message is arbitrary | Static hero. No carousels anywhere |
| "Video Analytics" appears under both Services and Products with different URLs | Every item lives in exactly one group |
| Cookie card covers the hero's only button on desktop first load and takes about a third of a mobile screen; a lead-form modal then opens on its own; two floating buttons sit on top | No popups, no floating widgets. Nothing may ever overlap a CTA |
| Home is 18.5 screens (26.6 on mobile). VMS product page is 28.7 screens, about 3,000 words, 24 sections, no in-page nav | Scroll budgets (§2.4) and a product sub-nav (§3.1) |
| Full-width alternating rows cost about 600px per product: 6 products = 4.9 screens (7.2 on mobile) | Cards for the index; depth only on detail pages |
| Feature cards are 30–40-word paragraphs; eight of them fill a 1,180px section | Bullets only, one module open at a time |
| Six different CTA labels lead to the same contact page; some read like navigation but open a form | One CTA label site-wide; a label always matches its destination |
| Mobile header drops the Contact button; menu is partial-height with the page visible beneath; parent rows have two tap targets (label navigates, row expands) | Contact button stays in the mobile bar; full-screen menu; one target per row |
| Contact form has five required fields including company name | Three required fields maximum |

---

## 2. Content-first architecture for Hivecrest

### 2.1 Content inventory and placement

| Approved content | Size | Placement |
|---|---|---|
| Tagline | 1 line | Home hero H1; footer |
| About paragraph | 2 sentences | Sentence 1 = hero sub-line; full text on About |
| Vision | 1 sentence | Home company band; About |
| Mission | 5 points | About only |
| DPIIT – Recognised Startup; Incubated at iTNT Hub | 2 credentials | Hero trust row; About; footer |
| Founder's message | Quote + 4 paragraphs + signature | Quote on Home; full message on About |
| Address, email | 2 lines | Contact; footer |
| Fleet Management System | Tagline, 2-paragraph overview, 7 modules (34 bullets), 5 value points | Home card; own page |
| Service Desk | Tagline, 3-paragraph overview, 7 modules (28 bullets), 6 value points | Home card; own page |
| Hospital Information Management System (HIMS) | Tagline, 3-paragraph overview, 10 modules (46 bullets), 6 value points | Home card; own page |
| GJ Global Product Portfolio | Heading, 2-sentence intro, 7 categories, 11 products × 1 sentence | Home band (names only); own page |

### 2.2 Sitemap (7 pages)

```
/                                   Home
/products/fleet-management-system
/products/service-desk
/products/hims
/gj-global-portfolio                all 11 products on one page, no detail pages
/about                              About · Vision · Mission · Credentials · #founder
/contact
```

- `/products` redirects to `/#products`. Three cards do not justify a hub page.
- No Blog, Careers, Case Studies, Industries or Resources pages: there is no content for them.
- No detail pages for GJ Global products: each has one sentence.

### 2.3 Homepage section order

| # | Section | Content used |
|---|---|---|
| 1 | **Hero** | H1 = tagline. Sub-line = About sentence 1. Trust row = the 2 credentials. Product index = 3 product names as anchor links. One `[UI]` button |
| 2 | **Our Works** (`#products`) | 3 equal product cards, in content order |
| 3 | **GJ Global band** | Approved heading and 2-sentence intro; 7 category tiles listing the 11 product names; link to the portfolio page |
| 4 | **Company** | Vision as a single large statement; link to About |
| 5 | **Founder** | Pull quote, name, title; link to `/about#founder` |
| 6 | **Contact band** | `[UI]` button, address, email |
| — | Footer | Tagline, nav links, credentials, address, email |

The tagline alone does not say what Hivecrest makes, so the sub-line and the three product names must be visible without scrolling. Hero height is capped at 85vh so "Our Works" peeks above the fold.

### 2.4 Keeping in-house products and GJ Global apart

Five layers of separation, applied together:

1. **Navigation:** `Products` and `GJ Global Portfolio` are different top-level items.
2. **URL:** `/products/*` versus `/gj-global-portfolio`.
3. **Page position:** separate home bands, in-house first, on different surfaces.
4. **Colour:** gold is reserved for Hivecrest-built items. GJ Global cards are outlined in graphite and each carries a `GJ Global` tag.
5. **Depth:** in-house products get a page and a module explorer. GJ Global products get a one-sentence card and nothing to click through to.

Never mix the two in one grid, tab set, filter or "related products" row. The approved sentence stating the portfolio is "presented separately from Hivecrest's in-house products" stays visible on the home band and the portfolio page.

**Why the scroll stays short**

- Home shows 3 cards plus 7 category tiles: all 14 products in about two screens.
- The 24 modules and 108 bullets never appear on Home.
- Each product page shows one module at a time (§3.2).
- The portfolio page needs no filter (11 items) and no accordion (one sentence is not worth hiding).

| Page | Desktop budget | Mobile budget |
|---|---|---|
| Home | 5 screens | 8 screens |
| Product page | 5 screens | 7 screens |
| GJ Global portfolio | 3 screens | 5 screens |
| About | 4 screens | 6 screens |

### 2.5 Page templates

**Product page (identical for all three)**
1. Hero: back chip + breadcrumb, audience eyebrow, H1 product name, approved tagline, `[UI]` button.
2. Overview: approved paragraphs, first one set as lead text.
3. Key Modules & Capabilities: module explorer.
4. Business Value: 5–6 single-line items in two columns.
5. The other two Hivecrest products as cards.
6. Contact band.

**GJ Global portfolio page**
1. Eyebrow "Development collaboration", approved heading as H1, approved 2-sentence intro.
2. Seven category rows. Desktop: category label in the left column, cards on the right. Mobile: label above stacked cards.
3. One enquiry button for the whole page (not eleven).

| Category | Products |
|---|---|
| Education Management | GJ Edu, GJ LMS |
| HR & Workforce Management | Attendix, PeopleOps Pro |
| Retail & Commerce | BizPro |
| Asset & Facility Management | AssetPro, PMS360, BMS360 |
| Automotive | AutoCare 360 |
| Smart Parking | ParkEZY |
| Hospitality & Guest Services | GJ Concierge |

**About:** About paragraph, Vision, Mission (numbered 01–05), Credentials, Founder's message (quote as pull quote, four paragraphs, signature), contact band.

**Contact:** form on the left; address and email on the right.

### 2.6 Naming rules

- **Audience line.** Each in-house product always appears with who it is for, using wording from its Overview: `Fleet & transportation operations`, `Automotive service centres & workshops`, `Hospitals & healthcare organizations`.
- **"Service Desk" never stands alone.** The name reads as an IT helpdesk tool; the audience line prevents that. It also keeps it distinct from AutoCare 360, the GJ Global product for the same sector.
- **HIMS** is written out in full on first use on every page.

---

## 3. Interaction and layout rules

One breakpoint drives layout changes: `lg = 1024px`.

### 3.1 Navigation

**Desktop (≥ 1024px)**
- Sticky bar, 72px, solid obsidian; 1px hairline appears after scroll.
- Left: logo → `/`. Right: `Products ▾` · `GJ Global Portfolio` · `About` · `Contact` (the only filled button).
- `Products` is a `<button aria-expanded>`, not a link. Opens on click, and on hover after 120ms; closes 250ms after the pointer leaves, on `Esc`, and on outside click.
- Panel holds three rows: product name + audience line. Whole row is the link, 56px minimum.
- Current section is marked with a 2px gold underline.
- **Product sub-bar:** once a product hero scrolls out, a 56px bar shows product name · `Overview` · `Modules` · `Business Value` · CTA. It replaces the global bar on scroll down; the global bar returns on scroll up. Never two sticky bars at once. Scroll-spy sets the active anchor; sections use `scroll-margin-top`.

**Mobile (< 1024px)**
- Bar 60px: logo left; compact `Contact` button and menu icon right, 48px targets.
- Menu is a full-screen obsidian overlay: body scroll locked, focus trapped, close icon where the menu icon was.
- No accordions inside. Order: `Products` label with its three rows always expanded, `GJ Global Portfolio`, `About`, then a full-width `Contact` button pinned to the bottom with the email under it.
- Rows 52px minimum, one tap target per row.
- Product sub-bar on mobile shows product name and CTA only.

### 3.2 Displaying 7–10 modules

**Data shape:** `modules[] = { n: "01", slug, name, bullets[] }`, taken verbatim. Bullets average 3–6 words, so nothing is truncated or rewritten.

**Desktop: two-pane explorer**
- Left rail (4 of 12 columns): numbered module names, 48px rows. Seven rows = 336px, ten = 480px, so the whole list is visible with no inner scroll.
- Right pane (8 columns): the selected module's numeral, name and its 4–5 bullets. Nothing else.
- Pane height is fixed to the tallest module, so switching never shifts the page.
- Module 01 is selected on load. Selection changes on click or arrow keys, never on hover.
- Selected row: 2px gold left rule and full-strength text. Other rows are muted.
- Vertical ARIA tabs. Deep link as `#modules-<slug>`.
- `[UI]` "Show all modules" switches to a two-column full list. That list is also the print and no-JavaScript fallback.
- HIMS uses the same component for its ten modules, ungrouped.
- Numerals 01–10 are the visual anchor. No icons are required.

**Mobile: accordion**
- One panel open at a time; module 01 open on load.
- Rows 56px: numeral, name, chevron. Ten closed rows = 560px.
- Opening a row scrolls it to just under the sticky bar. Transition 200ms maximum.

**Card anatomy**

| In-house product card (Home) | GJ Global card |
|---|---|
| Audience eyebrow, gold | Product name |
| Product name (H3) | Type (the text after the dash) |
| Approved tagline | One-sentence description |
| "7 modules" / "10 modules", muted | `GJ Global` tag, graphite outline |
| "Explore *product name* →"; whole card is the link | Not clickable; no gold |

Three cards per row on desktop, one on mobile. Link labels always name the product.

### 3.3 Density and hierarchy for Obsidian & Gold

**Tokens.** Gold through graphite are sampled from the attached logo; obsidian and text neutrals are proposed. Contrast ratios are against `--obsidian-900`.

| Token | Value | Use | Contrast |
|---|---|---|---|
| `--obsidian-900` | `#0B0B0D` | Page background | — |
| `--obsidian-800` | `#17171A` | Alternate bands, cards | — |
| `--obsidian-700` | `#222226` | Hover and raised states | — |
| `--line` | `rgba(255,255,255,.08)` | 1px borders | — |
| `--text` | `#F2EEE6` | Headings and body | 17.0:1 |
| `--text-muted` | `#A9A39A` | Secondary text | 7.9:1 |
| `--gold` | `#FAB20E` | CTA fill, active markers, numerals, eyebrows | 10.7:1 |
| `--amber` | `#DB7604` | CTA hover, gradient stop | 6.2:1 |
| `--copper` | `#C57728` | Gradient stop | 5.7:1 |
| `--graphite-light` | `#9C928A` | GJ Global accents | 6.5:1 |
| `--graphite` | `#5B544D` | Borders and tags only; never text | 2.6:1 |

**Colour rules**
1. Gold is a signal, not a surface: one gold-filled element per viewport.
2. Text on a gold button is `--obsidian-900` (10.7:1). White on gold is 1.8:1 and is never used.
3. Gold means Hivecrest-built. The GJ Global band and page use graphite accents only.
4. The logo's gold-to-graphite gradient appears at most once per page, never on text or buttons.
5. Depth comes from surface steps (900 → 800 → 700) and 1px lines. No drop shadows.
6. Body text is off-white, not pure white.

**Hierarchy rules**
7. Every section: gold eyebrow, H2, intro of two lines maximum, then content. Three text levels maximum per section.
8. Type scale (desktop → mobile): H1 56 → 34, H2 40 → 28, H3 24 → 20, body 18 → 16 at 1.6 line height, eyebrow 13 uppercase with 0.08em tracking.
9. Text measure 68 characters maximum.
10. Alternate `900` and `800` bands to mark section boundaries. No decorative dividers.

**Density rules**
11. Home: 80 words maximum visible per viewport. Hero headline + sub-line: 30 words maximum (the approved text is 23).
12. Five bullets maximum visible at once; three cards maximum per row; paragraphs four lines maximum on desktop.
13. Section padding 112px desktop, 64px mobile. 12-column grid, 1200px maximum width, 24px gutters, 8px spacing unit.

**Behaviour rules**
14. No carousels, auto-rotation or parallax. Transitions 150–200ms. Honour `prefers-reduced-motion`.
15. No entry, scroll or exit popups; no floating buttons. A cookie notice, if needed, is a bottom bar of 64px maximum that never overlaps a CTA.
16. Focus state on every interactive element: 2px gold outline with 2px offset.

### 3.4 Conversion path

- **One action, one label:** `[UI]` "Get in touch", always leading to `/contact`.
- **Four placements:** header button (desktop and mobile), hero, product sub-bar, end-of-page band. One filled button per viewport.
- **Context is passed:** `/contact?interest=<slug>` preselects the form's interest field.
- **Form `[UI]`:** Name\*, Work email\*, Interested in\* (select with two groups, "Hivecrest products" (3) and "GJ Global portfolio" (11), plus "General enquiry"), Phone (optional), Message (optional).
- **Form behaviour:** validate on blur; errors keep the typed input; success replaces the form in place with no redirect.
- **Secondary actions** are text links with an arrow, never a second filled button.

| Visitor | Path |
|---|---|
| Knows the product | Nav → product page (1 click) → CTA |
| Browsing | Home card → product page → modules → CTA |
| Needs something else (e.g. parking) | Nav → GJ Global portfolio → enquiry |

---

## Optional Gaps

Content that is missing and would hurt UX. Nothing below has been invented in this document.

1. **Product visuals.** No screenshots for the three products. Layouts work text-only; leave an image slot in each product hero and do not fill it with stock imagery.
2. **Proof.** No clients, case studies, figures or testimonials. Build no placeholder sections; the two credentials are the only trust signals.
3. **Contact channels.** Only a postal address and a Gmail address; no phone or WhatsApp. A `@hivecrest.tech` mailbox would read as more credible.
4. **CTA promise.** Nothing says whether demos, pilots or trials exist, so the label stays generic.
5. **Acronyms.** ICRE and MOM (Service Desk), RC and PUC (Fleet) are never expanded.
6. **GJ Global relationship.** No link to GJ Global and no statement of what Hivecrest does for these products (sell, implement, support).
7. **Logo asset.** The attached file is the symbol only, on an off-white `#F6F6F6` background with a faint mark bottom-right. The dark header needs a transparent version and a wordmark lockup.
8. **Privacy policy.** Needed once the form collects personal data.
9. **Copy sign-off.** Every `[UI]` label and the three audience lines.