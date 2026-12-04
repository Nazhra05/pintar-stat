# Shared Browser-Review Protocol (Vercel agent-browser)

Every reviewer must follow this protocol when evaluating a digital learning application.

## 1. Primary Browser Tool

Use the installed Vercel `agent-browser` CLI directly (never `npx agent-browser`).

If Chrome is not installed on the machine (for example Windows machines with Microsoft Edge), pass `--executable-path "<BROWSER_EXECUTABLE>"` on the initial `open` command (or set `$env:AGENT_BROWSER_EXECUTABLE_PATH` / `AGENT_BROWSER_EXECUTABLE_PATH` in the same shell command).

Always pass `--session <YOUR_SESSION_ID>` on every `agent-browser` command so your browser instance, cookies, storage, and tabs remain isolated.

### PowerShell Note (Windows)

In Windows PowerShell 5.1, do not chain commands with `&&` or `||`. Use `;` and check exit status, or run one command per step.

On harnesses that terminate child processes when a normal shell call exits (such as Windows job objects), start the isolated `agent-browser` session inside a persistent background daemon shell (`IsDaemon: true`) so the browser stays alive across all `snapshot`, `click`, and `screenshot` calls without losing in-page interactive state:

```powershell
# Step 1 (run as IsDaemon: true, wait ~10-15s for DAEMON_READY):
$env:AGENT_BROWSER_EXECUTABLE_PATH = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"; powershell.exe -NoLogo -NoExit -Command "agent-browser --session ftur-01-agent open http://localhost:3000; Write-Host DAEMON_READY"

# Step 2 (normal run_command calls - session stays alive across calls):
agent-browser --session ftur-01-agent set viewport 1440 900; agent-browser --session ftur-01-agent snapshot -i

# Step 3 (shutdown when finished):
agent-browser --session ftur-01-agent close
# Then stop the background daemon shell task via manage_task (kill).
```

## 2. Black-Box Browser-Only Rules

This evaluation is strictly black-box. You experience the product solely as a human first-time user looking at and interacting with the browser screen.

### Allowed Actions

- Normal browser navigation: `open`, `back`, `forward`, `reload`, `close`
- Setting realistic user viewports: `set viewport 1440 900` (desktop) and `set viewport 390 844` (mobile spot-check when relevant)
- Reading visible content and identifying interactive controls:
  - `snapshot` (to read visible text and layout structure as rendered to the user)
  - `snapshot -i` (to identify visible interactive controls and their `@eN` refs)
  - `get url`, `get title`
- Visual inspection of what is actually on screen:
  - `screenshot <your-screenshot-dir>/<name>.png` (and `--full` when needed)
  - Opening your own saved PNG screenshots with `read_file` to inspect typography, visual hierarchy, illustrations, charts, animations, contrast, spacing, and visual states directly
- Normal human interactions:
  - `click @eN`, `dblclick @eN`, `hover @eN`, `focus @eN`
  - `fill @eN "text"`, `type @eN "text"`, `press <Key>`
  - `check @eN`, `uncheck @eN`, `select @eN "label"`, `drag @e1 @e2`
  - `scroll down 400`, `scroll up 400`, `scrollintoview @eN`
  - `wait 1000`, `wait --text "..."`, `wait --load domcontentloaded`
- Observing browser-visible loading spinners, broken images, blank canvases, frozen animations, or visible error messages on screen.

### Strictly Prohibited Actions

You MUST NOT:

- Read any application source code, repository files, config files, scripts, tests, or project documentation outside your assigned skill `references/` files and your own screenshot folder.
- Inspect raw HTML, DOM attributes, CSS styles, or JavaScript state using:
  - `agent-browser eval`
  - `agent-browser get html`, `get attr`, `get styles`, `get box`, `get count`
  - `agent-browser console`, `errors`, `network`, `cookies`, `storage`, `cdp`
  - Any DevTools or browser inspection API
- Access databases, backend endpoints, or internal APIs directly (no `curl`, `Invoke-WebRequest`, SQL queries, or scripts).
- Modify the application, edit code, or use admin functions outside the intended learner flow.
- Read, list, or inspect any other reviewer's report, notes, or screenshot directory.
- Infer or claim knowledge of internal implementation details (framework internals, component names, file paths, CSS tokens) that are not visible to a real user.

If `agent-browser` cannot perform a required user interaction (for example a custom canvas gesture or drag interaction that fails via standard commands), document the exact tool/interaction limitation transparently in Section A (Review Metadata) and the affected step. Never silently switch to prohibited DOM/JS inspection or `eval` workarounds.

## 3. Step-by-Step Review Procedure

Complete these steps in order without skipping:

1. **Fresh start on homepage**:
   - Open `TARGET_URL` in your fresh isolated `--session` at desktop viewport (`1440x900`).
   - Capture an initial screenshot and take a `snapshot` to experience the first impression immediately.
   - Explore the visible homepage (scroll if needed) to understand what the product is, what actions are offered, and how learning begins.
2. **Enter the target learning module**:
   - Use the visible UI controls to enter the learning module (for example Class 0, Step 1). Note whether the entry point is obvious or ambiguous.
3. **Complete every step in sequence**:
   - Work through every step in `REVIEW_SCOPE` in order (for example Step 1 through Step 6).
   - Within each step, go through every screen/sub-step in sequence.
   - Actually interact with buttons, toggles, cards, options, drag/selection controls, and navigation controls.
   - Deliberately test realistic learner behavior: try reading naturally, notice when you hesitate, test both expected choices and at least occasional wrong or exploratory choices when appropriate to see how feedback responds.
   - Capture key screenshots (at least the homepage, entry transition, representative screens in each step, any confusing/broken state, and completion state) and inspect them visually so visual and layout impressions are real, not guessed from text snapshots alone.
4. **Test navigation and transitions**:
   - Observe how you move between sub-screens, between steps, back to the homepage, and how progress or completion is confirmed.
   - Do not assume an interaction succeeded or a step completed unless the visible UI confirms it.
5. **Optional mobile responsiveness check** (mandatory for UI/UX persona; helpful spot-check for others when relevant):
   - Switch viewport to `390x844` on the homepage and at least two representative learning screens to observe mobile usability, readability, overflow, and navigation clarity.
6. **Handle blockers honestly**:
   - If a step or interaction is inaccessible, unresponsive, or broken, attempt one realistic retry, capture a screenshot of the visible failure state, record it clearly, and continue with all remaining accessible steps.
7. **Clean shutdown**:
   - Close your browser session when done: `agent-browser --session <YOUR_SESSION_ID> close`.

## 4. Evidence Discipline

- Record observations based strictly on what you saw in `snapshot` output and your inspected `screenshot` images.
- Never fabricate interactions, screens, copy, animations, or completion states.
- Quote exact visible Indonesian/English screen text when citing confusing microcopy or labels.
- Clearly separate objective usability/functional observations from subjective persona reactions.
