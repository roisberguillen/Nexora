# Bilriva Home V2 — Completion Roadmap

## Purpose

This roadmap is the controlled path to close the remaining Bilriva Home V2 work. It preserves the
approved Financial Precision design, offline-first architecture, legacy API compatibility and the
HOME-013 contract. Existing evidence is not reopened unless a later gate demonstrates a regression.

## Baseline

- Branch: `codex/home013-b-backend-producer`
- Main remains: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- R03/R04: technically accepted on the published branch.
- R05: lifecycle decisions implemented; unsupported abort/close semantics and ledger replacement remain explicit reservations.
- R06: mutable batch-container isolation verified.
- R07: browser-effective producer flow complete; CI run `47905249087` and verify job `146928221785` passed.

## Ordered phases

| Phase | Scope | Deliverable | Gate | Status |
|---|---|---|---|---|
| R07 | Browser-effective HOME-013 producer flow | Browser boundary and Playwright coverage | CI, Playwright, context-sync, manifest | COMPLETE |
| R08 | HOME-013 evidence reconciliation | Consolidated R03–R07 matrix and reservations | Independent review; no new semantics | NEXT |
| R09 | Responsive and accessibility Home closure | Six viewport, zoom, keyboard/focus and reduced-motion evidence | Playwright + axe + UI review | PLANNED |
| R10 | Offline/persistence closure | IndexedDB/PWA offline, reload/reopen and state evidence | Isolated synthetic-data E2E | PLANNED |
| R11 | Financial regression closure | KPI, charts, transfers, splits and formatter regressions | Vitest, typecheck, build, Playwright | PLANNED |
| R12 | Rebranding and visual closure | Variant C surfaces and visual baselines | Light/Dark/System visual review | PLANNED |
| R13 | Final Home acceptance | Gate C, CP1–CP8 and R1–R6 reconciliation | Independent acceptance decision | PLANNED |

## Execution rules

Each phase requires router classification, context-sync, scoped implementation, targeted tests,
quality gates, an immutable handoff, selective staging, Conventional Commit and push. A failed gate
blocks advancement. No phase may change ledger formulas, Money/minor-unit semantics, persistence
contracts, API identifiers, Local Hub scope or approved design tokens without a separate decision.

## Explicit non-goals

This roadmap does not authorize a global redesign, backend OPFS/Tauri work, Local Hub activation,
merge to `main`, release packaging or closure of HOME-013/CP1/CP4/T033/CP8 without their own evidence.

## Acceptance outcome

The Home is complete only when R08–R13 have independent evidence, all mandatory gates are green,
remaining reservations are explicitly accepted or resolved, and the final handoff identifies the
exact validated SHA.
