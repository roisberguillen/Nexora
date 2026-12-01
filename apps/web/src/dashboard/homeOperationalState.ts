import type { Money } from "@nexora/domain";
import type { FinancialLedgerStatus } from "../appModels";

export type HomeApplicationStatus = "loading" | "ready" | "error";
export type HomeConnectivity = "online" | "offline";
export type HomeSynchronization = "not-configured" | "local-only" | "pending" | "conflict";
export type HomeUnavailableReason = "loading" | "read-error" | "mutation" | "stale-revision" | "unknown-ledger" | "incoherent-snapshot" | "missing-financial-evidence";
export type VerifiedFinancialLedgerStatus = Exclude<FinancialLedgerStatus, "unknown">;

export type HomeVerified<T> =
  | { readonly status: "available"; readonly value: T }
  | { readonly status: "unavailable"; readonly reason: HomeUnavailableReason };

export interface HomeCategoryValue {
  readonly categoryId: string;
  readonly label: string;
  readonly amount: Money;
  readonly percentage: number;
  readonly order: number;
  readonly isOther: boolean;
}

export type HomeLedgerState =
  | { readonly repository: "unavailable"; readonly read: "failed"; readonly snapshot: "unavailable"; readonly classification: "unknown" }
  | { readonly repository: "available"; readonly read: "failed"; readonly snapshot: "unavailable"; readonly classification: "unknown" }
  | { readonly repository: "available"; readonly read: "succeeded"; readonly snapshot: "unverified"; readonly classification: FinancialLedgerStatus; readonly localStability: "stable" | "unstable" }
  | { readonly repository: "available"; readonly read: "succeeded"; readonly snapshot: "verified"; readonly classification: VerifiedFinancialLedgerStatus; readonly localStability: "stable" };

export interface HomeFinancialAvailability {
  readonly income: HomeVerified<Money>;
  readonly expense: HomeVerified<Money>;
  readonly savings: HomeVerified<Money>;
  readonly savingRatePercent: HomeVerified<number>;
  readonly investmentGainLossPercent: HomeVerified<number>;
  readonly expenseTrendDifferencePercent: HomeVerified<number>;
  readonly totalExpenses: HomeVerified<Money>;
  readonly categories: HomeVerified<readonly HomeCategoryValue[]>;
}

export interface HomeOperationalState {
  readonly application: HomeApplicationStatus;
  readonly ledger: HomeLedgerState;
  readonly financial: HomeFinancialAvailability;
  readonly connectivity: HomeConnectivity;
  readonly synchronization: HomeSynchronization;
}

export interface HomeOperationalEvidence {
  readonly application: HomeApplicationStatus;
  readonly financialLedgerStatus: FinancialLedgerStatus;
  readonly repositoryAvailable: boolean;
  readonly readSucceeded: boolean;
  readonly modelAvailable: boolean;
  readonly localStability: "stable" | "unstable";
  readonly coherence: "demonstrated" | "not-demonstrated";
  readonly activeMutations: number;
  readonly revisionMatches: boolean;
  readonly connectivity: HomeConnectivity;
  readonly synchronization?: HomeSynchronization;
  readonly financial?: Partial<HomeFinancialAvailability>;
}

function unavailable(reason: HomeUnavailableReason): HomeVerified<never> {
  return { status: "unavailable", reason };
}

/** Pure adapter: successful reads remain unverified unless coherence is explicit evidence. */
export function deriveHomeOperationalState(evidence: HomeOperationalEvidence): HomeOperationalState {
  const stable = evidence.localStability === "stable" && evidence.activeMutations === 0 && evidence.revisionMatches;
  const verified = evidence.repositoryAvailable && evidence.readSucceeded && evidence.modelAvailable && stable && evidence.coherence === "demonstrated" && evidence.financialLedgerStatus !== "unknown";
  const ledger: HomeLedgerState = !evidence.repositoryAvailable
    ? { repository: "unavailable", read: "failed", snapshot: "unavailable", classification: "unknown" }
    : !evidence.readSucceeded
      ? { repository: "available", read: "failed", snapshot: "unavailable", classification: "unknown" }
      : verified
        ? { repository: "available", read: "succeeded", snapshot: "verified", classification: evidence.financialLedgerStatus, localStability: "stable" }
        : { repository: "available", read: "succeeded", snapshot: "unverified", classification: evidence.financialLedgerStatus, localStability: stable ? "stable" : "unstable" };
  const reason: HomeUnavailableReason = evidence.application === "loading"
    ? "loading"
    : evidence.activeMutations > 0
      ? "mutation"
      : !evidence.revisionMatches
        ? "stale-revision"
        : !evidence.readSucceeded
          ? "read-error"
          : evidence.coherence !== "demonstrated"
            ? "incoherent-snapshot"
            : "unknown-ledger";
  const financialReason = verified ? "missing-financial-evidence" : reason;
  const financial: HomeFinancialAvailability = {
    income: evidence.financial?.income ?? unavailable(financialReason),
    expense: evidence.financial?.expense ?? unavailable(financialReason),
    savings: evidence.financial?.savings ?? unavailable(financialReason),
    savingRatePercent: evidence.financial?.savingRatePercent ?? unavailable(financialReason),
    investmentGainLossPercent: evidence.financial?.investmentGainLossPercent ?? unavailable(financialReason),
    expenseTrendDifferencePercent: evidence.financial?.expenseTrendDifferencePercent ?? unavailable(financialReason),
    totalExpenses: evidence.financial?.totalExpenses ?? unavailable(financialReason),
    categories: evidence.financial?.categories ?? unavailable(financialReason),
  };
  return { application: evidence.application, ledger, financial, connectivity: evidence.connectivity, synchronization: evidence.synchronization ?? "not-configured" };
}
