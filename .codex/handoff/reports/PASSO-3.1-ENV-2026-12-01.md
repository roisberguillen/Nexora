# PASSO-3.1-ENV-2026-12-01

- Mandate: BILRIVA Home V2 — validazione ambiente di test
- Operational step: Passo 3.1
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `1d6f57f351ea339213ad172f46d9b33a9538f50e`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: `nexora-router`, `nexora-context-sync`, `nexora-testing`, `quality-gates`, `commit-and-push`

## Baseline and immutability

- Local branch and HEAD match the expected baseline.
- The pre-existing `apps/web/src-tauri/Cargo.toml` modification remains untouched and unstaged.
- No application, test, configuration, decision or checkpoint files were changed.
- Remote HEAD could not be reconfirmed because GitHub DNS was unavailable.

## Environment diagnosis

| Check | Result |
| --- | --- |
| Node.js | PASS — v24.15.0, repository requires >=24.14 <25 |
| Corepack | PASS — v0.34.6, but package-manager download blocked |
| pnpm 11.9.0 | BLOCKED — Corepack attempted registry.npmjs.org and failed with ENOTFOUND |
| Vitest | AVAILABLE locally via node_modules, not executed |
| Playwright package | AVAILABLE locally, v1.62.0 |
| Chromium browser | NOT AVAILABLE in isolated runtime; `playwright install --list` failed on missing ms-playwright links |
| axe tooling | Package dependency is present in pnpm store; no runtime accessibility test executed |
| context-sync validator | PASS — required sources and indexed links verified |
| doctor | Node PASS; pnpm unavailable; browser OPFS/File System Access requires browser verification |
| GitHub/npm network | BLOCKED by DNS in this runtime |

The official recovery path is to restore network access for Corepack, then run the repository-pinned
package manager (`corepack install`/`pnpm` according to the local Corepack policy). No installation,
DNS change, package or lockfile change was performed in this step.

## Passo 3.2 verification matrix

| Verification | Requirement/task | Test file or command | Expected | Dependency |
| --- | --- | --- | --- | --- |
| KPI values/order | FR-001–004; T011–T017 | `buildDashboardViewModel.test.ts`, `Dashboard.test.tsx`, C4 income/expense | KPI order and Q02 values preserved | pnpm/Vitest |
| Six secondary modules | FR-017; T012/T015/T016 | `Dashboard.test.tsx`, `dashboard.spec.ts` | all modules present and readable | pnpm/Playwright |
| Period selector | FR-006; T018/T021–T030/T034 | period tests, `dashboard.spec.ts` | applied/temporary states, bounds, keyboard | pnpm/Vitest/Chromium |
| Bars/Pie equivalence | FR-005/007; T019/T023/T031/T032/T035 | chart/view-model tests, `dashboard.spec.ts` | same dataset, Top 3 + Altre, table parity | pnpm/Vitest/Chromium |
| Navigation | FR-008/016; T038–T043 | `app-shell.spec.ts`, transactions regression | routes and labels preserved | pnpm/Playwright |
| Menu page | FR-008/009; T041/T042 | `app-shell.spec.ts` | Menu and `+` contracts preserved | pnpm/Playwright |
| Quick action `+` | FR-009; T041–T043 | `transactions.spec.ts`, app-shell tests | direct fullscreen movement entry | pnpm/Playwright |
| Empty states | FR-004/013; T020/T033/T036 | Dashboard/App model tests | empty ledger distinct from unavailable data | pnpm/Vitest |
| Loading/error | FR-013; T020/T033/T036 | startup and dashboard tests | loading/error remain distinct | pnpm/Vitest |

These are planned checks only. No functional suite was started in Passo 3.1.

## Blocks and authorizations

- Restore registry/GitHub connectivity or provide an approved offline pnpm 11.9.0 runtime.
- Make the matching Chromium browser available in the isolated Playwright environment.
- Authorize Passo 3.2 separately.
- HOME-007 and HOME-013 remain pending and are not approved by this report.
- Local Hub remains deferred.

## Outcome

`BLOCKED` for functional validation because the pinned package manager and browser runtime are not
available. The repository and application baseline remain unchanged. Passo 3.2 was not started.
