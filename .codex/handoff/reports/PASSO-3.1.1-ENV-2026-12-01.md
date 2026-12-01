# PASSO-3.1.1-ENV-2026-12-01

- Mandate: BILRIVA Home V2 — ripristino controllato dell’ambiente di test
- Operational step: Passo 3.1.1
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `aedd7129e685029fa363a456798c877f79045f32`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: `nexora-router`, `nexora-context-sync`, `nexora-testing`, `quality-gates`, `commit-and-push`

## Authorizations and protection

- Network access, pnpm 11.9.0 installation and the Playwright Chromium installer were explicitly authorized.
- No application code, tests, project configuration, package.json, lockfile, decisions or checkpoints changed.
- The pre-existing `apps/web/src-tauri/Cargo.toml` modification was preserved and excluded.

## Commands and results

| Check | Result |
| --- | --- |
| Router via pnpm | PASS — `localized_bug`, `STANDARD`, low data risk |
| Node.js | PASS — v24.15.0 |
| Corepack | PASS — v0.34.6 |
| pnpm restore | PASS — installed official pnpm 11.9.0 via Corepack |
| `pnpm --version` | PASS — 11.9.0 |
| `pnpm codex:route` | PASS |
| `node scripts/doctor.mjs` | PASS for Node/pnpm; browser storage remains browser-only |
| `node scripts/context-sync.mjs` | PASS |
| Playwright | PASS — 1.62.0 |
| Chromium installer | PASS — Chromium 1234 available under `%LOCALAPPDATA%\\ms-playwright` |
| Browser smoke | PASS — isolated launch and close; app and financial data not loaded |
| GitHub/npm connectivity | Available for the authorized restore; remote verification remains to be confirmed during publication |

No functional Home suite was run.

## Residual limitations

- OPFS and File System Access still require browser-level functional verification.
- axe is available through the project dependency graph but was not executed.
- No application data, real ledger, PWA flow or Home route was loaded.
- HOME-007 and HOME-013 remain pending verification/approval.
- Local Hub remains deferred.
- Passo 3.2 is not started.

## Outcome

`PASS WITH RESERVATIONS`: the required package manager, Playwright and Chromium are operational;
functional verification remains a separate authorized step.
