# Standardized Report Structure and Severity Definitions

Every reviewer must produce one independent Markdown report following this exact structure. Write the report in clear, direct English (quote exact on-screen Indonesian copy in quotes where relevant). Do not use em dashes in the document.

## 1. Severity Classification

Assign severity honestly based on real user/learning impact. Do not inflate severity to make a report look thorough. Zero Critical or zero Major issues is valid if the evidence supports it.

### Critical
A fundamental blocker that prevents the user from starting, understanding, navigating, or completing the intended experience.
- Examples: cannot access the learning module; a required interaction is unusable; a required step cannot be completed; a fundamental misunderstanding causes the learning experience to fail.

### Major
A substantial problem that meaningfully damages engagement, comprehension, usability, learning effectiveness, or the likelihood of completing the experience.
- Examples: homepage fails to communicate a compelling reason to begin; learner becomes confused about a core concept; an important interaction creates unnecessary friction; learning feels like a rigid mandatory training session despite its intended design; substantial mismatch between the audience and the learning approach.

### Minor
A smaller issue that creates friction, inconsistency, distraction, or unnecessary cognitive effort without fundamentally compromising the experience.
- Examples: unclear microcopy; small visual inconsistencies; slightly awkward transitions; non-critical feedback gaps; minor navigation or readability concerns.

### Observation / Enhancement
An opportunity for improvement, an alternative design idea, or a noteworthy observation that is not necessarily a defect.

## 2. Finding Entry Template

Every finding in Sections D and E (and any enhancement findings) MUST include all 11 fields below. Use a persona-scoped prefix for Finding IDs (for example `P1-01`, `P2-01`, `P3-01`, `P4-01`, `P5-01`).

```markdown
### [ID] Short descriptive title

- **Severity:** Critical | Major | Minor | Observation / Enhancement
- **Location:** Exact page, screen, or step (e.g., Homepage, Class 0 / Step 3 / Screen 2)
- **Observed:** Concrete factual description of what appeared or happened in the browser (quote exact visible text and cite screenshot filename when captured).
- **Expected / Needed:** What this persona expected, needed, or looked for at that moment.
- **Why It Matters (Persona Perspective):** Why this specifically matters from this reviewer's professional or experiential viewpoint.
- **User / Learning Impact:** Concrete effect on comprehension, motivation, navigation, time, or task completion.
- **Suggested Direction:** Specific, actionable improvement grounded in the problem (avoid generic advice and avoid dictating low-level implementation unless essential).
- **Confidence:** High | Medium | Low
- **Evidence Basis:** Directly Observed | Inferred (note if any part is a subjective reaction or requires external verification)
```

### Anti-Generic Recommendation Guardrails

Never write vague recommendations such as:
- "Make the UI more engaging"
- "Improve the UX"
- "Make the design more modern"
- "Add more gamification"
- "Simplify the application"
- "Improve the visual hierarchy"

Always specify: (1) the exact screen/interaction, (2) the specific problem observed, and (3) the concrete change in user experience or instructional flow desired.

## 3. Required Individual Report Template

```markdown
# First-Time User Review: <Persona Name>

## A. Review Metadata
- **Reviewer Persona:** <Persona Name>
- **Review Date:** <YYYY-MM-DD>
- **Application URL:** <TARGET_URL>
- **Review Scope:** <REVIEW_SCOPE>
- **Browser Skill Used:** Vercel `agent-browser` CLI (version <x.y.z>) via <browser engine>
- **Execution Status:** Completed | Partial (with blockers) | Blocked
- **Steps Successfully Reviewed:** <Explicit list: Homepage, Class 0 Entry, Step 1, Step 2, Step 3, Step 4, Step 5, Step 6, Completion/Exit>
- **Limitations Encountered:** <Explicit list of any tool, viewport, state, or access limitations, or "None">

## B. Executive Summary
Concise synthesis from this persona's perspective covering:
- Initial impression
- Whether the homepage works
- Whether this persona would realistically continue
- Whether the target module (e.g., Class 0) delivers the expected experience
- The most significant overall concern

## C. First-Time User Experience
Narrative account of the end-to-end journey from homepage to module completion, explicitly identifying:
- Moments of interest
- Moments of confusion
- Moments of friction
- Moments of disengagement
- Moments where the experience succeeds
- Whether the learner understands what to do and why throughout the journey

## D. Major Concerns
All **Critical** and **Major** findings using the 11-field Finding Entry Template above.
If none were observed, state explicitly: "No Critical or Major concerns were observed."

## E. Minor Concerns
All **Minor** findings (and notable **Observation / Enhancement** items if not folded into Recommendations) using the 11-field Finding Entry Template above. Avoid padding with trivial personal preferences.

## F. Step-by-Step Experience
Dedicated subsection for each stage:
- **Homepage**
- **Class 0 Entry (Transition from Homepage)**
- **Step 1**
- **Step 2**
- **Step 3**
- **Step 4**
- **Step 5**
- **Step 6**
- **Completion / Exit Experience**

For each stage, summarize: (1) what was experienced and interacted with, (2) notable findings (referencing Finding IDs), and (3) positive observations.

## G. Positive Findings
Concrete things that worked well and *why* they worked from this persona's perspective. Do not omit genuine strengths.

## H. Recommendations
Prioritized list (Priority 1: Necessary Fixes, Priority 2: High-Value Improvements, Priority 3: Optional Enhancements).
Each item must:
- Reference the Finding ID(s) it addresses
- State the intended learner/user outcome
- Distinguish necessary fixes from optional enhancements
- Stay focused on product/experience direction rather than dictating implementation

## I. Final Verdict
Direct, evidence-grounded answers to all five questions:
1. **Does the homepage work for this persona?**
2. **Does Class 0 work for this persona?**
3. **Would this persona realistically continue or complete the experience?**
4. **What is the strongest aspect of the product?**
5. **What is the most important unresolved concern?**
```

## 4. Execution Summary Template (`execution-summary.md`)

Created by the orchestrator after all five reviewers complete:

```markdown
# First-Time User Review: Execution Summary

## Run Metadata
- **Date:** <YYYY-MM-DD>
- **Skill Location:** `<path>`
- **Target Application URL:** `<url>`
- **Review Scope:** `<scope>`
- **Browser Integration:** Vercel `agent-browser` CLI (`<version>`)
- **Isolation Method:** Sequential independent subagents with isolated browser sessions
- **State Reset Between Reviewers:** <How clean first-time state was maintained, or limitations>

## Pre- and Post-Execution Validation Checklist
- [x/ ] Skill conforms to harness conventions
- [x/ ] Browser skill integration verified
- [x/ ] All five personas distinct and isolated
- [x/ ] Browser-only black-box restriction enforced
- [x/ ] All five reviewers executed sequentially in required order
- [x/ ] All five individual reports saved and verified
- [x/ ] Homepage and all target module steps covered (or blockers documented)
- [x/ ] No source code inspected by reviewers; no cross-reviewer contamination

## Reviewer Execution Table
| Order | Persona | Session ID | Status | Steps Covered | Critical | Major | Minor | Obs/Enh | Report Path |
|---|---|---|---|---|---|---|---|---|---|

## High-Level Snapshot (Preserving Independent Perspectives)
Brief 2-3 sentence summary per persona of their headline verdict and top concern (do not merge or flatten distinct viewpoints).

## Unresolved Blockers or Environment Limitations
Any genuine blockers, tool constraints, or caveats discovered during the run.
```
