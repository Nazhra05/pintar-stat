# Asset sources and licenses

Every file in `references/assets/` is listed here with its source URL and license. Files are used unaltered.
Canva exports of the official characters live in `references/brand/canva-karakter/` and are listed below under "Canva character exports".

## Microsoft Fluent Emoji (3D style), MIT License
License text: `references/assets/fluent/LICENSE` (copied from https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE). Copyright (c) Microsoft Corporation.
Each file is the 256x256 PNG from `https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/<Name>/3D/<file>`.

| File | Source URL |
|---|---|
| `fluent/bar_chart_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Bar%20chart/3D/bar_chart_3d.png |
| `fluent/bookmark_tabs_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Bookmark%20tabs/3D/bookmark_tabs_3d.png |
| `fluent/card_index_dividers_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Card%20index%20dividers/3D/card_index_dividers_3d.png |
| `fluent/chart_increasing_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Chart%20increasing/3D/chart_increasing_3d.png |
| `fluent/check_mark_button_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Check%20mark%20button/3D/check_mark_button_3d.png |
| `fluent/classical_building_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Classical%20building/3D/classical_building_3d.png |
| `fluent/clipboard_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Clipboard/3D/clipboard_3d.png |
| `fluent/cross_mark_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Cross%20mark/3D/cross_mark_3d.png |
| `fluent/file_folder_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/File%20folder/3D/file_folder_3d.png |
| `fluent/light_bulb_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Light%20bulb/3D/light_bulb_3d.png |
| `fluent/link_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Link/3D/link_3d.png |
| `fluent/locked_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Locked/3D/locked_3d.png |
| `fluent/magnifying_glass_tilted_left_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png |
| `fluent/memo_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Memo/3D/memo_3d.png |
| `fluent/open_book_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Open%20book/3D/open_book_3d.png |
| `fluent/spiral_calendar_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Spiral%20calendar/3D/spiral_calendar_3d.png |
| `fluent/sports_medal_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Sports%20medal/3D/sports_medal_3d.png |
| `fluent/trophy_3d.png` | https://github.com/microsoft/fluentui-emoji/blob/main/assets/Trophy/3D/trophy_3d.png |

## Fonts (loaded from Google Fonts in the mockups, not stored here), SIL Open Font License 1.1
Baloo 2, Nunito (option 1); Plus Jakarta Sans (option 2); Lexend, Noto Sans (option 3). https://fonts.google.com

## Brand files (not in this folder)
Mascots and logos come from `references/brand/` (official BPS files, D-03) and are referenced in place, never copied or edited.

## Canva character exports (`references/brand/canva-karakter/`)
Official BPS characters (D-03), exported unaltered from the owner's Canva account, folder "Karakter BPS" (`FAHb5LMZR60`). Both designs are the owner's copies ("Salinan dari Karakter BPS") of the shared originals `DAHaWGnzWFQ` (landscape) and `DAHZxoC9y-k` (portrait). Review and file list: `references/brand/canva-karakter/README.md`.

| Files | Canva design | Export |
|---|---|---|
| `landscape-DAHb5MBh474/page-01.png` to `page-10.png`, `karakter-bps-landscape.mp4` | `DAHb5MBh474`, all pages | 2026-11-25 (commit `c82d6e8`) |
| `portrait-DAHb5IQU0sI/page-01.png` to `page-10.png`, `karakter-bps-portrait.mp4` | `DAHb5IQU0sI`, all pages | 2026-11-25 (commit `c82d6e8`) |
| `videos/susi.mp4` | `DAHb5MBh474`, page 1, mp4 `horizontal_1080p` | 2026-11-27 (A-01), Canva MCP `export-design` |
| `videos/tani.mp4` | `DAHb5MBh474`, page 2, mp4 `horizontal_1080p` | 2026-11-27 (A-01), Canva MCP `export-design` |
| `videos/pandu.mp4` | `DAHb5MBh474`, page 3, mp4 `horizontal_1080p` | 2026-11-27 (A-01), Canva MCP `export-design` |

## Custom PINTAR-STAT icons (`icons/`)
`icons/*.svg` (8 GSBPM phases, overarching processes, 3 states), `icons/preview.html`, and its screenshots were drawn for PINTAR-STAT on 2026-11-27 (U-01); the navigation icons (`nav-*`), `langkah-upcoming`, `state-pending`, `opd-emblem`, `chevron-right`, and the 9 title emblems (`title-0` to `title-8`) were added the same day (U-05); `title-frame` was removed by U-07 (D-24). No third-party source. Rules: `DESIGN.md` section 4.3.

## Kelas 0 Langkah 1 desk scene (`public/langkah/desk-scene.glb`)
Built for PINTAR-STAT on 2026-11-29 in the owner's Google Colab (NVIDIA L4 GPU, OptiX) with Blender 4.2.3 LTS (GPL; its output belongs to the author). No AI-generated image and no third-party model or texture: every object (office with closed vertical blinds, desk and its items, desk lamp, the wall clock at 16:45, ring binders) is low-poly geometry made by a Python script (`tools/desk-scene/scene.py`, then `export.py`), with procedural Blender textures. Light (two ceiling panels, the desk lamp, a little daylight through the blinds) is baked with Cycles at 512 samples into one texture per group (`DESK` 4096 px, `ROOM` 2048 px, `PHONE` 1024 px), denoised with Blender's OIDN, tone-mapped (ACES fit), and exported as GLB with WebP textures. The phone screen (`SCREEN`) has no texture; the app lights it.

## Pandu in the Langkah 1 debrief (`public/pandu/*.webp`)
Official BPS mascot Pandu (D-03), from the owner's Canva export `references/brand/canva-karakter/portrait-DAHb5IQU0sI/`: `thinking.webp` from page-03, `stop.webp` from page-02, `pointing.webp` from page-05. Each is the same crop (600x760 px from x 240, y 20: head to below the vest) resized to 640 px high and saved as WebP with its transparency (sharp, 2026-11-29); the drawing itself is unaltered. Used in the app with the owner's approval of 2026-11-29 (the debrief shows the cartoon Pandu over a dimmed scene), which changes the "reference only" status of D-19 for these three files.

## Regency emblem (`public/brand/logo-solsel.png`)
Lambang Kabupaten Solok Selatan, PNG 292x320 (72,563 bytes), downloaded unaltered on 2026-11-28 from https://diskominfo.solselkab.go.id/images/logo-kabupaten.png. The Diskominfo Solok Selatan site uses this same emblem as its own OPD logo; no separate logo per OPD was found. Used as the OPD avatar on the Beranda leaderboard with the owner's approval (2026-11-28).
