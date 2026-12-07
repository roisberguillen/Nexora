# Current task

- Task: Optional closure complete — O1/O2/O3
- Roadmap phase: BILRIVA Home V2 / HOME-013
- Status: `OPTIONAL_CLOSURE_COMPLETE_WITH_SOURCE` — O1/O2 verified and official variant C SVG added.
- Evidence: `apps/web/public/brand/BILRIVA-variante-C-tipografia-corretta.svg`.
- Next task: none for the optional closure roadmap.

- Latest UI change: mobile bottom navigation now routes the fourth item to `#journal` and labels it `Diario`; the full menu remains available from the mobile header.
- Validation: `node_modules/.bin/tsc -p packages/ui/tsconfig.json --noEmit` and `git diff --check` passed.
