# PASSO-9.2.4 — HOME-013 CP1 Preparation

## Baseline and routing

Initial baseline: `main` at `c80b98d50f31d2c9a7d5ac7deee107e6c726579a`. Last application commit remains `59cc91dac07de188a56e6a4398c0b8b1d50eacad`; no application changes were made in this step. Pre-existing Cargo modification preserved and unstaged. Router: `localized_bug`, `STANDARD`, low data risk, Node equivalent. Skills: router, context-sync, UI/testing governance and commit-and-push.

## Activities A–G

Financial dependency inventory, minimum Home snapshot, coherence semantics, backend feasibility, candidate API, provenance, lifecycle, concurrency, consumer inventory, CP1 scope, future slices, performance method and rollback are documented in [`PASSO-9.2.4-HOME013-CP1-TECHNICAL-CONTRACT-2026-12-01.md`](PASSO-9.2.4-HOME013-CP1-TECHNICAL-CONTRACT-2026-12-01.md).

Classification: dependency inventory PASS WITH RESERVATIONS; snapshot perimeter PASS WITH RESERVATIONS; OPFS/IndexedDB/Tauri feasibility REQUIRES DESIGN CHANGE; API/provenance PARTIAL PROPOSAL; concurrency NOT VERIFIED RUNTIME; consumers PASS static inventory; retrocompatibility PASS proposal; CP1 PREPARATION ONLY; CP4 NOT APPROVED.

No code, repository, driver, adapter, App, Dashboard, shared component, formula or configuration was modified. No runtime tests were executed because this mandate is document-only. Existing adapter/application test evidence remains historical and is not reused as backend coherence proof.

## Decisions and next step

Required decisions are limited to CP1 scope/owner, backend implementation order, optional capability semantics, and later CP4 reassessment. T033, Dashboard integration, OfflineBanner and Passo 9.3 remain outside this mandate. Next step is independent review and explicit CP1 decision.

