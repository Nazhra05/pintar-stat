---
name: first-time-user-review
description: >-
  Use this skill when the user asks to run an independent, multi-perspective,
  first-time user product experience review of a digital learning application
  (homepage and learning module steps) using real browser interaction via
  Vercel agent-browser, producing separate Markdown reports for five distinct
  reviewer personas plus an execution summary.
---

# First-Time User Review

Orchestrate an independent, five-perspective black-box product experience review of a digital learning web application from the standpoint of a first-time user.

This is a product experience review, not a source code audit, security review, or DOM/implementation inspection.

## Required and Configurable Inputs

Collect or confirm these parameters before running the review (use project defaults when reviewing the current workspace app):

| Parameter | Description | Example |
|---|---|---|
| `TARGET_URL` | Live URL of the application entry/homepage | `http://localhost:3000` |
| `REVIEW_SCOPE` | Pages, module, and exact steps to complete in sequence | `Homepage, entry into Class 0, all 6 steps of Class 0, navigation between steps, completion/exit states` |
| `PRODUCT_CONTEXT` | Plain-language summary of what the product is, who it is for, and its intended learning goals (no source code or implementation details) | `PINTAR-STAT sectoral statistics microlearning PWA for OPD staff` |
| `OUTPUT_DIR` | Directory where individual reports and execution summary are saved | `reports/first-time-user-review` |
| `VIEWPORTS` | Desktop (required) and optional mobile viewport dimensions | Desktop `1440x900` (primary), Mobile `390x844` (spot-check when relevant) |
| `BROWSER_EXECUTABLE` | Optional browser executable path if Chrome is not installed | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` |
| `KNOWN_WIP_CONSTRAINTS` | Optional list of intentionally unbuilt routes, demo-auth shortcuts, or temporary preview flags so reviewers stay focused on the active review scope instead of reporting planned work | `Only Beranda and Class 0 Steps 1-6 are under review; /belajar, /pustaka, /peringkat, /saya are not built yet` |
| `RESET_STATE_CMD` | Optional orchestrator-only command to restore a clean first-time user state between reviewers if the app persists progress server-side | None, or DB seed/reset command |

## Skill Architecture

Read only the references needed for each phase:

1. **Orchestration (this file)**: run parameters, pre-flight validation, sequential subagent dispatch, isolation enforcement, post-run validation, and execution summary.
2. **Browser Protocol**: [references/browser-protocol.md](./references/browser-protocol.md) - Vercel `agent-browser` CLI workflow, strict black-box rules, session isolation, and evidence capture.
3. **Report Structure & Severity**: [references/report-structure.md](./references/report-structure.md) - standardized Sections A through I, required finding fields, severity definitions, and execution summary format.
4. **Independent Reviewer Personas** (executed in strict order):
   1. [01-real-sectoral-agent.md](./references/personas/01-real-sectoral-agent.md) - Real Target User (default: Sectoral Statistics Agent; adapt role/context via `PRODUCT_CONTEXT` for other products)
   2. [02-fun-learning-expert.md](./references/personas/02-fun-learning-expert.md) - Fun-Learning and Interactive Digital Learning Expert
   3. [03-creative-teacher.md](./references/personas/03-creative-teacher.md) - Creative Teacher
   4. [04-ui-ux-expert.md](./references/personas/04-ui-ux-expert.md) - UI/UX and Visual Design Expert
   5. [05-bps-domain-expert.md](./references/personas/05-bps-domain-expert.md) - Domain & Institutional Expert (default: BPS Domain Expert; adapt domain lens via `PRODUCT_CONTEXT` for other products)

## Pre-Execution Validation

Verify all of the following before launching Reviewer 1:

1. **Browser CLI ready**: Confirm `agent-browser --version` succeeds. On Windows without Google Chrome, verify Microsoft Edge (or configured `BROWSER_EXECUTABLE`) exists and `agent-browser` can open a page using `--executable-path`.
2. **Application reachable**: Confirm `TARGET_URL` responds and loads the expected entry screen in a clean browser session. Close the check session afterward.
3. **Output directory clean**: Ensure `{OUTPUT_DIR}` and `{OUTPUT_DIR}/screenshots` exist. Do not overwrite unrelated files.
4. **Isolation verified**: Confirm no shared findings document exists and each reviewer will run in an isolated execution context with a unique `agent-browser --session <persona-slug>` name.

If `TARGET_URL` is unreachable or a required browser dependency fails, stop execution, record the exact blocker in `{OUTPUT_DIR}/execution-summary.md`, and do not claim any review occurred.

## Sequential Execution Protocol

Execute the five reviewers **strictly one at a time** in the required order (1 through 5). Wait for each reviewer to finish and verify its report exists before launching the next reviewer.

### Harness Execution Mechanism

- **When the harness supports isolated subagents** (for example Antigravity `define_subagent` + `invoke_subagent`):
  1. Define a dedicated black-box subagent type named `first-time-user-reviewer` with write/command tools enabled (needed solely for running `agent-browser`, viewing its own screenshots, and writing its own Markdown report).
  2. Its system prompt must enforce the black-box rules in [references/browser-protocol.md](./references/browser-protocol.md): never read application source code, repository files, config files, docs outside this skill's `references/`, or any other reviewer's report or screenshots; never run DOM inspection (`eval`, `get html`, `get attr`, `get styles`, `console`, `errors`, `cookies`, `storage`, `network`, or DevTools).
  3. Invoke `first-time-user-reviewer` once per persona with a distinct `Role`, waiting for completion before invoking the next persona.
- **When the harness does not support subagents**: run each persona in a separate, fresh conversation or isolated session passing only the persona file, protocol files, and run parameters. Never carry findings from one persona into the next session.

### Strict Isolation Rules

Each reviewer prompt may include ONLY:

- `TARGET_URL`
- `REVIEW_SCOPE`
- Neutral `PRODUCT_CONTEXT` (audience and high-level learning goals; no implementation details)
- Paths to:
  - Its own persona file (`references/personas/<NN>-<slug>.md`)
  - [references/browser-protocol.md](./references/browser-protocol.md)
  - [references/report-structure.md](./references/report-structure.md)
- Its own unique `agent-browser` session ID (e.g., `ftur-01-agent`, `ftur-02-fun`, `ftur-03-teacher`, `ftur-04-uiux`, `ftur-05-bps`)
- Its own screenshot folder (`{OUTPUT_DIR}/screenshots/<NN>-<slug>/`)
- Its own output report path (`{OUTPUT_DIR}/<NN>-<slug>.md`)
- `BROWSER_EXECUTABLE` and `VIEWPORTS`

The orchestrator MUST NEVER pass:

- Any other reviewer's report, summary, findings, or recommendations
- A consolidated issue list or hints about what to look for or discover
- Application source file paths, component names, or internal architecture notes

### State Reset Between Reviewers

If the target application persists user progress across browser sessions (for example in a shared local database for a single dev user), reset the learner progress state between reviewers (using `RESET_STATE_CMD` or verified reset procedure) so every reviewer experiences a genuine first-time user state from step 1. Document any state reset performed (or any limitation if progress could not be reset) in the execution summary.

## Post-Execution Validation

After all five reviewers complete (or stop on a documented blocker), verify:

1. All five expected report files exist in `{OUTPUT_DIR}`:
   - `01-real-sectoral-agent.md`
   - `02-fun-learning-expert.md`
   - `03-creative-teacher.md`
   - `04-ui-ux-expert.md`
   - `05-bps-domain-expert.md`
2. Each report contains all required sections (A through I), grounded observable evidence, proper severity labels, and coverage of the homepage plus every step in `REVIEW_SCOPE` (or explicit documentation of access blockers).
3. Each reviewer closed its `agent-browser` session cleanly and did not inspect source code or reference another reviewer's report.
4. Every reviewer's report preserves its own distinct voice, priorities, and independent judgment (no copied or synthesized content across reports).
5. Write `{OUTPUT_DIR}/execution-summary.md` using the Execution Summary format in [references/report-structure.md](./references/report-structure.md). Do not merge or overwrite the individual reports.
