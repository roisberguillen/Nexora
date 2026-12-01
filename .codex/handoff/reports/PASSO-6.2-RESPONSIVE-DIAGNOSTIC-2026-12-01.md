# PASSO-6.2-RESPONSIVE-DIAGNOSTIC-2026-12-01

- Baseline: `main` `a66d91c40b03973a6ba83851b9ec25ee12bc40cc`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node router equivalent)
- Scope: diagnostic/handoff only; no application or permanent test changes
- Cargo pre-existing preserved: `apps/web/src-tauri/Cargo.toml`

## A — Ambiente

pnpm 11.9.0 remains unavailable because the npm registry DNS request fails (`ENOTFOUND`). Playwright 1.62.0 is installed but its managed Chromium executable is absent. Chrome system executable `C:/Program Files/Google/Chrome/Application/chrome.exe` was used as an explicitly permitted alternative. Build correspondence was checked against current sources; no dependency/configuration changes were made. Official-runner certification remains blocked.

## B — Fixture

The official sequence from `dashboard.spec.ts` passed on all three mobile projects: fixed clock `2026-07-16`, Home route, demo dataset action, success status, and visible chart table. Table text confirmed July 2026, three synthetic categories, EUR amounts and percentages. Result: **PASS**.

## C — HOME-RSP-001

Chrome diagnostic covered 320×800, 375×812 and 390×844 in Light/Dark, with screenshots before/after attempted local scroll under `screenshots/pass6.2/`.

| Viewport | Table width | Chart client/scroll | Max local scroll | Result |
|---|---:|---:|---:|---|
| 320 | 238 px | 286/286 | 0 | PASS — no overflow/clipping |
| 375 | measured in JSON | equal | 0 | PASS |
| 390 | 308 px | 356/356 | 0 | PASS — no overflow/clipping |

All headers, category labels, EUR amounts and percentages fit inside the table. `scrollLeft` remained 0 because no scrolling was needed; this is not a hidden scroll failure. `.home-expense-chart { overflow-x:auto }` is an intentional safe container. HOME-RSP-001 is **NOT CONFIRMED / FALSE POSITIVE GEOMETRIC READING**, not P1.

## D — Zoom and large text

Effective browser zoom 200% and large-text OS/UA settings: **NOT TESTED**. Existing viewport evidence is not equivalent and remains a reservation.

## E — Popover resize

Popover while resizing across mobile/tablet/desktop: **NOT TESTED** in this run; no new evidence claimed.

## F — System theme

Existing Passo 5.4 Light/Dark/System evidence remains valid. The `resolvedScheme` field is diagnostic state from `emulateMedia`, not proof of persisted application preference; no theme change was made. Result: **PASS WITH RESERVATIONS**.

## G — Typography and CLS

Inter Variable, JetBrains Mono Variable, tabular numerals and loaded fonts remain supported by Passo 5.4 evidence. Pre-navigation CLS instrumentation was not repeated: **NOT TESTED** for CLS threshold, no threshold invented.

## H — Responsive residue

Six-module presence, chart Bar/Pie semantics, navigation and control reachability remain covered by prior dashboard tests/evidence; no new permanent tests were changed. Official Playwright certification is still blocked by managed Chromium absence.

## Outcome

- A Environment: **BLOCKED** (official runner).
- B Fixture: **PASS**.
- C HOME-RSP-001: **PASS — not reproduced; previous P1 proposal withdrawn**.
- D Zoom/text: **NOT TESTED**.
- E Popover resize: **NOT TESTED**.
- F System theme: **PASS WITH RESERVATIONS**.
- G Typography/CLS: **PASS WITH RESERVATIONS** (CLS pending).
- H Residue: **PASS WITH RESERVATIONS**.

Overall Passo 6.2: **PASS WITH RESERVATIONS**. HOME-007/HOME-013, CP1–CP8, R1–R6 and Passo 7 remain open/not approved.
