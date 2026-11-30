---
name: nexora-context-sync
description: Reconcile Nexora project context, authoritative sources, state, decisions, skills and Git metadata without writing automatically or promoting proposals to approved decisions.
---

# Nexora Context Sync

Use this skill for documentation, specification, decision, roadmap, state or governance work.

1. Read `.codex/state/current-task.md`, `.codex/state/roadmap-progress.md`,
   `.codex/state/repository-map.md` and `docs/CURRENT_SOURCES.md` first.
2. Treat ADRs and explicitly approved decision registers as normative. Treat proposals,
   reservations and inferred requirements as non-approved until the user authorizes them.
3. Prefer links to authoritative documents over copied summaries. Keep `.codex/state` for
   task facts and `docs/` for durable product and architecture sources.
4. Index skills and sources; do not duplicate their full contents or silently delete obsolete
   material. Report stale references for explicit review.
5. Check consistency between documented scope, implementation evidence, branch and Git SHA.
   Never write a self-referential SHA into a document being committed.
6. Preserve financial invariants, offline-first behavior, backup/sync boundaries, legacy API
   compatibility and all approved Bilriva design decisions.
7. Keep reports read-only by default. Do not commit, push, edit decision registers, or alter
   application code unless the user explicitly authorizes those actions.
8. Never include credentials, tokens, personal financial data or private exports.

For explicitly authorized operational handoffs, write immutable reports under `.codex/handoff/reports/`
and update `.codex/handoff/LATEST.md`. Separate direct repository access and on-request retrieval
from continuous monitoring; do not claim monitoring unless an external mechanism is configured.

The repository validator is `node scripts/context-sync.mjs` and the read-only CI workflow is
`.github/workflows/nexora-context-sync.yml`.
