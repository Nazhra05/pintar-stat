@AGENTS.md

# Super-Set untuk Claude Code

Aturan project ada di `AGENTS.md` (dimuat di atas) dan `WORKFLOW.md`; file ini hanya memetakan istilah Antigravity ke Claude Code. Sumber kebenaran skill dan peran tetap di `.agents/`; `.claude/skills/` dan `.claude/agents/` hanya penunjuk ke sana, jadi ubah isi di `.agents/`, bukan di `.claude/`.

| Antigravity (di `.agents/`, `WORKFLOW.md`) | Claude Code |
|---|---|
| `invoke_subagent` (maksimal 2 paralel) | tool `Agent` dengan `subagent_type` = nama peran (`worker`, `tester`, `reviewer`, `designer`, `scoper`, `Explore`) |
| model `inherit` / `pro` (vital: plans, check, review, security, desain) | `inherit` (model sesi utama) |
| model `flash` (worker/tester rutin) | `sonnet` (default di frontmatter `worker` dan `tester`; naikkan dengan `model: "opus"` untuk ticket vital) |
| model `flash_lite` (`scoper`, `Explore`) | `haiku` |
| `Gemini 4 Neon (High)` untuk sesi router | sesi utama Claude dengan model terkuat yang tersedia |
| `read_file`, `edit_file`, `write_file`, `run_command`, `manage_task` | `Read`/`Grep`/`Glob`, `Edit`, `Write`, `Bash`/`PowerShell`, task list bawaan |
| `/router` | skill `router` (`/router`) |
| hook `.agents/hooks.json` (`env-guard`) | `.claude/settings.json`, memanggil `tools/env-guard.js` yang sama |

Jangan memakai worktree bawaan Claude (`isolation: "worktree"`, `EnterWorktree`); worktree ticket dibuat lewat `tools/wt.sh` sesuai `WORKFLOW.md`.
