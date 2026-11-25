---
name: ui-design
description: Studio-grade UI/UX design system, anti-AI-slop rules, 3-mockup exploration gate, and real-browser verification skill. Synthesizes Leonxlnx/taste-skill, pbakaus/impeccable, Refactoring UI, and Laws of UX, powered by vercel-labs/agent-browser.
---

# UI & UX Design: Anti-Slop Craft, Laws of UX, and 3-Mockup Gate

This skill governs how `designer` explores and locks visual direction in `DESIGN.md` and how `worker` implements UI tickets. Great software feels **calm, effortless, human, and unmistakable**, never like an AI-generated SaaS template.

Synthesized from [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) (MIT), [pbakaus/impeccable](https://github.com/pbakaus/impeccable), *Refactoring UI*, *Laws of UX*, and [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) (Apache-2.0).

---

## 1. Mindset: Unhurried Studio Craftsmanship (Zero "AI Slop")
Work with unhurried craftsmanship. Design from the user's lived moment (what they need in the next 30 seconds), not by dumping every bullet of `PRD.md` into boxes on one screen. Never abbreviate markup with placeholders, never use `Lorem ipsum`, and never leak internal spec jargon into user-facing UI copy.

---

## 2. Hard Anti-Slop Ban List (Zero Tolerance)
Any mockup or production screen containing these patterns **fails review automatically**:

1. **No Colored Status Dots (`â€¢` / glowing dot pills):** Never put colored dots inside topbar KPI pills, next to headings, or as fake "online/connected" status badges (`â- Terhubung ...`, `â- Hari Aktif`, `â- Poin Data`). Reserve live dots strictly for genuine real-time telemetry states when explicitly needed, never as decorative chrome.
2. **No Pill & Badge Flood:** Never scatter 8 to 15 soft-tinted rounded pills across a single screen (e.g., status pills on every row, filter pills, metadata pills, eyebrow pills). Use clean typography weight, subtle ink tone, or a single crisp indicator only where state genuinely changes user action.
3. **No Side-Stripe Callout Cards:** Never use a thick `border-left: 4px solid <accent>` bar on cards, active rows, or tip boxes. That is an unmistakable AI admin-template tell.
4. **No "Cardocalypse" or Nested Boxes:** Never wrap every content block inside a `1px` bordered box, and **never nest a bordered card inside another bordered card**. Separate regions using **generous whitespace, tonal surface steps (`--bg` vs `--surface`, 2 to 6 lightness points apart), and typographic hierarchy** instead of border walls.
5. **No 3-Identical-KPI-Card Strips:** Do not default to 3 equal-width white cards with circular donut rings across the top of a dashboard.
6. **No Uppercase Dotted Eyebrows or `01 / 02 / 03` Index Boxes:** Ban noisy uppercase tracked micro-headers joined by `â€¢` (e.g., `CATEGORY â€¢ REGULATION â€¢ SUBTITLE`) and decorative `01 / 02 / 03` feature numbering badges.
7. **No Generic AI Gradients or Purple Glows:** Never use violet/indigo/lavender glows (OKLCH hue 270 to 330), gradient headline text (`background-clip: text`), or decorative dot-grids.
8. **No Raw PRD/Technical Jargon in Microcopy:** Never print internal spec terms or developer notes on the user's screen (such as `"Mode LTI 1.3"`, `"Non-punitive tanpa reset hukuman"`, `"Ambang aktivasi >= 70%"`, `"USULAN - perlu persetujuan"`, or `"Sinkron cohort 02:00 WIB"`). Write concise, natural, human language.

---

## 3. Color Restraint & Palette Craft (*Refactoring UI*)

1. **The 1-Accent Rule (Multi-Color Logos Stay in the Logo):**
   - Even when an organization's logo contains 3 or more colors, **do not paint all logo colors across the UI simultaneously**.
   - Keep **90% to 95%** of the screen in calibrated neutral surfaces (`--bg`, `--surface`, `--surface-subtle`) and rich dark ink (`--ink`, `--muted`), never harsh `#000000` on `#FFFFFF`.
   - Choose **one disciplined primary accent (`--accent`)** with its own tonal ramp (tint, base, pressed/deep shade) for the main action and active focus.
   - Any secondary brand color appears only inside the logo, bespoke character illustrations, or rare, strictly meaningful semantic moments (for example, green only when a user actually completes an answer or lesson, never splashed across static topbars and progress bars at once).
2. **Grayscale-First Check:** If you strip all color from the screen, the visual hierarchy (primary action, headings, body, secondary metadata) must still read cleanly in under 2 seconds via size, weight, and ink contrast alone.
3. **Never Put Muted Gray Text on Colored Surfaces:** On tinted or dark colored surfaces, derive text color from the surface's own hue (a lighter tint or white at controlled opacity), never neutral slate gray.

---

## 4. Typography Craft & Hierarchy

1. **Break Default Font Monoculture:** Do not blindly default to uniform `Inter` or `Roboto` everywhere. Pair typefaces intentionally to fit the product's personality:
   - *Tactile / Playful Learning:* `Nunito` or `Fredoka` or `Bricolage Grotesque` (bold/extrabold rounded display) paired with `Plus Jakarta Sans` or `DM Sans` for crisp body copy.
   - *Calm Editorial / Modern Workspace:* `Instrument Serif` or `Newsreader` or `Lora` (select display headings only, never cramped UI labels) or `Satoshi` / `Outfit` / `Manrope` paired with `Plus Jakarta Sans` or `IBM Plex Sans`.
   - *Modern Precision Studio:* `Space Grotesk` or `Bricolage Grotesque` (tight-tracked display) paired with `DM Sans` or `Plus Jakarta Sans`, plus `JetBrains Mono` strictly for tabular numbers/code when appropriate.
2. **Modular Scale & Restraint:** Use a tight set of distinct sizes with clear contrast (`>= 1.25` step ratio). Rely on **font-weight (`400` vs `600`/`700`) and ink shade (`--ink` vs `--muted`)** as scalpels instead of inventing 9 different font sizes.
3. **Readability & Optical Balance:**
   - Body copy and reading lessons: `15px` to `17px`, `line-height: 1.55` to `1.65`, line measure `<= 65ch`, contrast `>= 7:1`.
   - Headlines: short and crisp (`<= 2 lines`), tighter tracking (`-0.02em` to `-0.03em`), tighter `line-height` (`1.12` to `1.22`).
   - Numbers, scores, durations, percentages: always set `font-variant-numeric: tabular-nums`.
   - Interactive controls: `44px` minimum height/tap target on mobile (`390px`), `40px` to `48px` on desktop.

---

## 5. UX Architecture (*Laws of UX*)

A beautiful screen that overwhelms the user is bad design. Every screen must obey:

1. **Hick's Law (One Clear Next Action):** Minimize simultaneous choices. On the home screen, the user must immediately see **1 primary thing to do next** without scanning 12 competing widgets.
2. **Progressive Disclosure (Never Dump All PRD Features onto Screen 1):** Features listed in `PRD.md` belong across an app's **navigation views** (for example: Belajar, Peringkat OPD, Pencapaian/Utilitas), not jammed simultaneously into one crowded home viewport. Let navigation tabs actually switch views smoothly so every requirement has a calm home without cluttering S1.
3. **Miller's Law (Chunking & Whitespace):** Keep primary viewports to **2 to 3 calm spatial zones** (not 6 stacked widgets). Use generous spacing (`4, 8, 12, 16, 24, 32, 48, 64px` scale): tight spacing inside related pairs (`4px` to `8px`), generous breathing gaps between distinct groups (`24px` to `48px`).
4. **Jakob's Law & Fitts's Law:** Place navigation, back actions, and primary CTAs in familiar, reachable zones with generous clickable hit areas.
5. **Peak-End Rule & Tactile Feedback:** Make interactive states feel responsive and human (clear hover/press states, tactile depth when appropriate, fast `transform`/`opacity` transitions, honoring `prefers-reduced-motion`). Characters/mascots should guide, encourage, and celebrate naturally in open space, never trapped inside stiff rectangular boxes or tiny circular avatars.

---

## 6. Three Truly Distinct Archetypes for Learning & Microlearning Apps

When building the 3 foundation mockups (`option-1.html`, `option-2.html`, `option-3.html`), never produce 3 color swaps of the same dashboard template. Give each option a **genuinely distinct spatial architecture, interaction feel, typography pairing, and visual mood**:

| Direction | Soul & Reference Benchmark | Structural Layout & Interaction | Palette & Surface Strategy |
|---|---|---|---|
| **Option A: Tactile Path (True Duolingo Spirit)** | Playful minimalism, physical tactile joy (`Duolingo`, `Brilliant`) | Clean left nav rail + **open, unboxed central winding learning path** (chunky 3D tactile stepping-stone nodes with solid 4px bottom lip that physically depress on click, bold Unit header, mascot standing freely beside the path) + whisper-quiet minimal right summary (only 1 or 2 calm blocks, zero clutter). | Crisp warm-white canvas (`#FFFFFF` / `#F7F8FA`), thick `2px` soft borders only on tactile controls/nodes, **1 crisp primary accent** (e.g., BPS Blue `#0093DD` with deep `#0070AD` 3D lip) + neutral ink (`#182230`). |
| **Option B: Calm Editorial Studio (Modern Linear / Craft / Notion Feel)** | Quiet luxury, high reading comfort, zero visual noise (`Linear`, `Notion`, `Readwise`, `Our World in Data`) | Clean top bar or ultra-minimal light sidebar + generous centered reading canvas (`max-width: 960px` to `1080px`) with **zero card walls**: subtle tonal dividers, focused "Continue" editorial hero row, clean borderless module list with crisp typographic hierarchy, and clean dedicated tabs for secondary features. | Warm alabaster/paper ground (`#FAF9F6` or `#F8F9FA`), pure white focus surface, deep charcoal-navy ink (`#111827` / `#0F223D`), **1 refined accent** (deep navy-blue `#0A4B78` or refined BPS Blue), near-zero borders. |
| **Option C: Modern Interactive Bento (Brilliant / Apple / Modern Consumer Web)** | Crisp, inviting, visual-first modern web app (`Brilliant.org`, `Apple Fitness/Learning`, modern consumer SaaS) | Slim clean top navigation (no heavy sidebar!) + **spacious 2-zone asymmetric layout** above the fold: strong inviting main focus card with organic mascot integration + subtle interactive progress visual, paired with a clean modular grid below (max 2 to 3 open tiles separated by soft tonal contrast, zero border clutter). | Soft cool-warm neutral canvas (`#F4F6F9`), elevated pure-white surfaces with ultra-soft ambient shadow (no hard `1px` borders), bold geometric display font (`Bricolage Grotesque` / `Outfit`), **1 primary accent** with calm secondary highlights only inside data/mascot visuals. |

---

## 7. Real-Browser Verification & Anti-Slop Self-Audit (`agent-browser`)

After building `references/mockups/option-1.html`, `option-2.html`, and `option-3.html`, open each file in `agent-browser` and inspect BOTH desktop (`1440x900`) and mobile (`390x844`) for both primary views (S1 Home and S2 Microlearning Player):

```bash
agent-browser open <file-or-local-url>
agent-browser set viewport 1440 900
agent-browser eval "({scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth})"
agent-browser screenshot references/mockups/option-1-desktop.png
agent-browser set viewport 390 844
agent-browser eval "({scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth})"
agent-browser screenshot references/mockups/option-1-mobile.png
```

Then open every screenshot with `read_file` and run this **mandatory visual audit** before reporting:
1. Are there ANY colored decorative dots (`â€¢`), pill floods, or side-stripe borders? If yes, remove them.
2. Are there ANY nested boxes or cluttered card walls? If yes, flatten and add breathing room.
3. Are 2+ bright accent colors fighting each other on screen? If yes, pull back to 1 primary accent + calm neutrals.
4. Is there ANY leaked PRD/developer jargon? If yes, rewrite into warm, concise human Bahasa Indonesia.
5. Does the screen immediately show 1 clear next action in under 2 seconds? If not, simplify using Progressive Disclosure.
6. Is `scrollWidth <= clientWidth` at both `1440px` and `390px`, and do all `<img>` assets load (`naturalWidth > 0`) without clipping or ugly box edges?

---

## 8. Locking the Owner's Choice into Code
Once the owner selects an option (or a hybrid such as "Path feel from Option A + Calm palette from Option B"):
1. Update `DESIGN.md` with Status `Locked`, exact `:root` CSS variables, font links, spacing/radius/elevation tokens, anti-slop rules, and component specs.
2. The first UI ticket in `TODO.md` creates the shared token stylesheet and base primitives so every subsequent `worker` ticket imports them directly.
