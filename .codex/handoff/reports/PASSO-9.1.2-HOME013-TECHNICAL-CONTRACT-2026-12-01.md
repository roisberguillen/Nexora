# PASSO-9.1.2 — HOME-013 Technical Contract (consolidated)

Status: **DOCUMENTALMENTE CONSOLIDATED — NOT IMPLEMENTED**. Home-only proposal; T033, CP4 and T024 remain subject to explicit approval. The previous 9.1.1 dossier remains historical.

## Approved decisions and normative rules

HOME-007 is accepted with runtime reservation and residual edge/browser coverage transferred to Passo 9.3. The five dimensions are simultaneous. The Home indicator is shown only when `connectivity.status === "offline" && ledger.integrity === "verified"`; browser connectivity never proves Internet, ledger availability or synchronization. No shared `OfflineBanner` change is authorized.

## Complete proposed types

Verified source types: `Money` from `packages/domain/src/Money.ts`; `DashboardLedgerData`, `DashboardViewModel` and existing KPI fields from `apps/web/src/dashboard/buildDashboardViewModel.ts`; browser events from `packages/ui/src/OfflineBanner.tsx`; local-host status from `apps/web/src/sync/localHostSync.ts`. The following are document-only Home types:

```ts
type FinancialLedgerStatus = "empty" | "non-empty" | "unknown";
type ApplicationAvailability =
  | { readonly status: "loading" }
  | { readonly status: "ready" }
  | { readonly status: "error"; readonly reason: "open-error" | "read-error" };
type LedgerRepositoryAvailability = "available" | "unavailable";
type LedgerReadTrust = "verified" | "unverified";
type LedgerSnapshotAvailability = "available" | "unavailable";
type LedgerAvailability =
  | { readonly repository: "available"; readonly read: "verified"; readonly snapshot: "available"; readonly classification: FinancialLedgerStatus }
  | { readonly repository: "available"; readonly read: "unverified"; readonly snapshot: "unavailable"; readonly classification: "unknown" }
  | { readonly repository: "unavailable"; readonly read: "unverified"; readonly snapshot: "unavailable"; readonly classification: "unknown" };
type UnavailabilityReason = "loading" | "open-error" | "read-error" | "incoherent" | "partial-source" | "invalidated" | "not-configured";
type VerifiedValue<T> =
  | { readonly status: "available"; readonly value: T }
  | { readonly status: "unavailable"; readonly reason: UnavailabilityReason };
type KpiPercentageId = "savingRatePercent" | "expenseTrendDifferencePercent" | "investmentGainLossPercent";
type KpiPercentage = { readonly id: KpiPercentageId; readonly value: VerifiedValue<number>; readonly numerator: string; readonly denominator: string };
type CategoryTotal = { readonly categoryId: string; readonly label: string; readonly amount: VerifiedValue<Money>; readonly percentage: VerifiedValue<number>; readonly order: number; readonly isOther: boolean };
type HomeFinancialAvailability = {
  readonly income: VerifiedValue<Money>; readonly expense: VerifiedValue<Money>; readonly savings: VerifiedValue<Money>;
  readonly kpiPercentages: Readonly<Record<KpiPercentageId, KpiPercentage>>;
  readonly categories: VerifiedValue<readonly CategoryTotal[]>;
};
type BrowserConnectivity = { readonly status: "online" | "offline"; readonly source: "browser-event" | "initial-read" };
type HomeSynchronizationState =
  | { readonly status: "not-configured"; readonly source: "none" }
  | { readonly status: "local-only"; readonly source: "none" }
  | { readonly status: "pending" | "conflict"; readonly source: "local-hub" };
interface HomeOperationalState { readonly application: ApplicationAvailability; readonly ledger: LedgerAvailability; readonly financial: HomeFinancialAvailability; readonly connectivity: BrowserConnectivity; readonly synchronization: HomeSynchronizationState; }
```

The discriminated ledger contract permits only verified snapshots with a real classification. Unverified or unavailable snapshots are always `unknown` and cannot feed financial values. `partial` is represented only by individual `VerifiedValue` members, never by extending `FinancialLedgerStatus`.

## Owner and responsibility matrix

| Dimension | File/symbol | Current type/source | Current owner/consumer | Proposed Home owner | Lifecycle/invalidation |
|---|---|---|---|---|---|
| Application | `App.tsx`, `appModels.ts` | React lifecycle | app shell/Home | Home controller | mount, fatal error, reload |
| Ledger repository | `buildDashboardViewModel.ts` input `DashboardLedgerData` | repository snapshot | data adapter/Home | Home ledger adapter | open/read/period/mutation |
| Ledger trust | no current aggregate contract | current read result | not independently exposed | Home trust guard | incoherence/error |
| Financial values | `DashboardViewModel` Money/KPI fields | minor-unit Money | view model/Dashboard | Home financial adapter | source/period/currency |
| Browser | `OfflineBanner.tsx` listeners | `online/offline` event | shared banner | Home connectivity observer | listener/cleanup |
| Sync | `localHostSync.ts` | Local Hub status | deferred infrastructure | future coordinator | pending/conflict/recovery |

## Financial representation reliability

| Representation | Effective source/dependencies | Trust condition | Invalidation | Unavailable/partial | Safe action |
|---|---|---|---|---|---|
| Entrate | ledger snapshot + selected period | verified snapshot | read/period/write | no value; individual unavailable | retry/change period |
| Uscite | ledger snapshot + selected period | verified snapshot | read/period/write | no value; no zero substitute | retry |
| Risparmi | verified Entrate and Uscite | both available | either input | unavailable | suppress |
| KPI percentages | individual numerator/denominator | all required inputs verified and denominator valid | input/period | individual unavailable | show N/A |
| Totale spese | complete expense aggregation | complete verified ledger | ledger mutation | not a partial total | reload |
| Importi categoria | category/split aggregation | complete relevant rows | split/read | only independently verified values | inspect/reload |
| Percentuali categoria | paired category total + total expense | positive verified denominator | paired source | no derived value | suppress |
| Barre | same `CategoryTotal[]` | inherited | dataset | suppress | table fallback |
| Torta | same `CategoryTotal[]` | inherited | dataset | suppress | table fallback |
| Legenda | same stable IDs/order | inherited | dataset | suppress | table |
| Tabella accessibile | same stable IDs/order | inherited | dataset | suppress | accessible error |

Category association is one `CategoryTotal` record (`categoryId`, amount, percentage, order, `isOther`), not parallel arrays. The same records feed bars, pie, legend and table. Existing HOME-007 rules remain: BigInt half-up, fixed two-decimal presentation, Top 3 + Altre, exact amounts, no compensation.

## Lifecycle, guards and invalidation

The proposed dataset identity is `(session, ledger snapshot, period, currency, load generation)`. Existing synchronous model derivation is preserved. A future async adapter must capture identity before read and publish only when session, period, currency and generation still match; a mutation or cross-tab event invalidates the current generation. An obsolete response cannot restore invalidated values. No persistent revision, polling or timeout is proposed.

## Offline indicator contract

Owner of browser signal: `OfflineBanner.tsx` event listener. Owner of ledger condition: Home ledger adapter. Owner of presentation: Home-only operational banner (future). Initialization reads the browser signal; update listens to `online/offline`; cleanup removes the listener; invalidation occurs on loss of verified ledger trust. Exact rule:

```ts
const showOfflineLocalData = connectivity.status === "offline" && ledgerIsVerifiedAndSnapshotAvailable;
```

Loading+offline, ledger error+offline, unverified empty+offline, unknown without verified snapshot+offline and every online state hide the Home indicator. Verified non-empty or verified empty ledger while offline shows it; partial shows it only when the ledger snapshot itself is verified. Shared `OfflineBanner` remains unchanged. If a Home-only composition would duplicate or contradict the shared banner, implementation is blocked pending a separate shared-scope decision; CSS/DOM workarounds are prohibited.

## Transitions

| Transition | Event/source | Guard | Result/invalidation | UI/financial effect | Actions |
|---|---|---|---|---|---|
| startup→ready | repository read | complete verified snapshot | publish generation | render values | navigate |
| startup→error | open/read error | current generation | invalidate all | error, no zero | retry |
| ready→reload | period/mutation | new identity | invalidate old | loading | cancel/retry |
| ready→read error | repository failure | current identity | invalidate | unavailable | retry |
| ready→offline | browser event | signal only | preserve verified local data | indicator only if verified | local actions |
| offline→online | browser event | no sync inference | no ledger invalidation | hide indicator | optional reload |
| period change | selector | accepted period | invalidate derived | recompute | choose period |
| local write | committed mutation | commit acknowledged | invalidate current | never show previous as current | wait/reload |
| cross-tab write | storage event | same session | invalidate/reload | no stale publish | reload |
| incoherent read | invariant mismatch | validation fails | quarantine snapshot | error/unavailable | retry |
| trust loss | read/validation | failed guard | invalidate values/charts | Non disponibile | retry |
| trust recovery | verified reload | complete | publish atomically | restore | continue |
| partial→complete | independently verified rows | completeness proof | replace atomically | totals enabled | continue |
| partial→unknown | source lost | no proof | invalidate all affected | unavailable | retry |

## Combinations

| Combination | Primary/secondary | Indicator | Values/charts | Allowed / forbidden | Exit |
|---|---|---|---|---|---|
| loading + offline | Caricamento / dati non verificati | hidden | none | retry / no totals | ready/error |
| error ledger + offline | Errore / verifica necessaria | hidden | none | retry / no zero | recovery |
| ready + offline | Dati locali verificati / sync non provata | visible | verified values/charts | local actions / no sync claim | online/reload |
| empty verified + offline | Nessun movimento / dati locali verificati | visible | KPI zero, rate N/A, no chart | period/setup | movements/reload |
| partial + offline | Informazioni parziali / fonte verificata | visible only if ledger verified | independent values only | inspect / no aggregate | complete/unknown |
| unknown + online | Ledger sconosciuto / ricarica | hidden | none | retry / online is not proof | ready/error |
| empty period + non-empty ledger | Nessun movimento nel mese / ledger disponibile | per signal | three KPI zero, rate N/A, message instead chart | period actions | selected period change |
| write + previous data | Scrittura / dati precedenti invalidati | per signal | previous values unavailable, never substitute | wait/cancel / no stale display | write result |

## Future implementation plan (proposal only)

| File/symbol | Responsibility | Type/deps/consumer | Risk/test/rollback | Authorization |
|---|---|---|---|---|
| `apps/web/src/appModels.ts` Home adapter | compose five dimensions | contract above / App | medium / state matrix / revert | CP4+T033 |
| `apps/web/src/dashboard/buildDashboardViewModel.ts` adapter guard | generation/trust | ledger+period / Dashboard | high / stale-response / revert | separate approval |
| `apps/web/src/dashboard/Dashboard.tsx` | unavailable/partial UI | Home state | medium / accessibility / revert | T033 |
| `apps/web/src/dashboard/ExpenseChart.tsx` | suppress untrusted chart | paired categories | medium / chart tests / revert | T033 |
| `apps/web/src/dashboard/HomeOperationalBanner.tsx` | Home indicator | connectivity+verified ledger | low / banner tests / delete | T033 |
| `packages/ui/src/OfflineBanner.tsx` | unchanged shared owner | browser events | shared risk | separate decision only |

## Acceptance test matrix (future, 18 cases)

| ID | Req/task | Fixture/event | Expected/assertions | Level/risk/evidence |
|---|---|---|---|---|
| T036-01 | FR-013 | startup | loading→ready only after verified snapshot | unit/medium |
| T036-02 | FR-013 | opening error | error, no zero | unit/high |
| T036-03 | FR-013 | read error | all affected unavailable | unit/high |
| T036-04 | FR-013 | empty verified ledger | empty state | component/medium |
| T036-05 | FR-013 | empty period | 3 KPI zero, rate N/A, chart message | component/high |
| T036-06 | FR-013 | period movements | totals verified | integration/high |
| T036-07 | FR-013 | unknown | suppress financial values | unit/high |
| T036-08 | FR-013 | partial | only individually verified values | integration/high |
| T049-01 | FR-013 | offline+verified | indicator visible | browser/medium |
| T049-02 | FR-013 | offline+loading | indicator hidden | browser/high |
| T049-03 | FR-013 | offline+ledger error | indicator hidden | browser/high |
| T049-04 | FR-013 | offline+partial/unverified | hidden; verified partial only visible | browser/high |
| T049-05 | FR-013 | online return | indicator hidden, no sync claim | browser/medium |
| T051-01 | FR-013 | period race | obsolete response ignored | browser/high |
| T051-02 | FR-013 | local write | previous value unavailable | integration/high |
| T051-03 | FR-013 | cross-tab write | generation invalidated | browser/high |
| T053-01 | FR-013 | trust recovery | atomic restoration | integration/high |
| T053-02 | FR-013 | warning/actions | accessible name and safe actions | axe/medium |

## Reconciliation quality gate

| Previous defect | Approved decision | Rectified section | Verification | Residual |
|---|---|---|---|---|
| offline rule too broad | verified ledger + offline only | Offline, transitions, combinations | consistent in all occurrences | runtime pending |
| incoherent ledger union | discriminated repository/read/snapshot/classification | Types | invalid combinations excluded | proposal |
| incomplete references | all types defined and sources named | Types/KPI | no undefined placeholder | proposal |
| generic KPI trust | individual `KpiPercentage` records | Types/reliability | dependencies explicit | runtime pending |
| parallel category arrays | paired `CategoryTotal` | Financial matrix | stable ID/order | runtime pending |
| stale previous data | no substitute after invalidation | transitions/combinations | explicit prohibition | runtime pending |
| partial inferred from connectivity | individual verified values only | reliability/partial | conservative behavior | source absent |
| shared scope ambiguity | Home-only, shared changes blocked | owner/plan | no shared edit | decision if needed |

## Residual decisions and sequence

Only these decisions remain: approve/reject T024 mapping; approve/reject CP4; authorize/not authorize T033; decide separately on any shared OfflineBanner scope. Required sequence remains `T020 → T024 → explicit CP4 approval → explicit T033 authorization → implementation → T036/T049/T051/T053 evidence`. CP3, CP4, CP8, R1–R6 and checklist are not closed. Local Hub remains deferred.

