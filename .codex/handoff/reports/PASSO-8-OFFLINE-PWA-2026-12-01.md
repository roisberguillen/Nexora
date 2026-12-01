# PASSO-8-OFFLINE-PWA-2026-12-01

- Baseline: `main` `2674380153658b7ddf03c0524ac32f5891113b16`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node equivalent)
- Scope: diagnostic audit only; no application, storage, dependency or configuration changes
- Cargo pre-existing preserved: `apps/web/src-tauri/Cargo.toml`

## A — Offline-first architecture

Static trace: browser startup discovers OPFS/IndexedDB and selects one backend; Tauri selects native SQLite. `loadAppModels` builds the Home view model after ledger validation. Service-worker cache is separate from ledger persistence. Local Hub remains deferred/disabled. Result: **PASS (static)**.

## B — Persistence/integrity

Chrome 1440 isolated synthetic sessions, existing tests:

| Command/suite | Result |
|---|---|
| `pwa-persistence.spec.ts` | 2 passed |
| `indexeddb-persistence.spec.ts` | 1 passed |
| `opfs-persistence.spec.ts` | 1 passed |
| `app-shell.spec.ts` offline case | 1 passed |

Total: **5 passed, 0 failed**, exit 0. OPFS, IndexedDB, reload/reopen and offline shell persisted synthetic data. No real archives were touched. Cross-tab and native SQLite remain covered by prior evidence/static contracts, not re-executed here.

## C — HOME-013 mapping

| State | Source | Current UI | Result |
|---|---|---|---|
| loading | `StartupOrchestrator` phases | startup loading screen | VERIFIED |
| ledger ready | `ledgerPromise` + `App` | Home models | VERIFIED |
| open/read error | `StartupModelLoadError`/failure category | recovery/error screen | VERIFIED static |
| empty ledger | Home model totals | “ledger pronto” and zero values | VERIFIED |
| period without movements | `ExpenseChart` model | “Nessun movimento…” | VERIFIED |
| offline with ledger | browser offline + local backend | consultable local shell/data | VERIFIED by 1 test |
| return online | browser context only | network restored; no automatic sync claim | PENDING |
| partial/unknown/stale/conflict | no authoritative Home source | no approved mapping | TECHNICAL MAPPING — PENDING |
| Local Hub | deferred architecture | not active | NOT APPLICABLE |

HOME-013 remains pending user approval.

## D — Performance

Production build completed successfully (52 precached entries, 3.44 MiB precache). Vite warns of large chunks (`index` ~713 kB, PDF ~458 kB, WASM ~865 kB); no unapproved threshold is applied. Cold/warm medians, CLS and long-task budget were not measured: **NOT TESTED**, reserved for Passo 9.

## E — PWA/service worker/cache

Generated manifest: BILRIVA name/short name, standalone, `/` scope/start_url, declared 192/512 icons. `sw.js` precaches index, manifest, shell assets, fonts, brand assets, WASM/workers and uses navigate fallback to `index.html`; registration is prompt-based. Offline reload test passed. First-install offline, update cycle and real installability/launcher observation: **NOT TESTED**.

## F — Rebranding

Static inventory confirms BILRIVA manifest/productName/title and derived brand assets (`horizontal.png`, `compact.png`, `symbol.png`, positive/negative icons). Assets remain `derived from provided brand board — pending official vector master verification`. Legacy Nexora references are technical backup/storage labels or OAuth bridge text; no identifiers were renamed.

## G — Tauri/launcher

`tauri.conf.json` productName/title are BILRIVA; icon paths are configured. Native SQLite selection is static only. No package/signing/install/launcher observation was performed: **NOT TESTED**. Cargo file was not modified.

## H — Compatibility/regression

TypeScript/Vite build and the five scoped PWA/persistence/offline tests passed. Money/BigInt, storage keys, `.nexora` backup format, API and legacy identifiers were not changed. Google Drive, Local Hub and real archives were not accessed.

## Outcome

| Activity | Result |
|---|---|
| A Offline-first | PASS (static) |
| B Persistence | PASS (5/5) |
| C HOME-013 | TECHNICAL MAPPING — PENDING |
| D Performance | NOT TESTED |
| E PWA/cache | PASS WITH RESERVATIONS |
| F Rebranding | PASS (static) |
| G Tauri/launcher | NOT TESTED |
| H Compatibility | PASS WITH RESERVATIONS |

Overall Passo 8: **PASS WITH RESERVATIONS**. Passo 9 not started; HOME-007/HOME-013, CP1–CP8 and R1–R6 remain open.
