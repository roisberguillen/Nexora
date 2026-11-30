# Nexora Project State

This file records pointers and bounded facts only; it does not duplicate roadmap evidence.

- Active Codex task: see [`.codex/state/current-task.md`](../../.codex/state/current-task.md).
- Roadmap status: see [`.codex/state/roadmap-progress.md`](../../.codex/state/roadmap-progress.md).
- Test evidence: see [`.codex/state/test-evidence.md`](../../.codex/state/test-evidence.md).
- Repository ownership map: see [`.codex/state/repository-map.md`](../../.codex/state/repository-map.md).
- Context validator: `node scripts/context-sync.mjs`.
- Synchronization mode: repository-local, read-only validation; no automatic document mutation.
- Operational handoff: see [`.codex/handoff/LATEST.md`](../../.codex/handoff/LATEST.md). This is
  repository-backed direct access/on-request retrieval; continuous monitoring is not claimed.
- Latest BILRIVA V2 audit: `.codex/reviews/ui-ux/2026-11-30-bilriva-v2-technical-reconciliation.md`,
  PASS WITH RESERVATIONS; no application changes authorized in that step.

The current Git branch and SHA are execution metadata and must be read from GitHub Actions or
Git directly, not copied into this document.
