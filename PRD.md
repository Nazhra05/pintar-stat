# PRD: PINTAR-STAT

Last updated: 2026-11-27. This document answers **what and why** only. How it is built: the code and `CLAUDE.md`. Why a decision went one way: `DECISIONS.md`. Next work: `TODO.md`. No status numbers here (W-09); the Evidence column points to a file or a command that can be rerun.

Requirements change only with the owner's agreement, and each change gets a line in History. A removed requirement keeps its ID; IDs are never reused. Code that serves no requirement here and has no caller is a YAGNI candidate (W-02).

This version is a deliberate minimum: most of the feature list is waiting to be discussed again with the owner (section 7, question 3).

## 1. Problem and goals
- **Problem:** OPD data managers in Solok Selatan Regency rotate between posts, and their knowledge of sectoral statistics leaves with them. Traditional e-learning is dry and does not change how people work, while arcade-style gamification is rejected by senior staff.
- **Goal:** PINTAR-STAT is a standalone Progressive Web App that supports sectoral statistics coaching through 3 to 5 minute microlearning based on Fun Theory ("Professional Gamification"). The business target is to help raise the regency's Statistical Development Index (IPS) from 2.49 ("Cukup") to above 2.60 ("Baik").
- **Signs of success** (from the v3.0 draft, still to be confirmed in the rediscussion):
  - Short term: at least 70% of target OPD data managers activated; at least 60% module completion; pre-post test gain of at least 20 percentage points; Coach Dashboard used weekly.
  - Medium term (6 to 12 months): fewer revisions or returns of sectoral data documents; an "OPD Teraktif" award cycle held with the regency government.
  - Long term (1 to 2 years): contribution to IPS above 2.60 and replication of the coaching method in other regencies.

## 2. Users
Personas P1 to P3 are working assumptions to be validated by a short survey (section 7, question 5).
- **P1, millennial OPD data manager (28 to 40):** mobile-first, used to chat apps, motivated by work efficiency and career recognition.
- **P2, senior staff (40 to 55):** works on an office desktop, WhatsApp-centred, sceptical of game visuals; needs a formal "competence progress" framing.
- **P3, new or rotated data manager:** needs to become competent quickly.
- **BPS Coach:** monitors participation and coaches OPDs; manages the list of OPDs and user accounts in the app (FR-01).

## 3. Scope
- **In scope (first version):** FR-01. The rest of the first version is decided in the rediscussion (section 7, question 3).
- **Out of scope (for now):**
  - Integration with an external LMS; the app is developed and runs on its own (D-04).
  - A native mobile app.
  - Chat or AI bots, social feeds, point marketplaces, arcade sound effects, spin-wheels.
  - New cartoon mascots; the official BPS mascots may be used (D-03).
  - Physical rewards or prize draws with a procurement budget.

## 4. Functional requirements
Status: `Planned` (not built yet) · `Met` (enforced in code, shown by the evidence) · `Partial` (gap recorded in `TODO.md`) · `Not checked` (claimed, not yet verified in code).

| ID | Requirement | Status | Evidence |
|---|---|---|---|
| FR-01 | A BPS Coach or admin manages OPDs and user accounts in the app: adds users, moves a user to another OPD when they rotate, and deactivates users. | Planned | - |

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
3. Which features from the v3.0 draft stay in the first version, and in what form: microlearning player (3 to 5 minutes), narrated instant feedback, progress bar and personal competence map with private "active days" and an OPD-level leaderboard, Coach Dashboard (participation per OPD, hardest topics, users inactive over 7 days), gentle reminders by WhatsApp or email (max 2 per week), credential wallet with badges, Reward Vault (utility templates and deterministic fast-track clinic tickets), onboarding path for rotated staff (1 to 2 weeks), "OPD Teraktif" appreciation export, and the "Could" items (opt-in individual leaderboard, utility easter eggs, personal progress PDF)?
4. Which WhatsApp gateway or email service is available and allowed, if reminders stay in scope?
5. Results of the short survey that validates the personas and digital literacy of OPD data managers.

## 8. History
- `2026-11-27`: v4, written at the App Project Workflow 0.5.0 adopt from the content of PRD v3.1 (2026-11-24) and the original draft `docs/PRD-v3.0-draft.md` (2026-11-10). LMS integration removed (D-04); remaining features moved to open question 3 for rediscussion; requirement IDs restarted at FR-01 (the v3.1 IDs live in git history).
