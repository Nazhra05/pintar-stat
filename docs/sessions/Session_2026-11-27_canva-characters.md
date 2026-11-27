# Session 2026-11-27: Canva character assets (A-01)

Router session, terminal. Canva MCP tools loaded for the first time in a router session (fix from D-18 confirmed).

## Tickets finished
- A-01 (Fetch the Canva character videos and designs), executor router. Found the Canva folder "Karakter BPS" with the owner's two copies (landscape `DAHb5MBh474`, portrait `DAHb5IQU0sI`). Their page exports were already in the repo since `c82d6e8`. Frames showed landscape pages 1 to 3 are the three character clips, so each was exported as its own mp4: `references/brand/canva-karakter/videos/{susi,tani,pandu}.mp4` (1920x1080, 10.0 s). Review of both designs in `references/brand/canva-karakter/README.md`; sources in `references/assets/SOURCES.md`.

## Decisions
None new.

## Inbox findings
- The character clips have an opaque beige backdrop and an audio track; only the portrait PNGs are transparent. The Beranda mascot route needs the owner's choice.

## Cost
- Spawns: none (router only).
- Router cost at the last read of `.claude/usage.json`: about USD 1.03; context 7%; 5-hour usage 28%, 7-day 18%.
