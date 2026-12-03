# PRD: PINTAR-STAT

Last updated: 2026-12-03 (v5.2). This document answers **what and why** only. How it is built: the code and `CLAUDE.md`. Why a decision went one way: `DECISIONS.md`. Next work: `TODO.md`. No status numbers here (W-09); the Evidence column points to a file or a command that can be rerun.

Requirements change only with the owner's agreement, and each change gets a line in History. A removed requirement keeps its ID; IDs are never reused. Code that serves no requirement here and has no caller is a YAGNI candidate (W-02).

v5 is the single reference for the app's framework. It was rebuilt with the owner one question at a time on 2026-11-27 (D-21), with the curriculum and pedagogy blueprint added in v5.2 (D-31, `docs/curriculum-blueprint.md`). Earlier drafts are archived and are history only: `docs/PRD-v3.0-draft.md`, `docs/research/app-skeleton-draft.md`, `docs/research/app-architecture-draft.md`.

## 1. Context and goals
- **Context:** PINTAR-STAT is the change project of the head of BPS (Kepala BPS) in the current training programme (diklat), which runs until the end of 2026. The diklat's aim is a higher Statistical Development Index (IPS) for Solok Selatan Regency.
- **Problem:** sectoral statistics agents in the OPDs mostly work only when told and rarely ask why; statistics is one task among many for them. Their awareness of data and statistics and their basic competence are low, and knowledge leaves when staff rotate.
- **What an app can do:** an app alone does not change work behaviour. It can build understanding (capability) and some motivation; the opportunity to apply it (time, demands from leaders, real tasks) sits in the coaching programme around the app. PINTAR-STAT is a support tool of that programme.
- **Goals the app can measure:** (1) **used:** agents sign in and complete sessions; (2) **understood:** agents grasp the reasons behind their data tasks (measured once the test feature exists, section 7); (3) **useful:** agents return to the app as a reference at work (Pustaka).
- **Long term (context only, no numeric target):** IPS. EPSS is held every 2 years or at any time when needed (Peraturan BPS Nomor 3 Tahun 2022, Pasal 7). The 2026 result for Solok Selatan is 2.93; the next EPSS date is not set. IPS cannot move within the diklat; the app contributes through the people who do the work.
- **Milestone:** by the end of 2026 the app is online and shown as the result of the diklat. Use by OPDs after that is not yet set. Development continues; each step also counts as diklat progress.
- **Trigger to use:** the monthly OPD ranking, seen by leaders, moves OPDs to take part. The app must also be worth using on its own, not only because of that pressure.

## 2. Users and roles
| Role | Who | In the app |
|---|---|---|
| Agent | Sectoral statistics agent of an OPD (likely 2 per OPD, not confirmed by the PSS team) | Main user: learns, sees own progress and rankings |
| Admin | The owner (single admin) | Approves registrations, manages OPDs and their codes, moves agents between OPDs |
| Leaders | Sekda, heads of OPDs, Kepala BPS | No account; open the public OPD ranking through a link. In a regency, the EPSS self-assessment is coordinated by the secretariat-level official (Peraturan BPS 3/2022, Pasal 9) |
| PSS team (BPS) | Staff who list the agents of each OPD | No role in the app; supplies the initial list of agents |

There is no BPS coach role in the app (D-17). Personas from the v3 draft (millennial, senior, rotated staff) remain working assumptions; user testing before launch is not available, so the app is finished before it is used.

## 3. Scope
- **In scope (first version):** FR-01 to FR-04 and FR-06 to FR-11.
- **Out of scope (for now):** integration with external systems (D-04); a native mobile app; automatic reminders by email, WhatsApp, or push (the monthly ranking link is shared by hand); chat or AI bots; social feeds; point marketplaces; arcade sound effects and spin-wheels; new cartoon mascots (official BPS mascots may be used, D-03).
- **Prizes:** the Kepala BPS intends prizes from BPS for agents with good results, drawn among the top so it is fair. Prizes are provided outside the app; how the app selects who enters the draw waits for the test feature (section 7, question 1).

## 4. Functional requirements
Status: `Planned` (not built yet) · `Met` (enforced in code, shown by the evidence) · `Partial` (gap recorded in `TODO.md`) · `Not checked` (claimed, not yet verified in code) · `Removed` (kept for its ID).

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| FR-01 | Admin: the admin manages OPDs and their registration codes, approves or rejects registrations and OPD moves, and deactivates agents. | Planned | - |
| FR-02 | Learning path: 9 classes (Kelas) in a fixed order: Kelas 0 (introduction to GSBPM and the sectoral statistics ecosystem), then one Kelas per GSBPM phase (1 Identifikasi Kebutuhan, 2 Perancangan, 3 Pembangunan, 4 Pengumpulan, 5 Proses, 6 Analisis, 7 Diseminasi, 8 Evaluasi), with adaptive Langkah counts (3 to 6 Langkah) matching each phase's natural weight (`docs/curriculum-blueprint.md`, D-31). GSBPM sets the order and acts as the retrieval anchor; the five curriculum modules supply the content each Kelas needs through a Kompromin-first OPD lens with a recurring governance layer (Quality Gates, metadata/documentation trail, and Walidata/BPS coordination); EPSS is the reason behind content choices, not a structure in the app. A Kelas opens after the previous one is complete, and its steps (Langkah) open in order. Progress starts at zero and the agent continues where they stopped. Skipping a Kelas through a short test is a later extension. | Planned | - |
| FR-03 | Sessions: interactive visual learning inspired by Brilliant and adapted for OPD sectoral statistics (`docs/curriculum-blueprint.md`, D-31). Each Langkah consists of 4 to 6 micro-screens (2 to 3 minutes, at most 2 short sentences per screen) centered on direct manipulation of simplified work artifacts with instant visual feedback, built from five reusable visual primitives (Interactive Pipeline, Live Rule Toggle, Spot & Fix Artifact, Role/Bucket Mapper, Before/After Compare) and closing with a takeaway card saved to Pustaka. Learning is free to repeat and is not graded. | Partial | Kelas 0 Langkah 1 (`src/components/learning/`, `src/domain/learning/langkah-1.ts`, `src/app/belajar/kelas-0/langkah-1/`, `completeCourseStep` in `src/infrastructure/db/learner-progress.ts`); gap: Kelas 0 Langkah 2 to 6, Kelas 1 to 8, and Pustaka page (`FR-08`) |
| FR-04 | Progress and rankings: an agent sees their own progress. The OPD ranking weighs activity and progress in completing Kelas, averaged per registered agent. The individual ranking measures activity, is opt-in, and shows the top 10 plus the agent's own position, only on the Peringkat page. Both rankings reset monthly and every month is archived. Test scores are not part of the rankings (they decide prizes, section 7). The weights come later from BPS. | Planned | - |
| FR-05 | First journey "Kenalan dengan GSBPM" (replaced by Course 0 under D-17). | Removed | - |
| FR-06 | Sign-in and registration: agents sign in with Google. A new or rotated agent registers by entering their name, choosing an OPD, and entering that OPD's code; the admin approves. Moving to another OPD works the same way and keeps the learning history. Stored personal data: name, Google email, OPD. Right after registering, the first Langkah of the introduction Kelas starts while the agent waits for approval; it can be postponed ("Nanti saja"); its progress is kept and counts once approved. The initial list of agents comes from the PSS team; how it enters the app is decided when FR-06 is built. | Planned | - |
| FR-07 | Public pages: a landing page with "Masuk dengan Google" and a call to action to the OPD ranking; a public OPD ranking page (current month and archive, OPD-level figures only, no personal data) that leaders open without signing in. | Planned | - |
| FR-08 | Pustaka: the materials an agent has opened, kept as a reference to reopen at work. | Planned | - |
| FR-09 | Agent menus: Beranda, Belajar (all Kelas and each Kelas page), Pustaka, Peringkat (OPD and the opt-in individual ranking), Saya (own progress, titles, ranking opt-in, OPD). Desktop uses a left sidebar (menu, and a profile with name and title at the bottom); mobile uses a bottom navigation bar. | Partial | U-06 `12a97ec`: sidebar and mobile bottom bar (`src/components/shell/`, `e2e/shell.spec.ts`); gap: Belajar, Pustaka, Peringkat, Saya pages not built (`TODO.md` Inbox) |
| FR-10 | Beranda: main job is the agent's next step, supported by the OPD position. Top: a text greeting that changes with the agent's state (new, in progress, back after a while, Kelas finished; more variants later) with a small badge of the current title; no mascot, no hero button. Main: a gently curved horizontal path of the Langkah of the current Kelas (done, current, not yet), where only the current Langkah shows its title and "Lanjutkan"; clicking the path opens the Kelas page at that Langkah. Side (desktop) or below (mobile): the OPD card with the OPD's rank this month, the days left in the period, and a link to Peringkat; an agent waiting for approval sees "Akunmu sedang diperiksa admin" instead. When a Kelas is finished, a celebration moment (not a card) announces the new title, then the next Kelas's path appears; after the last available Kelas, Beranda says the next Kelas is being prepared. | Partial | U-08 `9ae3746`: greeting, Langkah path card, OPD card (`src/components/home/`, `src/domain/beranda/`, `e2e/beranda.spec.ts`) on B-04 dev data; gap: pending-approval variant, Kelas-finished celebration, real sign-in (`TODO.md` Inbox) |
| FR-11 | Titles: finishing a Kelas awards a title shown as a badge with a one-line description of the skill: Melek Data, Penerjemah Kebutuhan, Arsitek Data, Perakit Instrumen, Penjelajah Data, Penjernih Data, Detektif Data, Pencerita Data, Nakhoda Data (Kelas 0 to 8). Titles are invented and avoid real civil-service position names. | Partial | U-06 `12a97ec`: title pill with the 9 emblems (`src/components/shell/title-pill.tsx`), title from `courses.title` (B-04); gap: celebration moment and Saya (`TODO.md` Inbox) |
## 5. Non-functional requirements
| Aspect | Requirement | Status | Evidence |
|---|---|---|---|
| Performance | Page load under 3 seconds on a 4G network. | Planned | - |
| Platform | Responsive PWA on mobile (`390x844`) and office desktop (`1440x900`). | Planned | - |
| Accessibility and language | Sufficient contrast, font size at least 16px and zoomable, Indonesian semi-formal microcopy (friendly, no slang, no arcade tone). Screens say Kelas and Langkah and use titles instead of numbers; working terms (course, fase, sesi, Course 0) never appear on screen, and "fase" stays reserved for the 8 GSBPM phases. | Planned | - |
| Security and privacy | HTTPS; sign-in through Google; only the personal data in FR-06 plus learning records are stored; the public ranking shows OPD-level figures only; individual names appear only to signed-in agents and only for agents who opted in (UU PDP). | Planned | - |
| Availability | Available during working hours with daily backups. | Planned | - |

## 6. Dependencies and assumptions
- **Hosting:** production on a VPS at Hostinger (Node with PostgreSQL); local PostgreSQL for development (D-02, D-04).
- **Google sign-in:** an OAuth client in Google Cloud, set up by the owner.
- **Agents:** the initial list comes from the PSS team; about 2 agents per OPD is an assumption.
- **Ranking formula:** details come from BPS; the principles in FR-04 hold.

## 7. Open questions
1. **Test, certificate, and prizes** (parked; to be matured with the team and built as one feature). The test is needed because prizes go to agents with good results. A certificate is expected as an output, as in the earlier KAM practice. Starting material, not decisions: learning stays ungraded; a post-test per course uses short cases different from the sessions, is drawn at random from a larger bank, does not reveal the correct answers, and can be retried after a pause; a pass mark like the KAM (10 questions, at least 70).
2. **Kelas content:** the 9-Kelas curriculum blueprint, pedagogy format, 6-Langkah Kelas 0 outline, and Langkah 1 storyboard are agreed (`docs/curriculum-blueprint.md`, `docs/content/kelas-0/langkah-1.md`, D-31); detailed screen-by-screen scripts for Kelas 0 (Langkah 2 to 6) and Kelas 1 to 8 remain to be authored.
3. **Ranking weights** (BPS).

## 8. History
- `2026-12-03`: v5.2. Curriculum and pedagogy direction locked with the owner (D-31): FR-03 shifted from text-heavy narrative simulations to Brilliant-style interactive visual learning (4 to 6 micro-screens, 5 reusable visual primitives, takeaway cards to Pustaka); FR-02 updated with adaptive Langkah counts (3 to 6 per Kelas), ecosystem framing in Kelas 0, Kompromin-first OPD lens, and recurring governance layer (`docs/curriculum-blueprint.md`).
- `2026-11-27`: v5.1. Beranda agreed with the owner one question at a time (D-22): FR-10 (Beranda) and FR-11 (titles) added; FR-02 fixed at 9 Kelas (introduction plus the 8 GSBPM phases); FR-04 names what the OPD ranking weighs; FR-06 starts the first Langkah right after registration; FR-09 moves desktop navigation to a sidebar; screen terms Kelas and Langkah.
- `2026-11-27`: v5. Framework rebuilt with the owner one question at a time (D-21): context (diklat of the Kepala BPS, online by end of 2026), measurable goals (used, understood, useful), roles (agent, single admin, leaders through a public link), Google sign-in with OPD codes and approval, fixed course order on GSBPM, session type per course, free repetition without grading, OPD ranking by average per agent, opt-in individual activity ranking, monthly periods with archive, landing page and public OPD ranking, five agent menus, no automatic reminders. Test, certificate, and prizes parked. FR-01 to FR-04 rewritten, FR-05 removed, FR-06 to FR-09 added. Earlier drafts archived.
- `2026-11-27`: P-03: FR-03 extended (skip consequence, sorting onto GSBPM phases) and FR-05 (first journey "Kenalan dengan GSBPM") added with the owner's agreement, following D-13.
- `2026-11-27`: P-01: FR-02 (learning path), FR-03 (work-case session), FR-04 (progress and OPD-level recognition) added with the owner's agreement, following D-09.
- `2026-11-27`: P-01/P-02: IPS numeric target (2.49 to above 2.60) removed because the latest final IPS is already 2.93; IPS kept as long-term context.
- `2026-11-27`: P-01 discussion: the 3 to 5 minute duration concept removed; goal reframed to awareness and basic competence, with IPS as the long-term end goal; integration out of scope for now, may come later.
- `2026-11-27`: v4, written at the App Project Workflow 0.5.0 adopt from the content of PRD v3.1 (2026-11-24) and the original draft `docs/PRD-v3.0-draft.md` (2026-11-10). LMS integration removed (D-04); remaining features moved to open question 3 for rediscussion; requirement IDs restarted at FR-01 (the v3.1 IDs live in git history).
