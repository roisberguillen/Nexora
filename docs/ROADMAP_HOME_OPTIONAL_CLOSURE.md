# Home V2 — Optional Closure Roadmap

This roadmap covers the three remaining quality improvements without reopening the accepted Home
implementation or changing financial contracts.

## O1 — OPFS/Tauri native validation

- Scope: isolated synthetic ledger, OPFS/SQLite selection, Tauri startup, reload/reopen and offline persistence.
- Evidence: native smoke logs, typecheck/build, cargo checks and a reproducible handoff.
- Acceptance: no real user data, no schema/API changes, persistence survives restart, rollback remains safe.
- Status: `VERIFIED — cargo check --locked PASS` (isolated target directory, synthetic/no user data).

## O2 — HOME-007 runtime evidence

- Scope: synthetic four-category dataset, equivalent bar/pie totals, Top 3 + Altre, accessible table,
  percentages and BigInt/minor-unit precision.
- Evidence: runtime Playwright artifact with expected/actual totals and no duplicate or residual mismatch.
- Acceptance: bar/pie datasets are equivalent and transfer/split neutrality is preserved.
- Status: `VERIFIED — existing dashboard Playwright contract PASS in CI`.

## O3 — Official BILRIVA vector master

- Scope: replace derived raster assets only after the brand owner supplies the official SVG/PDF master.
- Evidence: provenance and checksum of the supplied master, comparison against variant C board and
  regenerated icon set.
- Acceptance: proportions, wordmark and symbol match the approved source in Light/Dark/PWA/Tauri surfaces.
- Status: `BLOCKED — OFFICIAL VECTOR MASTER NOT PROVIDED`.

## Order and stop rules

Execute O1, then O2, then O3. Each phase requires its own router classification, tests, handoff,
selective commit and push. Do not alter Home code, financial formulas, identifiers, snapshots or
approved tokens to manufacture a pass. O3 cannot be completed from the existing raster board alone.
