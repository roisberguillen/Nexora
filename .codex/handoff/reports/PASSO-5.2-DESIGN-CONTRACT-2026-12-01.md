# PASSO-5.2-DESIGN-CONTRACT-2026-12-01

- Mandate: BILRIVA Home V2 — correzione contratto cromatico e completamento visuale
- Operational step: Passo 5.2
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `4946f81c007d3861dd949e1da907bccafe2f2205`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: router, context-sync, nexora-ui, design-system, UI/UX audit, testing, quality-gates, commit-and-push

## Explicit decisions

- `#0B1E24` is confirmed as the dark Financial Precision surface.
- Only the obsolete test expectation for that surface was authorized for correction.
- Environmental resolution and Passo 5.2 were authorized.
- The earlier percentage rounding decision remains presentation-only and unimplemented.

## Baseline and protection

- Local and remote HEAD matched the expected baseline before this step.
- `apps/web/src-tauri/Cargo.toml` remained untouched and unstaged.
- No CSS, token, component, font, asset, dependency or configuration file changed.
- The authorized test edit was reverted after discovering an additional unauthorized stale expectation;
  no application/test correction was published.

## DS-DRIFT-001 verification

The authorized temporary change from `rgb(16, 24, 39)` to `rgb(11, 30, 36)` made the header assertion
pass on Chromium 1024. The same test then failed on the next legacy assertion:

- search expected: `rgb(24, 35, 56)` (`#182338`)
- browser observed: `rgb(18, 44, 51)` (`#122c33`), the current dark card/search semantic surface

This is a second obsolete literal. Per mandate it was not corrected. The test file is restored to
its baseline state and no correction commit was created.

The 1440 rerun did not produce a definitive summary after the same grouped invocation; it is not
claimed as passed.

## Environment and visual evidence

- Playwright webServer works when isolated ports 4174/4175 are used.
- The prior separate-process screenshot attempt was blocked by the runtime socket policy; no fake or
  unverifiable screenshots are claimed or committed.
- Light/Dark/System 390/1440 screenshot matrix: BLOCKED.
- Computed fonts, font loading, fallback and CLS: NOT TESTED due the same browser evidence limitation.
- Token/preferences/FinancialAmount tests from Passo 5 remain valid evidence; no new token code ran.

## DS-TOK and shared compatibility

The Passo 5.1 DS-TOK-001–015 reconciliation remains current. The confirmed dark roles are semantic
and CSS-owned. `nexoraTokens`, FinancialAmount, formatter and legacy identifiers were untouched.
Shared screen compatibility was not broadened and no redesign was performed.

## Required follow-up proposals (not implemented)

1. Authorize a separate test-contract update for the search background literal `#182338` to the
   approved semantic dark card value `#122c33`, after confirming its source in the Design Token
   register and current CSS.
2. Re-run Chromium 1024 and 1440 after that decision; do not weaken assertions.
3. Use a browser process with permitted local sockets to acquire the six requested screenshots and
   computed-font/CLS evidence.

HOME-007 and HOME-013 remain pending. CP1–CP8 and R1–R6 remain open. Local Hub remains deferred.

## Outcome

`BLOCKED`: the authorized correction cannot be validated without extending the correction to a
second unapproved stale expectation, and the requested visual/font matrix remains blocked by the
runtime evidence channel. No correction was published. Passo 6 is not started.
