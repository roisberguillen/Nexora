# Roadmap R07 — HOME-013 browser-effective producer flow

## Routing and baseline

- Router: `STANDARD`, localized bug profile.
- Branch: `codex/home013-b-backend-producer`
- HEAD: `81e09850c5ba070094a379ea7ba24ee52ab02704`
- Main: `5eebe5e6ecf17d6c096864e20ce7e2af450fc30a`
- Cargo preserved and excluded.

## Finding

The transactional producer and adapters are package-level backend services. No application/browser
surface imports or exposes `NeutralTransactionalReadPort`, and no existing Playwright fixture can
invoke it through the running Home without adding a new application integration. Creating a browser
test that only checks unrelated Home rendering would not prove R07.

## Decision

`R07 BLOCKED — NEW APPLICATION INTEGRATION REQUIRED`.

Required future decision: define an approved application boundary/fixture that exposes the producer
to a browser test without changing financial semantics or public contracts. Until then, no Playwright
producer evidence can be claimed. R03–R06 evidence remains preserved; no productive changes were
made in this step.
