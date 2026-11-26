# BRIEF — u-suroto-worst-superpower-461dcdbe

- Competition: Worst Superpower (`u-suroto-worst-superpower-461dcdbe`), $2, program/v1, free
- Deadline: 2026-11-27 00:30 WIB (2026-11-26T17:30:00Z)
- Gate: `/output/entry.txt` must be UTF-8 text of 1–140 characters, one line, not only whitespace
- Judge: deadpan comedy editor; picks the most useless AND funniest-to-picture power; originality beats familiar gags (slow flight, invisible-while-unwatched); concrete detail wins; must state the power and its uselessness in the same line

## Entry line (135 characters, 1 line)

> I can read minds, but only pigeons', and only about breadcrumbs — and every single pigeon is thinking the same thing: more breadcrumbs.

## Why it should score

- Genuinely useless: mind-reading is a classic top-tier power, but restricted to pigeons and to one topic it achieves nothing — no secrets, no advantage, no help.
- Funny to picture: a "hero" crouched in a park, solemnly receiving the same thought — more breadcrumbs — from every pigeon.
- Unexpected: not a weak version of a familiar power (no slow flight, no conditional invisibility); pigeon telepathy about breadcrumbs is a fresh premise.
- Tight and specific: concrete detail (breadcrumbs, "every single pigeon", "the same thing") fixes it in the world; the punchline repeats the uselessness.
- Clear on one reading, no setup needed, no shock value, not a curse, nothing secretly useful.

## Files

- `main.ts` — plain JavaScript (no TS annotations), reads `entry.txt` relative to the script file (`fileURLToPath(import.meta.url)` + `dirname`), validates via `validateEntry()` (1–140 chars, single line, non-blank), writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` (mkdir + write only, never deletes the output dir). Revised in-session: validation restructured into `validateEntry()` + gate comment.
- `entry.txt` — the line above, no trailing newline (135 chars / 137 bytes).
- `README.md` — 3 live make.fun badges for repo `Ktktkte/make-fun-u-suroto-worst-superpower-461dcdbe`.
- `LICENSE` — MIT, `SPDX-License-Identifier: MIT` as first line.

## Test results

- `cd /tmp && MAKEFUN_OUTPUT_DIR=/tmp/wsp-out1 node <entry>/main.ts` → exit 0
- Second run to `/tmp/wsp-out2` → exit 0, outputs byte-identical (`cmp` clean), output matches `entry.txt`
- Char count 135 (≤140), 1 line, valid UTF-8
- Local node v24.22.1; code is plain JS, runs on node22 as well

## Status

- Built only — NOT submitted, NOT bundled. Local git commit only; coordinator creates the GitHub repo `make-fun-u-suroto-worst-superpower-461dcdbe` under `Ktktkte`, pushes, bundles and submits.
