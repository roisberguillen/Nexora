# PASSO-5.4-DESIGN-CONSOLIDATION-2026-12-01

- Mandate: BILRIVA Home V2 — consolidamento contratto cromatico
- Operational step: Passo 5.4
- Date: 2026-12-01 (Europe/Rome)
- Initial baseline: `main`, `bc4b326e2d95eb9a4d185e3ca6081690fb27bf2d`
- Activity A correction baseline: `a7898841c370700239abacf6766680eda57a255b`
- Routing: `localized_bug`, profile `STANDARD`, data risk `low`
- Skills: router, context-sync, nexora-ui, design-system, UI/UX audit, testing, quality-gates, commit-and-push

## Explicit decisions

- `#0B1E24` confirmed as dark surface.
- `#122C33` confirmed as dark card surface.
- `#8CB8BE` confirmed as dark primary.
- Three test expectations were authorized for correction; CSS was not changed.
- Temporary Playwright diagnostics were authorized.
- Percentage rounding remains presentation-only and unimplemented.

## Activity A — color contract

Changed only the three approved assertions in `test/e2e/app-shell.spec.ts`; the focus assertion was
preserved unchanged. Independent sessions:

| Project | Port | Result | Assertions |
| --- | ---: | --- | --- |
| chromium-1024 | 4178 | PASS — 1 passed, exit 0 | header, card, primary border, focus |
| chromium-1440 | 4179 | PASS — 1 passed, exit 0 | header, card, primary border, focus |

The test diff contains exactly the three authorized value changes. Activity A was published before
Activity B in commit `a7898841c370700239abacf6766680eda57a255b`.

## Activity B — visual and typography diagnostics

Temporary diagnostic spec ran through the official Playwright runner, using the configured webServer,
isolated ports 4180/4181, synthetic/demo state and isolated browser storage. It was removed after use.

| Context | Result | Evidence |
| --- | --- | --- |
| 390 Light | PASS | `screenshots/pass5.4/light-chromium-390.png` and `.json` |
| 390 Dark | PASS | `screenshots/pass5.4/dark-chromium-390.png` and `.json` |
| 390 System/light | PASS | `screenshots/pass5.4/system-light-chromium-390.png` and `.json` |
| 390 System/dark | PASS | `screenshots/pass5.4/system-dark-chromium-390.png` and `.json` |
| 1440 Light | PASS | `screenshots/pass5.4/light-chromium-1440.png` and `.json` |
| 1440 Dark | PASS | `screenshots/pass5.4/dark-chromium-1440.png` and `.json` |
| 1440 System/light | PASS | `screenshots/pass5.4/system-light-chromium-1440.png` and `.json` |
| 1440 System/dark | PASS | `screenshots/pass5.4/system-dark-chromium-1440.png` and `.json` |

Computed evidence: Light header `rgb(247,250,250)`, Dark header `rgb(11,30,36)`, Inter Variable
for body, JetBrains Mono Variable for amounts, `tabular-nums`, fonts status `loaded`; 390 amount
line-height 34px and 1440 44px. System preference resolved correctly in both schemes.

The screenshots show the Home route with synthetic/empty state. They are diagnostic evidence, not
responsive certification and not a rebranding/master-vector approval.

## DS-TOK-001–015 and shared compatibility

The individual matrix from Passo 5.1 remains valid; new runtime evidence strengthens DS-TOK-001,
006, 007, 008, 014 and 015. No new token or alias was introduced. `nexoraTokens`, FinancialAmount,
formatter, legacy identifiers and variant C assets remain unchanged. Shared surfaces were not
redesigned; only shared token/theme compatibility was observed through the shell and FinancialAmount.
Specialist accessibility remains Passo 7; PWA/native identity remains Passo 8.

## Residual reservations

- HOME-007 and HOME-013 remain pending approval.
- CP1–CP8, R1–R6 and checklist reservations remain open.
- Variant C master vector remains unavailable.
- Full six-viewport responsive certification, specialist accessibility and PWA/native checks remain future work.
- No percentage formula change was implemented.

## Outcome

Activity A: **PASS**. Activity B: **PASS WITH RESERVATIONS**. Overall Passo 5.4:
**PASS WITH RESERVATIONS**. Passo 6 is not started.
