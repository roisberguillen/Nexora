# PASSO-9.1.1 — HOME-013 Technical Contract

Status: **PROPOSED / IMPLEMENTATION NOT AUTHORIZED**. Scope Home-only. `FinancialLedgerStatus` is preserved exactly as `empty | non-empty | unknown`; no `partial`, `offline`, `stale` or `conflict` value is added. T033 remains unauthorized.

## Simultaneous contract (proposal)

```ts
type FinancialLedgerStatus = "empty" | "non-empty" | "unknown";
type ApplicationAvailability = { status: "loading" | "ready" | "error"; reason?: string };
type LedgerAvailability = { status: FinancialLedgerStatus; integrity: "verified" | "unverified" };
type UnavailabilityReason = "loading" | "read-error" | "incoherent" | "partial-source" | "not-configured";
type VerifiedValue<T> = { status: "available"; value: T } | { status: "unavailable"; reason: UnavailabilityReason };
type HomeFinancialAvailability = { income: VerifiedValue<Money>; expense: VerifiedValue<Money>; savings: VerifiedValue<Money>; categoryTotals: VerifiedValue<readonly CategoryTotal[]>; categoryPercentages: VerifiedValue<readonly number[]> };
type BrowserConnectivity = { status: "online" | "offline"; source: "browser-event" | "initial-read" };
type HomeSynchronizationState = { status: "not-configured" | "local-only" | "pending" | "conflict"; source: "none" | "local-hub" };
interface HomeOperationalState { readonly application: ApplicationAvailability; readonly ledger: LedgerAvailability; readonly financial: HomeFinancialAvailability; readonly connectivity: BrowserConnectivity; readonly synchronization: HomeSynchronizationState; }
```
`Money`, `CategoryTotal` e i segnali sopra sono proposal documentali: non sono introdotti nel codice corrente. Un valore unavailable non contiene un importo sostitutivo.

## Owner matrix

| Dimensione | File/simbolo effettivo | Tipo attuale | Owner attuale/fonte | Consumer | Owner proposto | Lifecycle/invalidation |
|---|---|---|---|---|---|---|
| Applicazione | `App.tsx`, appModels | React state | app lifecycle | shell/Home | Home controller | mount/error/reload |
| Ledger | `buildDashboardViewModel`, repository load | `DashboardLedgerData` + `FinancialLedgerStatus` | local repository | Home model | Home data adapter | read/period/mutation |
| Valori | `buildDashboardViewModel` | `Money` minor units | ledger snapshot | KPI/charts/table | Home financial adapter | source invalidation |
| Browser | `OfflineBanner.tsx` | browser online/offline event | browser | shell | Home connectivity adapter | event/cleanup |
| Sync | `localHostSync.ts` | local-host status, no Home proof | Local Hub deferred | none in Home | future coordinator | conflict/recovery |

## Financial reliability matrix

| Output | Fonte/deps | Trust | Invalidation | Available | Unavailable/partial | Safe action |
|---|---|---|---|---|---|---|
| Entrate | ledger+period | ledger verified | read/period/write | Money | N/A / suppress | retry/change period |
| Uscite | ledger+period | ledger verified | read/period/write | Money | N/A / suppress | retry |
| Risparmi | verified income+expense | both verified | either source | Money | unavailable, never zero | suppress |
| KPI % | verified values+positive denominator | inputs verified | input change | number | unavailable | show N/A |
| Totale spese | expense aggregation | complete ledger | ledger mutation | Money | partial not total | reload |
| Importi categoria | category/splits | complete ledger | split/read | Money list | partial marked | reload |
| Percentuali categoria | totals+rounded model | total verified positive | total/category | number list | unavailable | suppress |
| Barre | same entries | inherited | dataset | chart | suppress | table fallback |
| Torta | same entries | inherited | dataset | chart | suppress | table fallback |
| Legenda | same ordered entries | inherited | dataset | labels | suppress | table |
| Tabella accessibile | same ordered entries | inherited | dataset | text | suppress | error text |

## Lifecycle and transitions

Dataset identity is `(session, ledger snapshot, period, currency, load generation)`. Current code recomputes synchronously from supplied data; async generation guards are proposal-only.

| Transition | Source/event | Guard | Result/invalidation | UI/financial effect | Actions |
|---|---|---|---|---|---|
| startup→ready | repository success | complete+integrity | publish snapshot | render values | navigate |
| startup→error | open/read error | error captured | invalidate all derived | error, no zero | retry |
| ready→reload | period/mutation | new generation | invalidate old | loading | cancel/retry |
| ready→read error | repository | current generation | invalidate | unavailable | retry |
| ready→offline | browser event | event only | no ledger invalidation | banner | local actions |
| offline→online | browser event | revalidate separately | no sync claim | remove banner per policy | retry optional |
| period change | selector | accepted period | invalidate derived | recompute | choose period |
| local write | committed mutation | write success | invalidate/reload | refresh | undo if supported |
| cross-tab write | storage event | matching session | invalidate/reload | refresh | inspect |
| incoherent read | invariant check | mismatch | quarantine | error | retry |
| trust loss | source/validation | failed guard | mark unavailable | suppress values | retry |
| trust recovery | verified reload | complete | publish | restore | continue |
| partial→complete | missing rows arrive | completeness proof | replace atomically | complete values | continue |
| partial→unknown | source disappears | no proof | invalidate | unavailable | retry |

## Operational combinations

| Combination | Primary/secondary | Offline | Values/charts | Allowed / forbidden | Exit |
|---|---|---|---|---|---|
| loading+offline | Caricamento / dati locali non ancora verificati | shown | none | retry / no totals | ready/error |
| error+offline | Errore ledger / verifica necessaria | shown | none | retry / no zero | recovery |
| ready+offline | Dati locali disponibili / sincronizzazione non provata | shown | trusted values/charts | local actions / no sync claim | online/reload |
| empty+offline | Nessun ledger / importa dati | shown | none | setup / no chart | non-empty |
| partial+offline | Dati parziali / totale non affidabile | shown | only individually verified | inspect / no aggregate | complete/unknown |
| unknown+online | Stato ledger sconosciuto / ricarica | not shown | none | retry / no online-as-proof | ready/error |
| empty period+nonempty ledger | Nessun movimento nel mese / ledger disponibile | per signal | three KPI zero, rate N/A, no chart | period actions | period with movements |
| write+previous data | Salvataggio in corso / valori precedenti non garantiti | per signal | previous values marked stale/unavailable | wait/cancel / no commit claim | write result |

OfflineBanner remains the browser signal owner. A Home-only adapter may compose it with verified ledger state; it must not duplicate shared messages. If composition cannot avoid duplication, shared change requires separate authorization. Online never proves Internet or sync.

## Implementation plan (future, Home-only unless marked)

| File/symbol | Responsibility/proposal | Type/deps/consumer | Risk/test/rollback | Authorization |
|---|---|---|---|---|
| `apps/web/src/appModels.ts` / Home state adapter | compose five dimensions | contract above / App | medium / state matrix / revert file | CP4 + T033 |
| `apps/web/src/dashboard/buildDashboardViewModel.ts` / guard | generation and verified outputs | ledger+period / Dashboard | high / stale response tests / revert | separate implementation approval |
| `apps/web/src/dashboard/Dashboard.tsx` / states | truthful unavailable/partial UI | Home state / user | medium / accessibility / revert | T033 |
| `apps/web/src/dashboard/ExpenseChart.tsx` / fallback | suppress untrusted chart | verified categories | medium / chart tests / revert | T033 |
| `apps/web/src/dashboard/HomeOperationalBanner.tsx` / proposed | Home-only composition | browser+ledger | low / banner tests / delete file | CP4/T033 |
| `apps/web/src-tauri/*` | none | no change | none | not authorized |
| `packages/ui/src/OfflineBanner.tsx` | shared owner unchanged | browser event | shared regression | separate decision required |

## Individual test matrix

The following 18 cases are acceptance specifications only; no permanent HOME-013 tests were created.

| ID | Req/task | Fixture/event | Expected/assertions | Risk/level/evidence |
|---|---|---|---|---|
| T036-01 | FR-013 | startup | loading then ready | medium/unit/log |
| T036-02 | FR-013 | open error | error, no zero | high/unit |
| T036-03 | FR-013 | read error | unavailable values | high/unit |
| T036-04 | FR-013 | empty ledger | empty state | medium/component |
| T036-05 | FR-013 | empty period | 3 KPI zero, rate N/A, no chart | high/component |
| T036-06 | FR-013 | movements | verified totals | high/integration |
| T036-07 | FR-013 | unknown | suppress financial values | high/unit |
| T036-08 | FR-013 | partial | individual values only | high/integration |
| T049-01 | FR-013 | offline+ready | local values, banner | medium/browser |
| T049-02 | FR-013 | offline+unavailable | error remains visible | high/browser |
| T049-03 | FR-013 | online return | banner removal only | medium/browser |
| T049-04 | FR-013 | period race | old response ignored | high/browser |
| T049-05 | FR-013 | local write | invalidation/reload | high/integration |
| T051-01 | FR-013 | cross-tab write | revalidation | high/browser |
| T051-02 | FR-013 | stale async response | no stale publish | high/browser |
| T053-01 | FR-013 | trust recovery | values restore atomically | high/integration |
| T053-02 | FR-013 | accessible warning | role/name/keyboard | medium/axe |
| T053-03 | FR-013 | safe actions | retry/period actions preserved | medium/E2E |

## Governance sequence and residual decisions

Required sequence is `T020 → T024 → explicit CP4 approval → explicit T033 authorization → implementation → T036 evidence`, with T049/T051/T053 evidence as applicable. Residual decisions only: approve/reject T024 mapping; approve/reject CP4; authorize/not authorize T033; decide whether any shared OfflineBanner change is separately permitted. Local Hub remains deferred.

