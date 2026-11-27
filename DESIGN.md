# DESIGN.md: UI and design system for PINTAR-STAT

Last updated: 2026-11-27. Status: **Proposed (awaiting 3-mockup gate)**.
The router and designer update this file at the 3-mockup design gate; once status is `Locked`, workers must use the locked tokens and components below and never invent new hex colors, font families, or card styles per ticket.

## 1. Product archetype and workspace mode
- Category: professional microlearning PWA for government data managers, with a Coach-facing monitoring area.
- Density: to be chosen at the gate (learner screens and Coach screens may differ).
- Primary viewports: both `1440x900` (office desktop) and `390x844` (mobile), per `PRD.md` section 5.
- Theme polarity: to be chosen at the gate.

## 2. Numerical quality bar (99.99% proportional fidelity)
Every mockup and UI ticket is judged against hard numbers, not vague adjectives:
- **Color ratio:** 92% to 95% neutral surfaces (`--bg`, `--surface`, `--surface-subtle`), 4% to 6% ink and hairlines (`1px solid` at 10% to 14% ink opacity), and at most 3% accent (`--accent`, used only on the primary action and active state indicator). Never use default AI violet/lavender (OKLCH hue 270 to 330) unless the owner's brand logo requires it.
- **Spacing scale:** only `4, 8, 12, 16, 24, 32, 48, 64px` (`--s-1` to `--s-8`). Equal left and right container edges at every viewport.
- **Typography and contrast:** body and data text `14px` to `16px` (`line-height: 1.5`, contrast `>= 7:1`), muted labels and metadata `12px` to `13px` (`font-weight: 500`, contrast `>= 4.5:1`), reading width `<= 65ch`, interactive controls `40px` to `44px` tall.
- **Floor and ceiling target:** every screen shows realistic domain records from `PRD.md` (5 to 8 rows or items, never `Lorem ipsum`), at most 4 distinct component groups per screen, at most 2 levels of box nesting, and 0 unrequested decorative widgets.

## 3. Locked design tokens
To be locked after the owner selects from the 3 mockups in `references/mockups/`. The official BPS logo colors are not applied directly as the palette (D-03). The tokens in today's `src/app/globals.css` belong to the code marked for rebuild (D-05) and are not binding.

## 4. Locked layout shell and base components
To be locked at the 3-mockup gate and implemented in the first UI foundation ticket. Components in today's `src/components/` are marked for rebuild (D-05) and are not binding.

## 5. Reference and mockup inventory (`references/`)
Files live in `references/brand/` (logos, brand assets), `references/inspiration/` (user references or screenshots captured by `designer` via `agent-browser`), and `references/mockups/` (`option-1.html`, `option-2.html`, `option-3.html` and their browser screenshots).

| ID | Path or URL | Kind | What to take / status |
|---|---|---|---|
| REF-01 | `references/brand/Logo BPS-no bg.png` | brand | Official BPS logo; use as is, do not alter the file |
| REF-02 | `references/brand/Logo BPS Horizontal-no bg.png` | brand | Official BPS horizontal logo; use as is |
| REF-03 | `references/brand/Karakter BPS (Maskot)/` (`Biru`, `Hijau`, `Oren`) | brand | Official BPS mascots (D-03); the source for any mascot use |
| REF-04 | `references/brand/canva-karakter/` | brand | Canva exports of the official characters (landscape, portrait) |
| REF-05 | `references/inspiration/ref.jfif`, `ref2.jfif` to `ref5.jfif` | inspiration | Owner's references; what to take is read by `designer` at the gate |
| REF-06 | `references/inspiration/Splash CRM Gamification.jfif` | inspiration | Owner's reference for gamification layout |
| REF-07 | `references/inspiration/banner.jpeg` | inspiration | Owner's reference image; bright and cheerful, overrides the cold side of the neutral-ratio rule |
| REF-08 | `references/inspiration/Referensi Warna dan Gaya.png` | inspiration | Owner-ordered colour and style reference (sky-blue to warm-dawn gradient, white rounded cards, sunny yellow and orange, deep blue ink, bubbly display type); followed by `option-1` |
| REF-09 | `references/assets/fluent/` (18 PNG) and `references/assets/SOURCES.md` | asset | Microsoft Fluent Emoji 3D icons, MIT; source URL and license per file in `SOURCES.md` |
| REF-10 | `references/mockups/option-1.html`, `option-1-desktop.png`, `option-1-mobile.png` | mockup | "Langit Pagi": top nav, hero with mascot, path card plus side rail; Baloo 2 + Nunito; follows REF-08. Status: awaiting owner pick |
| REF-11 | `references/mockups/option-2.html`, `option-2-desktop.png`, `option-2-mobile.png` | mockup | "Meja Kerja Siang": yellow sidebar shell, chapters as a 4-column data-cycle board, case as a comparison table; Plus Jakarta Sans. Status: awaiting owner pick |
| REF-12 | `references/mockups/option-3.html`, `option-3-desktop.png`, `option-3-mobile.png` | mockup | "Tiga Warna Maskot": header tabs, colour-coded chapter stepper (mascot blue, orange, green, hat red), full-width case band, 3-column step cards; Lexend + Noto Sans. Status: awaiting owner pick |
