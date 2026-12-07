# PINTAR-STAT UI/UX Design Mapping & System Specification

**Status:** Ready for Direct Implementation (`worker` executable)  
**Target Workspace:** `c:\Z_Hamdan\BPS\Pintar-Stat`  
**Reference Sources Verified:**
- Local saved Stormlikes site: `references/Stormlikes/Buy Instagram Followers, Likes & Views from $1.19 _ Stormlikes.html` (`673,325` bytes) and `style-C4TgcoUV.css` (`338,604` bytes), rendered live in Microsoft Edge at `1440x900` and `390x844`
- Local Stormlikes visual reference: `references/Dashboard_Ref/Stormlikes.jpeg`
- Official BPS Solok Selatan character exports: `references/brand/canva-karakter/portrait-DAHb5IQU0sI/` (`page-01.png`..`page-09.png`) and `public/pandu/*.webp`
- Research foundation: `research/FINAL_DELIVERABLES/01_EXECUTIVE_SUMMARY_AND_RESEARCH_SYNTHESIS.md` and `02_APPLICATION_DEVELOPMENT_RECOMMENDATIONS.md`
- Codebase source of truth: `src/app/`, `src/components/`, `src/domain/`

---

## 1. Stormlikes Visual System Extraction & Design Tokens

### 1.1 Verified Source Evidence (Stormlikes Live Render + CSS Audit)

Direct parsing of `style-C4TgcoUV.css` and visual inspection of all 13 desktop sections (`1440x900`) plus 3 mobile viewports (`390x844`) confirm that Stormlikes achieves its unmistakable energy through **five interlocking visual principles**:

1. **High-Contrast Canvas Discipline:** Pure white (`#ffffff`) outer canvas, soft lavender (`#f4f0f9`) rounded stage containers, and deep plum-black ink (`#150621`) for all primary text, primary buttons, active tabs, and footer backgrounds.
2. **Oversized Soft Stage Geometry:** Major grouped sections sit inside large rounded stages (`border-radius: 52px` desktop, `32px` tablet, `24px` mobile) while inner cards use `24px` desktop / `16px` mobile radii.
3. **Neo-Brutalist Tactile Accents on Chrome & Interactive Tiles:** From `Stormlikes.jpeg`, the floating top navbar and interactive step/selector cards use crisp `1.5px solid #150621` borders with clean `0 3px 0 #150621` offset ink shadows on interactive elevation, while inner FAQ and soft-stage cards stay clean and borderless (or subtle `1px solid #e7e0f0`) so dense screens never look cluttered.
4. **Purposeful Vibrant Color-Coding (6 Accents):** Stormlikes never mixes random gradients. Each accent fills one bounded semantic slot (step pill, category tab panel, audience card shell, numbered circle, or illustration backdrop), paired strictly with `#150621` dark ink or `#ffffff` white for crisp readability.
5. **Bold Condensed Display + Clean Geometric Body:** Stormlikes pairs `PP Pangram Sans Compressed` (uppercase, tight `0.90` line-height, heavy display presence) with `Inter Tight` body copy. PINTAR-STAT preserves this exact typographic contrast using Google Fonts already loaded in `src/app/layout.tsx`: **`Anton`** (display) paired with **`Poppins`** (body, weights `400`, `600`, `700`).

---

### 1.2 Exact Color Palette & WCAG 2.1 AA Contrast Matrix

Every hex value below was extracted directly from `style-C4TgcoUV.css` and verified for WCAG 2.1 AA contrast (`>= 4.5:1` for body text, `>= 3.0:1` for large text / UI controls).

| Semantic Role | Stormlikes Observed CSS | PINTAR-STAT CSS Token | Hex / RGBA Value | Foreground Pairing & Contrast Note |
|---|---|---|---|---|
| Primary Canvas | `#fff` (180x) | `--bg-canvas` | `#ffffff` | Primary page background; text uses `--ink` (`18.9:1`) |
| Soft Lavender Stage | `#f4f0f9` (83x) | `--bg-stage` | `#f4f0f9` | Rounded stage panels, FAQ items, soft sub-cards; text uses `--ink` (`16.7:1`) |
| Card Surface | `#fff` (180x) | `--bg-card` | `#ffffff` | Cards inside `--bg-stage`, forms, tables, modals |
| Muted Card / Input Surface | `#f7f5fb` | `--bg-card-muted` | `#f7f5fb` | Disabled tiles, table striped rows, subtle inner callouts |
| Soft Lavender Border | `#e7e0f0` (24x) | `--border-soft` | `#e7e0f0` | Non-interactive separators, card dividers, calm inputs |
| Deep Plum Ink | `#150621` (195x) | `--ink` | `#150621` | Primary text, primary buttons, active tabs, navbar border/shadow, dark footer |
| Secondary Ink (WCAG AA Safe) | `#15062199` (63x) | `--ink-secondary` | `#574b63` | Muted subtitles, helper text (`7.4:1` on `#fff`, `6.5:1` on `#f4f0f9`) |
| Subtle Ink Border (12%) | `rgba(21,6,33,.12)` (15x) | `--ink-12` | `rgba(21, 6, 33, 0.12)` | Outline secondary buttons, subtle inactive borders |
| Subtle Ink Tint (6%) | `#1506210f` | `--ink-06` | `rgba(21, 6, 33, 0.06)` | Hover tint on ghost buttons and drawer items |
| Pure White | `#fff` | `--white` | `#ffffff` | Text on `--ink`, dark pills, footer |
| White Muted (Dark Surface) | `#fff6` / `#fff9` | `--white-65` | `rgba(255, 255, 255, 0.68)` | Footer category titles and helper labels on `--ink` (`8.9:1`) |
| White Border (Dark Surface) | `#ffffff1f` (13x) | `--white-15` | `rgba(255, 255, 255, 0.15)` | Translucent cards and outline buttons on `--ink` |
| **Accent Lime** (Jojo / Success / Step 1) | `#8ff624` (27x) | `--accent-lime` | `#8ff624` | **ALWAYS pair with `--ink` text (`13.6:1`)**, NEVER white text |
| **Accent Yellow** (Highlight / Step 2 / Review) | `#fdff4c` (37x) | `--accent-yellow` | `#fdff4c` | **ALWAYS pair with `--ink` text (`18.1:1`)**, NEVER white text |
| **Accent Sky** (Pandu / Learning / Step 3) | `#009dff` (17x) | `--accent-sky` | `#009dff` | **ALWAYS pair with `--ink` text (`6.8:1`)** for pills/buttons; large decorative icons may use white |
| **Accent Magenta** (Audit / Step 4 / Governance) | `#e741f6` (33x) | `--accent-magenta` | `#e741f6` | **ALWAYS pair with `--ink` text (`6.0:1`)** for body/pills |
| **Accent Orange** (Susi / Job Aids / Action) | `#ff5900` (29x) | `--accent-orange` | `#ff5900` | **ALWAYS pair with `--ink` text (`6.1:1`)** for small text/pills; large display/icons `>= 24px` may use `#ffffff` |
| **Accent Violet** (Hero Spotlight / Brand Stage) | `#af4ffd` (26x) | `--accent-violet` | `#af4ffd` | Landing hero stage or accent spotlight; **pair body text with `--ink` (`5.3:1`)** or white-card overlay |
| **Semantic Danger** (Privacy Block / Error) | `#ff0037` (7x) | `--danger` | `#d9042f` | Darkened slightly from `#ff0037` so white text hits `5.1:1` WCAG AA; soft bg `--danger-soft: #fff0f3` |
| **Semantic Success Text** (On White) | Derived | `--success-ink` | `#1b6e12` | Use when green text appears on `#ffffff` or `#f4f0f9` (`6.1:1`); use `--accent-lime` only as fill |

> **Strict Contrast Rule:** Never put `#ffffff` small text on `--accent-lime`, `--accent-yellow`, `--accent-sky`, `--accent-magenta`, or `--accent-orange`. Inside vibrant accent pills, chips, and stage containers, use `--ink` (`#150621`) text or dock a crisp `#ffffff` inner card for longer reading paragraphs (exactly like Stormlikes `.block--target` and `.block--why`).

---

### 1.3 Component-to-Color & Section-to-Color Application Matrix

| Element / Surface | Background Fill | Border | Shadow | Text Color | Interactive Hover / Selected State |
|---|---|---|---|---|---|
| **Outer Page Canvas** | `#ffffff` (`--bg-canvas`) | None | None | `--ink` | N/A |
| **Landing Hero Stage** | `#f4f0f9` (`--bg-stage`) with vibrant `#af4ffd` / `#009dff` character accent pod (NOT unreadable neon text wall) | `1.5px solid #150621` on floating hero cards | `0 3px 0 #150621` on floating badges | `--ink` display, `--ink-secondary` body | Primary CTA turns `#2b1440` with NE arrow rotating `45deg` |
| **Floating Top Navbar (App)** | `#ffffff` (`--bg-card`) | `1.5px solid #150621` | `0 3px 0 #150621` | `--ink-secondary` links, `--ink` brand | Active link: `--ink` bg + `--white` text; Hover: `--bg-stage` bg |
| **Soft Lavender Section Stage** | `#f4f0f9` (`--bg-stage`) | None (or `1px solid #e7e0f0` when nested) | None | `--ink` heading, `--ink-secondary` intro | N/A |
| **Standard Content Card (inside Stage)** | `#ffffff` (`--bg-card`) | `1.5px solid #150621` (clickable) or `1px solid #e7e0f0` (static) | `0 3px 0 #150621` (clickable) or none (static) | `--ink` title, `--ink-secondary` body | Clickable card lifts `translateY(-2px)` and shadow grows to `0 5px 0 #150621` |
| **Primary Action Button** | `#150621` (`--ink`) | `2px solid #150621` | `0 3px 0 rgba(21,6,33,0.28)` | `#ffffff` (`--white`) | Hover: `#2c1542`, `translateY(-1px)`; Active: `translateY(1px)`; Disabled: `opacity: 0.45` |
| **Secondary Outline Button** | `#ffffff` (or `transparent` on stage) | `1.5px solid #150621` | None | `#150621` (`--ink`) | Hover: `--bg-stage` fill |
| **Vibrant Step / Topic Pill** | Step 1 `#8ff624`, Step 2 `#fdff4c`, Step 3 `#009dff`, Step 4 `#e741f6`, Bonus `#ff5900` | `1.5px solid #150621` (optional crisp pill) | None | `#150621` (`--ink`) | N/A (status/category badge) |
| **Audience / Feature Showcase Card (`.ps-target-card`)** | Outer shell: `#009dff` (Pandu), `#ff5900` (Susi), `#8ff624` (Jojo); Top bar: `#150621`; Bottom inner panel: `#ffffff` | `1.5px solid #150621` outer | `0 4px 0 #150621` | Top bar `#ffffff`; Inner panel `--ink` + `--ink-secondary` | Hover lifts card `translateY(-3px)` |
| **Segmented Tab Track** | `#f4f0f9` (`--bg-stage`) | `1px solid #e7e0f0` | None | Inactive: `--ink-secondary` | Active tab: `#150621` bg + `#ffffff` text |
| **Selectable Option Tile / Radio Card** | `#ffffff` (`--bg-card`) | `1.5px solid #e7e0f0` default | None default | `--ink` | Hover: `border-color: #150621`; Selected: `border: 2px solid #150621`, `background: #f4f0f9`, `box-shadow: 0 3px 0 #150621`, letter badge fills `#8ff624` with `#150621` ink |
| **Feedback Banner (Correct / Partial / Incorrect)** | Correct: `#f1fde4` (`#8ff624` badge); Partial: `#fefce0` (`#fdff4c` badge); Incorrect: `#fff0f3` (`#d9042f` badge) | `1.5px solid #150621` | `0 3px 0 #150621` | `--ink` body | N/A (calm, zero confetti, zero ego praise) |
| **Permanent Governance Notice (`DEC-008`)** | `#fefce0` (soft yellow wash) | `1.5px solid #150621` with `4px` left `--accent-yellow` accent strip | None | `--ink` | Non-dismissible; no close button |
| **Privacy Block / Anti-NIK Guard** | `#fff0f3` (`--danger-soft`) | `2px solid #d9042f` | None | `#8c001e` heading, `--ink` detail | Blocks submit/export button until cleared |
| **FAQ Accordion Item** | `#f4f0f9` (`--bg-stage`) | `1px solid transparent` | None | `--ink` question, `--ink-secondary` answer | Expanded: `border-color: #150621`, chevron rotates `180deg` |
| **Deep Ink Footer (Landing)** | `#150621` (`--ink`) | None | None | `#ffffff` links/display, `--white-65` headers | Link hover turns `--accent-lime` (`#8ff624`) |

**Alternating Page Section Rhythm (Landing `/` and Multi-Section Pages):**
Always alternate visual temperatures so scrolling feels rhythmic and effortless:
`#ffffff` Canvas -> `#f4f0f9` Soft Lavender Stage (Hero / 4 Steps) -> `#ffffff` Open Canvas (Who It Helps 3-Card Showcase) -> `#f4f0f9` Soft Lavender Stage (Interactive Preview / Split Callout) -> `#ffffff` Open Canvas (FAQ Accordion) -> `#150621` Deep Ink Footer.

---

### 1.4 Typography System (`Anton` + `Poppins`)

`src/app/layout.tsx` loads `Anton` (`weight: "400"`) and `Poppins` (`weight: ["400", "600"]`; add `"700"` in Slice 1 for crisp button/label weight matching Stormlikes `font-weight: 700/800`).

**Indonesian Casing Discipline (Critical):**
Stormlikes uses `text-transform: uppercase` on short English 2-to-5 word display headlines (`"HOW IT WORKS IN JUST FOUR EASY STEPS"`). In Bahasa Indonesia, words are longer and all-caps paragraphs are hard to scan. Therefore:
- **Use `Anton` + `uppercase` ONLY on short display headlines (`<= 6` words), numbers (`01`, `02`), and tiny pills (`LANGKAH 1`, `MULAI`).**
- **Use `Poppins` Sentence Case (`font-weight: 600` or `700`) for all card titles, module names, quiz questions, form labels, buttons over 3 words, and body text.**

| Type Token | Font Family | Desktop Size (`1440px`) | Mobile Size (`390px`) | Weight | Line Height | Letter Spacing | Transform | Usage |
|---|---|---|---|---|---|---|---|---|
| `--type-display-xl` | `Anton` | `56px` | `38px` | `400` | `1.02` | `0.01em` | `uppercase` | Landing H1 Hero only (`<= 6` words) |
| `--type-display-lg` | `Anton` | `42px` | `30px` | `400` | `1.06` | `0.01em` | `uppercase` | Landing section headings (`CARA KERJA`, `UNTUK SIAPA`) |
| `--type-display-md` | `Anton` | `30px` | `24px` | `400` | `1.12` | `0.01em` | `uppercase` | App page H1 (`Beranda`, `Alat Kerja`), big metric numbers |
| `--type-heading-sm` | `Poppins` | `20px` | `18px` | `700` | `1.30` | `-0.01em` | `none` | Card titles, unit titles, modal/drawer headings |
| `--type-heading-xs` | `Poppins` | `16px` | `15px` | `600` | `1.38` | `0` | `none` | Sub-headings, FAQ questions, feedback slot titles |
| `--type-body` | `Poppins` | `15px` | `14.5px` | `400` | `1.62` | `0` | `none` | Learning narrative, checklists, descriptions (`max-width: 65ch`) |
| `--type-body-sm` | `Poppins` | `13.5px` | `13px` | `400` | `1.52` | `0` | `none` | Helper captions, metadata notes, table cells |
| `--type-label` | `Poppins` | `12.5px` | `12px` | `700` | `1.20` | `0.04em` | `uppercase` | Step pills, status badges, filter chips, button labels |

---

### 1.5 Spacing, Elevation, Borders & Progressive G2 Curve Rule

**Spacing Scale (4px base):** `4, 8, 12, 16, 20, 24, 32, 40, 48, 64px`.
- Max page container width: `1240px` (Landing & App workspace), `820px` (Distraction-Free Learning Player & Onboarding focus column), `1180px` (Dual-pane Audit Inspector / Excel Lab).
- Minimum touch target everywhere (WCAG 2.1 AA + low-tier Android): **`44px x 44px`** (`min-height: 44px`).

**Progressive G2 Curve Rule (Non-Negotiable):**
Standard circular `border-radius` tokens sit in `:root` outside `@supports`. Squircle `corner-shape: squircle` PLUS `~1.5x` optical radius compensation sit **strictly inside `@supports (corner-shape: squircle)`**.

Paste this exact token foundation into `src/app/globals.css`:

```css
:root {
  /* Core Surfaces (Verified from Stormlikes style-C4TgcoUV.css) */
  --bg-canvas: #ffffff;
  --bg-stage: #f4f0f9;
  --bg-panel: #f4f0f9; /* alias kept for existing stylesheets */
  --bg-card: #ffffff;
  --bg-card-muted: #f7f5fb;
  --border-soft: #e7e0f0;

  /* Deep Plum-Black Ink System */
  --ink: #150621;
  --ink-hover: #2c1542;
  --ink-secondary: #574b63;
  --ink-06: rgba(21, 6, 33, 0.06);
  --ink-10: rgba(21, 6, 33, 0.08);
  --ink-12: rgba(21, 6, 33, 0.12);
  --ink-16: rgba(21, 6, 33, 0.16);
  --ink-24: rgba(21, 6, 33, 0.24);
  --white: #ffffff;
  --white-65: rgba(255, 255, 255, 0.68);
  --white-15: rgba(255, 255, 255, 0.15);

  /* Vibrant Stormlikes Accents (Pair text with --ink for WCAG AA) */
  --accent-lime: #8ff624;
  --accent-yellow: #fdff4c;
  --accent-sky: #009dff;
  --accent-magenta: #e741f6;
  --accent-orange: #ff5900;
  --accent-violet: #af4ffd;

  /* Soft Semantic Washes */
  --wash-lime: #f1fde4;
  --wash-yellow: #fefce0;
  --wash-sky: #e8f6ff;
  --wash-magenta: #fdeeff;
  --wash-orange: #fff1e8;
  --danger: #d9042f;
  --danger-soft: #fff0f3;
  --success-ink: #1b6e12;

  /* Tactile Borders & Offset Shadows */
  --border-ink: 1.5px solid var(--ink);
  --shadow-ink-sm: 0 3px 0 var(--ink);
  --shadow-ink-md: 0 4px 0 var(--ink);
  --shadow-ink-lift: 0 5px 0 var(--ink);

  /* Standard Circular Radii (Fallback outside @supports) */
  --r-sm: 10px;
  --r-md: 16px;
  --r-lg: 24px;
  --r-xl: 36px;
  --r-stage: 44px;
  --r-pill: 999px;

  /* Motion */
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}

/* Progressive Enhancement: G2 continuous squircle with ~1.5x optical compensation */
@supports (corner-shape: squircle) {
  :root {
    --r-sm: 15px;
    --r-md: 24px;
    --r-lg: 36px;
    --r-xl: 54px;
    --r-stage: 64px;
  }

  .topbar-inner,
  .topbar-brand-tile,
  .topbar-link,
  .topbar-avatar,
  .tab-indicator,
  .ps-stage,
  .ps-card,
  .ps-btn,
  .ps-target-card,
  .ps-target-inner,
  .ps-callout,
  .ps-callout-art,
  .ps-faq-item,
  .ps-option-tile,
  .ps-focus-card,
  .ps-lab-frame,
  .ps-flashcard,
  .ps-notice-box {
    corner-shape: squircle;
  }
}
```

---

### 1.6 Complete Component Catalog

#### A. Stormlikes-Mapped Core Primitives (`src/components/ui/` or shared CSS classes)

| # | Component Class / Name | Stormlikes Archetype Source | Exact Visual Spec |
|---|---|---|---|
| 1 | `.ps-topbar` | `Stormlikes.jpeg` Floating Navbar | Sticky white pill container (`max-width: 1240px`, `height: 62px`, `border-radius: var(--r-md)`, `border: 1.5px solid var(--ink)`, `box-shadow: 0 3px 0 var(--ink)`). Brand left, role-filtered links center, compact avatar/action right. |
| 2 | `.ps-stage` | `.block--steps` Soft Lavender Stage | `background: var(--bg-stage)` (`#f4f0f9`), `border-radius: var(--r-stage)` desktop / `var(--r-lg)` mobile, `padding: 40px` desktop / `20px` mobile. Houses white cards or split hero layouts. |
| 3 | `.ps-btn` (Primary / Secondary / Ghost) | `.btn` + `.btn--outline` | `min-height: 46px`, `padding: 0 22px`, `border-radius: var(--r-sm)`, `font-weight: 700`, `font-size: 13.5px`. Primary: `#150621` bg + `#ffffff` text + diagonal NE arrow (`↗`) that rotates `45deg` on hover. Secondary: `#ffffff` bg + `1.5px solid #150621` + `#150621` text. |
| 4 | `.ps-pill` | `.steps__label` Vibrant Step Pill | `display: inline-flex`, `padding: 5px 12px`, `border-radius: var(--r-pill)`, `font-size: 11.5px`, `font-weight: 700`, `text-transform: uppercase`, `color: var(--ink)`. Variants: `--lime` (`#8ff624`), `--yellow` (`#fdff4c`), `--sky` (`#009dff`), `--magenta` (`#e741f6`), `--orange` (`#ff5900`), `--dark` (`#150621` bg + `#ffffff` text). |
| 5 | `.ps-step-card` | `.steps__item` 2x2 Step Card | `background: #ffffff`, `border-radius: var(--r-lg)`, `border: 1.5px solid var(--ink)`, `box-shadow: 0 3px 0 var(--ink)`, `padding: 24px`. Top: vibrant `.ps-pill` + right time/status badge; Bottom: bold title + 1-line calm description. |
| 6 | `.ps-target-card` | `.block--target` Audience Card | Saturated outer frame (`#009dff` / `#ff5900` / `#8ff624`, `border-radius: var(--r-lg)`, `border: 1.5px solid var(--ink)`, `padding: 8px`). Top dark `#150621` header pill (`#ffffff` Anton title), middle transparent BPS character zone (`height: 210px`), bottom `#ffffff` rounded inner panel (`padding: 20px`, muted prompt + bold benefit + link). |
| 7 | `.ps-seg-tabs` | `.product-tabs` / `.faq__filter` | Horizontal pill track (`background: var(--bg-stage)`, `padding: 4px`, `border-radius: var(--r-md)`). Active tab: `background: var(--ink)`, `color: var(--white)`. Inactive: `color: var(--ink-secondary)`. Scrolls horizontally with hidden scrollbar on mobile. |
| 8 | `.ps-callout` | `.block--free` Split Callout Banner | `background: var(--bg-stage)`, `border-radius: var(--r-stage)`, `padding: 12px`, 2-column grid (`1.1fr 0.9fr`). Left: generous `32px` padding, display heading, 2 short paragraphs, dual CTAs. Right: vibrant rounded inset box (`--accent-sky` or `--accent-lime`, `border-radius: var(--r-xl)`) framing official BPS character art. |
| 9 | `.ps-faq-item` | `.faq__item` Accordion | Native `<details>` / accessible button accordion: `background: var(--bg-stage)`, `border-radius: var(--r-lg)`, `padding: 20px 24px`, `margin-bottom: 10px`. Bold `--ink` question + chevron right; open state shows crisp `1.5px solid var(--ink)` border and calm `--ink-secondary` answer. |
| 10 | `.ps-footer` | `.footer` Deep Ink Footer | `background: #150621`, `color: #ffffff`, `padding: 64px 24px 32px`. Top 2-column grid (left: Anton tagline + translucent `#ffffff14` BPS Solok Selatan institutional badge; right: 2 concise navigation columns). Bottom: crisp oversized white `PINTAR-STAT` wordmark + copyright. |

#### B. PINTAR-STAT Microlearning-Native Components (Stormlikes Visual Language)

| # | Component Name | Purpose & Where Used | Exact Visual & Interaction Spec |
|---|---|---|---|
| 11 | **Focus Top Bar** (`FocusHeader`) | Distraction-Free Shell for `/mulai`, `/belajar/[moduleId]`, `/belajar/penyegaran`, `/belajar/kapston` | Sticky `56px` white bar (`border-bottom: 1.5px solid var(--ink)`). Left: clean `← Keluar` ghost link (`44px` hit target). Center: compact segmented progress bar (`height: 8px`, track `#e7e0f0`, completed segments `#8ff624`, current segment `#150621`) + step counter (`Langkah 2 dari 4`). Right: optional `Daftar Unit` button (opens slide-over drawer) or subtle 1-pill SDI stage indicator button. **Zero main navbar links, zero bottom bar.** |
| 12 | **1-Step Learning Card** (`LearningStepCard`) | `/belajar/[moduleId]` (replaces 4-beat vertical wall) | Centered `max-width: 780px` crisp white card inside a soft `#f4f0f9` stage (`border: 1.5px solid var(--ink)`, `box-shadow: 0 4px 0 var(--ink)`, `border-radius: var(--r-lg)`, `padding: 28px` desktop / `20px` mobile). Displays **ONLY 1 learning beat at a time** (`1. Situasi Nyata` -> `2. Contoh Kerja` -> `3. Latihan Praktik` -> `4. Daftar Cek Meja Kerja`). Sticky/clean bottom action bar has `← Sebelumnya` (secondary) and `Lanjut →` / `Selesai Unit` (primary `#150621`). |
| 13 | **Subtle SDI Stage Popover** (`SdiContextChip`) | Inside `/belajar/[moduleId]` Focus Top Bar (replaces giant 6-box `SdiWorkflowRibbon` on 5 pages!) | Compact interactive pill (`Tahap 1 dari 4: Perencanaan ▾`, `background: var(--bg-stage)`, `border: 1px solid var(--ink-16)`). Clicking toggles a clean popover showing the 4 chronological SDI stages (`1. Perencanaan`, `2. Pengumpulan`, `3. Pemeriksaan & Privasi`, `4. Rilis & Evaluasi`) + the 2 continuous threads (`Kendali Mutu` & `Metadata`), preserving full research traceability without cluttering the screen. |
| 14 | **Interactive Lab Frame** (`LabFrame`) | Beat 3 inside `/belajar/[moduleId]` (Excel Defect Spotter, ROMANTIK Simulator, Gate 1 Checker, Survey Lab, SIMBATIK Audit) | Crisp white full-width container (`max-width: 1080px` when Beat 3 is a table lab, `border: 1.5px solid var(--ink)`, `border-radius: var(--r-lg)`). Top instruction strip (`#f4f0f9`), clean horizontal scroll hint on mobile tables, click-to-flag cells highlight with `#fdff4c` (selected) -> `#8ff624` (found defect) + instant clean CSV toggle preview. **Zero character art inside LabFrame.** |
| 15 | **Single-Card Flashcard Deck** (`FlashcardDeck`) | `/belajar/penyegaran` (replaces vertical dump of 24 drills) | Centered `max-width: 680px` single card on `#f4f0f9` stage. Shows `Kartu 1 dari 6` counter, 1 concise workplace scenario, 3-4 selectable `.ps-option-tile` radio buttons (`44px+` height), `Periksa Jawaban` button. After answering, smoothly reveals plain-language 3-part feedback (`Yang Perlu Diketahui`, `Langkah Kerja`, `Cek di Meja Kerja Anda`) + single `Kartu Berikutnya →` primary CTA. Zero countdowns, zero streaks. |
| 16 | **1-of-10 Audit Navigator** (`AuditNavigator`) | `/belajar/kapston` (replaces 10-form vertical scroll) | Desktop (`>= 1024px`): 2-column split (`48%` sticky synthetic OPD Excel & metadata dossier on left, `52%` single-item audit card on right). Top of right pane has a `1..10` numbered pill bar (`#8ff624` answered, `#150621` active, `#f4f0f9` pending) so staff inspect 1 finding at a time with `← Temuan Sebelumnya` / `Temuan Berikutnya →`, then `Kirim Hasil Audit` on item 10. Mobile (`< 1024px`): top toggle tab switches cleanly between `Berkas OPD` and `Lembar Audit (1/10)`. |

---

## 2. Official BPS Character Integration Guide (Pandu, Susi, Jojo/Tani)

### 2.1 Character Roster, Visual Roles & Color Pairing Matrix

Visually verified from `references/brand/canva-karakter/portrait-DAHb5IQU0sI/`:

| Character | Observed Official Appearance | Paired Stormlikes Accent | Product Role in PINTAR-STAT | Where They Appear |
|---|---|---|---|---|
| **Pandu** | Red-gold Minang *destar*, black BPS Solok Selatan vest, **bright blue shirt** | **Sky Blue `#009dff`** (soft wash `#e8f6ff`) | **Pemandu Belajar Utama:** welcomes staff on Landing & Beranda, introduces learning journey, gives calm completion acknowledgement | Landing Hero & Card 1, Beranda Welcome Card, Onboarding Step 1, Module Completion screen |
| **Susi** | Red-gold Minang *tikuluak*, black BPS vest & gold-trim songket, **vibrant orange shirt**, holding `"STATISTIK"` book | **Vibrant Orange `#ff5900`** + **Yellow `#fdff4c`** (soft wash `#fff1e8`) | **Pendamping Alat Kerja & Standar Data:** represents neat templates, metadata, checklists, and 20 JP portfolio readiness | Landing Card 2 & Alat Kerja Split Callout, `/alat-bantu` compact header badge, Empty state when no portfolio saved |
| **Jojo / Tani** | Red Minang cap, glasses, black BPS vest, **bright green shirt**, holding digital tablet | **Neon Lime `#8ff624`** (soft wash `#f1fde4`) | **Pendamping Praktik Lapangan & Serah Terima:** represents fast onboarding after *mutasi*, field readiness, and offline 3T backup | Landing Card 3, Onboarding *Mutasi* tip callout, `/belajar/penyegaran` "Semua Kartu Selesai" calm state, `/saya` offline backup card |

### 2.2 Asset Pipeline & Target `public/karakter/` Manifest

`references/brand/canva-karakter/portrait-DAHb5IQU0sI/` contains high-resolution `1080x1350` transparent RGBA PNGs (`D-19` reference originals). In Slice 1, convert and resize ONLY the 5 needed transparent poses to lightweight WebP (`max-width: 560px`, quality `82`, target `25-45 KB` each, total `<= 200 KB` so the entire PWA stays far below the `<= 5 MB` offline budget). Keep `public/pandu/*.webp` untouched until callers migrate, then clean up dead unused files.

| Target App Asset Path | Source File (`references/brand/canva-karakter/portrait-DAHb5IQU0sI/`) | Pose Description | Target Max Size |
|---|---|---|---|
| `public/karakter/pandu-sambut.webp` | `page-01.png` | Pandu presenting with open welcoming palm (half-body) | `<= 45 KB` |
| `public/karakter/pandu-laptop.webp` | `page-04.png` | Pandu holding laptop (learning & desk work) | `<= 45 KB` |
| `public/karakter/pandu-tunjuk.webp` | `page-05.png` | Pandu pointing toward next step (replaces old `public/pandu/pointing.webp`) | `<= 40 KB` |
| `public/karakter/susi-buku.webp` | `page-07.png` | Susi pointing up holding `"STATISTIK"` book | `<= 45 KB` |
| `public/karakter/jojo-tablet.webp` | `page-09.png` | Jojo/Tani holding tablet (field & offline work) | `<= 45 KB` |

### 2.3 Strict Placement Rules (Seductive Details Compliance, `DEC-013`)

Official BPS characters add institutional warmth and Solok Selatan cultural pride **without** violating cognitive load research (`Harp & Mayer 1998`; `Rey 2012`):
- **ALLOWED (Orientation & Calm Landmarks Only):**
  1. Landing Page (`/`) Hero, 3-Card Audience section, and Split Callout Banner.
  2. Beranda (`/beranda`) compact visual accent inside the Next-Action Hero (`desktop right slot`, hidden or `64px` avatar chip on small mobile so CTA stays above the fold).
  3. Calm completion screens (module finished, refresher queue empty) and empty states.
- **STRICTLY FORBIDDEN (Zero Visual Noise During Cognitive Work):**
  1. NEVER render characters inside `LabFrame` (Excel Defect Spotter, ROMANTIK Simulator, Survey Precision Lab, SIMBATIK Adjudicator).
  2. NEVER render characters beside quiz questions, diagnostic scenarios, flashcard prompts, 1-of-10 audit forms, or `JA-01..08` form builders.
  3. NEVER add speech-bubble banter, bouncing animations, idle looping MP4 videos, confetti, stars, or ego praise (`"Hebat!"`, `"Luar biasa!"`) next to characters.
  4. Always render characters with `alt=""` when purely decorative beside descriptive text, or concise institutional `alt` on Landing showcase cards.

---

## 3. Research Fidelity & Plain-Language Bahasa Indonesia Copy Rules

### 3.1 Invisible Research Preservation Checklist

Every evidence-based mechanism from `research/FINAL_DELIVERABLES/` stays **100% active in `src/domain/` and database state**, while its UI presentation becomes calm, plain-language, and effortless for busy civil servants:

| Research Mandate | Underlying Code (`src/domain/`) | Calm User-Facing UX Expression |
|---|---|---|
| Adaptive Placement & Expertise Reversal (`IP-01`, `Sweller`) | `evaluateDiagnosticRoute()` (`novice` / `intermediate` / `bypass` / `executive`) | Onboarding (`/mulai`) asks role + 2 work toggles + 3-to-5 short real-case checks (with an explicit *"Lewati dulu, mulai dari dasar"* link). Experienced staff automatically skip basics to Governance & Audit with plain message: *"Dasar pengolahan data sudah Anda kuasai. Kami langsung arahkan ke topik tata kelola dan audit bukti."* |
| 4-Stage SDI Anchor (`Taylor & Hung 2022`) | `sdi_stage_tag` + `activeRail` | Removed as a giant 6-box billboard on 5 pages! Shown ONLY as a clean 1-line interactive pill inside the `/belajar/[moduleId]` Focus Top Bar (`Tahap 1 dari 4: Perencanaan ▾`) that opens a neat 4-stage visual popover on tap. |
| 3-Part Explanatory Feedback (`FT + FP + FR`, `Hattie & Timperley`) | `assertValidFeedbackPayload()` (`NO_FS_PRAISE`) | Every answer shows 3 clearly structured plain-language blocks without acronyms: **1. Penjelasan**, **2. Langkah yang Dianjurkan**, **3. Cek di Meja Kerja Anda**. Zero ego praise (`"Keren!"`, `"Hebat!"`). |
| Permanent Structural Attribution (`DEC-008`) | `DEC_008_STRUCTURAL_NOTICE` (`dismissible: false`) | Always visible and non-dismissible on Executive view and `/kesiapan`, written in clear Bahasa Indonesia explaining that staff training strengthens skills and document quality, while overall regional IPS growth also requires Perkada, APBD budget, JF Statistisi staffing, handover rules, and central portal alignment. |
| Cohort Privacy Masking (`n >= 3`) | `MIN_COHORT_PRIVACY_THRESHOLD = 3` in `aggregateCohortReadiness()` | When fewer than 3 distinct staff are recorded, cohort charts show a calm privacy shield card explaining data is kept hidden until at least 3 staff participate. |
| Anti-NIK / Citizen Microdata Guard (`UU 16/1997`, `UU 27/2022`) | `scanCitizenMicrodata()` | Live inline banner blocks saving/exporting whenever a 16-digit NIK, phone number, or sensitive citizen record is pasted into any worksheet or portfolio field. |
| Non-Punitive Spaced Retrieval (`H0/+7/+21/+60`) | `selectPendingSpacedTray()` | Optional 2-minute refresher pill on `/beranda` when cards are due; zero streaks, zero countdown timers, zero penalty if days are missed due to *rangkap tugas*. |
| `PerLAN 6/2023` 20 JP Verification (`70:20:10`) | `computePersonalMasterySummary()` | Visual 3-step checklist on `/saya` (`Belajar & Ujian Audit`, `2x Sesi Klinik Data`, `Dokumen Kerja Nyata OPD`) with clear progress bar toward `20 JP`. |
| Zero Dark Patterns (`DEC-013`, `DEC-014`) | Enforced across UI | ZERO public individual leaderboards, ZERO XP points, ZERO daily streaks, ZERO confetti, ZERO timed countdowns, ZERO 10-question click-through instant certificates. |

### 3.2 Banned Internal Codes & Jargon List (NEVER Render in Default User-Facing UI)

Implementation workers MUST verify that **NONE** of the following internal strings appear in default headings, buttons, badges, pills, descriptions, or navigation labels:

- Module & Job Aid codes: `MOD-00`, `MOD-01`, `MOD-02`, `MOD-03`, `MOD-04`, `MOD-05`, `MOD-06`, `JA-01`, `JA-02`, `JA-03`, `JA-04`, `JA-05`, `JA-06`, `JA-07`, `JA-08`
- Interaction pattern & decision codes: `IP-01`..`IP-08`, `DEC-008`, `DEC-009`, `DEC-012`, `D-Alt`, `D-Alt-01`..`03`, `Format C`, `GUIDE-08`
- Internal taxonomy & pedagogy jargon: `Tier 1`, `Tier 2`, `Tier 3`, `Tier 4`, `Tier 5`, `Tier 3A`, `Tier 3B`, `State A`, `State B`, `State C`, `Expertise Reversal`, `Kirkpatrick`, `Triage`, `Triase`, `FT`, `FP`, `FR`, `FS`, `M-01`..`M-15`
- Banned punctuation & casualisms: middots (`U+00B7`), em dashes (`U+2014`), `"OPD-mu"`, `"kamu"` (always use respectful formal-warm `"Anda"` and `"OPD Anda"`).
- `AGENTS.md` Terms rule: use `OPD` (never `"dinas/instansi daerah"` as generic label where `OPD` fits), `microlearning` (never `"pembelajaran mikro"` or `"mikropembelajaran"`).

### 3.3 Verbatim Old -> New Bahasa Indonesia Translation Dictionary

| Internal Code / Old UI Text | New User-Facing Bahasa Indonesia Copy |
|---|---|
| `MOD-00` | `Penyesuaian Peran & Cek Awal` |
| `MOD-01` | `1. Perencanaan & Standar Data` |
| `MOD-02` | `2. Menyiapkan Tabel Rapi & Kelengkapan Data` |
| `MOD-03` | `3. Pemeriksaan Kewajaran & Privasi Data` |
| `MOD-04` | `4. Publikasi, Jadwal Rilis & Evaluasi Tahunan` |
| `MOD-05` | `Topik Tambahan: Survei & Big Data` |
| `MOD-06` | `Tata Kelola Walidata & Persiapan Bukti EPSS` |
| `JA-01` | `Kartu Serah Terima Tugas (10 Menit)` |
| `JA-02` | `Formulir 5 Komponen Standar Data` |
| `JA-03` | `Lembar Kerja 3 Jenis Metadata` |
| `JA-04` | `Daftar Cek Tabel Rapi & Kode Wilayah` |
| `JA-05` | `Panduan Kendali Mutu & SOP Revisi Data` |
| `JA-06` | `Daftar Cek Keamanan & Privasi Data Warga` |
| `JA-07` | `Referensi 38 Indikator EPSS & Reviu Tahunan` |
| `JA-08` | `Ringkasan Kebijakan Pimpinan Daerah` |
| `Tier 1` | `Pengelola Data OPD` |
| `Tier 2` | `Pemeriksa Data OPD (Walidata Pendukung)` |
| `Tier 3` | `Walidata Daerah (Diskominfo)` |
| `Tier 4` | `Tim Penilai Internal & Forum Satu Data` |
| `Tier 5` | `Pimpinan Daerah (Kepala OPD / Sekda)` |
| `State A` / `Jalur Penuh State A` | `Jalur Lengkap (Dengan Contoh Langkah demi Langkah)` |
| `State B` / `Jalur Menengah State B` | `Jalur Praktis (Fokus Latihan Pelengkapan)` |
| `State C` / `Akselerasi Bypass State C` | `Jalur Cepat (Langsung Tata Kelola & Audit)` |
| `Koreksi Tugas (FT)` | `Penjelasan` |
| `Panduan Proses (FP)` | `Langkah yang Dianjurkan` |
| `Cek Meja Kerja Anda (FR)` | `Cek di Meja Kerja Anda` |
| `Audit Kapston Tier 3A` | `Ujian Audit Kasus Data` |
| `Bundel Karya Nyata Tier 3B` | `Paket Dokumen Kerja Nyata (20 JP)` |
| `Penyegaran Hari +7/+21/+60 (IP-06)` | `Latihan Singkat Pengingat` |
| `Agenda Coaching Clinic 90 Menit (Format C)` | `Panduan Sesi Klinik Data (90 Menit)` |
| `Batas Akuntabilitas Struktural (DEC-008)` | `Catatan Penting Tentang Peran Pelatihan dan Kebijakan Daerah` |
| `Ubah Peran` / `Triage MOD-00` | `Atur Peran Saya` / `Cek Awal 3 Menit` |

### 3.4 Optional Collapsible *"Referensi Teknis / EPSS"* Pattern

Auditors, BPS Pembina Data, and Walidata sometimes need exact EPSS indicator numbers (`1.1.1`, `4.4`, `6.4`) or regulatory citations (`Perpres 39/2019`, `PerBPS 10/2023`). Place these inside a clean collapsed `<details className="ps-tech-ref">` drawer at the bottom of a unit card or tool panel:
- Summary label: **`Referensi Teknis & Kode EPSS (Opsional)`**
- Collapsed by default (`open={false}`). Never shown as a wall of top chips.

---

## 4. Full Sitemap, Route Architecture & Responsive Navigation Shell

### 4.1 Complete 10-Route Sitemap & Shell Mode Matrix

| # | Route | Page Name (Indonesian) | Primary Purpose | Shell Mode | Default Entry Role |
|---|---|---|---|---|---|
| 1 | `/` | **Halaman Utama (Landing)** | Clear public/first-time entry introducing PINTAR-STAT, 4 steps, who it helps (Pandu/Susi/Jojo), FAQ, CTA to `/beranda` & `/mulai` | **Mode A: Landing** (Landing Topbar + Deep Ink Footer) | All visitors & new staff |
| 2 | `/beranda` | **Beranda** | Active learner workspace: 1 clear next-action hero card + visual journey cards + optional 2-min refresher; renders Executive Summary for Pimpinan | **Mode B: App Shell** (App Topbar + Mobile Bottom Bar) | Active OPD staff & Pimpinan |
| 3 | `/mulai` | **Mulai & Cek Awal** | Calm 3-step setup: choose role -> 2 work toggles -> optional 3-to-5 case check (with *"Lewati dulu"* option) -> tailored start | **Mode C: Focus Shell** (Focus Top Bar, zero distraction) | First-time staff or role change |
| 4 | `/belajar` | **Semua Topik** | Clean map of all learning topics grouped into 3 clear sections: Jalur Utama, Topik Tambahan Opsional, Latihan & Evaluasi | **Mode B: App Shell** | All learners |
| 5 | `/belajar/[moduleId]` | **Ruang Belajar Topik** | Distraction-free 1-screen-1-step microlearning player across 4 beats + Unit Drawer + subtle SDI popover + calm Completion screen | **Mode C: Focus Shell** | Active learners |
| 6 | `/belajar/penyegaran` | **Latihan Pengingat** | Distraction-free 1-card-at-a-time flashcard drill deck (`H0/+7/+21/+60`) with zero streaks or timers | **Mode C: Focus Shell** | Returning learners |
| 7 | `/belajar/kapston` | **Ujian Audit Kasus** | Distraction-free 1-of-10 step-by-step case audit inspector (sticky dossier + 1-finding navigator) | **Mode C: Focus Shell** | Learners preparing 20 JP |
| 8 | `/alat-bantu` | **Alat Kerja** | Task-first workplace toolkit: 4 quick work cards first (`Serah Terima`, `Standar Data`, `Metadata`, `Paket 20 JP`) + secondary tab `Referensi 38 Indikator EPSS` | **Mode B: App Shell** | All staff (desk reference) |
| 9 | `/kesiapan` | **Kesiapan Tim** | Privacy-safe anonymous OPD readiness summary (`n >= 3`) + 90-minute Klinik Data facilitator agenda + permanent structural notice | **Mode B: App Shell** | Walidata, TPI/Forum SDI, Pimpinan |
| 10 | `/saya` | **Profil Saya** | Personal role settings, 20 JP `PerLAN 6/2023` checklist, private topic completion list, and offline `.json` backup export/import | **Mode B: App Shell** | All logged-in staff |

> **Routing Transition Note:** Existing `src/app/page.tsx` currently renders `Dashboard`. In Slice 2, move `Dashboard` to `src/app/beranda/page.tsx`, build the new Landing Page in `src/app/page.tsx`, and update `NAV_ITEMS` so `"Beranda"` points to `"/beranda"`.

### 4.2 Role-Aware Navigation Visibility Matrix

To keep navigation uncluttered for generalist OPD staff (`Pengelola Data OPD`), **`Kesiapan Tim` (`/kesiapan`) is promoted in the primary navbar ONLY for governance/coaching roles (`roleTier >= 2`: Walidata Pendukung, Walidata Diskominfo, TPI/Forum SDI, Pimpinan)**, while remaining reachable via a subtle link on `/saya` if a Tier 1 staff member ever needs it.

| Role (`roleTier`) | Desktop App Navbar Links | Mobile Bottom Bar (Max 4-5 Tabs) | `/beranda` Default View |
|---|---|---|---|
| **Pengelola Data OPD** (`1`) | `Beranda`, `Belajar`, `Alat Kerja` + Avatar (`Saya`) | `Beranda`, `Belajar`, `Alat Kerja`, `Saya` (4 spacious tabs!) | Next-Action Hero + Kompromin 4-Step Journey |
| **Walidata Pendukung / Diskominfo / TPI** (`2`, `3`, `4`) | `Beranda`, `Belajar`, `Alat Kerja`, `Kesiapan Tim` + Avatar (`Saya`) | `Beranda`, `Belajar`, `Alat Kerja`, `Kesiapan`, `Saya` (5 tabs) | Next-Action Hero + Governance/Audit Journey |
| **Pimpinan Daerah** (`5`) | `Beranda`, `Kesiapan Tim`, `Alat Kerja` + Avatar (`Saya`) | `Beranda`, `Kesiapan`, `Alat Kerja`, `Saya` (4 tabs) | 1-Page Ringkasan Kebijakan Pimpinan (`ExecutiveJa08View`) |

### 4.3 Three Shell Modes (Desktop `1440x900` & Mobile `390x844`)

#### Mode A: Landing Shell (Route `/` only)
- **Desktop (`1440x900`):** Sticky floating `.ps-topbar` (`max-width: 1240px`, `height: 64px`, `#ffffff`, `1.5px solid #150621`, `0 3px 0 #150621`).
  - Left: BPS logo tile (`34x34px`, `#f4f0f9`, `1.5px solid #150621`) + `PINTAR-STAT` (`Anton 21px`).
  - Center: 3 clean anchor links (`Cara Kerja`, `Untuk Siapa`, `Tanya Jawab`).
  - Right: Secondary outline link `Buka Beranda` (`/beranda`) + Primary `#150621` button `Mulai Sekarang ↗` (`/mulai`).
- **Mobile (`390x844`):** Height `56px`, Brand left, Primary compact button `Mulai ↗` (`/mulai`) + simple menu toggle right (opens clean sheet with `Cara Kerja`, `Untuk Siapa`, `Tanya Jawab`, `Buka Beranda`). No bottom bar on `/`.
- **Footer:** Full-width `#150621` Deep Ink Footer (`Section 5.1`).

#### Mode B: App Workspace Shell (`/beranda`, `/belajar`, `/alat-bantu`, `/kesiapan`, `/saya`)
- **Desktop (`1440x900`):** Sticky floating `.ps-topbar` (`max-width: 1240px`, `height: 62px`).
  - Left: Brand links to `/beranda` (with small home icon tooltip; subtle link to `/` in `/saya` or brand footer note).
  - Center: 3 or 4 role-aware links (`Beranda`, `Belajar`, `Alat Kerja`, optional `Kesiapan Tim`). Active link has `#150621` background + `#ffffff` text.
  - Right: Subtle offline status dot (shows `"Mode Luring"` yellow pill ONLY when `navigator.onLine === false`) + Initials Avatar button (`40x40px`, links to `/saya`, fills `#8ff624` lime when on `/saya`).
  - **CRITICAL FIX:** Remove the desktop `100dvh; overflow: hidden` lock from `src/app/globals.css` (`.screen:has(.ps-home)`) so `/beranda` breathes naturally and never clips cards or refresher banners!
- **Mobile (`390x844`):**
  - Top bar (`height: 54px`): Brand left + compact OPD short name pill right (`Dinas Kesehatan` / `Diskominfo`).
  - Fixed Bottom Bar (`height: 66px + safe-area-inset-bottom`, `#ffffff`, `border-top: 1.5px solid #150621`): 4 or 5 tabs matching Role Visibility Matrix. Active tab indicator pill (`46x30px`, `#150621` fill, `#ffffff` icon) + crisp `11px` label.

#### Mode C: Distraction-Free Focus Shell (`/mulai`, `/belajar/[moduleId]`, `/belajar/penyegaran`, `/belajar/kapston`)
- **Desktop (`1440x900`) & Mobile (`390x844`):**
  - Hides main `.topbar` and hides `.bottom-bar` completely so staff never accidentally tap out mid-exercise!
  - Top bar (`height: 56px`, `background: #ffffff`, `border-bottom: 1.5px solid var(--ink)`, sticky `top: 0`, `z-index: 30`):
    - Left: `← Keluar` button (returns to `/beranda` or `/belajar`, `min-height: 44px`, `padding: 0 12px`).
    - Center: Segmented progress bar (`max-width: 360px` desktop, `140px` mobile) + step text (`Langkah 2 dari 4`).
    - Right: Context-specific action (`Daftar Unit` button on `/belajar/[moduleId]`; `Berkas OPD` toggle on mobile `/belajar/kapston`; nothing on `/mulai` and `/belajar/penyegaran`).

---

## 5. Page-by-Page Direct Implementation Blueprint (ALL 10 Routes)

---

### 5.1 Route `/`: Halaman Utama (Landing Page)

- **Purpose:** Give first-time OPD staff, Walidata, and regional leaders an immediately understandable, welcoming introduction to PINTAR-STAT that answers *"Apa ini, bagaimana cara pakainya, dan berapa lama waktunya?"* in under 15 seconds.
- **Shell Mode:** Mode A (Landing Topbar + Deep Ink Footer).
- **Section Order & Surface/Color Rhythm:**
  1. **Section 1: Hero Stage** (`#f4f0f9` Soft Lavender Stage inside `#ffffff` canvas)
  2. **Section 2: 4 Langkah Kerja** (`#ffffff` canvas hosting a crisp `#f4f0f9` rounded Stormlikes `.block--steps` stage with 4 white step cards)
  3. **Section 3: Untuk Siapa PINTAR-STAT?** (`#ffffff` canvas hosting 3 Stormlikes `.block--target` vibrant cards featuring **Pandu**, **Susi**, and **Jojo/Tani**)
  4. **Section 4: Alat Kerja Siap Pakai & Offline** (`#f4f0f9` Split Callout `.block--free` with vibrant Sky/Lime character pod)
  5. **Section 5: Pertanyaan yang Sering Diajukan (FAQ)** (`#ffffff` canvas with Stormlikes `.block--faq` filter chips + lavender accordions)
  6. **Section 6: Deep Ink Footer** (`#150621` full-bleed dark footer)
- **Desktop (`1440x900`) & Mobile (`390x844`) Layout:**
  - **Hero:** Desktop 2-column grid (`1.15fr 0.85fr`, `gap: 36px`, `padding: 48px`) inside `.ps-stage`. Left: institutional pill (`BPS Kabupaten Solok Selatan`), `Anton 56px` H1, `Poppins 16px` subtitle (`max-width: 48ch`), dual CTAs (`Mulai Cek Awal 3 Menit ↗` primary `#150621`, `Langsung ke Beranda` secondary outline), and 3 compact dark `#150621` highlight chips (`Gratis & Offline`, `5-10 Menit per Sesi`, `Siap 20 JP`). Right: vibrant Sky Blue `#009dff` rounded pod (`border: 1.5px solid #150621`, `box-shadow: 0 4px 0 #150621`, `border-radius: var(--r-xl)`) framing `public/karakter/pandu-sambut.webp` with 2 crisp floating white micro-preview cards (`Tabel Rapi Tanpa Merge Cells`, `Privasi NIK Terjaga`). Mobile (`390x844`): stacks vertically with H1 (`38px`) + CTAs above the fold first, compact character pod below.
  - **4 Langkah Kerja (`#cara-kerja`):** Exact Stormlikes `.block--steps` layout (`0.85fr 1.15fr` desktop, single column mobile). Left: `Anton 42px` heading + 2-line body + `#150621` CTA. Right: 2x2 grid of crisp white `.ps-step-card` cards (`1 col` on mobile) with colored pills:
    - Pill 1 (`#8ff624` Lime): `LANGKAH 01` - `Atur Peran Anda`
    - Pill 2 (`#fdff4c` Yellow): `LANGKAH 02` - `Belajar 5 sampai 10 Menit`
    - Pill 3 (`#009dff` Sky): `LANGKAH 03` - `Pakai Alat Kerja Siap Cetak`
    - Pill 4 (`#e741f6` Magenta): `LANGKAH 04` - `Siapkan Bukti 20 JP` (+ `#150621` mini badge `Bisa Offline`)
  - **Untuk Siapa (`#untuk-siapa`):** Centered `Anton 42px` heading + subtitle + 3-column grid (`1fr 1fr 1fr`, `gap: 20px`; `1 col` mobile) of Stormlikes `.ps-target-card`:
    - Card 1 (Outer `#009dff` Sky, Top bar `#150621` `PENGELOLA DATA OPD`, Art `pandu-laptop.webp`): White inner panel -> *"Sering pusing rapikan Excel dari bidang atau puskesmas?"* / **"Pelajari cara cepat membuat tabel rapi, metadata, dan cek privasi tanpa teori rumit."**
    - Card 2 (Outer `#ff5900` Orange, Top bar `#150621` `WALIDATA & PEMERIKSA`, Art `susi-buku.webp`): White inner panel -> *"Berkas OPD sering dikembalikan atau kurang bukti saat evaluasi?"* / **"Gunakan panduan pemeriksaan mutu, referensi 38 indikator EPSS, dan agenda Klinik Data."**
    - Card 3 (Outer `#8ff624` Lime, Top bar `#150621` `STAF BARU & MUTASI`, Art `jojo-tablet.webp`): White inner panel -> *"Baru pindah tugas mengurus data tanpa catatan dari petugas lama?"* / **"Pakai Kartu Serah Terima 10 Menit dan simpan seluruh progres langsung di perangkat Anda."**
  - **Split Callout Banner:** `.ps-callout` (`1.1fr 0.9fr` desktop, stacked mobile). Left: `Anton 36px` heading, 2 concise sentences, primary button `Buka Alat Kerja ↗` (`/alat-bantu`) + secondary `Mulai Cek Awal` (`/mulai`). Right: vibrant `#fdff4c` Yellow rounded inset card framing `susi-buku.webp` + clean pill list (`Ekspor CSV & PDF`, `Penjaga Privasi NIK`, `Ringan <= 5 MB`).
  - **FAQ (`#tanya-jawab`):** Centered `Anton 42px` heading (`PERTANYAAN UMUM`), 3 filter chips (`Semua`, `Cara Belajar`, `Offline & 20 JP`), 6 concise `.ps-faq-item` accordions.
  - **Footer:** Deep `#150621` surface. Left: `Anton 32px` white `"DATA RAPI. TANPA RIBET."` + translucent `#ffffff14` badge (`BPS Kabupaten Solok Selatan - Pembinaan Statistik Sektoral Daerah`). Right: 2 concise columns (`Mulai Belajar`: Beranda, Cek Awal, Semua Topik, Alat Kerja; `Informasi`: Kesiapan Tim, Profil & 20 JP, Mode Offline). Bottom: full-width white `PINTAR-STAT` display wordmark.
- **Verbatim Bahasa Indonesia Copy:**
  - Hero Kicker: `BPS Kabupaten Solok Selatan`
  - Hero H1: `BELAJAR DATA SEKTORAL LEBIH RINGKAS`
  - Hero Subtitle: `Panduan microlearning dan alat kerja siap pakai bagi staf OPD untuk menyiapkan data rapi, metadata lengkap, dan bukti dukung EPSS di sela kesibukan tugas harian.`
  - Primary CTA: `Mulai Cek Awal (3 Menit)` -> `/mulai`
  - Secondary CTA: `Buka Beranda` -> `/beranda`
  - Step Section H2: `CARA KERJA DALAM EMPAT LANGKAH`
  - Step Section Intro: `Dirancang khusus untuk staf OPD dengan rangkap tugas. Tidak perlu menghafal teori panjang.`
  - FAQ Questions (6 items):
    1. `Apakah aplikasi ini bisa dipakai saat internet kantor lambat atau mati?`
    2. `Berapa lama waktu belajar yang dibutuhkan dalam satu sesi?`
    3. `Apakah saya wajib ikut pelatihan jika sudah berpengalaman mengolah data?`
    4. `Apakah saya boleh mengunggah data penduduk berisi NIK ke aplikasi ini?`
    5. `Bagaimana cara mendapatkan pengakuan 20 JP dari pembelajaran ini?`
    6. `Apa yang disediakan khusus untuk Kepala OPD atau Pimpinan Daerah?`
- **Interactive / Empty / Offline States:** Works 100% statically offline once cached by `sw.js`. If user already has a saved profile, the Hero secondary button label adapts cleanly to `Lanjutkan di Beranda`.
- **Remove From Current Implementation:** Replace direct dashboard mount on `src/app/page.tsx` with this dedicated Landing Page.

---

### 5.2 Route `/beranda`: Beranda (Active Learner Workspace & Executive View)

- **Purpose:** Answer in 2 seconds: *"Saya sudah sampai mana, dan satu hal apa yang perlu saya kerjakan sekarang?"*
- **Shell Mode:** Mode B (App Shell).
- **Branching Rule:** If `profile?.roleTier === 5` (`Pimpinan Daerah`), render the clean 1-page **`Ringkasan Kebijakan Pimpinan`** (`ExecutiveJa08View` refreshed with Stormlikes styling and zero internal codes). Otherwise render the Active Learner Workspace below.
- **Section Order & Surface/Color Rhythm (Active Learner):**
  1. **Section 1: Next-Action Hero Stage** (`#f4f0f9` Soft Lavender Stage)
  2. **Section 2: Optional 2-Minute Refresher Banner** (`#fefce0` Soft Yellow pill banner, shown ONLY when `dueRetrievalCount > 0`)
  3. **Section 3: Peta Perjalanan Belajar Anda** (`#ffffff` canvas with horizontal/2-column grid of clean `.ps-step-card` topic cards)
  4. **Section 4: Pintasan Alat Kerja Cepat** (`#f4f0f9` compact 3-card shortcut strip to the 3 most-used desk tools)
- **Desktop (`1440x900`) & Mobile (`390x844`) Layout:**
  - **Next-Action Hero Stage:** `.ps-stage` (`padding: 32px` desktop / `20px` mobile), 2-column grid (`1.25fr 0.75fr` desktop; single column mobile).
    - Left:
      - Row of 2 calm metadata pills: `[Role Name e.g. Pengelola Data OPD]` (`#ffffff` pill with `1px solid #150621`) + `[OPD Short Name]` (`#e7e0f0` subtle pill).
      - Greeting & single clear headline (`Anton 32px` desktop / `26px` mobile): e.g. `LANJUTKAN LANGKAH BERIKUTNYA` (or `ATUR JALUR BELAJAR ANDA` if profile not set yet).
      - **Focus Topic Preview Box** (`#ffffff`, `border: 1.5px solid #150621`, `border-radius: var(--r-md)`, `padding: 16px 20px`): shows ONLY the single current recommended topic title (`1. Perencanaan & Standar Data`), estimated duration (`15 menit`), and 1-sentence reason why it matters today.
      - Progress bar (`2 dari 4 topik utama selesai`, `#8ff624` lime fill on `#e7e0f0` track).
      - Primary CTA (`#150621`): `Mulai: Perencanaan & Standar Data ↗` (or `Atur Peran & Cek Awal ↗` if no profile) + Secondary outline link: `Lihat Semua Topik` (`/belajar`).
    - Right (Desktop only; compact `56px` circular badge on mobile): Sky Blue `#009dff` rounded card framing `pandu-sambut.webp` with 1 calm factual caption (`"Progres tersimpan otomatis di perangkat ini."`).
  - **Optional Refresher Banner:** Rendered ONLY when `dueRetrievalCount > 0`. Full-width compact bar (`background: var(--wash-yellow)`, `border: 1.5px solid var(--ink)`, `border-radius: var(--r-md)`, `padding: 14px 20px`). Left: yellow `#fdff4c` pill `2 MENIT` + `"Ada 3 pertanyaan pengingat siap dijawab tanpa batas waktu."` Right: compact `#150621` button `Buka Latihan ↗` (`/belajar/penyegaran`). When `dueRetrievalCount === 0`, omit this banner entirely (reduces noise!).
  - **Peta Perjalanan Belajar Anda:** Section heading (`Jalur Belajar Anda` + subtle link `Atur ulang peran` -> `/mulai`). Grid of 4 cards (`repeat(4, 1fr)` on desktop `>= 1100px`, `repeat(2, 1fr)` tablet, horizontal snap-scroll or 1-column stack on mobile `390px`). Each card uses `.ps-step-card`:
    - Top row: Colored step pill (`TOPIK 01` Lime, `TOPIK 02` Yellow, `TOPIK 03` Sky, `TOPIK 04` Magenta) + clean right status tag (`Selesai` lime wash + check icon, `Sedang Dipelajari` dark `#150621` pill, `Berikutnya` muted, `Referensi` outline).
    - Middle: Clean plain-language title (`Poppins 16px bold`, max 2 lines) + duration (`15 menit`).
    - Card highlight: The single `current` card gets `box-shadow: 0 4px 0 #150621` and a crisp `#150621` footer link `Lanjutkan ↗`.
  - **Executive Pimpinan View (`roleTier === 5`):**
    - `.ps-stage` with `Anton 34px` title `KEPUTUSAN STRATEGIS PIMPINAN DAERAH`, plain intro explaining how IPS connects to Reformasi Birokrasi General (`PermenPANRB 3/2023 & 9/2023`) and `SIPD-RI e-Walidata` (`Permendagri 5/2024`), 2 action buttons (`Cetak / Simpan PDF` primary, `Unduh Draf Perkada & SK (.md)` secondary, `Ubah Peran` outline).
    - 2x2 grid of 4 white `.ps-step-card` decision cards with colored pills (`01` Lime `Perkada & SK Tim Data`, `02` Yellow `Anggaran Statistik APBD`, `03` Sky `Usulan Formasi JF Statistisi`, `04` Magenta `Aturan Serah Terima Mutasi`).
    - Permanent non-dismissible soft-yellow structural notice box at bottom (`Catatan Penting Tentang Peran Pelatihan dan Kebijakan Daerah`, zero `DEC-008` / `Kirkpatrick` jargon in headline).
- **Verbatim Bahasa Indonesia Copy (Active Learner):**
  - If new user: H1 `SIAPKAN JALUR BELAJAR ANDA`, CTA `Mulai Cek Awal (3 Menit)` -> `/mulai`
  - If returning learner: H1 `LANJUTKAN BELAJAR HARI INI`, Progress `2 dari 4 topik utama selesai`, CTA `Lanjutkan Topik Ini`
  - If all primary topics done: H1 `SEMUA TOPIK UTAMA SELESAI`, CTA `Coba Ujian Audit Kasus` -> `/belajar/kapston`
  - Shortcut strip heading: `Alat Kerja Paling Sering Dipakai` -> 3 cards (`Kartu Serah Terima 10 Menit`, `Formulir Standar Data`, `Daftar Cek Privasi Data`) linking directly to `/alat-bantu`.
- **Remove From Current Implementation (`src/components/home/dashboard.tsx` & `globals.css`):**
  - Remove `<SdiWorkflowRibbon>` from Beranda completely.
  - Remove `100dvh; overflow: hidden` viewport lock on `.screen:has(.ps-home)`.
  - Remove all raw strings: `"Belum Triage MOD-00"`, `"Tier 1 Aktif"`, `"MOD-00"`, `"Lanjut MOD-01"`, `"Alat Bantu (JA-01..08)"`, `"Jadwal Penyegaran Terjarak: Tidak ada antrean tertunda"` (hide banner when 0 due), `"Tier 5 Eksekutif JA-08"`, `"DEC-008"`, `"Kirkpatrick"`.

---

### 5.3 Route `/mulai`: Mulai & Cek Awal (Calm 3-Step Onboarding)

- **Purpose:** Place each OPD staff member into the right learning path (or Executive Summary for Pimpinan) in 3 calm steps without feeling like a stressful exam.
- **Shell Mode:** Mode C (Focus Top Bar: `← Keluar` to `/beranda`, 3-segment progress bar `Langkah 1 dari 3`).
- **Exact 3-Step Flow:**
  - **Step 1: Pilih Peran Anda di OPD (`Langkah 1 dari 3`)**
    - Centered `max-width: 760px` card inside `#f4f0f9` stage.
    - Small `pandu-sambut.webp` (`64x64px` rounded Sky pod) beside H1 `PERAN APA YANG ANDA JALANKAN DI OPD?` + subtitle `Pilih satu peran utama agar materi langsung sesuai pekerjaan harian Anda.`
    - 5 clean selectable `.ps-option-tile` cards (single column on mobile, 2-column grid on desktop with Pimpinan full-width at bottom):
      1. **Pengelola Data OPD** - *Menyiapkan, merapikan, dan mengirim data dari bidang atau unit kerja.*
      2. **Pemeriksa Data OPD (Walidata Pendukung)** - *Memeriksa tabel dan metadata internal OPD sebelum dikirim ke Diskominfo.*
      3. **Walidata Daerah (Diskominfo)** - *Memverifikasi data lintas OPD dan mengelola Portal Satu Data Daerah.*
      4. **Tim Penilai Internal & Forum Satu Data** - *Menilai kesiapan bukti evaluasi EPSS dan mengoordinasikan kegiatan data.*
      5. **Pimpinan Daerah (Kepala OPD / Sekda)** - *Membuka langsung Ringkasan Kebijakan 1 Halaman (tanpa kuis atau pelatihan).*
    - Bottom action bar: `Lanjut ke Langkah 2 →` (primary `#150621`; if Pimpinan is selected, button reads `Buka Ringkasan Pimpinan →` and jumps directly to Executive view).
  - **Step 2: Kondisi Kerja Saat Ini (`Langkah 2 dari 3`)**
    - H1 `DUA PERTANYAAN SINGKAT TENTANG TUGAS ANDA`
    - 2 large clean toggle cards (`min-height: 76px`, white background, crisp `#150621` border when active with `#8ff624` lime switch):
      1. **Apakah OPD Anda menjalankan survei lapangan dengan sampel responden?** - *Aktifkan jika OPD mengambil sampel warga atau rumah tangga. Jika data berasal dari rekap rutin atau aplikasi, biarkan mati.*
      2. **Apakah Anda baru ditugaskan atau baru mutasi mengurus data (kurang dari 30 hari)?** - *Kami akan menonjolkan Kartu Serah Terima 10 Menit dan memakai 3 contoh cepat.*
    - **Skip Option (Adult Autonomy):** Beside Primary CTA `Mulai Cek Awal Singkat →` (3 or 5 real scenarios, ~3 minutes), provide a clear Secondary button: **`Lewati Cek Awal, Mulai dari Dasar`** (immediately saves default full guided path for the selected role and navigates to `/beranda`!).
  - **Step 3: Cek Awal Singkat (`Langkah 3 dari 3`) & Hasil Jalur**
    - Displays 1 scenario at a time (`Kasus 1 dari 5`, or `Kasus 1 dari 3` for *mutasi*). Clean white card, scenario prompt (`Poppins 15px`), radio `.ps-option-tile` buttons (`A`, `B`, `C`, `D`), zero internal IDs (`D-01`, `D-Alt-01`, `M-01` hidden from UI!).
    - Selecting an option immediately reveals calm 3-part feedback (`Penjelasan`, `Langkah yang Dianjurkan`, `Cek di Meja Kerja Anda`) + button `Kasus Berikutnya →` / `Lihat Jalur Saya →`.
    - **Result Screen:** Centered calm summary card with `pandu-tunjuk.webp`, plain-language pathway title (`Jalur Lengkap Terpandu`, `Jalur Praktis`, or `Jalur Cepat Tata Kelola`), list of plain-language recommended topic names (NEVER `MOD-01` chips!), and Primary CTA `Buka Beranda Saya →` (`/beranda`) + Secondary `Langsung Mulai Topik Pertama`.
- **Remove From Current Implementation (`src/components/home/diagnostic-triage.tsx`):**
  - Remove `"MOD-00 Triage IP-01"`, `"Tier 1"`..`"Tier 5"` badges, `"3 Skenario D-Alt"`, `"5 Skenario MOD-00"`, `"Jalur Penuh State A"`, `"Expertise Reversal"`, and raw `M-01..M-15` misconception chips on the summary screen. Replace raw misconception codes with plain-language topic notes (`"Perlu perhatian: Pembagian peran Produsen Data & Walidata"`).

---

### 5.4 Route `/belajar`: Peta Semua Topik & Evaluasi

- **Purpose:** Let learners browse the entire curriculum cleanly in 3 logical groups without being bombarded by codes or long legal titles.
- **Shell Mode:** Mode B (App Shell).
- **Section Order & Surface/Color Rhythm:**
  1. **Compact Header Banner** (`#f4f0f9` Soft Lavender Stage): H1 `PETA TOPIK BELAJAR`, 1-line subtitle, compact progress pill (`2 dari 4 topik utama selesai`), and 1 secondary button `Atur Peran Saya` (`/mulai`).
  2. **Group 1: Jalur Utama Anda** (`#ffffff` canvas): 2-column grid on desktop (`1 col` mobile) of clean `.ps-step-card` cards for the learner's active core topics (typically the 4 SDI Kompromin stages, or Tata Kelola for fast-track/Walidata). Each card shows:
     - Top row: Colored pill (`TAHAP 1` Lime, `TAHAP 2` Yellow, `TAHAP 3` Sky, `TAHAP 4` Magenta) + Status pill (`Selesai`, `Sedang Dipelajari 1/3`, `Belum Mulai`).
     - Clean concise title (`Perencanaan & Standar Data`), 1-sentence plain summary, duration (`~20 menit` / `3 unit singkat`).
     - Action button (`Mulai Topik`, `Lanjutkan`, or `Buka Kembali`).
  3. **Group 2: Topik Tambahan & Referensi** (`#f4f0f9` Soft Lavender Stage): Houses optional or bypassed topics cleanly so they never clutter the primary path:
     - `Tata Kelola Walidata & Persiapan Bukti EPSS` (for Tier 1 shown here as optional; for Tier 2-4 promoted into Group 1!)
     - `Topik Tambahan: Survei & Big Data` (shown inside a neat collapsed accordion if `runsSurvey === false`, or as an active card if `runsSurvey === true`).
     - `Penyesuaian Peran & Cek Awal` (re-open onboarding anytime).
  4. **Group 3: Latihan & Evaluasi 20 JP** (`#ffffff` canvas): 2 crisp side-by-side cards:
     - Card A (Sky `#009dff` top pill `LATIHAN 2 MENIT`): **Latihan Singkat Pengingat** - *"Jawab kartu kasus singkat agar materi tetap melekat tanpa tekanan waktu."* -> Button `Buka Latihan Pengingat ↗` (`/belajar/penyegaran`).
     - Card B (Magenta `#e741f6` top pill `EVALUASI MANDIRI`): **Ujian Audit Kasus Data** - *"Periksa 10 temuan pada contoh berkas OPD sebagai salah satu syarat 20 JP."* -> Button `Buka Ujian Audit ↗` (`/belajar/kapston`).
- **Verbatim Bahasa Indonesia Copy:**
  - Page H1: `PETA TOPIK BELAJAR`
  - Subtitle: `Pilih topik sesuai kebutuhan kerja Anda. Setiap unit selesai dalam 5 sampai 10 menit dan dapat dilanjutkan kapan saja.`
  - Group 1 H2: `Jalur Utama Anda`
  - Group 2 H2: `Topik Tambahan & Referensi`
  - Group 3 H2: `Latihan & Evaluasi`
- **Remove From Current Implementation (`src/components/learning/module-catalog.tsx`):**
  - Remove giant `<SdiWorkflowRibbon>` from top of page.
  - Remove `"Katalog Modul MOD-00 sampai MOD-06"`, `"Tier 1 Aktif"`, `"Referensi (Bypass)"`, `"Audit Kapston Tier 3A"`, `"sesuai DEC-009"`, `"Siklus Umpan Balik Non-Linear SDI (M-12)"` box, and long 30-word raw `title_id` strings on cards (use crisp display titles with 1-line plain summary).

---

### 5.5 Route `/belajar/[moduleId]`: Distraction-Free 1-Step Microlearning Player

- **Purpose:** Deliver true adult workplace microlearning where the learner focuses on **ONE cognitive beat at a time** (zero endless scrolling across 4 stacked sections!).
- **Shell Mode:** Mode C (Focus Top Bar).
- **Focus Top Bar Anatomy:**
  - Left: `← Semua Topik` (`/belajar`).
  - Center: 4-segment beat progress bar (`Langkah 1 dari 4: Situasi Nyata` -> `Langkah 2 dari 4: Contoh Kerja` -> `Langkah 3 dari 4: Latihan Praktik` -> `Langkah 4 dari 4: Cek Meja Kerja`).
  - Right: Two clean pill buttons:
    1. **Subtle SDI Stage Popover button:** `Tahap 1/4: Perencanaan ▾` (tapping opens a clean `320px` popover displaying the 4 SDI stages + `Kendali Mutu` & `Metadata` threads).
    2. **Unit Switcher Drawer button:** `Unit 1/3 ☰` (tapping opens a clean slide-over right drawer listing all micro-units in this module with completion checkmarks and durations).
- **1-Screen-1-Step Learning Flow (Inside Soft `#f4f0f9` Stage):**
  - **Beat 1 (`Langkah 1 dari 4` - Pill `#009dff` Sky `SITUASI NYATA`):**
    - Single centered white card (`max-width: 760px`, `padding: 32px` desktop / `20px` mobile).
    - Unit Eyebrow (`Unit 1 dari 3 - 6 menit`), Headline (`Poppins 22px bold`), Narrative (`Poppins 15.5px`, `line-height: 1.65`, comfortable reading column).
    - Inline clickable glossary term chips (`Istilah penting:` with soft underline popover definitions).
    - Collapsed optional `<details>` at card foot: `Referensi Teknis & Kode EPSS (Opsional)`.
    - Bottom action bar: `Lanjut ke Contoh Kerja →` (`#150621` primary).
  - **Beat 2 (`Langkah 2 dari 4` - Pill `#fdff4c` Yellow `CONTOH KERJA`):**
    - Single centered white card (`max-width: 760px`).
    - Subtle adaptation note strip (`background: var(--wash-sky)`, plain Indonesian without `"State A/B/C"`): e.g. *"Contoh ini menampilkan langkah lengkap dari awal hingga akhir."* (for `novice`), *"Perhatikan bagian kunci untuk melengkapi langkah kerja Anda."* (for `intermediate`), or *"Ringkasan cepat untuk bahan audit dan verifikasi."* (for `bypass`).
    - Numbered checklist of key worked points (`01`, `02`, `03` with crisp `#150621` numbered badges).
    - Bottom action bar: `← Sebelumnya` (outline) + `Lanjut ke Latihan Praktik →` (primary).
  - **Beat 3 (`Langkah 3 dari 4` - Pill `#ff5900` Orange `LATIHAN PRAKTIK`):**
    - Expands cleanly to `max-width: 1040px` when embedding interactive labs (`DefectSpotterLab`, `CaseWorkbench`, `RomantikSimulator`, `Gate1ToleranceSimulator`, `SurveyPrecisionLab`, `SimbatikAdjudicatorLab`), or stays `760px` for a quick applied decision check.
    - Clean instruction line + interactive lab inside `.ps-lab-frame` (**zero character art**, clean horizontal scroll badge on mobile tables).
    - Feedback renders cleanly with `Penjelasan`, `Langkah yang Dianjurkan`, `Cek di Meja Kerja Anda`.
    - Bottom action bar: `← Sebelumnya` + `Lanjut ke Cek Meja Kerja →` (primary).
  - **Beat 4 (`Langkah 4 dari 4` - Pill `#8ff624` Lime `CEK MEJA KERJA`):**
    - Single centered white card (`max-width: 760px`).
    - Interactive checkbox list of concrete desk actions the learner can tick off, recommended file-naming pattern in a clean copyable code pill, and 1 secondary button `Buka Formulir di Alat Kerja ↗` (`/alat-bantu`).
    - For `MOD-04` only: a calm 1-line contextual tip note explaining when to revisit `Menyiapkan Tabel Rapi` if late units are discovered (plain Indonesian, zero `M-12` code).
    - Primary CTA: **`Tandai Unit Selesai & Lanjut →`** (persists to PostgreSQL + `localStorage` offline store).
  - **Calm Unit / Module Completion Screen (After Final Unit Saved):**
    - Centered `#f4f0f9` stage with crisp white card (`max-width: 640px`), small `pandu-tunjuk.webp` in Sky pod, `#8ff624` Lime pill `UNIT SELESAI` (or `TOPIK SELESAI`), factual progress summary (`Unit 3 dari 3 tersimpan di akun dan penyimpanan offline perangkat Anda.`), **zero confetti, zero ego praise**.
    - Primary CTA: `Lanjut ke Topik Berikutnya →` (or `Kembali ke Beranda`) + Secondary `Buka Alat Kerja Terkait`.
- **Remove From Current Implementation (`src/components/learning/module-runner.tsx` & `ft-fp-fr-feedback.tsx`):**
  - Remove giant stacked 4-beat vertical page layout; replace with `activeBeat` state (`0 | 1 | 2 | 3 | "complete"`).
  - Remove giant `<SdiWorkflowRibbon>` from top of page; replace with compact Focus Top Bar SDI Popover.
  - Remove raw top `"EPSS 1.1.1"` chip wall (move into collapsed `Referensi Teknis & Kode EPSS` details).
  - Remove `"Adaptasi State A/B/C"`, `"MOD-01 (1 JP)"`, `"Aksi JA-02"`, `"Koreksi Tugas (FT)"`, `"Panduan Proses (FP)"`, `"Cek Meja Kerja Anda (FR)"`, `"standar validasi IP-05"`.

---

### 5.6 Route `/belajar/penyegaran`: Latihan Pengingat (1-Card Flashcard Deck)

- **Purpose:** Deliver calm, 2-minute spaced retrieval drills (`Hari 0/+7/+21/+60`) one card at a time so busy staff can complete 3-5 cards between meetings on phone or desktop.
- **Shell Mode:** Mode C (Focus Top Bar: `← Keluar` to `/beranda`, progress bar `Kartu 1 dari 6`).
- **Layout & Surface Rhythm:**
  - Centered `max-width: 680px` column inside a `#f4f0f9` Soft Lavender Stage (`padding: 28px` desktop / `16px` mobile).
  - Top filter strip (compact `.ps-seg-tabs`, only 2 clean modes by default + subtle wave switcher):
    - `Siap Dijawab (N)` (default active `#150621`)
    - `Semua Kartu (24)` (lets staff browse all 24 drills by topic/interval if desired)
  - Single crisp white `.ps-flashcard` (`border: 1.5px solid #150621`, `box-shadow: 0 4px 0 #150621`, `border-radius: var(--r-lg)`, `padding: 28px` desktop / `20px` mobile):
    - Top meta row: Soft Sky pill showing plain category (`Tabel Rapi` / `Privasi Data` / `Standar Data` / `Tata Kelola`) + subtle interval label (`Pengingat Hari +7`). **NO `DRILL-01`, `M-07`, or `EPSS 1.3.1` codes in top pills!**
    - Concise bold scenario title (`Poppins 19px`) + scenario prompt (`Poppins 15px`).
    - Radio `.ps-option-tile` buttons (`A`, `B`, `C`, `D`).
    - Primary button `Periksa Jawaban` (full-width on mobile).
    - On submit: smooth reveal of calm 3-part feedback (`Penjelasan`, `Langkah yang Dianjurkan`, `Cek di Meja Kerja Anda`) + 1 subtle link `Buka Panduan Terkait` (`/alat-bantu`) + Primary CTA **`Kartu Berikutnya →`** (advances deck index; persists to server + offline `localStorage`).
  - **Calm Empty / All-Done State:** When `dueItems.length === 0` in `Siap Dijawab` mode, show a clean white card with `jojo-tablet.webp` in a `#8ff624` Lime pod:
    - Heading: `SEMUA PENGINGAT SUDAH SELESAI`
    - Body: `Tidak ada kartu yang menunggu hari ini. Jadwal berikutnya akan muncul otomatis tanpa denda atau pengurangan progres jika Anda sedang sibuk.`
    - Actions: `Kembali ke Beranda` (primary) + `Lihat Semua 24 Kartu` (secondary).
- **Remove From Current Implementation (`src/components/learning/spaced-retrieval-runner.tsx`):**
  - Remove giant `<SdiWorkflowRibbon>`.
  - Remove vertical list rendering all 24 cards simultaneously (`visibleEntries.map`); render ONLY `activeEntry = visibleEntries[activeCardIndex]`.
  - Remove `"Penyegaran Terapan 24 Butir (IP-06)"`, `"Audit Kapston Tier 3A"`, raw `drill.drillId`, `drill.misconceptionTag`, and `drill.epssCodes` pills.

---

### 5.7 Route `/belajar/kapston`: Ujian Audit Kasus (1-of-10 Case Audit Inspector)

- **Purpose:** Allow staff to audit a realistic synthetic OPD data submission (`10` planted defects) comfortably without getting lost in a giant 10-form scroll wall.
- **Shell Mode:** Mode C (Focus Top Bar: `← Keluar` to `/belajar`, progress bar `Temuan 1 dari 10`, plus mobile tab toggle `Berkas OPD` | `Lembar Audit`).
- **Desktop (`1440x900`) & Mobile (`390x844`) Layout:**
  - Compact top privacy note bar (`background: var(--wash-sky)`, `border: 1px solid var(--ink-16)`, `border-radius: var(--r-md)`, `padding: 10px 16px`): `"Data kasus di bawah sepenuhnya simulasi (bukan data warga asli). Anda bebas membuka Alat Kerja sebagai rujukan."` + link `Buka Alat Kerja ↗` (opens `/alat-bantu` in new tab).
  - **Desktop 2-Column Workspace (`max-width: 1200px`, `grid-template-columns: 48% 52%`, `gap: 24px`):**
    - **Left Pane (Sticky Dossier, `position: sticky; top: 72px; max-height: calc(100vh - 96px); overflow-y: auto`):**
      - White card (`border: 1.5px solid #150621`, `border-radius: var(--r-lg)`, `padding: 20px`).
      - Yellow pill `BERKAS SIMULASI OPD` + filename + clean scrollable preview table + metadata notes + glossary triggers.
    - **Right Pane (1-of-10 Audit Card):**
      - **Numbered Navigator Strip (`1`..`10`):** Row of 10 `38x38px` pill buttons (`#150621` dark = active, `#8ff624` lime = both answers filled, `#f4f0f9` lavender = unanswered; after submit: `#8ff624` 10/10, `#fdff4c` partial, `#fff0f3` 0/10).
      - **Single Active Finding Card** (`#ffffff`, `border: 1.5px solid #150621`, `box-shadow: 0 4px 0 #150621`, `border-radius: var(--r-lg)`, `padding: 24px`):
        - Sky pill `TEMUAN 01 DARI 10` + section tag (`Tabel Lampiran` / `Metadata`).
        - Clear statement of the finding (`Poppins 15.5px bold`).
        - Field 1: `1. Aturan atau prinsip apa yang dilanggar?` (clean accessible `<select>` with `min-height: 46px`).
        - Field 2: `2. Langkah perbaikan apa yang paling tepat?` (clean accessible `<select>` with `min-height: 46px`).
        - Navigation footer: `← Temuan Sebelumnya` (secondary) + `Temuan Berikutnya →` (primary). On item 10 (or whenever `10/10` are answered), Primary CTA becomes **`Kirim Hasil Audit (10/10)`**.
      - **Post-Submission Result Panel:** Replaces top of right pane with clean score banner (`Skor Audit Anda: 80 dari 100 - Memenuhi Syarat Lulus` in `#f1fde4` lime wash with `#150621` border, or `Skor Audit Anda: 60 dari 100 - Perlu Diperbaiki` in `#fff0f3`), overall 3-part summary feedback, and per-item feedback displayed cleanly as the user clicks `1`..`10`. If passed (`>= 75`), Primary CTA `Lanjut ke Paket Dokumen Kerja (20 JP) ↗` (`/alat-bantu`).
  - **Mobile (`390x844`):** Clean sticky 2-tab switcher under Focus Top Bar (`Berkas OPD` vs `Lembar Audit (3/10)`) so the user never struggles with squished side-by-side tables.
- **Remove From Current Implementation (`src/components/learning/capstone-exam.tsx`):**
  - Remove giant `<SdiWorkflowRibbon>`.
  - Remove vertical dump of all 10 defect cards at once; render 1 active defect at a time with `1..10` navigator.
  - Remove `"State C: Audit Mandiri Tanpa Petunjuk Awal"`, `"Kapston Audit Cacat Berkas EPSS (Tier 3A)"`, `"Lulus Tier 3A"`, `"Tier 3B"`, `"JA-01..07"`.

---

### 5.8 Route `/alat-bantu`: Alat Kerja (Task-First Hub)

- **Purpose:** Make `/alat-bantu` an instant, practical desk companion where staff immediately click the real work document they need right now, instead of landing on a dense 38-row technical indicator table.
- **Shell Mode:** Mode B (App Shell).
- **Critical UX Reorder (Fixes Current Matrix-First Overload):**
  - Default active tab MUST be **`Alat Kerja Cepat`** (NOT the 38-indicator EPSS matrix!).
  - Clean 2-tab `.ps-seg-tabs` switcher at top:
    1. **`Alat Kerja & Formulir`** (DEFAULT ACTIVE)
    2. **`Referensi 38 Indikator EPSS`** (Secondary searchable directory for Walidata, auditors, and EPSS evidence checks)
- **Section Order & Surface/Color Rhythm:**
  1. **Compact Header Stage** (`#f4f0f9` Soft Lavender Stage): Left: Orange pill `SIAP CETAK & OFFLINE`, `Anton 32px` H1 `ALAT KERJA HARIAN OPD`, 1-line subtitle (`"Formulir siap isi, daftar cek meja kerja, dan pengemas dokumen 20 JP yang dapat diunduh ke CSV, PDF, atau Markdown."`). Right (desktop): compact `susi-buku.webp` inside `#ff5900` Orange rounded frame (`110x110px`).
  2. **Tab 1 (`Alat Kerja & Formulir` - Default):**
     - **4 Quick-Start Action Cards** (`2x2` desktop grid, `1 col` mobile, Stormlikes `.ps-step-card` style):
       - Card 1 (`#8ff624` Lime pill `SERAH TERIMA`): **Kartu Serah Terima Tugas (10 Menit)** - *Simpan tautan folder, kontak Walidata, dan catatan rutin agar pekerjaan aman saat mutasi.* -> Opens `JA-01` interactive builder.
       - Card 2 (`#fdff4c` Yellow pill `STANDAR DATA`): **Formulir 5 Komponen Standar Data** - *Susun konsep, definisi, klasifikasi, ukuran, dan satuan lalu ekspor langsung ke CSV.* -> Opens `JA-02` builder.
       - Card 3 (`#009dff` Sky pill `METADATA`): **Lembar Kerja 3 Jenis Metadata** - *Isi Metadata Kegiatan, Variabel, dan Indikator secara bertahap dan siap cetak.* -> Opens `JA-03` builder.
       - Card 4 (`#e741f6` Magenta pill `PORTOFOLIO 20 JP`): **Paket Dokumen Kerja Nyata (20 JP)** - *Nilai kelayakan dokumen OPD Anda dan kemas berkas bukti bebas NIK untuk Klinik Data.* -> Opens `Tier3bPackager` panel.
     - **4 Compact Printable Checklists Row** (`#f4f0f9` stage below the 4 builders): Clean expandable/selectable checklist cards for:
       - `Daftar Cek Tabel Rapi & Kode Wilayah` (`JA-04`)
       - `Panduan Kendali Mutu & SOP Revisi Data` (`JA-05`)
       - `Daftar Cek Keamanan & Privasi Data Warga` (`JA-06`)
       - `Ringkasan Kebijakan Pimpinan Daerah` (`JA-08`)
     - **Active Workspace Panel:** Clicking any of the 4 Quick-Start cards or 4 Checklists opens its clean white workspace panel smoothly below (with a crisp `← Pilih Alat Kerja Lain` back link on mobile), live **Anti-NIK Privacy Guard** banner (`#fff0f3` with `#d9042f` border if triggered), and clear `Unduh CSV / Markdown` + `Cetak / Simpan PDF` buttons.
  3. **Tab 2 (`Referensi 38 Indikator EPSS`):**
     - Clean search bar (`Cari nama indikator, bukti dukung, atau aturan...`), Domain filter chips (`Semua (38)`, `Prinsip SDI (4)`, `Kualitas Data (10)`, `Proses Bisnis (7)`, `Kelembagaan (10)`, `Statistik Nasional (7)`), Role filter dropdown (plain role names, zero `Tier 1..5`), Sort dropdown (`Dampak IPS Tertinggi dulu`).
     - Clean white indicator cards showing indicator number, official name, IPS weight pill (`7.00% IPS`), highlighted annual review reminder for Domain 2, Level 3-5 requirements, and 1-click button `Buka Alat Kerja Terkait` (switches smoothly to the matching tool in Tab 1).
- **Remove From Current Implementation (`src/components/job-aids/job-aid-companion.tsx`, `job-aid-builders.tsx`, `tier-3b-packager.tsx`):**
  - Change default `activeTab` from `"matrix"` to `"tools"` (task-first!).
  - Remove `"IP-08 Pendamping Meja Kerja Luring"`, `"Portofolio Tier 3B"`, `"Tier 3A: Belum Lulus"`, `"JA-01 s.d. JA-08"` from top headings/tabs, and `"Role Tier"` / `"Tier 1..5"` from filter dropdowns.

---

### 5.9 Route `/kesiapan`: Kesiapan Tim & Agenda Klinik Data

- **Purpose:** Give Walidata, TPI/Forum SDI, and Pimpinan an anonymous, privacy-protected overview of OPD team readiness plus a ready-to-print 90-minute Klinik Data facilitator guide, with ZERO individual shaming or leaderboards.
- **Shell Mode:** Mode B (App Shell).
- **Section Order & Surface/Color Rhythm:**
  1. **Header Stage** (`#f4f0f9` Soft Lavender Stage):
     - Sky pill `DATA ANONIM TIM OPD` + counter pill `Peserta Terdata: N Orang`
     - `Anton 32px` H1: `KESIAPAN TIM & KLINIK DATA`
     - Subtitle: `Ringkasan anonim kemajuan tim OPD Anda dan panduan sesi Klinik Data 90 menit bersama Walidata dan BPS.`
     - Dual actions: `Cetak Agenda Klinik (PDF)` (primary `#150621`) + `Unduh Agenda (.md)` (secondary outline).
  2. **Permanent Structural Notice Banner (Non-Dismissible `DEC-008`):**
     - Soft yellow wash (`#fefce0`), `1.5px solid #150621`, `4px` left `#fdff4c` bar, NO close button.
     - Title: **`Catatan Penting: Pelatihan Staf dan Kebijakan Daerah Saling Melengkapi`**
     - Body (plain Indonesian, exact research substance preserved): *"Ringkasan ini mengukur kesiapan teknis staf dan kerapian dokumen kerja OPD. Peningkatan Indeks Pembangunan Statistik (IPS) Daerah secara menyeluruh tetap memerlukan dukungan kebijakan pimpinan: penegakan Perkada dan SK Tim Data, alokasi anggaran statistik APBD, pemenuhan tenaga fungsional statistisi, aturan serah terima saat mutasi, serta keselarasan portal pusat (INDAH dan SIPD-RI e-Walidata)."*
  3. **4-Card Team Readiness Grid** (`#ffffff` canvas, `2x2` desktop / `1 col` mobile):
     - If `distinctLearnerCount < 3`, show ONE clear calm **Privacy Shield Banner** at top of grid (`background: var(--wash-sky)`, `border: 1.5px solid #150621`): *"Rincian sebaran dan topik tersulit disembunyikan sementara demi menjaga privasi rekan kerja hingga minimal 3 orang di OPD Anda tercatat."* (and keep metric boxes cleanly masked as `Disembunyikan (n < 3)`).
     - Card 1 (`#8ff624` Lime pill `PETA AWAL`): **Sebaran Jalur & Topik yang Perlu Penguatan** (shows plain-language hotspot summaries instead of raw `M-01` codes!).
     - Card 2 (`#fdff4c` Yellow pill `DAYA INGAT`): **Ketahanan Pemahaman (Hari +7, +21, +60)** (clean horizontal progress bars).
     - Card 3 (`#009dff` Sky pill `KELAYAKAN 20 JP`): **Pencapaian Syarat 20 JP Tim** (4 crisp KPI boxes: Lulus Audit Kasus, Dokumen Kerja Lolos, Tuntas 2x Klinik Data, Memenuhi 20 JP).
     - Card 4 (`#e741f6` Magenta pill `HASIL DI MEJA KERJA`): **Dampak Kerja Nyata (60 sampai 180 Hari)** (First-pass Walidata approval, kelengkapan unit, jadwal rilis ARC, evaluasi tahunan, serah terima mutasi).
  4. **Panduan Sesi Klinik Data 90 Menit** (`#f4f0f9` Soft Lavender Stage):
     - 5 clean white timeline segment cards (`Menit 00-10`, `Menit 10-35`, `Menit 35-65`, `Menit 65-80`, `Menit 80-90`) with dark `#150621` time pills, facilitator instructions in plain Bahasa Indonesia, interactive `Tandai Selesai` toggle (turns `#8ff624` lime when checked), and clean linked tool names.
- **Remove From Current Implementation (`src/components/readiness/readiness-dashboard.tsx`):**
  - Remove `"DEC-008 Wajib Tampil Permanen"`, `"Tier 1 | Diagnostik MOD-00"`, `"M-01..M-15"`, `"Tier 2"`, `"Tier 3"`, `"Tier 4"`, `"Format C"`, `"GUIDE-08"`, `"Kirkpatrick Level 2-3"`, and raw `M-xx` / `JA-xx` chips in agenda cards.

---

### 5.10 Route `/saya`: Profil, Progres 20 JP & Cadangan Offline

- **Purpose:** Give each staff member a private, calm control center for their role, 20 JP progress checklist, topic history, and offline 3T backup packet.
- **Shell Mode:** Mode B (App Shell).
- **Section Order & Surface/Color Rhythm:**
  1. **Personal Header Banner** (`#f4f0f9` Soft Lavender Stage):
     - Sky pill `RUANG PRIBADI - TIDAK DITAMPILKAN DI PAPAN PUBLIK`
     - `Anton 32px` H1: `[Nama Lengkap Pengguna]`
     - Subtitle: `[Nama OPD] - Peran: [Nama Peran Plain Language]`
     - Right action: `Ulangi Cek Awal` (`/mulai`) + subtle link `Buka Halaman Utama` (`/`).
  2. **2-Column Priority Workspace** (`#ffffff` canvas, `1fr 1fr` desktop / `1 col` mobile):
     - **Left Card: Checklist Menuju 20 JP (`PerLAN 6/2023`)**
       - Big clear progress bar (`10 dari 20 JP tercapai`, `#8ff624` lime fill on `#e7e0f0` track).
       - 3 clean visual checklist rows (replacing technical `10%/20%/70% Tier 3A/3B` boxes):
         1. **Ujian Audit Kasus** (`5-6 JP`) - Status pill (`Lulus` / `Belum`) + `Buka ↗` (`/belajar/kapston`)
         2. **2x Sesi Klinik Data** (`4 JP`) - Status pill (`Tuntas` / `0 dari 2 sesi`)
         3. **Dokumen Kerja Nyata OPD (Bebas NIK)** (`10 JP`) - Status pill (`Lulus` / `Belum`) + `Buka ↗` (`/alat-bantu`)
       - Plain-language next-step list (`Yang masih perlu dilengkapi:`) without raw `Tier 3A/3B`, `MOD-06`, or `Format C` strings.
     - **Right Card: Pengaturan Peran & Tugas**
       - Compact 5-role selector (plain role names), 2 clear switches (`OPD menjalankan survei lapangan`, `Baru ditugaskan / pasca mutasi <= 30 hari`), and Primary `#150621` button `Simpan Pengaturan`.
  3. **Daftar Progres Topik Pribadi** (`#f4f0f9` Soft Lavender Stage):
     - Clean white list of the 7 topics using plain Bahasa Indonesia titles (`1. Perencanaan & Standar Data`, etc.), colored status badge (`Selesai` Lime, `Sedang Dipelajari` Yellow, `Dilewati Otomatis` Sky, `Belum Mulai` muted), and `Buka` link.
  4. **Cadangan & Transfer Offline (Untuk Daerah Jaringan Terbatas)** (`#ffffff` canvas):
     - Crisp card with small `jojo-tablet.webp` accent on desktop (`72x72px` Lime pod), status counts (`Unit tersimpan di perangkat`, `Draf alat kerja tersimpan`), plain-language explanation of SHA-256 verification and automatic 16-digit NIK rejection, and dual buttons: `Unduh Cadangan Offline (.json)` (primary `#150621`) + `Muat Berkas Cadangan (.json)` (secondary outline).
- **Remove From Current Implementation (`src/components/readiness/personal-profile.tsx`):**
  - Remove the em dash (`U+2014`) on line 300!
  - Remove `"MOD-00 s.d. MOD-06"`, `"Tier 1..5"`, `"State A/B/C"`, `"Tier 3A"`, `"Tier 3B"`, `"Format C"`, `"JA-01"`, `"Kapston 3A"`, `"Bundel 3B"`, `"MOD-06"` from user-facing labels.

---

## 6. Direct Worker Execution Slices (Exact File Mapping)

Implementation `worker` subagents execute these 4 sequential slices directly against `c:\Z_Hamdan\BPS\Pintar-Stat` using the tokens, layouts, and verbatim copy in Sections 1 to 5:

### Slice 1: Design System Tokens, Character Assets, Plain-Language Labels & 3-Mode Shell
- **Goal:** Establish the exact Stormlikes token system (`globals.css`), progressive G2 squircle rules, optimized `public/karakter/*.webp` assets, shared plain-language curriculum display map (so ZERO internal codes leak), and the 3-mode shell (`LandingNavbar`, `Footer`, `Navbar` role-aware, `BottomBar` role-aware, `FocusHeader`).
- **Files to Create:**
  - `public/karakter/pandu-sambut.webp`, `pandu-laptop.webp`, `pandu-tunjuk.webp`, `susi-buku.webp`, `jojo-tablet.webp` (converted from `references/brand/canva-karakter/portrait-DAHb5IQU0sI/page-01,04,05,07,09.png`, `<= 45 KB` each)
  - `src/domain/curriculum/display-copy.ts` (single source of truth mapping `MOD-00..06`, `JA-01..08`, `RoleTier 1..5`, `pathwayMode`, and `M-01..15` to plain Bahasa Indonesia titles/summaries, keeping internal codes in metadata only)
  - `src/components/shell/focus-header.tsx` (Mode C Focus Top Bar + optional SDI Context Popover)
  - `src/components/shell/landing-footer.tsx` (Mode A Deep Ink Footer)
- **Files to Modify:**
  - `src/app/layout.tsx` (add `Poppins` weight `"700"`, update `themeColor` to `"#150621"`)
  - `src/app/globals.css` (replace palette tokens with Section 1.5 tokens, remove `.screen:has(.ps-home)` `100dvh; overflow: hidden` lock, add shared `.ps-stage`, `.ps-btn`, `.ps-pill`, `.ps-step-card`, `.ps-focus-bar`, and `@supports (corner-shape: squircle)` G2 rules)
  - `src/components/shell/nav-items.ts` (point `beranda` to `"/beranda"`, rename `"Modul"` -> `"Belajar"`, `"Alat Bantu"` -> `"Alat Kerja"`, `"Kesiapan"` -> `"Kesiapan Tim"`, add `getNavItemsForRole(roleTier)`)
  - `src/components/shell/navbar.tsx` & `src/components/shell/bottom-bar.tsx` (accept `roleTier`, support role-aware tabs, offline status indicator)
  - `src/components/shell/nav-items.test.ts` (update unit tests for `/beranda` and role-aware nav filtering)

### Slice 2: Landing Page (`/`), Beranda (`/beranda`) & Executive View
- **Goal:** Launch the flagship Stormlikes-inspired Landing Page at `/`, move the active learner workspace to `/beranda` with 1 clear next-action hero + visual journey + conditional 2-min refresher, and polish `ExecutiveJa08View` with plain Bahasa Indonesia and permanent `DEC-008` notice.
- **Files to Create:**
  - `src/components/landing/landing-page.tsx` & `src/components/landing/landing.css` (all 6 Stormlikes sections from Section 5.1 with Pandu, Susi, Jojo/Tani and filterable FAQ)
  - `src/app/beranda/page.tsx` (Server Component moved from `src/app/page.tsx`, passing `roleTier` to `Navbar`/`BottomBar` and rendering `Dashboard`)
- **Files to Modify:**
  - `src/app/page.tsx` (render `LandingPage` with optional `hasProfile` check for adaptive CTA)
  - `src/components/home/dashboard.tsx` & `src/components/home/dashboard.css` (implement Section 5.2 layout; remove `SdiWorkflowRibbon`; use `display-copy.ts`; hide refresher banner when `dueRetrievalCount === 0`)
  - `src/components/home/executive-ja08-view.tsx` (clean Stormlikes cards, plain Bahasa Indonesia copy, zero internal codes)
  - `src/domain/assessment/diagnostic-router.ts` (update `directTargetHref` for executive from `"/"` to `"/beranda"` and check tests in `diagnostic-router.test.ts`)

### Slice 3: Calm 3-Step Onboarding (`/mulai`), Peta Topik (`/belajar`) & Distraction-Free Player (`/belajar/[moduleId]`)
- **Goal:** Transform learning entry and module consumption into a true 1-screen-1-step distraction-free microlearning experience.
- **Files to Modify:**
  - `src/app/mulai/page.tsx` (switch to Mode C Focus Shell)
  - `src/components/home/diagnostic-triage.tsx` (3-step Focus flow, `"Lewati Cek Awal, Mulai dari Dasar"` button, plain Bahasa Indonesia copy, redirect to `/beranda`)
  - `src/app/belajar/page.tsx` (pass `roleTier` to shell)
  - `src/components/learning/module-catalog.tsx` & `src/components/learning/module-catalog.test.ts` (3 logical groups, remove `SdiWorkflowRibbon`, plain titles from `display-copy.ts`)
  - `src/app/belajar/[moduleId]/page.tsx` (switch to Mode C Focus Shell)
  - `src/components/learning/module-runner.tsx`, `src/components/learning/ft-fp-fr-feedback.tsx`, `src/components/learning/learning-ui.css` (1-step-per-screen `activeBeat` state across 4 beats + Unit Switcher Drawer + Focus Top Bar subtle SDI popover + calm Completion screen + plain 3-part feedback labels + collapsed `Referensi Teknis & Kode EPSS`)
- **Files to Deprecate/Remove if Unused:**
  - Delete `src/components/learning/sdi-workflow-ribbon.tsx` once replaced by the compact SDI popover inside `FocusHeader` (verify zero remaining imports).

### Slice 4: Flashcard Deck (`/belajar/penyegaran`), 1-of-10 Audit (`/belajar/kapston`), Task-First `/alat-bantu`, `/kesiapan`, `/saya`
- **Goal:** Complete the distraction-free drill & audit experiences and polish all desk-tool, readiness, and profile surfaces to 100% Stormlikes visual consistency and zero leaked codes.
- **Files to Modify:**
  - `src/app/belajar/penyegaran/page.tsx` & `src/components/learning/spaced-retrieval-runner.tsx` (Mode C Focus Shell, 1-card-at-a-time deck, calm Jojo all-done state, zero internal codes)
  - `src/app/belajar/kapston/page.tsx` & `src/components/learning/capstone-exam.tsx` (Mode C Focus Shell, sticky dossier + 1-of-10 numbered navigator, mobile tab switcher, zero internal codes)
  - `src/app/alat-bantu/page.tsx`, `src/components/job-aids/job-aid-companion.tsx`, `job-aid-builders.tsx`, `tier-3b-packager.tsx`, `job-aids.css` (task-first 4 quick work cards as default tab, secondary 38-indicator EPSS tab, Susi header pod, plain copy)
  - `src/app/kesiapan/page.tsx`, `src/components/readiness/readiness-dashboard.tsx`, `readiness.css` (plain-language anonymous cohort cards, permanent plain-language structural notice, 90-min Klinik Data timeline)
  - `src/app/saya/page.tsx`, `src/components/readiness/personal-profile.tsx` (20 JP 3-step visual checklist, plain-language topic list, Jojo offline backup card, zero em dashes, zero internal codes)

---

## 7. Visual, Accessibility & Offline QA Acceptance Gates

Before marking the UI/UX overhaul complete, run and verify every gate below:

1. **Automated Build & Logic Suites:**
   - `npm run type-check` passes with `0` errors.
   - `npm run lint` passes with `0` warnings/errors.
   - `npm test` (Vitest unit + integration tests) passes 100% with zero skipped tests.
   - `npm run test:e2e` (Playwright in Microsoft Edge at `1440x900` and `390x844`) passes 100% across all 10 routes.
2. **Real Browser Visual Inspection (`1440x900` & `390x844`):**
   - Zero horizontal overflow (`scrollWidth <= innerWidth`) on every route at `390x844`.
   - Landing `/` hero headline + primary CTA sit cleanly above the fold on both `1440x900` and `390x844`.
   - `/belajar/[moduleId]` displays strictly 1 learning beat at a time inside Mode C Focus Shell (no main navbar, no bottom bar).
   - `/belajar/penyegaran` displays strictly 1 flashcard at a time; `/belajar/kapston` displays 1-of-10 audit navigator.
   - `/alat-bantu` opens directly on the 4 Quick Work Cards (`Alat Kerja & Formulir`), not the 38-indicator matrix.
   - Progressive G2 squircle corners render smoothly in Chromium/Edge while keeping valid circular `border-radius` fallback outside `@supports`.
3. **Plain-Language & Research Integrity Audit:**
   - Visible text audit across all 10 routes confirms **0 occurrences** (outside optional collapsed `Referensi Teknis & Kode EPSS` panels) of: `MOD-0`, `JA-0`, `IP-0`, `Tier 1`, `Tier 2`, `Tier 3`, `Tier 4`, `Tier 5`, `State A`, `State B`, `State C`, `DEC-008`, `DEC-009`, `D-Alt`, `Format C`, `Kirkpatrick`, `Expertise Reversal`, `Triage`, middot (`U+00B7`), em dash (`U+2014`), `OPD-mu`.
   - Permanent structural notice (`DEC-008` substance) is visible and non-dismissible on Executive view and `/kesiapan`.
   - Anti-NIK guard rejects a test 16-digit NIK in `/alat-bantu` and `/saya` offline import.
   - `n < 3` cohort masking hides individual breakdowns on `/kesiapan`.
4. **WCAG 2.1 AA & `<= 5 MB` Offline Payload:**
   - All text/background pairs meet `>= 4.5:1` (`--ink` on vibrant accents, never white small text on lime/yellow/sky/magenta/orange).
   - All buttons, tabs, radio options, and inputs meet `>= 44x44px` touch target and visible `:focus-visible` outline (`2.5px solid #009dff`).
   - Total static + character WebP bundle remains well within `<= 5 MB` offline-first limit.
