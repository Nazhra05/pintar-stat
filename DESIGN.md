# DESIGN.md: UI and design system for PINTAR-STAT

Last updated: 2026-11-27. Status: **Locked** (living direction, D-14).
Locked from `references/mockups/option-1.html` "Langit Pagi" (D-12) after the owner closed the 3-mockup gate without a second round (D-14). Workers use the tokens, type, background, shell, and icons below and never invent new hex colours, font families, or card styles per ticket. "Living direction" means a later ticket may adjust a value, but only by editing this file in the same ticket and checking the result in a browser at `1440x900` and `390x844`.

Values in sections 3 and 4 were read from the `option-1.html` source and confirmed with computed styles in Microsoft Edge (`agent-browser`, 2026-11-27) at both viewports. Section 3.6 lists the deliberate changes from the mockup.

> **Pending changes from D-22 (2026-11-27), not yet folded into the sections below (ticket U-05):** desktop navigation moves from the top bar (4.1) to a left sidebar with the menu (Beranda, Belajar, Pustaka, Peringkat) and a profile at the bottom (avatar, name, title badge); mobile keeps a bottom navigation bar. Beranda has no mascot and no hero: a text greeting with a small title badge, a gently curved horizontal path of Langkah as the main element, and an OPD card in a right column. New components: title badge, horizontal Langkah path, OPD card, Kelas-finished celebration moment. Screen terms are Kelas and Langkah (`PRD.md` FR-10, FR-11, non-functional "Accessibility and language").

## 1. Product archetype and workspace mode
- Category: professional microlearning PWA for government data managers, with a Coach-facing monitoring area.
- Density: comfortable. Card padding `24px` desktop, `16px` mobile; list rows `48px` to `56px` tall; one primary action per card.
- Primary viewports: both `1440x900` (office desktop) and `390x844` (mobile), per `PRD.md` section 5. One breakpoint: `max-width: 760px`.
- Theme polarity: light. A sky-to-dawn gradient backdrop with grain; all reading and data sit on white cards or white chips.
- Signature element: the GSBPM journey map (8 phase icons on one path, overarching processes above), section 4.4.

## 2. Numerical quality bar (99.99% proportional fidelity)
Every UI ticket is judged against hard numbers, not vague adjectives:
- **Colour rule (replaces the 92% to 95% neutral ratio, D-11):** the sky gradient is the backdrop; every block of body text, data, or controls sits on `--card` (white), `--card-soft`, or `--card-sun`. Inside a card, white and soft surfaces carry the area; colour fills are limited to these roles: `--blue` for the primary action and the active or current indicator, `--yellow` for the current state, the secondary call to action, and the icon spot fill, `--orange` for "your OPD" highlights and the "swapped" feedback state, `--ok` only for done. No violet or lavender (OKLCH hue 270 to 330).
- **Spacing scale:** only `4, 8, 12, 16, 24, 32, 48, 64px` (`--s-1` to `--s-8`). Equal left and right container edges at every viewport (`112px` at 1440, `16px` at 390).
- **Typography and contrast:** body and data text `14px` to `16px` (`line-height: 1.5`, contrast `>= 7:1`), muted labels and metadata `12px` to `13px` (weight `600` or more, contrast `>= 4.5:1`), reading width `<= 65ch`, interactive controls `40px` to `44px` tall. Tabular numerals on all numbers.
- **Floor and ceiling target:** every screen shows realistic domain records from `PRD.md` (5 to 8 rows or items, never `Lorem ipsum`), at most 4 distinct component groups per screen, at most 2 levels of box nesting, and 0 unrequested decorative widgets.

## 3. Locked design tokens
The official BPS logo colours are not applied directly as the palette (D-03). Tokens in today's `src/app/globals.css` belong to the code marked for rebuild (D-05) and are not binding; the foundation ticket replaces them with this block.

### 3.1 `:root` (copy exactly)
```css
:root{
  /* Backdrop */
  --sky-1:#4A9DE6; --sky-2:#86C5F0; --sky-3:#CDEAFA; --dawn:#FDF1C8;
  /* Surfaces */
  --card:#FFFFFF; --card-soft:#EEF6FE; --card-sun:#FFF6D9;
  --line:rgba(22,51,110,.12); --line-strong:rgba(22,51,110,.20);
  /* Ink */
  --ink:#15316B; --ink-2:#344F82; --ink-3:#4F6591;
  /* Roles */
  --blue:#1E5ECF; --blue-deep:#16409A; --blue-soft:#DCEBFC;
  --yellow:#FFC83D; --yellow-deep:#E9A400; --yellow-soft:#FFF1C2;
  --orange:#F5862B; --orange-soft:#FFE7D3;
  --ok:#13804F; --ok-soft:#DCF4E8; --swap:#B4521A; --swap-soft:#FFE9DA;
  /* Spacing */
  --s-1:4px; --s-2:8px; --s-3:12px; --s-4:16px; --s-5:24px; --s-6:32px; --s-7:48px; --s-8:64px;
  /* Radius */
  --r-sm:12px; --r-md:16px; --r-lg:24px; --r-pill:999px;
  /* Elevation */
  --shadow:0 1px 2px rgba(21,49,107,.06), 0 12px 32px rgba(30,94,207,.14);
  --shadow-lift:0 2px 4px rgba(21,49,107,.08), 0 16px 40px rgba(30,94,207,.22);
  /* Type */
  --font-display:"Baloo 2", "Nunito", system-ui, sans-serif;
  --font-body:"Nunito", system-ui, sans-serif;
  /* Grain (white fractal noise, used only by the backdrop) */
  --grain:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}
```
Measured contrast on `--card` (white): `--ink` 12.5:1, `--ink-2` 8.1:1, `--ink-3` 5.8:1, `--swap` 5.0:1, `--ok` 5.0:1. White on `--blue` 5.9:1. `--ink` on `--yellow` 8.1:1.

### 3.2 Fonts
```html
<link href="https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
```
In Next.js load the same families and weights through `next/font/google`. Baloo 2 is display only (greeting, card titles, big numbers); Nunito is everything else. `body` sets `font-weight: 500` and `font-variant-numeric: tabular-nums`.

### 3.3 Type scale (desktop / mobile)
| Role | Family, weight | Size / line-height 1440 | Size 390 |
|---|---|---|---|
| Greeting (hero `h1`, white with 3D shadow) | Baloo 2, 800 | `64px / 1.02` | `40px` |
| Session title (white on sky) | Baloo 2, 800 | `32px / 1.1` | `28px` |
| Card title large (`h2`) | Baloo 2, 700 | `28px / 1.1` | `24px` |
| Case headline | Baloo 2, 700 | `26px / 1.2` | `22px` |
| Card title (`h3`), resume title | Baloo 2, 700 | `24px / 1.15` | `20px` to `22px` |
| Side card title | Baloo 2, 700 | `22px / 1.1` | `22px` |
| Big number | Baloo 2, 800 | `48px / 1.05` | `40px` |
| Progress ring value | Baloo 2, 800 | `30px / 1` | `26px` |
| Body, row title | Nunito, 700 to 800 | `16px / 1.35` to `1.5` | `15px` to `16px` |
| Secondary text | Nunito, 600 | `14px / 1.45` | `14px` |
| Nav, button | Nunito, 700 / 800 | `15px` | `15px` |
| Metadata, pill | Nunito, 600 / 800 | `13px` | `13px` |
| Overline (uppercase, `letter-spacing: .4px`) | Nunito, 800 | `12px` to `13px` | same |

Display text shadow (white text on sky only): `0 3px 0 #3B86D8, 0 6px 0 rgba(22,64,154,.25), 0 16px 32px rgba(22,64,154,.25)` for the greeting; `0 2px 0 #3B86D8, 0 10px 24px rgba(22,64,154,.25)` for the session title; `0 2px 0 rgba(22,64,154,.35)` for the wordmark.

### 3.4 Backdrop: sky gradient and grain
Every top-level screen uses this frame (`.screen` in the mockup); `body` falls back to `--sky-3`:
```css
.screen{position:relative; min-height:100vh; padding-bottom:var(--s-8); overflow:hidden; isolation:isolate;
  background:
    radial-gradient(60% 40% at 8% 100%, rgba(255,255,255,.75), transparent 70%),
    radial-gradient(50% 35% at 96% 92%, rgba(255,255,255,.65), transparent 70%),
    linear-gradient(180deg, var(--sky-1) 0%, var(--sky-2) 26%, var(--sky-3) 58%, var(--dawn) 100%);}
.screen::before{content:""; position:absolute; inset:0; z-index:-1; background-image:var(--grain); opacity:.18; mix-blend-mode:soft-light; pointer-events:none}
```
Same at both viewports. The gradient stretches with the screen height, so the dawn tone always ends at the bottom.

### 3.5 Radius, elevation, and buttons
- Radius: `--r-sm` 12px (logo chip, icon tiles, step numbers), `--r-md` 16px (rows, inner panels), `--r-lg` 24px (cards, resume, coach band), `--r-pill` (nav, tabs, pills, buttons, avatar chip).
- Elevation: `--shadow` on every card and white chip on the sky; `--shadow-lift` on the one most important card per screen (resume card, coach feedback band). Cards have no border.
- Hairlines: `1px solid var(--line)` on rows inside a card; `1px dashed var(--line-strong)` for "difference" panels.
- Buttons (`44px` tall, `0 24px` padding, pill, Nunito 800 15px, icon 18px, gap 8px):
  - primary: `--blue` fill, white text, `box-shadow: 0 4px 0 var(--blue-deep), 0 10px 20px rgba(30,94,207,.25)`;
  - sun (secondary call to action): `--yellow` fill, `--ink` text, `box-shadow: 0 4px 0 var(--yellow-deep)`;
  - ghost: white fill, `--blue-deep` text, `box-shadow: inset 0 0 0 1px var(--line-strong)`.
  - Compact (`40px`) only inside a list row or the mobile session bar.

### 3.6 Changes from the mockup (apply in the foundation ticket)
Measured problems in `option-1.html`, fixed here so the app meets section 2:
1. **Body weight:** the mockup leaves `body` at 400, which is not loaded (computed `400`, rendered with a substitute). Locked: `font-weight: 500`.
2. **Inactive nav links:** white on `--sky-1` is 2.9:1. Locked: inactive links use `--ink` on the translucent nav pill (about 5.9:1); the active link keeps white fill with `--blue-deep` text.
3. **Small white text on the sky** (session bar overline, 13px): fails 4.5:1. Locked: text under 24px never sits directly on the sky; put it on a white chip (as `.eyebrow`) or on a card.
4. **Orange as text:** `--orange` on white is 2.5:1 (resume overline). Locked: `--orange` is a fill only; orange-family text uses `--swap` (5.0:1).
5. **Green and brown text on soft fills:** `--ok` on `--ok-soft` and `--swap` on `--swap-soft` are 4.3:1 at 13px. Locked: pill and tag text on soft fills is `--ink`; the colour is carried by the fill and the state icon.
6. **Focus:** not defined in the mockup. Locked: `:focus-visible{outline:3px solid var(--blue); outline-offset:2px}` on every interactive element.
7. **Unused token:** `--r-xl` (32px) had no user in the mockup and is dropped.

## 4. Locked layout shell and base components
Components in today's `src/components/` are marked for rebuild (D-05) and are not binding. D-12 judged the mockup's journey components too shallow; only the shell and base primitives below are locked. Journey-specific components (the map, the story session interactions in FR-03 and FR-05) are designed in their own tickets on top of these.

### 4.1 Shell anatomy
| Part | 1440x900 | 390x844 |
|---|---|---|
| Container `.wrap` | `width: min(1216px, calc(100% - 64px))`, centred: 1216px, edges 112px | `calc(100% - 32px)`: 358px, edges 16px |
| Top bar | flex, gap 24px, padding-block 24px: logo chip (white, 44px tall, logo 28px) + wordmark (Baloo 2 800 24px white) + nav pill (right) + user chip (avatar 40px `--yellow`, name 14px, OPD 12px) | gap 12px, padding-block 16px; nav hidden; user chip shows avatar only; logo chip 40px (logo 22px); wordmark 20px |
| Hero | one column: greeting (h1) and one lead line on a white chip; no date chip, no mascot (D-16); the GSBPM journey map follows directly below (F-02) | same, h1 40px |
| Home main grid | `minmax(0,1fr) 384px`, gap 24px (808px / 384px); side rail is a stack with gap 24px | one column, gap 16px |
| Session screen | session bar grid `auto minmax(0,1fr) 280px` (back button, title, 4-segment progress); content grid `5fr 7fr`, gap 24px; feedback band full width below | bar: back + segments on row 1, title on row 2; content one column, gap 16px |
| Card padding | 24px | 16px |

Navigation for the first version: `Belajar`, `Capaian OPD`, `Bantuan` (from the mockup; the final list follows `PRD.md` section 7 question 3).

### 4.2 Base components (measured)
- **Card:** `--card`, `--r-lg`, `--shadow`, padding 24px / 16px.
- **Chip on sky:** white at 90% opacity, `--r-pill`, padding `4px 12px`, Nunito 700 13px `--blue-deep`.
- **Tabs:** pill, 40px tall, padding `0 16px`, 14px 700, `--card-soft` fill; active `--blue-soft` fill, `--blue-deep` text, `inset 0 0 0 2px var(--blue)`. Horizontal scroll without a scrollbar on overflow.
- **List row:** grid `48px minmax(0,1fr) auto`, gap 16px, padding `12px 16px`, `1px solid var(--line)`, `--r-md` (mobile: 40px icon, gap 12px, padding 12px). Open row: `inset 0 0 0 2px var(--yellow)` with `--card-sun` to white gradient over 120px.
- **Pill:** 28px tall, padding `0 12px`, 13px 800, `--ink` text (section 3.6 item 5); done `--ok-soft`, current `--yellow`, locked `--card-soft`.
- **Session path:** 48px nodes (40px mobile) on a `3px dashed rgba(30,94,207,.28)` line; current row lifts onto white with `0 0 0 2px var(--blue), 0 8px 20px rgba(30,94,207,.16)` and a blue node with a 6px `rgba(30,94,207,.18)` halo.
- **Progress ring:** 112px (96px mobile), 14px stroke via `conic-gradient(var(--orange) 0 N%, var(--yellow-soft) 0)`, value in Baloo 2.
- **OPD bars:** 10px track `--card-soft`, fill `--sky-1`, own OPD `--orange` with `--blue-deep` label; caption "Dihitung per OPD, bukan per orang." (FR-04).
- **Feedback step card (FR-03):** grid `40px minmax(0,1fr) 32px`, padding `12px 16px`, `--r-md`; correct: 4px left inset `--ok` with `--ok-soft` to white gradient; swapped: 4px left inset `--orange` with `--swap-soft` to white gradient; selected: `0 0 0 3px var(--blue)`.
- **Coach feedback band:** grid `168px minmax(0,1fr) auto` (mobile `112px minmax(0,1fr)`, actions on their own row), white to `--card-sun` gradient, `--shadow-lift`, mascot bust cropped at the bottom edge.
- **Mascots:** only the official characters in `references/brand/` (D-03), and only inside sessions as a speaking colleague (D-16), never as a static decoration on the home page; drop shadow `0 16px 24px rgba(22,64,154,.25)`; at most one mascot per screen region.

### 4.3 Icons (custom SVG set, `references/assets/icons/`)
The Microsoft Fluent PNGs in `references/assets/fluent/` were mockup placeholders and are **not** part of the locked system. The app uses this set:

| File | Meaning |
|---|---|
| `phase-1-identifikasi-kebutuhan.svg` | Fase 1 Identifikasi Kebutuhan (Specify Needs): speech bubble with a question |
| `phase-2-perancangan.svg` | Fase 2 Perancangan (Design): sheet with layout lines and a pencil |
| `phase-3-pembangunan.svg` | Fase 3 Pembangunan (Build): stacked blocks |
| `phase-4-pengumpulan.svg` | Fase 4 Pengumpulan (Collect): sheet dropping into a tray |
| `phase-5-proses.svg` | Fase 5 Proses (Process): gear |
| `phase-6-analisis.svg` | Fase 6 Analisis (Analyse): bar chart with a magnifier |
| `phase-7-diseminasi.svg` | Fase 7 Diseminasi (Disseminate): paper plane (echoes REF-08) |
| `phase-8-evaluasi.svg` | Fase 8 Evaluasi (Evaluate): review loop around a quality star |
| `overarching-processes.svg` | Proses menyeluruh (Overarching Processes): arch spanning the phases |
| `state-done.svg`, `state-current.svg`, `state-locked.svg` | Selesai, Sedang berjalan, Terkunci |

Rules (every new icon follows them):
- Grid: `viewBox="0 0 48 48"`, live area 40px (4px margin), key points on whole or half pixels.
- Stroke: one weight, `3px`, colour `--ink` `#15316B`, `stroke-linecap: round`, `stroke-linejoin: round`.
- Fill: `#FFFFFF` and `#DCEBFC` for bodies, exactly one spot area in `#FFC83D`; `#DCF4E8` only in `state-done`; `#15316B` fill only for dots up to 1.75px radius. No gradients, no shadows inside the SVG.
- Render sizes: 64, 48, 32, or 24px. Phase names in the UI follow D-13: plain words first with the official term beside them; the plain wording is content for FR-05, not part of the icon.

### 4.4 Journey map node (signature element)
- Node: 72px circle (56px mobile), phase icon 48px (40px mobile), state badge 28px (24px mobile) on a white 2px ring at the bottom right, offset `-8px` (`-6px` mobile).
- Done: `--ok-soft` fill, `inset 0 0 0 2px var(--ok)`. Current: white fill, `0 0 0 3px var(--blue), 0 0 0 9px rgba(30,94,207,.18)`, plus a `--yellow` "Anda di sini" pill. Locked: `--card-soft` fill, `inset 0 0 0 2px var(--line-strong)`, icon `filter: grayscale(1); opacity: .5`.
- Path: 4px line through node centres; done stretch solid `--ok`, the rest `4px dashed rgba(30,94,207,.28)`. Desktop: 8 equal columns on one straight line; mobile: one vertical line on the left with labels to the right.
- Overarching processes: a full-width `--card-sun` band above the 8 phases with the arch icon at 48px.
- Reference implementation: `references/assets/icons/preview.html`.

## 5. Reference and mockup inventory (`references/`)
Files live in `references/brand/` (logos, brand assets), `references/inspiration/` (owner references), `references/assets/` (icons and asset sources), and `references/mockups/` (the 3 gate mockups, screen mockups, and their browser screenshots), and `references/wireframes/` (the agreed screen structures).

| ID | Path or URL | Kind | What to take / status |
|---|---|---|---|
| REF-01 | `references/brand/Logo BPS-no bg.png` | brand | Official BPS logo; use as is, do not alter the file |
| REF-02 | `references/brand/Logo BPS Horizontal-no bg.png` | brand | Official BPS horizontal logo; use as is (top bar logo chip) |
| REF-03 | `references/brand/Karakter BPS (Maskot)/` (`Biru`, `Hijau`, `Oren`) | brand | Official BPS mascots (D-03); the source for any mascot use |
| REF-04 | `references/brand/canva-karakter/` | brand | Canva exports of the official characters (landscape, portrait); used in the hero and coach band |
| REF-05 | `references/inspiration/ref.jfif`, `ref2.jfif` to `ref5.jfif` | inspiration | Owner's references; read at the gate |
| REF-06 | `references/inspiration/Splash CRM Gamification.jfif` | inspiration | Owner's reference for gamification layout |
| REF-07 | `references/inspiration/banner.jpeg` | inspiration | Owner's reference image; bright and cheerful (D-11) |
| REF-08 | `references/inspiration/Referensi Warna dan Gaya.png` | inspiration | Owner-ordered colour and style reference (sky-blue to warm-dawn gradient with grain, white rounded cards, sunny yellow and orange, deep blue ink, bubbly display type, paper planes); source of the locked direction |
| REF-09 | `references/assets/fluent/` (18 PNG) and `references/assets/SOURCES.md` | asset | Microsoft Fluent Emoji 3D icons, MIT. Status: mockup placeholders only, not part of the locked system |
| REF-10 | `references/mockups/option-1.html`, `option-1-desktop.png`, `option-1-mobile.png` | mockup | "Langit Pagi": top nav, hero with mascot, path card plus side rail; Baloo 2 + Nunito. Status: **Locked** source of sections 3 and 4 (D-12, D-14) |
| REF-11 | `references/mockups/option-2.html`, `option-2-desktop.png`, `option-2-mobile.png` | mockup | "Meja Kerja Siang". Status: dropped (D-12) |
| REF-12 | `references/mockups/option-3.html`, `option-3-desktop.png`, `option-3-mobile.png` | mockup | "Tiga Warna Maskot". Status: dropped (D-12) |
| REF-13 | `references/assets/icons/*.svg` (12 files) | asset | Custom icon set: 8 GSBPM phases, overarching processes, 3 states (section 4.3). Drawn for PINTAR-STAT, no third-party source. Status: Locked |
| REF-14 | `references/assets/icons/preview.html`, `preview-desktop.png`, `preview-mobile.png` | asset | Icon preview and journey map reference (section 4.4), verified in Edge at `1440x900` and `390x844`, 0 horizontal overflow |
| REF-15 | `references/mockups/beranda-new-learner.html`, `beranda-new-learner-desktop.png`, `beranda-new-learner-mobile.png` | mockup | Beranda for a new learner (U-04, D-20): structure of `references/wireframes/beranda.html`, visuals of sections 3 and 4; the Pandu image is a placement and size placeholder only (art route open). Verified in Edge at `1440x900` and `390x844`, 0 horizontal overflow. Status: waiting for the owner |

## 6. UX laws checklist (D-20)
Every UI brief and review runs these 8 checks; the reasoning and sources are in `C:\Z_Hamdan\Agent Vault\design\laws-of-ux.md` (do not copy it here).
1. **One job, one primary action** (Von Restorff, Hick): name both; `--blue` fill is used by that action only on the screen.
2. **Every element earns its place now** (Occam, progressive disclosure): course details (cerita, bekal) live on the course page, not on Beranda.
3. **Count choices:** more than one primary action is a defect; secondary paths are ghost, text, or card links.
4. **At most about 4 groups** with clear regions (Miller, Gestalt); matches the ceiling in section 2.
5. **Squint test:** blur the screenshot; the primary action must still stand out.
6. **Familiar patterns** (Jakob): top nav pill on desktop, bottom tab bar on mobile, whole-card links with a chevron.
7. **Designed empty state:** a new learner sees one path to start; no zero counters, empty bars, empty columns, or lists of things not started; state-dependent blocks (ranking, progress) appear only when they have content.
8. **Wireframe first:** the layout follows `references/wireframes/`; a new screen gets a `designer` mockup the owner sees before a worker builds it.
