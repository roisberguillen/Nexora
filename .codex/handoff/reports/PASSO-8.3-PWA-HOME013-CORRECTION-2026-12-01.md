# PASSO-8.3-PWA-HOME013-CORRECTION-2026-12-01

- Baseline: `main` `62b40558e198a02906eb554f1496146b16401ef1`
- Activity A commit: `8022df1` (pushed)
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node equivalent)
- Cargo pre-existing preserved and never staged: `apps/web/src-tauri/Cargo.toml`

## Activity A — PWA color correction

Exactly three authorized replacements were applied:

| Field | Before | After |
|---|---|---|
| VitePWA `background_color` | `#f8f9ff` | `#f7fafa` |
| VitePWA `theme_color` | `#0e3ec7` | `#123b46` |
| HTML meta `theme-color` | `#0e3ec7` | `#123b46` |

Application diff contained only `apps/web/vite.config.ts` and `apps/web/index.html`. The mandatory UI/UX review was included because the repository hook requires it; no other application file was changed.

Production build: **PASS**. Generated manifest contains BILRIVA name/short_name, `background_color #f7fafa`, `theme_color #123b46`, unchanged start_url/scope/display/icons. Generated HTML meta contains `#123b46`; service worker generated with 52 precached entries.

Regression command (Chrome system, Playwright 1.62.0, isolated 1440 profile):

`playwright test --config=playwright.pass83.config.ts test/e2e/app-shell.spec.ts test/e2e/pwa-persistence.spec.ts`

Result: **5 passed, 0 failed, exit 0, 10.4 s**. Covered shell, theme assertion, offline shell, OPFS/SQLite-WASM seed and IndexedDB offline persistence. Managed Chromium/pnpm remain unavailable; installed-PWA chrome/launcher not observed.

HOME-PWA-001 and HOME-BRAND-001 are statically corrected and verified; runtime installed-app acceptance remains pending.

## Activity B — HOME-013 documentation completion

The five independent dimensions are formalized: application availability, ledger availability/integrity, financial-value availability, browser connectivity, and synchronization/conflicts. `FinancialLedgerStatus` remains `empty | non-empty | unknown`; partial/stale/conflict are not silently added to the domain type. Proposed owner/type boundaries, invalidation, precedence, partial-value rules, offline indicator contract, lifecycle transitions and future tests are documented as proposals, not implemented.

Offline indicator principle: browser `online/offline` signal plus verified ledger availability may show `Offline · Dati locali`; it never proves Internet reachability, ledger integrity, or synchronization. No T033 implementation was made.

HOME-013/CP4 remain pending explicit technical approval.

## Residual Passo 9 register

Managed browser environment; detailed performance/CLS; offline font runtime; update cycle; installed PWA/launcher; native SQLite; vector master verification; residual accessibility; HOME-007; HOME-013/CP4; CP1–CP8; R1–R6; Spec Kit checklist.

## Outcome

- Activity A: **PASS WITH RESERVATIONS** (static correction and regression green; installed runtime pending).
- Activity B: **PASS WITH RESERVATIONS** (mapping complete as proposal; T033 not implemented).
- Passo 8.3: **PASS WITH RESERVATIONS**. Passo 9 not started.
