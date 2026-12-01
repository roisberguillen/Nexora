# PASSO-9.2 — HOME-013 Verified Contract

Status: **BLOCKED — DOCUMENTATION AND GATE ANALYSIS ONLY**. No application source was changed. The 9.1.2 contract is preserved as history; this document verifies its conditions and records the implementation block.

## Verified facts

- `FinancialLedgerStatus` is defined in `apps/web/src/appModels.ts` as `"empty" | "non-empty" | "unknown"`.
- `classifyFinancialLedger` and `loadAppModels` conservatively return `unknown` when consistency is not proved; `hasFinancialEntities()` can prove an empty ledger.
- `App.tsx` exposes only `financialLedgerStatus` and `LedgerState` (`loading | error | ready`) to `Dashboard`; no simultaneous repository/read/snapshot trust object exists.
- `Dashboard.tsx` consumes `financialLedgerStatus`, derives the selected-period model synchronously, and has no individual value availability contract.
- `OfflineBanner.tsx` is shared and only owns `navigator.onLine` events; it does not know ledger trust. It must remain unchanged.
- Actual KPI symbols are `savingRatePercent`, `investmentGainLossPercent`, and `expenseTrend.differencePercent` in `buildDashboardViewModel.ts`; no `expenseTrendDifferencePercent` API exists.

## Verified proposed contract (document only)

```ts
type FinancialLedgerStatus = "empty" | "non-empty" | "unknown";
type VerifiedFinancialLedgerStatus = Exclude<FinancialLedgerStatus, "unknown">;
type ApplicationAvailability =
  | { readonly status: "loading" }
  | { readonly status: "ready" }
  | { readonly status: "error"; readonly reason: "open-error" | "read-error" };
type LedgerAvailability =
  | { readonly repository: "available"; readonly read: "verified"; readonly snapshot: "available"; readonly classification: VerifiedFinancialLedgerStatus }
  | { readonly repository: "available"; readonly read: "unverified"; readonly snapshot: "unavailable"; readonly classification: "unknown" }
  | { readonly repository: "unavailable"; readonly read: "unverified"; readonly snapshot: "unavailable"; readonly classification: "unknown" };
type UnavailabilityReason = "loading" | "open-error" | "read-error" | "incoherent" | "partial-source" | "invalidated";
type VerifiedValue<T> = { readonly status: "available"; readonly value: T } | { readonly status: "unavailable"; readonly reason: UnavailabilityReason };
type KpiPercentageId = "savingRatePercent" | "investmentGainLossPercent" | "expenseTrendDifferencePercent";
type KpiPercentage = { readonly id: KpiPercentageId; readonly value: VerifiedValue<number>; readonly numerator: string; readonly denominator: string };
type CategoryTotal = { readonly categoryId: string; readonly label: string; readonly amount: VerifiedValue<Money>; readonly percentage: VerifiedValue<number>; readonly order: number; readonly isOther: boolean };
type HomeFinancialAvailability = { readonly income: VerifiedValue<Money>; readonly expense: VerifiedValue<Money>; readonly savings: VerifiedValue<Money>; readonly kpiPercentages: Readonly<Record<KpiPercentageId, KpiPercentage>>; readonly categories: VerifiedValue<readonly CategoryTotal[]> };
type BrowserConnectivity = { readonly status: "online" | "offline"; readonly source: "browser-event" | "initial-read" };
type HomeSynchronizationState = { readonly status: "not-configured" | "local-only" | "pending" | "conflict"; readonly source: "none" | "local-hub" };
interface HomeOperationalState { readonly application: ApplicationAvailability; readonly ledger: LedgerAvailability; readonly financial: HomeFinancialAvailability; readonly connectivity: BrowserConnectivity; readonly synchronization: HomeSynchronizationState; }
```

`Money` is the existing domain type; these are not source declarations. A verified ledger cannot classify as `unknown`. Partial availability is represented only by individual `VerifiedValue` members. No previous value may be used as a current substitute.

## KPI reconciliation

| Actual symbol/consumer | Numerator / denominator | Validity and invalidation |
|---|---|---|
| `savingRatePercent` / Dashboard savings KPI | `savings.amountMinor / income.amountMinor` | income verified and positive; invalidated by period, ledger or mutation |
| `investmentGainLossPercent` / Dashboard investment KPI | `investmentGainLoss.amountMinor / investmentCostBasis.amountMinor` | cost basis verified and positive; invalidated by investment/ledger reload |
| `expenseTrend.differencePercent` / Dashboard expense trend | `(currentExpense - previousExpense) / previousExpense` | previous expense verified and positive; invalidated by period/ledger reload |

No common formula or renamed API is proposed. A missing denominator or unverified input is unavailable, never zero.

## Conditions-suspensive gate

| Condition | Evidence | Result |
|---|---|---|
| verified ledger excludes `unknown` | discriminated proposal above; current source lacks it | **PASS proposal / BLOCKED implementation** |
| offline rule coherent | browser signal + verified repository/read/snapshot | **PASS document / BLOCKED Home indicator** |
| KPI percentages formalized | actual view-model symbols mapped | PASS |
| invalidation before mutation | App currently sets status unknown before operations, but no snapshot generation guard | **FAIL — guard missing** |
| types/references complete | verified contract defines all references | PASS document |
| Home-only scope | Dashboard candidate, shared banner boundary | PASS with reservation |
| financial protection | current unknown/empty safeguards; no individual trust | **PARTIAL** |
| T033 dependencies | T020→T024→CP4→T033 sequence | PASS governance, not implementation |
| CP2 | prior approved evidence, no new change | pending residual evidence |
| CP4 | conditional user approval, implementation guard absent | **SUSPENDED** |
| CP5 | prior evidence with reservations | pending |
| T024 | conditional approval, contract correction applied | pending explicit review |
| T027 | period integration existing | no new verification |
| T008 | baseline task dependency | no new verification |

## Offline rule

The only permitted Home indicator rule is:

```ts
const showOfflineLocalData =
  connectivity.status === "offline" &&
  ledger.repository === "available" &&
  ledger.read === "verified" &&
  ledger.snapshot === "available";
```

Loading, ledger error, unverified/unknown snapshot and every online state hide it. Verified empty and verified non-empty ledgers may show it offline. Partial is visible only when the ledger snapshot itself is verified. Current code cannot prove this at Dashboard boundary, and shared `OfflineBanner` cannot be modified; therefore the indicator slice is **BLOCKED**.

## Preserved matrices

The accepted 9.1.2 matrices remain normative and are carried forward: five owner dimensions; eleven representations (Entrate, Uscite, Risparmi, KPI percentages, total expenses, category amounts, category percentages, Bar, Pie, legend, accessible table); fourteen lifecycle transitions; eight operational combinations; Home-only implementation plan; eighteen future acceptance cases. Their corrected rules are: no false zero, no stale substitution, individual partial trust, and no online-as-sync proof.

## Implementation decision

No slice passes all gates. `App.tsx`/`appModels.ts` are shared across eight other surfaces, and adding trust/invalidation there cannot be proven Home-only without a separate contract boundary. `Dashboard.tsx` can consume a future Home adapter, but no such adapter or source exists. `OfflineBanner.tsx` remains untouched. T033 is therefore not activated despite conditional authorization.

## Next required decisions

1. Approve a separable Home adapter boundary for ledger repository/read/snapshot trust.
2. Approve generation/invalidation guards covering pre-write, reread, period and obsolete async responses.
3. Decide whether the shared shell may compose the Home indicator without changing `OfflineBanner`.
4. Reconfirm CP4 after those conditions; only then activate T033.

