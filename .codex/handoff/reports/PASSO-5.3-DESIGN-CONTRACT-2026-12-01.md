# PASSO-5.3-DESIGN-CONTRACT-2026-12-01

- Mandate: BILRIVA Home V2 — risoluzione contratto cromatico e completamento visuale
- Operational step: Passo 5.3
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `4b9b0c5475ae0e5269cf7ae1ec95f3919fdf4a74`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: router, context-sync, nexora-ui, design-system, UI/UX audit, testing, quality-gates, commit-and-push

## Explicit decisions

- `#0B1E24` confirmed as dark Financial Precision surface.
- `#122C33` confirmed as dark Financial Precision card surface.
- Both obsolete color expectations were authorized for correction, without CSS changes.
- Temporary Playwright diagnostics and Passo 5.3 were authorized.
- Percentage rounding remains presentation-only and unimplemented.

## Baseline and protection

- Local and remote HEAD matched before testing.
- `apps/web/src-tauri/Cargo.toml` remained untouched and unstaged.
- The two authorized test edits were applied temporarily, then reverted after a third unapproved
  stale expectation blocked validation. No test correction commit was created.
- No CSS, token, component, font, asset, dependency or configuration file changed.

## Color contract verification

Temporary authorized expectations:

- `.top-header`: `rgb(11, 30, 36)` (`#0B1E24`) — header assertion passed.
- `Ricerca globale` background: `rgb(18, 44, 51)` (`#122C33`) — background assertion passed.

The next existing assertion then failed:

- search border expected: `rgb(22, 72, 216)` (`#1648D8`)
- browser observed: `rgb(140, 184, 190)` (`#8CB8BE`), current dark primary semantic value

Chromium 1024 therefore did not pass the complete test. Chromium 1440 did not produce a definitive
summary in the grouped run and is not claimed as passed. Per mandate, no third expectation was
changed. The test file is restored exactly to the baseline.

## Runtime/visual diagnostics

- Playwright webServer works on isolated ports 4176/4177.
- No temporary permanent configuration was changed.
- Six screenshot contexts and computed-font evidence remain unavailable through the separate
  diagnostic channel; no simulated or unverifiable screenshots are claimed.
- Shared token tests and prior evidence remain valid; no shared surface was modified.

## DS-TOK and shared status

The DS-TOK-001–015 matrix from Passo 5.1 remains applicable. The newly observed border value is
another legacy literal/semantic contract drift, not evidence that CSS should be changed. `nexoraTokens`,
FinancialAmount, formatter, variant C assets and legacy identifiers remain untouched.

## Proposed follow-up (not implemented)

1. Authorize a separate test-contract update for the dark focus/border expectation to the approved
   semantic primary value, after confirming the role in the Design Token register.
2. Re-run Chromium 1024 and 1440 until all assertions are independently validated.
3. Use an in-runner diagnostic spec to acquire the six screenshots and computed-font evidence.

HOME-007 and HOME-013 remain pending. CP1–CP8 and R1–R6 remain open. Local Hub remains deferred.

## Outcome

`BLOCKED`: the two authorized corrections were insufficient because a third unapproved stale
expectation remains, and the complete visual evidence matrix is not available. No correction was
published. Passo 6 is not started.
