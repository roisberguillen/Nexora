# PASSO-5.1-DESIGN-RECONCILIATION-2026-12-01

- Mandate: BILRIVA Home V2 — riconciliazione e completamento Design System
- Operational step: Passo 5.1
- Date: 2026-12-01 (Europe/Rome)
- Baseline: `main`, expected HEAD `f52f69e11d630028b008e9cd3623a4eb1a4c2a78`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: router, context-sync, nexora-ui, design-system, UI/UX audit, testing, quality-gates, commit-and-push

## Explicit decisions

- Passo 4 accepted with reservations.
- Percentages approved for presentation rounding to two decimals, without artificial compensation.
- HOME-007 remains pending final approval.
- Passo 5 started.

The rounding decision is presentation-only and was not implemented. No decision register was changed.

## Baseline and protection

- Local and remote HEAD matched the expected baseline before this audit.
- `apps/web/src-tauri/Cargo.toml` remained untouched and unstaged.
- No code, CSS, token, test, font, asset, configuration or decision file changed.

## Priority A — color discrepancy

The current `.top-header` uses `background: var(--color-surface)` in `packages/ui/src/styles.css`.
The current semantic token is:

```css
--color-surface: light-dark(#f7fafa, #0b1e24);
```

The failed existing test expects `rgb(16, 24, 39)` (`#101827`). Browser runtime observed
`rgb(11, 30, 36)` (`#0b1e24`).

Provenance:

- Commit `679215d` (`style(bilriva): apply Financial Precision to Home V2`) introduced the current
  Financial Precision CSS palette and changed `packages/ui/src/styles.css` from the earlier blue
  surface family.
- The test expectation remains in `test/e2e/app-shell.spec.ts` and is a legacy literal; no matching
  current DS-TOK approval for `#101827` was found.
- DS-TOK-006 approves semantic Light/Dark roles resolved by CSS, not a specific legacy HEX.
- `.top-header` uses the correct semantic role; the discrepancy is classified as **obsolete test
  expectation / unresolved contract drift**, not as a CSS semantic mapping defect.

No test or CSS correction was made. Proposed resolution: approve the Financial Precision value as
the source of truth and update the legacy expectation in a separately authorized test change, or
explicitly decide that the token must revert. This report does not choose between them.

## DS-TOK-001–015 reconciliation

| ID | Source-approved value/scope | Static evidence | Runtime evidence | Status |
| --- | --- | --- | --- | --- |
| DS-TOK-001 | CSS source of truth | CSS variables own values | token tests pass | CONFORME with drift reservation |
| DS-TOK-002 | CSS-first | `styles.css`, `page.css` | token tests pass | CONFORME |
| DS-TOK-003 | domain/UI separation | view model/CSS boundaries | no defect observed | CONFORME |
| DS-TOK-004 | semantic naming | semantic roles present | no new names | CONFORME |
| DS-TOK-005 | component→semantic→primitive taxonomy | layers present | partial only | PARZIALMENTE CONFORME |
| DS-TOK-006 | shared Light/Dark roles | `light-dark()` tokens | dark test drift | PARZIALMENTE CONFORME |
| DS-TOK-007 | preference→system→fallback precedence | `preferences.ts` | preference tests pass | CONFORME |
| DS-TOK-008 | retain `nexoraTokens` compatibility | exports/aliases retained | token tests pass | CONFORME |
| DS-TOK-009 | hardcoded governance | legacy literals identified | no full scan | NON VERIFICATO |
| DS-TOK-010 | semantic component tokens | shared/component variables present | partial | PARZIALMENTE CONFORME |
| DS-TOK-011 | explicit token governance | register authoritative | no decision mutation | CONFORME DOCUMENTALE |
| DS-TOK-012 | versioning/deprecation | aliases retained | lifecycle not run | NON VERIFICATO |
| DS-TOK-013 | anti-drift controls | indexes/registers present | no complete drift scan | NON VERIFICATO |
| DS-TOK-014 | WCAG/focus validation | focus/theme rules present | specialist gate not run | NON VERIFICATO |
| DS-TOK-015 | preserve financial semantics | chart/financial roles separated | FinancialAmount tests pass | CONFORME with visual reservation |

## Typography and identity

- `main.tsx` imports Inter and JetBrains Mono variable fonts.
- FinancialAmount/shared styles preserve tabular numerals.
- Computed font-family and font loading/network timing were not certifiable because the isolated
  preview socket was unavailable to the diagnostic browser process.
- BILRIVA assets remain derived from the supplied raster board, variant C; vector master remains
  unavailable and R6 remains open.

## Visual matrix and shared compatibility

Requested Light/Dark/System screenshots for 390 and 1440 were **BLOCKED** by the runtime socket
restriction when a separate preview server was accessed. No screenshot is claimed or published.
The existing targeted theme test was run at Chromium 1024 and failed on the legacy color literal.
Shared surface compatibility was not broadly re-certified; no shared surface was modified.

## Corrections dossier (not implemented)

1. **DS-DRIFT-001 (medium):** reconcile `app-shell.spec.ts` dark header/search literals with the
   approved Financial Precision semantic tokens. Files: test only; requires explicit test-contract
   authorization and rerun of Chromium 1024/1440.
2. **DS-VIS-002 (medium):** acquire six diagnostic screenshots in a browser process that can reach
   the preview server. Files: handoff evidence only; requires environment support.
3. **DS-FONT-003 (low/medium):** verify computed fonts, font-display and loading shifts. Defer full
   reflow/zoom certification to Passo 6 and accessibility to Passo 7.

HOME-007 and HOME-013 remain pending. CP1–CP8 and R1–R6 remain open. Local Hub remains deferred.

## Outcome

`PASS WITH RESERVATIONS`: the semantic source and drift provenance are reconciled, token tests pass,
but the legacy dark-theme expectation fails and the requested screenshot/font runtime matrix is
blocked. Passo 6 is not started.
