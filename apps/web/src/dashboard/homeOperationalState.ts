import type { Money } from "@nexora/domain";
import type { FinancialLedgerStatus } from "../appModels";

export type HomeApplicationStatus = "loading" | "ready" | "error";
export type HomeConnectivity = "online" | "offline";
export type HomeSynchronization = "not-configured" | "local-only" | "pending" | "conflict";
export type HomeUnavailableReason =
  | "loading"
  | "read-error"
  | "mutation"
  | "stale-revision"
  | "unknown-ledger"
  | "incoherent-snapshot"
  | "missing-financial-evidence"
  | "invalidated";
export type VerifiedFinancialLedgerStatus = Exclude<FinancialLedgerStatus, "unknown">;

export interface HomeEvidenceProvenance {
  readonly source: "ledger-read" | "synthetic-test";
  readonly ledgerId: string;
  readonly generation: number;
  readonly revision: number;
  readonly scope: "home-financial";
}

export type HomeVerified<T> =
  | { readonly status: "available"; readonly value: T; readonly provenance: HomeEvidenceProvenance }
  | { readonly status: "unavailable"; readonly reason: HomeUnavailableReason };

export interface HomeCategoryValue {
  readonly categoryId: string;
  readonly label: string;
  readonly order: number;
  readonly isOther: boolean;
  readonly amount: HomeVerified<Money>;
  readonly percentage: HomeVerified<number>;
}

export type HomeLedgerState =
  | {
      readonly repository: "unavailable";
      readonly read: "not-started" | "failed";
      readonly snapshot: "unavailable";
      readonly classification: "unknown";
    }
  | {
      readonly repository: "available";
      readonly read: "failed";
      readonly snapshot: "unavailable";
      readonly classification: "unknown";
    }
  | {
      readonly repository: "available";
      readonly read: "succeeded";
      readonly snapshot: "unverified";
      readonly classification: FinancialLedgerStatus;
      readonly localStability: "stable" | "unstable";
    }
  | {
      readonly repository: "available";
      readonly read: "succeeded";
      readonly snapshot: "verified";
      readonly classification: VerifiedFinancialLedgerStatus;
      readonly localStability: "stable";
      readonly provenance: HomeEvidenceProvenance;
    };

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
  readonly snapshotInvalidated: boolean;
  readonly activeMutations: number;
  readonly revisionMatches: boolean;
  readonly connectivity: HomeConnectivity;
  readonly synchronization?: HomeSynchronization;
  readonly provenance?: HomeEvidenceProvenance;
  readonly financial?: Partial<HomeFinancialAvailability>;
}

function unavailable(reason: HomeUnavailableReason): HomeVerified<never> {
  return { status: "unavailable", reason };
}

function matchesCurrentEvidence(
  value: HomeVerified<unknown> | undefined,
  provenance: HomeEvidenceProvenance | undefined,
): boolean {
  return (
    value?.status === "available" &&
    provenance !== undefined &&
    value.provenance.ledgerId === provenance.ledgerId &&
    value.provenance.generation === provenance.generation &&
    value.provenance.revision === provenance.revision &&
    value.provenance.scope === "home-financial"
  );
}

/** Pure adapter. It never promotes read success or local stability to coherence. */
export function deriveHomeOperationalState(
  evidence: HomeOperationalEvidence,
): HomeOperationalState {
  const stable =
    evidence.localStability === "stable" &&
    evidence.activeMutations === 0 &&
    evidence.revisionMatches &&
    !evidence.snapshotInvalidated;
  const provenance = evidence.provenance;
  const verified =
    evidence.application === "ready" &&
    evidence.repositoryAvailable &&
    evidence.readSucceeded &&
    evidence.modelAvailable &&
    stable &&
    evidence.coherence === "demonstrated" &&
    evidence.financialLedgerStatus !== "unknown" &&
    provenance !== undefined;
  const ledger: HomeLedgerState = !evidence.repositoryAvailable
    ? {
        repository: "unavailable",
        read: evidence.application === "loading" ? "not-started" : "failed",
        snapshot: "unavailable",
        classification: "unknown",
      }
    : !evidence.readSucceeded
      ? {
          repository: "available",
          read: "failed",
          snapshot: "unavailable",
          classification: "unknown",
        }
      : verified
        ? {
            repository: "available",
            read: "succeeded",
            snapshot: "verified",
            classification: evidence.financialLedgerStatus,
            localStability: "stable",
            provenance,
          }
        : {
            repository: "available",
            read: "succeeded",
            snapshot: "unverified",
            classification: evidence.financialLedgerStatus,
            localStability: stable ? "stable" : "unstable",
          };
  const globalReason: HomeUnavailableReason =
    evidence.application !== "ready"
      ? evidence.application === "loading"
        ? "loading"
        : "read-error"
      : !evidence.repositoryAvailable || !evidence.readSucceeded
        ? "read-error"
        : evidence.activeMutations > 0
          ? "mutation"
          : !evidence.revisionMatches
            ? "stale-revision"
            : evidence.snapshotInvalidated
              ? "invalidated"
              : evidence.coherence !== "demonstrated"
                ? "incoherent-snapshot"
                : "unknown-ledger";
  const permitted =
    verified ||
    (evidence.application === "ready" &&
      stable &&
      evidence.repositoryAvailable &&
      evidence.readSucceeded &&
      evidence.modelAvailable);
  const get = <T>(value: HomeVerified<T> | undefined): HomeVerified<T> =>
    permitted && matchesCurrentEvidence(value, provenance)
      ? value!
      : unavailable(permitted ? "missing-financial-evidence" : globalReason);
  const financial: HomeFinancialAvailability = {
    income: get(evidence.financial?.income),
    expense: get(evidence.financial?.expense),
    savings: get(evidence.financial?.savings),
    savingRatePercent: get(evidence.financial?.savingRatePercent),
    investmentGainLossPercent: get(evidence.financial?.investmentGainLossPercent),
    expenseTrendDifferencePercent: get(evidence.financial?.expenseTrendDifferencePercent),
    totalExpenses: get(evidence.financial?.totalExpenses),
    categories: get(evidence.financial?.categories),
  };
  return {
    application: evidence.application,
    ledger,
    financial,
    connectivity: evidence.connectivity,
    synchronization: evidence.synchronization ?? "not-configured",
  };
}
