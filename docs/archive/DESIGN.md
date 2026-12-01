> **Archived (2026-12-01):** Superseded during the Super-set upgrade to Antigravity 0.5.1 (UI design flow removed from the workflow templates in 0.4.0; Beranda design also moved past the sidebar layout). Kept as history only.

# DESIGN.md: UI and design system for PINTAR-STAT

Last updated: 2026-11-27 (U-05, D-22 folded in; U-07, D-24: no title frame, no badge beside the greeting; U-06: `.screen` uses `overflow:clip` so the sticky sidebar works, narrow title pill and OPD name rules). Status: **Locked** (living direction, D-14).
Locked from `references/mockups/option-1.html` "Langit Pagi" (D-12) after the owner closed the 3-mockup gate without a second round (D-14). Workers use the tokens, type, background, shell, and icons below and never invent new hex colours, font families, or card styles per ticket. "Living direction" means a later ticket may adjust a value, but only by editing this file in the same ticket and checking the result in a browser at `1440x900` and `390x844`.

Values in sections 3 and 4 were read from the `option-1.html` source and confirmed with computed styles in Microsoft Edge (`agent-browser`, 2026-11-27) at both viewports. Section 3.6 lists the deliberate changes from the mockup. The shell (4.1) and the Beranda components (4.5) follow D-22 and were drawn and checked in `references/assets/icons/preview.html` (U-05); there is no Beranda screen mockup (D-21).

## 1. Product archetype and workspace mode
- Category: professional microlearning PWA for government data managers (OPD agents).
- Density: comfortable. Card padding `24px` desktop, `16px` mobile; list rows `48px` to `56px` tall; one primary action per card.
- Primary viewports: both `1440x900` (office desktop) and `390x844` (mobile), per `PRD.md` section 5. Main breakpoint: `max-width: 760px` (sidebar becomes the bottom bar). The Beranda grid has one extra step: at `max-width: 1119px` the right column drops below the main column (4.1).
- Theme polarity: light. A sky-to-dawn gradient backdrop with grain; all reading and data sit on white cards or white chips.
- Signature elements: the GSBPM map of Kelas in Belajar (section 4.4) and the curved Langkah path on Beranda (section 4.5).

## 2. Numerical quality bar (99.99% proportional fidelity)
Every UI ticket is judged against hard numbers, not vague adjectives:
- **Colour rule (replaces the 92% to 95% neutral ratio, D-11):** the sky gradient is the backdrop; every block of body text, data, or controls sits on `--card` (white), `--card-soft`, or `--card-sun`. Inside a card, white and soft surfaces carry the area; colour fills are limited to these roles: `--blue` for the primary action and the active or current indicator, `--yellow` for the current state, the secondary call to action, and the icon spot fill, `--orange` for "your OPD" highlights and the "swapped" feedback state, `--ok` only for done. No violet or lavender (OKLCH hue 270 to 330).
- **Spacing scale:** only `4, 8, 12, 16, 24, 32, 48, 64px` (`--s-1` to `--s-8`). Equal left and right screen edges at every viewport: `24px` at 1440 (sidebar shell, 4.1), `16px` at 390.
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
In Next.js load the same families and weights through `next/font/google`. Baloo 2 is display only (greeting, card titles, big numbers, wordmark); Nunito is everything else. `body` sets `font-weight: 500` and `font-variant-numeric: tabular-nums`.

### 3.3 Type scale (desktop / mobile)
| Role | Family, weight | Size / line-height 1440 | Size 390 |
|---|---|---|---|
| Greeting (Beranda `h1`, celebration title; white with 3D shadow) | Baloo 2, 800 | `48px / 1.05` | `32px` |
| Session title (white on sky) | Baloo 2, 800 | `32px / 1.1` | `28px` |
| Card title large (`h2`) | Baloo 2, 700 | `28px / 1.1` | `24px` |
| Case headline | Baloo 2, 700 | `26px / 1.2` | `22px` |
| Card title (`h3`), Kelas name on the path card | Baloo 2, 700 | `24px / 1.15` | `20px` |
| Side card title, OPD name, Langkah title on the path | Baloo 2, 700 | `22px / 1.15` | `20px` (Langkah), `22px` (OPD) |
| Big number | Baloo 2, 800 | `48px / 1.05` | `40px` |
| Stat number (OPD card) | Baloo 2, 800 | `40px / 1` | `40px` |
| Progress ring value | Baloo 2, 800 | `30px / 1` | `26px` |
| Wordmark | Baloo 2, 800 | `20px / 1` (sidebar) | `18px` (header chip) |
| Body, row title | Nunito, 700 to 800 | `16px / 1.35` to `1.5` | `15px` to `16px` |
| Secondary text | Nunito, 600 | `14px / 1.45` | `14px` |
| Nav, button | Nunito, 700 / 800 | `15px` | `15px`; bottom bar labels `12px` 800 |
| Metadata, pill, title pill | Nunito, 600 / 800 | `13px` | `13px` |
| Overline (uppercase, `letter-spacing: .4px`) | Nunito, 800 | `12px` to `13px` | same |

Display text shadow (white text on sky only): `0 3px 0 #3B86D8, 0 6px 0 rgba(22,64,154,.25), 0 16px 32px rgba(22,64,154,.25)` for the greeting; `0 2px 0 #3B86D8, 0 10px 24px rgba(22,64,154,.25)` for the session title.

### 3.4 Backdrop: sky gradient and grain
Every top-level screen uses this frame (`.screen` in the mockup); `body` falls back to `--sky-3`:
```css
.screen{position:relative; min-height:100vh; padding-bottom:var(--s-8); overflow:clip; isolation:isolate;
  background:
    radial-gradient(60% 40% at 8% 100%, rgba(255,255,255,.75), transparent 70%),
    radial-gradient(50% 35% at 96% 92%, rgba(255,255,255,.65), transparent 70%),
    linear-gradient(180deg, var(--sky-1) 0%, var(--sky-2) 26%, var(--sky-3) 58%, var(--dawn) 100%);}
.screen::before{content:""; position:absolute; inset:0; z-index:-1; background-image:var(--grain); opacity:.18; mix-blend-mode:soft-light; pointer-events:none}
```
Same at both viewports. The gradient stretches with the screen height, so the dawn tone always ends at the bottom.

### 3.5 Radius, elevation, and buttons
- Radius: `--r-sm` 12px (logo chip, icon tiles, step numbers), `--r-md` 16px (rows, inner panels, stat tiles, OPD emblem tile), `--r-lg` 24px (cards, sidebar, path card), `--r-pill` (nav items, tabs, pills, buttons, avatar chip).
- Elevation: `--shadow` on every card and white chip on the sky; `--shadow-lift` on the one most important card per screen (Beranda: the Langkah path card). Cards have no border.
- Hairlines: `1px solid var(--line)` on rows inside a card; `1px dashed var(--line-strong)` for "difference" panels.
- Buttons (`44px` tall, `0 24px` padding, pill, Nunito 800 15px, icon 18px, gap 8px):
  - primary: `--blue` fill, white text, `box-shadow: 0 4px 0 var(--blue-deep), 0 10px 20px rgba(30,94,207,.25)`;
  - sun (secondary call to action): `--yellow` fill, `--ink` text, `box-shadow: 0 4px 0 var(--yellow-deep)`;
  - ghost: white fill, `--blue-deep` text, `box-shadow: inset 0 0 0 1px var(--line-strong)`.
  - Compact (`40px`) only inside a list row or the mobile session bar.

### 3.6 Changes from the mockup (apply in the foundation ticket)
Measured problems in `option-1.html`, fixed here so the app meets section 2:
1. **Body weight:** the mockup leaves `body` at 400, which is not loaded (computed `400`, rendered with a substitute). Locked: `font-weight: 500`.
2. **Inactive nav links:** white on `--sky-1` is 2.9:1. Locked: navigation sits on white (sidebar, bottom bar, 4.1); inactive items use `--ink-2`, the active item `--blue-deep` on `--blue-soft`.
3. **Small white text on the sky** (session bar overline, 13px): fails 4.5:1. Locked: text under 24px never sits directly on the sky; put it on a white chip (as the title pill or the mobile header chip) or on a card.
4. **Orange as text:** `--orange` on white is 2.5:1 (resume overline). Locked: `--orange` is a fill only; orange-family text uses `--swap` (5.0:1).
5. **Green and brown text on soft fills:** `--ok` on `--ok-soft` and `--swap` on `--swap-soft` are 4.3:1 at 13px. Locked: pill and tag text on soft fills is `--ink`; the colour is carried by the fill and the state icon.
6. **Focus:** not defined in the mockup. Locked: `:focus-visible{outline:3px solid var(--blue); outline-offset:2px}` on every interactive element.
7. **Unused token:** `--r-xl` (32px) had no user in the mockup and is dropped.

## 4. Locked layout shell and components
Components in today's `src/components/` are marked for rebuild (D-05) and are not binding. Only the shell, the base primitives, and the Beranda components below are locked; other journey components (the story session interactions in FR-03) are designed in their own tickets on top of these. Reference rendering of everything in 4.1, 4.3, 4.4, and 4.5: `references/assets/icons/preview.html`.

### 4.1 Shell anatomy (D-22, FR-09)
| Part | 1440x900 | 390x844 |
|---|---|---|
| Page frame | `.screen` backdrop; `.frame` is `display:grid; grid-template-columns:256px minmax(0,1fr); gap:32px; padding:0 24px 0 0` (the sidebar touches the left edge); `.shell-main` carries `padding:24px 0 88px` (24px top, 24px plus the 64px page tail at the bottom, 24px gap to the right edge via the frame) | one column, `padding:16px 16px calc(64px + 16px + env(safe-area-inset-bottom))` |
| Sidebar | full-height panel, not a card: `--card`, `border-right:1px solid var(--line)`, no radius, no shadow; width 256px, `position:sticky; top:0; height:100vh` (measured at 1440x900: x 0, y 0, 256x900, still y 0 after scrolling to the bottom), `overflow:auto`, padding `24px 16px`, flex column | hidden; replaced by the bottom bar |
| Sidebar brand | row 48px tall, padding `0 8px`, gap 12px: BPS logo 32px (REF-01) + wordmark Baloo 2 800 20px `--ink` | header chip at the top of the page: white pill 40px tall, `--shadow`, padding `0 16px 0 8px`, gap 8px, logo 24px, wordmark 18px `--ink`; padding-bottom 16px |
| Menu | margin-top 24px, items stacked with gap 4px: Beranda, Belajar, Pustaka, Peringkat (4.5 "Navigation item") | bottom bar (4.5) with the same 4 plus Saya |
| Profile (Saya) | `margin-top:auto`, one link to Saya: grid `40px minmax(0,1fr) 24px`, gap 12px, padding `16px 8px 0`, `border-top:1px solid var(--line)`; avatar 40px `--yellow` circle with initials Baloo 2 800 16px `--ink`; name Nunito 800 15px (one line, ellipsis); title pill (4.5) 4px below the name; chevron 24px | the fifth tab of the bottom bar (avatar 24px, label "Saya") |
| Main region | 1128px wide (1440 minus 256, 32, 24) | 358px |
| Beranda grid | greeting row across the full main region (padding-top 8px, margin-bottom 24px); below it `grid-template-columns:minmax(0,1fr) 336px; gap:24px; align-items:start` (768px / 336px): main column holds the Langkah path card, right column holds the OPD card. At `max-width:1119px` one column, OPD card below the path card | one column, gap 16px: header chip, greeting, Langkah path card, OPD card |
| Session screen | session bar grid `auto minmax(0,1fr) 280px` (back button, title, 4-segment progress); content grid `5fr 7fr`, gap 24px; feedback band full width below | bar: back + segments on row 1, title on row 2; content one column, gap 16px |
| Card padding | 24px | 16px |

No empty column: the right column exists only while it holds the OPD card; Beranda has no other side widgets (D-22 point 5).

### 4.2 Base components (measured)
- **Card:** `--card`, `--r-lg`, `--shadow`, padding 24px / 16px.
- **Chip on sky:** white at 90% opacity, `--r-pill`, padding `4px 12px`, Nunito 700 13px `--blue-deep`.
- **Tabs:** pill, 40px tall, padding `0 16px`, 14px 700, `--card-soft` fill; active `--blue-soft` fill, `--blue-deep` text, `inset 0 0 0 2px var(--blue)`. Horizontal scroll without a scrollbar on overflow.
- **List row:** grid `48px minmax(0,1fr) auto`, gap 16px, padding `12px 16px`, `1px solid var(--line)`, `--r-md` (mobile: 40px icon, gap 12px, padding 12px). Open row: `inset 0 0 0 2px var(--yellow)` with `--card-sun` to white gradient over 120px.
- **Pill:** 28px tall, padding `0 12px`, 13px 800, `--ink` text (section 3.6 item 5); done `--ok-soft`, current `--yellow`, locked `--card-soft`.
- **Progress ring:** 112px (96px mobile), 14px stroke via `conic-gradient(var(--orange) 0 N%, var(--yellow-soft) 0)`, value in Baloo 2.
- **OPD bars:** 10px track `--card-soft`, fill `--sky-1`, own OPD `--orange` with `--blue-deep` label; caption "Dihitung per OPD, bukan per orang." (FR-04).
- **Feedback step card (FR-03):** grid `40px minmax(0,1fr) 32px`, padding `12px 16px`, `--r-md`; correct: 4px left inset `--ok` with `--ok-soft` to white gradient; swapped: 4px left inset `--orange` with `--swap-soft` to white gradient; selected: `0 0 0 3px var(--blue)`.
- **Coach feedback band:** grid `168px minmax(0,1fr) auto` (mobile `112px minmax(0,1fr)`, actions on their own row), white to `--card-sun` gradient, `--shadow-lift`, mascot bust cropped at the bottom edge.
- **Mascots:** only the official characters in `references/brand/` (D-03), and only inside sessions as a speaking colleague (D-16); never on Beranda (D-22); drop shadow `0 16px 24px rgba(22,64,154,.25)`; at most one mascot per screen region.

### 4.3 Icons (custom SVG set, `references/assets/icons/`)
The Microsoft Fluent PNGs in `references/assets/fluent/` were mockup placeholders and are **not** part of the locked system. The app uses this set, drawn for PINTAR-STAT (no third-party source):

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
| `state-done.svg`, `state-current.svg`, `state-locked.svg` | Selesai, Sedang berjalan, Terkunci; done and current are also the Langkah path nodes (4.5) |
| `state-pending.svg` | Menunggu persetujuan: hourglass on a yellow disc (OPD card badge) |
| `langkah-upcoming.svg` | Langkah not yet started: white disc with an ink dot |
| `nav-beranda.svg`, `nav-beranda-active.svg` | Beranda: house with chimney and arched door |
| `nav-belajar.svg`, `nav-belajar-active.svg` | Belajar: open book with a ribbon |
| `nav-pustaka.svg`, `nav-pustaka-active.svg` | Pustaka: three spines on a shelf, one leaning |
| `nav-peringkat.svg`, `nav-peringkat-active.svg` | Peringkat: three ranked horizontal bars on an axis (no podium) |
| `opd-emblem.svg` | OPD card: office building with pediment and columns |
| `chevron-right.svg` | Whole-card and row links |
| `title-0-melek-data.svg` | Melek Data (Kelas 0): open eye whose iris holds a bar chart |
| `title-1-penerjemah-kebutuhan.svg` | Penerjemah Kebutuhan (Kelas 1): a talking bubble turned into a spec bubble |
| `title-2-arsitek-data.svg` | Arsitek Data (Kelas 2): table schema with a key column |
| `title-3-perakit-instrumen.svg` | Perakit Instrumen (Kelas 3): clipboard questionnaire |
| `title-4-penjelajah-data.svg` | Penjelajah Data (Kelas 4): folded map with a pin |
| `title-5-penjernih-data.svg` | Penjernih Data (Kelas 5): funnel with a clean sparkle |
| `title-6-detektif-data.svg` | Detektif Data (Kelas 6): magnifier spotting the outlier among points |
| `title-7-pencerita-data.svg` | Pencerita Data (Kelas 7): easel with an area chart |
| `title-8-nakhoda-data.svg` | Nakhoda Data (Kelas 8): ship's wheel |

Rules (every new icon follows them):
- Grid: `viewBox="0 0 48 48"`, live area 40px (4px margin), key points on whole or half pixels.
- Stroke: one weight, `3px`, colour `--ink` `#15316B`, `stroke-linecap: round`, `stroke-linejoin: round`.
- Fill: `#FFFFFF` and `#DCEBFC` for bodies, exactly one spot area in `#FFC83D`; `#DCF4E8` only in `state-done`; `#15316B` fill only for dots up to 1.75px radius. No gradients, no shadows inside the SVG.
- Render sizes: 64, 48, 32, or 24px (one exception: a title emblem at 96px in the Kelas-finished celebration, an exact 2x of the grid). Phase names in the UI follow D-13: plain words first with the official term beside them; the plain wording is content, not part of the icon.
- Navigation pairs: the inactive file has only `#FFFFFF` bodies and no yellow; the active file has its main body in `#DCEBFC` and the one yellow spot. Rendered at 24px.
- Title emblems (D-24): always shown on their own, never inside a frame, seal, rosette, disc, or tile; the emblem's white body is its own edge on any surface (sky, card, `--card-sun`). Sizes per use are in 4.5 "Title emblem".

### 4.4 GSBPM map node (Belajar)
- Node: 72px circle (56px mobile), phase icon 48px (40px mobile), state badge 28px (24px mobile) on a white 2px ring at the bottom right, offset `-8px` (`-6px` mobile).
- Done: `--ok-soft` fill, `inset 0 0 0 2px var(--ok)`. Current: white fill, `0 0 0 3px var(--blue), 0 0 0 9px rgba(30,94,207,.18)`, plus a `--yellow` "Kamu di sini" pill. Locked: `--card-soft` fill, `inset 0 0 0 2px var(--line-strong)`, icon `filter: grayscale(1); opacity: .5`.
- Path: 4px line through node centres; done stretch solid `--ok`, the rest `4px dashed rgba(30,94,207,.28)`. Desktop: 8 equal columns on one straight line; mobile: one vertical line on the left with labels to the right.
- Overarching processes: a full-width `--card-sun` band above the 8 phases with the arch icon at 48px.

### 4.5 Beranda components (D-22, FR-09, FR-10, FR-11)
Beranda has one job, the next Langkah; its one primary action is "Lanjutkan" inside the path card. Groups: greeting, Langkah path card, OPD card (plus navigation). No mascot, no hero, no hero button.

**Navigation item (sidebar).** Grid `24px minmax(0,1fr)`, gap 12px, height 48px, padding `0 16px`, `--r-pill`, Nunito 700 15px `--ink-2`, inactive icon. Hover `--card-soft`. Active (`aria-current="page"`): `--blue-soft` fill, `--blue-deep` text 800, active icon.

**Bottom bar (mobile).** `position:fixed; inset:auto 0 0 0`, height `calc(64px + env(safe-area-inset-bottom))`, padding-bottom the safe area, `rgba(255,255,255,.96)` fill, `border-top:1px solid var(--line)`, `box-shadow:0 -8px 24px rgba(30,94,207,.10)`. Five equal tabs (Beranda, Belajar, Pustaka, Peringkat, Saya): column with gap 4px, indicator pill 56x32px around the 24px icon, label Nunito 800 12px / 16px `--ink-2`. Active: indicator `--blue-soft`, label `--blue-deep`, active icon. Saya shows the avatar at 24px (initials Baloo 2 800 12px).

**Greeting.** Text only, no badge, seal, or emblem beside it (D-24): a plain block starting at the main region's left edge, `h1` in the greeting role (3.3), white with the greeting shadow; below it, 12px gap, the title pill on sky (the pill is the only place the title shows on Beranda). Measured in Edge (U-07): at 1440 every draft sentence below fits one line (the longest, 34 characters, is 773px of 1104px), height `50.4px` + 12px + 32px pill = `94.4px`; at 390 about 22 characters fit the 358px line, so longer sentences wrap to 2 lines (`67.2px` + 12px + 32px = `111.2px`; one line `77.6px`). An agent without a title has the `h1` only. The row keeps padding-top 8px and margin-bottom 24px (4.1). The sentence changes with the agent's state (FR-10); wording is content for the owner, these lines only fix length and tone: new "Selamat datang, Rahmi.", in progress "Selamat pagi, Rahmi.", back after a while "Senang kamu kembali, Rahmi.", Kelas finished "Kelas baru menunggumu, Rahmi.", no Kelas left "Kelas berikutnya sedang disiapkan.". The threshold for "back after a while" is an open content decision.

**Title pill.** Inline-flex, 32px tall, padding `0 12px 0 4px`, gap 8px, `--r-pill`, emblem 24px (no frame), Nunito 800 13px. On a card or the sidebar: `--card-sun` fill, `--ink` text. On the sky: white at 90%, `--blue-deep` text. An agent without a title yet shows no pill (the sidebar shows the OPD name in 13px 600 `--ink-3` instead, clamped to 2 lines with the full name as a tooltip). In a narrow column (the 120px sidebar profile) the pill shrinks to the column and its text ends in an ellipsis; the emblem never shrinks.

**Title emblem (no frame, D-24).** The emblem SVG alone (rules in 4.3), sizes per use: title pill 24px (greeting, sidebar profile, wherever the title sits in a line of text); Saya 64px at both viewports, as the first column of a grid `64px minmax(0,1fr)`, gap 16px, beside the title name and its description; Kelas-finished celebration 96px on desktop, 64px on mobile. No large title badge on Beranda. Each title has a one-line skill description (FR-11), Nunito 600 13px to 16px, at most about 70 characters.

**Langkah path card (primary).** Whole card is one link to the Kelas page at the current Langkah; `--card`, `--r-lg`, `--shadow-lift`, padding 24px / 16px; hover adds `0 0 0 2px var(--blue)`.
- Head: flex, space-between, gap 16px. Left: overline "Kelas yang sedang berjalan" and the Kelas name (`h3` role, 4px gap). Right: "2 dari 7 Langkah selesai" 14px 600 `--ink-3` and the chevron 24px; mobile shows the chevron only. A new agent sees "7 Langkah" (no zero counter).
- Path area: margin-top 24px (16px mobile), height 104px (88px mobile), `--inset: calc(100% / (2 * n))` for n Langkah. One SVG from the first to the last node centre (`left:var(--inset); width:calc(100% - 2 * var(--inset))`, `viewBox="0 0 1000 104"`, `preserveAspectRatio="none"`, height `104px * k` with k = 1 desktop, 0.8 mobile).
- Curve: node i (0 to n-1) sits at `x = 1000 * i / (n-1)`, `y = 60 - 16 * sin(2 * PI * i / (n-1))` in viewBox units: one gentle S. Segments between nodes are cubic Bezier curves from Catmull-Rom tangents (control points `P[i] + (P[i+1] - P[i-1]) / 6` and `P[i+1] - (P[i+2] - P[i]) / 6`, end points repeated). Stroke 4px with `vector-effect: non-scaling-stroke`: done segments `--ok` solid, the rest `rgba(30,94,207,.28)` with `stroke-dasharray: 8 8`.
- Nodes: absolutely positioned at `left: calc(var(--inset) + (100% - 2 * var(--inset)) * i / (n-1))`, `top: y * k px`, centred with `translate(-50%,-50%)`, each on a 4px white ring (`box-shadow: 0 0 0 4px var(--card)`). Done: `state-done.svg` 32px (24px mobile). Current: white circle 64px (48px mobile), `0 0 0 3px var(--blue), 0 0 0 9px rgba(30,94,207,.18)` (halo 6px mobile), `state-current.svg` 48px (32px mobile). Not yet: `langkah-upcoming.svg` 24px. Desktop holds up to 12 Langkah; mobile shows at most 7 nodes: with more, a window of 7 around the current Langkah, the line running on to the card edge with a 24px fade to white on the cut side.
- Label (only the current Langkah): desktop a 280px centred column under the current node, `margin-left: clamp(0px, calc(var(--inset) + (100% - 2 * var(--inset)) * c - 140px), calc(100% - 280px))` for current index fraction c; overline "Langkah 3 dari 7", Langkah title (3.3), 4px gaps, then the primary "Lanjutkan" (styled span, not a nested link) 12px below. Mobile: full width, left aligned, the button full width.
- After the last available Kelas: the same card without path and without link: overline "Kelas berikutnya", the sentence "Kelas berikutnya sedang disiapkan." in the `h3` role, one line of secondary text.

**OPD card.** `--card`, `--r-lg`, `--shadow`, width 336px (full width on mobile), padding 24px / 16px, grid gap 16px. No kicker and no labelled tiles (D-25); the standing reads at a glance.
- Head: grid `64px minmax(0,1fr)`, gap 16px; emblem tile 64px `--orange-soft`, `--r-md`, `opd-emblem.svg` 48px; the OPD name as `h2` (22px role), clamped to 2 lines.
- Standing: rank in Baloo 2 800 48px (40px mobile) `--ink` with Number Ticker (final value in the server HTML), then "dari {total} OPD" Nunito 700 16px `--ink-2` on the same baseline, gap 8px.
- Strip: one row of `total` segments, rank 1 left, gap 4px, row height 20px; segment 12px tall, `--r-pill`, `flex:1`: higher ranks `--blue-soft`, lower ranks `--card-soft`; the agent's OPD 20px tall `--yellow` with a 3px inner bottom lip `--yellow-deep`. Segments pop in left to right (CSS keyframe with a short overshoot, 40ms stagger, only without reduced motion). `aria-hidden`.
- Days left: Magic UI circular progress 56px (`--orange` on `--orange-soft`, value days left, max days in the month) with the number inside (Baloo 2 800 20px `--ink`), and beside it "Sisa {n} hari di bulan {Bulan}" Nunito 700 15px `--ink-2`, gap 12px.
- Link row: "Lihat Peringkat" Nunito 800 15px `--blue-deep` with the chevron 24px, min-height 44px, padding-top 12px, `border-top: 1px solid var(--line)`. With `prefers-reduced-motion: reduce` the final state shows at once.

**Kelas-finished celebration (spec only, not a card).** Shown once per new title when Beranda opens after the last Langkah of a Kelas.
- Layer: fixed full screen, the `.screen` backdrop (3.4), above the shell including the bottom bar; content centred in a column `max-width: 480px`, text centred, gap 16px.
- Content: the new emblem on its own, 96px (64px mobile), no frame and no disc behind it; chip on sky "Kelas selesai"; the title name in the greeting role (may wrap to 2 lines on mobile); its description on a white chip (`--r-md`, padding `12px 16px`, Nunito 700 16px `--ink`, max 40ch); one primary button "Lihat Kelas berikutnya" (after the last Kelas: "Kembali ke Beranda").
- Motion (office stamp, no confetti, no sound): the emblem lands like a rubber stamp, `scale 1.25 to 1` and `rotate -8deg to 0` in 360ms `cubic-bezier(.2,.8,.2,1)`; one circle of `2px solid var(--yellow-deep)` around the emblem's box grows `scale 1 to 1.35` while fading `opacity .6 to 0` in 400ms and is gone after it (a pulse, not a frame); then the texts rise 8px and fade in, 240ms, 200ms delay. With `prefers-reduced-motion` only a 200ms fade.
- Behaviour: focus moves to the title; the button or `Escape` closes it; Beranda then shows the next Kelas's path.

## 5. Reference and mockup inventory (`references/`)
Files live in `references/brand/` (logos, brand assets), `references/inspiration/` (owner references), `references/assets/` (icons and asset sources), `references/mockups/` (the 3 gate mockups, screen mockups, and their browser screenshots), and `references/wireframes/` (the agreed screen structures).

| ID | Path or URL | Kind | What to take / status |
|---|---|---|---|
| REF-01 | `references/brand/Logo BPS-no bg.png` | brand | Official BPS logo; use as is, do not alter the file (sidebar brand, header chip) |
| REF-02 | `references/brand/Logo BPS Horizontal-no bg.png` | brand | Official BPS horizontal logo; use as is |
| REF-03 | `references/brand/Karakter BPS (Maskot)/` (`Biru`, `Hijau`, `Oren`) | brand | Official BPS mascots (D-03); the source for any mascot use |
| REF-04 | `references/brand/canva-karakter/` | brand | Canva exports of the official characters (landscape, portrait); sessions only (D-16, D-22) |
| REF-05 | `references/inspiration/ref.jfif`, `ref2.jfif` to `ref5.jfif` | inspiration | Owner's references; `ref`, `ref2`, `ref5` gave the Beranda structure (sidebar with profile at the bottom, right column) for D-22, structure only: no points, podiums, or streaks |
| REF-06 | `references/inspiration/Splash CRM Gamification.jfif` | inspiration | Owner's reference for gamification layout |
| REF-07 | `references/inspiration/banner.jpeg` | inspiration | Owner's reference image; bright and cheerful (D-11) |
| REF-08 | `references/inspiration/Referensi Warna dan Gaya.png` | inspiration | Owner-ordered colour and style reference (sky-blue to warm-dawn gradient with grain, white rounded cards, sunny yellow and orange, deep blue ink, bubbly display type, paper planes); source of the locked direction |
| REF-09 | `references/assets/fluent/` (18 PNG) and `references/assets/SOURCES.md` | asset | Microsoft Fluent Emoji 3D icons, MIT. Status: mockup placeholders only, not part of the locked system |
| REF-10 | `references/mockups/option-1.html`, `option-1-desktop.png`, `option-1-mobile.png` | mockup | "Langit Pagi"; Baloo 2 + Nunito. Status: **Locked** source of section 3 and the base components (D-12, D-14); its top bar is replaced by the sidebar (D-22) |
| REF-11 | `references/mockups/option-2.html`, `option-2-desktop.png`, `option-2-mobile.png` | mockup | "Meja Kerja Siang". Status: dropped (D-12) |
| REF-12 | `references/mockups/option-3.html`, `option-3-desktop.png`, `option-3-mobile.png` | mockup | "Tiga Warna Maskot". Status: dropped (D-12) |
| REF-13 | `references/assets/icons/*.svg` (33 files) | asset | Custom icon set (section 4.3): 8 GSBPM phases, overarching processes, 5 states, 8 navigation icons, OPD emblem, chevron, 9 title emblems (no frame; `title-frame.svg` deleted, D-24). Drawn for PINTAR-STAT, no third-party source. Status: Locked |
| REF-14 | `references/assets/icons/preview.html`, `preview-desktop.png`, `preview-mobile.png` | asset | Reference rendering of the icons, navigation, Langkah path, OPD card, titles (4.5), and the GSBPM map (4.4). Verified in Edge at `1440x900` and `390x844` (2026-11-27, U-07): 0 horizontal overflow, 0 broken images |
| REF-15 | `references/mockups/beranda-new-learner.html`, `beranda-new-learner-desktop.png`, `beranda-new-learner-mobile.png` | mockup | Beranda for a new learner (U-04, D-20). Its structure (top bar, mascot, course wording) predates D-22; superseded by sections 4.1 and 4.5, kept as history |

## 6. UX laws checklist (D-20)
Every UI brief and review runs these 9 checks; the reasoning and sources are in `C:\Z_Hamdan\Agent Vault\design\laws-of-ux.md` (do not copy it here).
1. **One job, one primary action** (Von Restorff, Hick): name both; `--blue` fill is used by that action only on the screen.
2. **Every element earns its place now** (Occam, progressive disclosure): Kelas details live on the Kelas page, not on Beranda.
3. **Count choices:** more than one primary action is a defect; secondary paths are ghost, text, or card links.
4. **At most about 4 groups** with clear regions (Miller, Gestalt); matches the ceiling in section 2.
5. **Squint test:** blur the screenshot; the primary action must still stand out.
6. **Familiar patterns** (Jakob): left sidebar on desktop, bottom tab bar on mobile, whole-card links with a chevron.
7. **Designed empty state:** a new learner sees one path to start; no zero counters, empty bars, empty columns, or lists of things not started; state-dependent blocks (ranking, progress) appear only when they have content.
8. **No eyebrow or kicker labels:** a label above a title must add information the title does not; numbers read as plain sentences (D-25).
9. **Wireframe first:** the layout follows `references/wireframes/` (Beranda: D-22 and section 4.5 replace the older wireframe); a new screen gets a `designer` mockup the owner sees before a worker builds it.
