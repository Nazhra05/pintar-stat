# Tool Capabilities and External Retrieval Assessment (PHASE 00)

Verified on: 2026-12-06  
Environment: Windows (`c:\Z_Hamdan\BPS\Pintar-Stat`), PowerShell 5.1 shell (`run_command`).

## 1. Agent Tool Inventory and Empirical Verification

| Tool | Purpose | Verification Status & Empirical Result | Operational Notes & Constraints |
|---|---|---|---|
| `read_file` | Read text files and binary media (PDF, images, audio, video) | **VERIFIED** on Markdown (`README.md`, `kam-pembinaan-statistik-sektoral.md`, `modul-01` to `modul-05`, `ringkasan-pembelajaran-pss.md`) and PDF (`KAM - Pembinaan Statistik Sektoral (1).pdf`) | Renders both visual PDF page screenshots and OCR text; subject to per-read limits (`800` lines / `46080` bytes for text). Ideal for cross-checking diagrams/tables in `docs/kurikulum/sumber-pdf/`. |
| `write_file` | Create or overwrite files | **VERIFIED** during `PHASE_00` workspace creation | Must strictly target paths inside `c:\Z_Hamdan\BPS\Pintar-Stat\research\`. |
| `edit_file` | Surgical target/replacement edits in existing files | **VERIFIED** during `PHASE_00` state updates | Preserves existing content cleanly; requires exact target match. |
| `run_command` | Execute Windows PowerShell 5.1 commands | **VERIFIED** on directory inspection, file metrics, regex checks, and CLI discovery | Shell is Windows PowerShell 5.1 (not `bash`, not `pwsh`). Do not use `&&` or `||`; use `;` and PowerShell cmdlets. |
| `search_web` | Grounded web search with URL citations | **VERIFIED** with query `"Evaluasi Penyelenggaraan Statistik Sektoral" BPS Peraturan BPS Nomor 3 Tahun 2022` | **Available and active.** Returns grounded synthesis plus `vertexaisearch` redirect URLs (`bps.go.id`, `peraturan.go.id`, `ntbprov.go.id`, etc.). |
| `generate_image` | Generate or edit image assets | **DECLARED** (not needed in `PHASE_00`) | Available if visual diagrams/illustrations are later warranted for standalone materials (`PHASE_08`). |
| `schedule` / `manage_task` | Timers, cron jobs, background task inspection | **DECLARED** (not needed in `PHASE_00`) | Background command status management if long commands run. |
| `send_message` | Communicate structured reports to parent Orchestrator | **ACTIVE** (required return channel to parent `08ac5b69-e560-4489-a6ca-3238e098cb94`) | Primary output mechanism for phase gates. |
| `list_resources` / `read_resource` | MCP server resource inspection | **DECLARED** (no MCP server configured/required) | Not applicable in `PHASE_00`. |

## 2. Local CLI & Runtime Environment Check
Executed via `run_command` (`Get-Command` and Python probe):

| Utility | Status | Path / Version / Notes |
|---|---|---|
| `python` | **FOUND** | `C:\Users\user\AppData\Local\Programs\Python\Python312\python.exe` (Python `3.12.8`) |
| Python PDF libs (`pypdf`, `PyPDF2`, `fitz`, `pdfplumber`) | **NOT INSTALLED** | All four returned `False`; PDF visual/OCR verification therefore relies on `read_file` native PDF rendering rather than Python PDF extraction. |
| `node` | **FOUND** | `C:\Program Files\nodejs\node.exe` |
| `git` | **FOUND** | `C:\Program Files\Git\cmd\git.exe` |
| `curl.exe` | **FOUND** | `C:\WINDOWS\system32\curl.exe`; tested `curl.exe -sI --max-time 5 https://www.bps.go.id` -> `HTTP/1.1 302 Found` (`location: /id`). Direct outbound HTTP works. |
| `rg` (ripgrep) | **NOT FOUND** | Use PowerShell `Select-String` or Python scripts for pattern searches. |
| `pdftotext` | **NOT FOUND** | Use `read_file` for PDF page inspection/OCR. |

## 3. External Literature & Primary Source Strategy (Phases 01 to 05)
1. **Primary Web Search (`search_web`):** Because `search_web` is available and active, Phases 01 to 05 will retrieve authoritative Indonesian regulations (`peraturan.go.id`, `jdih.bps.go.id`, `peraturan.bpk.go.id`, `satudata.go.id`), UNECE GSBPM v5.1 documentation (`unece.org` / `statswiki.unece.org`), BPS EPSS guidelines, Indonesian public administration/OPD capacity literature, and peer-reviewed learning science literature (ERIC, Google Scholar/DOI-indexed open-access journals, PubMed/PMC, Campbell/meta-analyses).
2. **Redirect & Canonical Verification (`curl.exe` / Python):** Because `search_web` returns `vertexaisearch` grounding redirect URLs, key primary citations (regulations, UNECE standards, open-access academic papers) should be resolved or directly retrieved via `curl.exe` where publicly accessible (without bypassing any CAPTCHA, auth wall, or anti-bot challenge) so canonical URLs and exact text can be verified.
3. **Visual PDF Inspection (`read_file`):** Whenever converted Markdown modules in `docs/kurikulum/` exhibit diagram gaps, table flattening, or conversion quirks (identified in `source_inventory_verification.md`), `read_file` will inspect the corresponding PDF pages in `docs/kurikulum/sumber-pdf/` directly.
