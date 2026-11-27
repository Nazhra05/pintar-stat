# Session 2026-11-27: design lock, UI foundation, app architecture, Course 0

## Tickets finished
- **U-01** `DESIGN.md` locked from mockup option 1 as a living direction (D-14); 12 custom SVG icons in `references/assets/icons/` (`456f2cb`).
- **F-01** UI foundation rebuilt in Next.js: tokens, Baloo 2 + Nunito, sky backdrop, top bar, greeting; old dashboard and Concept Lab UI removed; six old-UI E2E tests removed with owner approval (`a824349`); date chip and hero mascot dropped after owner review (D-16). Landed `93b3b9b`. Router fix round: overflow assertion could not fail (wrapper `overflow: hidden`), replaced by an element-edge check proven by mutation.
- **P-04** Course 0 session list and mascot roles agreed (`0f713c0`).
- **U-02** low-fidelity wireframes of six screens in `references/wireframes/` (`8571b4c`); owner: "Sudah cukup baik".
- **F-02, F-03** dropped (replaced by D-17).

## Decisions and agreements
- D-15 Agent Vault (`C:\Z_Hamdan\Agent Vault`) as cross-project memory; filled with 10 notes.
- D-16 No date chip on the home page (its other parts replaced by D-17).
- D-17 Architecture: only sectoral statistics agents (no BPS coach role); menus Beranda, Belajar, Pustaka, Peringkat (OPD and individual, dummy data), Saya; course chain with Course 0 "Kenapa Data Perlu Diurus" built first, Course 1 shown as icon only; path nodes cerita and bekal; mascot with a job on Beranda. `PRD.md` is not a reference for this and will be rewritten (P-01). Draft: `docs/research/app-architecture-draft.md`.
- Mascot roles: Pandu colleague and guide, Susi head of division, Tani health centre officer; never generate new poses.
- Owner: work one piece at a time; he judges each result; no rushing.

## Inbox findings
- Concept Lab back end without a UI caller; favicon still old colour; unused Tailwind colour mappings; wordmark 20px on the sky vs `DESIGN.md` 3.6; Canva character videos not exported yet; `_wt/F-01-app` empty leftover folder (same pattern as the other `_wt/` leftovers).

## Cost
- Spawns: designer 3 (U-01 113k tokens, U-02 77k), scoper 1 (F-01, 40k), worker 1 (F-01, 59k), reviewer 1 (F-01 sonnet, 50k). No cut-off runs. One retry-free fix round done by the router.
- USD cost (whole session, `.claude/usage.json` at 07:05Z): 14.71. Usage at end: 5-hour 15%, 7-day 16%.

## Next
New session (so the Canva MCP tools load): fetch the three character videos and look at the character designs in the owner's Canva projects; then course illustrations and the Beranda mascot approach; then build Beranda in Next.js from the wireframe, one piece at a time.
