# PASSO-8.2-PWA-HOME013-DOSSIERS-2026-12-01

- Baseline: `main` `21b17c798f7b80de47465bd649ec324ba3c67c92`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node equivalent)
- Scope: two decision dossiers; no code, manifest, token, test or decision-register changes
- Cargo pre-existing preserved: `apps/web/src-tauri/Cargo.toml`

## Dossier A — Contratto cromatico PWA

### Evidence and current values

`packages/ui/src/styles.css` defines Financial Precision primary light `#123B46`, background light `#F7FAFA`, primary dark `#8CB8BE`, dark surface `#0B1E24` and dark card `#122C33`. `apps/web/vite.config.ts` and `apps/web/index.html` currently publish legacy/platform values `theme_color #0E3EC7` and `background_color #F8F9FF`. The generated manifest/service worker and Tauri productName/title are BILRIVA; assets remain derived from the supplied brand board pending official vector master verification.

### Surface matrix

| Surface | Current/origin | Semantic role | Supported behavior | Proposal |
|---|---|---|---|---|
| Manifest `theme_color` | `#0E3EC7`, VitePWA | browser/PWA chrome hint | static per manifest | **PROPOSED — PENDING USER APPROVAL**: select one approved platform chrome value |
| Manifest `background_color` | `#F8F9FF`, VitePWA | install/startup background hint | static, not app theme | **PROPOSED — PENDING USER APPROVAL**: reconcile with approved startup role |
| HTML meta `theme-color` | `#0E3EC7`, index.html | initial browser chrome hint | applied before app mount | **PROPOSED — PENDING USER APPROVAL**: align with chosen manifest contract |
| App Light/Dark/System | preferences + `light-dark()` tokens | application surfaces | dynamic after preferences load | keep current Financial Precision tokens |
| Tauri title/window | `BILRIVA`, tauri.conf | native identity | static native config | keep; native runtime verification pending |

### Decision A package

Decision requested (design only): approve a single platform-chrome contract for manifest, meta tag and startup hints, while preserving dynamic Light/Dark/System app surfaces. Recommended implementation scope after approval: `apps/web/vite.config.ts` manifest fields and `apps/web/index.html` meta only; no token or asset changes. Both proposed values remain **PROPOSED — PENDING USER APPROVAL** until the user selects/approves the exact palette roles. Browser/PWA installed chrome and launcher remain runtime-dependent and cannot be guaranteed by static manifest values.

Acceptance later: generated manifest/meta equality, Light/Dark/System transition checks, offline shell, installed PWA observation, no shared-token regression, rollback by reverting the two files.

## Dossier B — Mapping tecnico HOME-013

### Sources and dimensions

- Application availability: `App.tsx` `ledgerState.status` (`loading|ready|error`), startup orchestrator phases; reliable for lifecycle.
- Ledger availability/integrity: `ledgerPromise`, `validateLedger`, `loadAppModels`, `financialLedgerStatus`; reliable only after coherent repository read.
- Financial value availability: `appModels.ts` `FinancialLedgerStatus = empty|non-empty|unknown` and Dashboard view model; values are not inferred when unknown.
- Connectivity: `packages/ui/src/OfflineBanner.tsx` uses browser `online/offline` events; reliable for browser connectivity hint, not service reachability or ledger integrity.
- Sync/conflict: `localHostSync.ts` statuses (`applied|duplicate|conflict`) are sync outcomes only; not ledger availability or Internet proof.
- Local Hub: deferred; no active Home source.

### State matrix (proposed mapping, not approval)

| State | Entry/source | Current UI | Proposed contract | Result |
|---|---|---|---|---|
| startup/loading | App bootstrap phases | startup screen | block financial presentation until ready/error | VERIFIED |
| ledger ready | coherent open + model load | Home | values may render | VERIFIED |
| open/read error | bootstrap failure category | recovery/error UI | never substitute zero/previous values | VERIFIED |
| ledger empty | coherent read, status `empty` | ready message + zero KPI | zero only for verified empty ledger | VERIFIED |
| period empty | verified ledger, no period rows | no-movement message | KPI zero/percent N/A per approved Home rule | VERIFIED |
| non-empty | coherent model read | populated Home | render verified values only | VERIFIED |
| unknown | model/load uncertainty | guarded status | show unavailable, not zero | PROPOSED — PENDING |
| partial/stale/conflict | no authoritative Home source | no approved mapping | preserve verified subset + explicit unavailable state only after decision | DECISION REQUIRED |
| offline + ledger ready | browser event + ready ledger | OfflineBanner + local use | consultable local data; no sync claim | VERIFIED/PENDING wording decision |
| offline + ledger unavailable | browser event + no ready ledger | startup/error | error/recovery takes precedence over offline hint | PROPOSED — PENDING |
| online return | browser event | banner removal behavior | remove hint only; do not imply reconciliation | PROPOSED — PENDING |
| sync conflict | localHostSync conflict | settings sync feedback | separate from financial availability | VERIFIED static |
| Local Hub | deferred | none | no Home state | NOT APPLICABLE |

### Priority and lifecycle proposal

Application/ledger error > loading > verified ledger availability > financial value state > connectivity hint > sync metadata. This ordering is a **PROPOSAL — PENDING USER APPROVAL**, not implemented. Browser connectivity events may add/remove an informational banner but cannot downgrade a verified ledger or resolve a read error. Cross-tab writes invalidate the Home model through the existing reload/update path; no new synchronization mechanism is proposed.

### Decision B package

Decision requested (mapping only): approve the five-dimension separation (application, ledger, financial values, connectivity, sync/conflicts), the conservative precedence above, and explicit `unknown/partial/stale/conflict` handling without zero substitution. Implementation of T033 remains separately unauthorized and would require owner/type boundary approval, focused tests and rollback plan.

## Persistence acceptance

The six browser persistence/offline proofs from Passi 8/8.1 are accepted only in their verified scope (isolated synthetic browser profiles). This acceptance does not include native SQLite, all devices/browsers, all concurrency scenarios or real archives.

## Passo 9 reserve register

Official browser environment; detailed performance/CLS; offline font runtime; PWA update cycle; real installability/launcher; native SQLite; vector master verification; residual accessibility; HOME-007; HOME-013/CP4; CP1–CP8; R1–R6; Spec Kit checklist. Each remains open pending its own evidence and authorization.

## Outcome

Passo 8.2: **PASS WITH RESERVATIONS**. Decisions A and B are proposals for explicit user approval; no implementation or automatic checkpoint closure occurred. Passo 9 not started.
