# PRD: PINTAR-STAT

Last updated: 2026-11-27. This document answers **what and why** only. How it is built: the code and `CLAUDE.md`. Why a decision went one way: `DECISIONS.md`. Next work: `TODO.md`. No status numbers here (W-09); the Evidence column points to a file or a command that can be rerun.

Requirements change only with the owner's agreement, and each change gets a line in History. A removed requirement keeps its ID; IDs are never reused. Code that serves no requirement here and has no caller is a YAGNI candidate (W-02).

This version is a deliberate minimum: most of the feature list is waiting to be discussed again with the owner (section 7, question 3).

## 1. Problem and goals
- **Problem:** the base problem is that OPD data managers in Solok Selatan Regency have low awareness of data and statistics and weak basic competence in them. On top of that, staff rotate between posts and their knowledge leaves with them. Traditional e-learning is dry and does not change how people work, while arcade-style gamification is rejected by senior staff.
- **Goal:** PINTAR-STAT is a standalone Progressive Web App that supports sectoral statistics coaching through learning based on Fun Theory ("Professional Gamification"). Its direct goal is to build the data and statistics awareness and basic competence of OPD staff.
- **End goal (long term, context only, no numeric target):** the regency's Statistical Development Index (IPS). The latest final IPS is 2.93, with almost every indicator held at maturity level 3 (Terdefinisi): rules and documents exist, the routine practice that level 4 asks for does not (`docs/research/epss-foundation.md`, sections 7 and 8). IPS depends on many factors; the app contributes through the awareness and competence of the people who do the work, so that the current level does not depend on documents alone.
- **Signs of success** (from the v3.0 draft, still to be confirmed in the rediscussion):
  - Short term: at least 70% of target OPD data managers activated; at least 60% module completion; pre-post test gain of at least 20 percentage points; Coach Dashboard used weekly.
  - Medium term (6 to 12 months): fewer revisions or returns of sectoral data documents; an "OPD Teraktif" award cycle held with the regency government.
  - Long term (1 to 2 years): contribution to a higher IPS maturity level (practice, not documents only) and replication of the coaching method in other regencies.

## 2. Users
Personas P1 to P3 are working assumptions to be validated by a short survey (section 7, question 5).
- **P1, millennial OPD data manager (28 to 40):** mobile-first, used to chat apps, motivated by work efficiency and career recognition.
- **P2, senior staff (40 to 55):** works on an office desktop, WhatsApp-centred, sceptical of game visuals; needs a formal "competence progress" framing.
- **P3, new or rotated data manager:** needs to become competent quickly.
- **BPS Coach:** monitors participation and coaches OPDs; manages the list of OPDs and user accounts in the app (FR-01).

## 3. Scope
- **In scope (first version):** FR-01 to FR-05. The app shape is work-case sessions inside a learning path (D-09); the rest of the first version is decided in the rediscussion (section 7, question 3).
- **Out of scope (for now):**
  - Integration with external systems (LMS or other): no target for now and may be added later; the app is developed and runs on its own (D-04).
  - A native mobile app.
  - Chat or AI bots, social feeds, point marketplaces, arcade sound effects, spin-wheels.
  - New cartoon mascots; the official BPS mascots may be used (D-03).
  - Physical rewards or prize draws with a procurement budget.

## 4. Functional requirements
Status: `Planned` (not built yet) · `Met` (enforced in code, shown by the evidence) · `Partial` (gap recorded in `TODO.md`) · `Not checked` (claimed, not yet verified in code).

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| FR-01 | A BPS Coach or admin manages OPDs and user accounts in the app: adds users, moves a user to another OPD when they rotate, and deactivates users. | Planned | - |
| FR-02 | Learning path: a data manager sees the courses, their chapters, and the sessions in order, with personal progress starting at 0%, and can continue where they stopped. | In progress | U-03 `c97c866`: Beranda shows the Course 0 path at zero progress (no saved progress yet) |
| FR-03 | Work-case session: each session presents one realistic OPD work case (for example two offices reporting different numbers for the same thing); the data manager solves it by choosing and ordering steps, choosing what happens when a step is skipped, or sorting tasks onto the GSBPM phases, then gets feedback that explains why each choice is right or wrong. | Planned | - |
| FR-05 | First journey "Kenalan dengan GSBPM": 7 sessions that build awareness of GSBPM without lecturing: a messy case, the 8-phase map, one data set (births in one kecamatan) followed through the phases, and the user sorting their own tasks onto the map. Phase names are plain words with the official term beside them (D-13). | Planned | - |
| FR-04 | Progress and recognition: a data manager sees their own progress; recognition is shown at OPD level, not as a ranking of individuals. | Planned | - |

## 5. Non-functional requirements
Carried from the v3.0 draft; to be confirmed in the rediscussion.

| Aspect | Requirement | Status | Evidence |
|---|---|---|---|
| Performance | Page load under 3 seconds on a 4G network. | Planned | - |
| Platform | Responsive PWA on mobile (`390x844`) and office desktop (`1440x900`). | Planned | - |
| Accessibility and language | Sufficient contrast, font size at least 16px and zoomable, Indonesian semi-formal microcopy (friendly, no slang, no arcade tone). | Planned | - |
| Security and privacy | HTTPS, encrypted token storage, audit log of access, consent for processing personal data (name, NIP, OPD) under UU PDP; only minimal learning-derived data is stored. | Planned | - |
| Availability | Available during working hours with daily backups. | Planned | - |

## 6. Dependencies and assumptions
- **Hosting:** production on a VPS at Hostinger (Node with PostgreSQL); local PostgreSQL for development (D-02, D-04).
- **Notifications:** no notification service chosen yet (section 7, question 4).
- **Users:** personas P1 to P3 are assumptions until the survey.

## 7. Open questions
Questions that change what is built. Decisions waiting for the owner are in `DECISIONS.md` section C.
1. How do users sign in without an LMS (for example accounts created by an admin, self-registration, magic link)? Affects FR-01 and every user-facing feature.
2. Does the app issue certificates or study hours (JP) itself, or are badges enough as proof of competence?
3. Which features from the v3.0 draft stay in the first version, and in what form: learning player, narrated instant feedback, progress bar and personal competence map with private "active days" and an OPD-level leaderboard, Coach Dashboard (participation per OPD, hardest topics, users inactive over 7 days), gentle reminders by WhatsApp or email (max 2 per week), credential wallet with badges, Reward Vault (utility templates and deterministic fast-track clinic tickets), onboarding path for rotated staff (1 to 2 weeks), "OPD Teraktif" appreciation export, and the "Could" items (opt-in individual leaderboard, utility easter eggs, personal progress PDF)?
4. Which WhatsApp gateway or email service is available and allowed, if reminders stay in scope?
5. Results of the short survey that validates the personas and digital literacy of OPD data managers.

## 8. History
- `2026-11-27`: P-03: FR-03 extended (skip consequence, sorting onto GSBPM phases) and FR-05 (first journey "Kenalan dengan GSBPM") added with the owner's agreement, following D-13.
- `2026-11-27`: P-01: FR-02 (learning path), FR-03 (work-case session), FR-04 (progress and OPD-level recognition) added with the owner's agreement, following D-09.
- `2026-11-27`: P-01/P-02: IPS numeric target (2.49 to above 2.60) removed because the latest final IPS is already 2.93; IPS kept as long-term context.
- `2026-11-27`: P-01 discussion: the 3 to 5 minute duration concept removed; goal reframed to awareness and basic competence, with IPS as the long-term end goal; integration out of scope for now, may come later.
- `2026-11-27`: v4, written at the App Project Workflow 0.5.0 adopt from the content of PRD v3.1 (2026-11-24) and the original draft `docs/PRD-v3.0-draft.md` (2026-11-10). LMS integration removed (D-04); remaining features moved to open question 3 for rediscussion; requirement IDs restarted at FR-01 (the v3.1 IDs live in git history).
