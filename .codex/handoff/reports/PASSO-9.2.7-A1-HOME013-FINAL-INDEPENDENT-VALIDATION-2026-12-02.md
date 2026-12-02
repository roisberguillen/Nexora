# PASSO 9.2.7-A1 — Final Independent Validation

## Baseline

- Candidate branch: `codex/home013-a1-contract-hardening`
- Candidate SHA: `a9644902afa9b555432fce33bd7f6dc003d52c50`
- Main SHA: `5cf7c6e0452d40dd571150578dc748cff65a6e16`
- Reference run: `46980280955`
- Cargo change preserved and excluded.

## Manifest reconciliation

The local candidate checkout and its committed `PROJECT_MANIFEST.json` resolve to the same Git blob (`50471479f114af460289c0e0ea7812e06ebe3555`). The generator reports the manifest current. The earlier apparent byte/hash discrepancy was caused by PowerShell text materialization adding a newline/encoding transformation, not by a repository divergence. No generated dependency file or lockfile difference was found.

## Workflow correction

`.github/workflows/home013-a1-diagnostics.yml` now compares main against the final candidate SHA, instead of the historical checkpoint, and includes an independent `frozen-offline` job. That job seeds the official pnpm store, removes installed modules, then runs `corepack pnpm install --frozen-lockfile --offline --ignore-scripts` and records the lockfile hash. The official CI workflow was not modified.

## Local evidence

| Gate | Result |
|---|---|
| ESLint | PASS — 0 errors, 0 warnings |
| Prettier | PASS — repository-wide check |
| Manifest write/check | PASS |
| Ledger contract typecheck/build | PASS |
| Ledger/Home targeted tests | PASS — 22 tests |
| Context sync / orchestrator validation | PASS |
| `git diff --check` | PASS |
| GitHub run/artifacts | PENDING — network/DNS unavailable in this runtime |

## Dashboard visual and HOME-013

No snapshots were updated. The workflow retains Playwright diagnostics and artifacts for the candidate; visual comparison remains pending independent CI execution. HOME-013 contract sources were not changed and remain preserved.

## Outcome

`PASS WITH RESERVATIONS` — candidate is prepared for independent CI acceptance, but A1 is not declared finally accepted until run `46980280955` (or its replacement) verifies the final candidate, frozen/offline gate, manifest comparison and visual artifacts. Main remains untouched and Passo 9.2.7-B is not authorized.
