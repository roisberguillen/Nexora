# PASSO-9.1.2 — HOME-013 Contract Rectification

## Baseline and routing

Baseline verified: `main` at `0bc8c44b473b8acefbfb9b9bae9093282c151f21`. Pre-existing `apps/web/src-tauri/Cargo.toml` preserved and not staged. Router: `localized_bug`, `STANDARD`, low data risk, Node equivalent. Skills: `nexora-router`, `nexora-context-sync`, `nexora-docs`, `commit-and-push`.

## Approved decisions

HOME-007 accepted with runtime reservation; residual edge/browser coverage transferred to 9.3. Five dimensions simultaneous. Offline indicator only for offline + verified ledger (including verified empty). HOME-013 reliability contract corrected with complete types and no stale substitution. Home-only scope. 9.1.2 is documentation-only. T033 remains unauthorized.

## Consolidated deliverable

[`PASSO-9.1.2-HOME013-TECHNICAL-CONTRACT-2026-12-01.md`](PASSO-9.1.2-HOME013-TECHNICAL-CONTRACT-2026-12-01.md) supersedes 9.1.1 as the technical proposal while preserving it historically. It contains the five simultaneous dimensions, discriminated ledger availability, individual KPI/category trust, stable category association, lifecycle guards, 14 transitions, 8 combinations, implementation plan and 18 future acceptance cases.

## Quality gate

| Check | Result |
|---|---|
| Complete types and defined references | PASS (documental) |
| Five simultaneous dimensions | PASS |
| Ledger guards coherent | PASS |
| Individual KPI percentages | PASS |
| Category amount/percentage association | PASS |
| Offline rule consistent | PASS |
| No previous-value substitution | PASS |
| Conservative partial/unknown | PASS |
| Home-only/shared boundary | PASS WITH RESERVATION |
| Matrices preserved | PASS |
| CP4/T033 sequence | PASS |

No new runtime tests were executed. No application/shared source was modified. The shared-banner boundary remains blocked from implementation without separate authorization.

## Residual decisions and next step

Approve/reject T024 mapping, approve/reject CP4, separately authorize T033, and decide any shared OfflineBanner scope. Next proposed intervention is independent review; Passo 9.2 is not started. CP3 remains open despite HOME-007 acceptance with runtime reservation.

