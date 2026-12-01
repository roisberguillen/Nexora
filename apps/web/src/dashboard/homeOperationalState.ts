import type { FinancialLedgerStatus } from "../appModels";

export type HomeApplicationStatus = "loading" | "ready" | "error";
export type HomeConnectivity = "online" | "offline";
export type HomeSynchronization = "not-configured" | "local-only" | "pending" | "conflict";
export type HomeUnavailableReason = "loading" | "read-error" | "mutation" | "stale-revision" | "unknown-ledger";

export type HomeVerified<T> =
  | { readonly status: "available"; readonly value: T }
  | { readonly status: "unavailable"; readonly reason: HomeUnavailableReason };

export interface HomeLedgerState {
  readonly repository: "available" | "unavailable";
  readonly read: "verified" | "unverified";
  readonly snapshot: "available" | "unavailable";
  readonly classification: FinancialLedgerStatus;
}

export interface HomeOperationalState {
  readonly application: HomeApplicationStatus;
  readonly ledger: HomeLedgerState;
  readonly connectivity: HomeConnectivity;
  readonly synchronization: HomeSynchronization;
  readonly financialValues: HomeVerified<"model">;
}

export interface HomeOperationalEvidence {
  readonly application: HomeApplicationStatus;
  readonly financialLedgerStatus: FinancialLedgerStatus;
  readonly modelAvailable: boolean;
  readonly readSucceeded: boolean;
  readonly activeMutations: number;
  readonly revisionMatches: boolean;
  readonly connectivity: HomeConnectivity;
  readonly synchronization?: HomeSynchronization;
}

/**
 * Derives Home state from evidence already owned by AppContent. It never reads
 * storage, writes data, or upgrades unknown to empty/non-empty.
 */
export function deriveHomeOperationalState(evidence: HomeOperationalEvidence): HomeOperationalState {
  const stable = evidence.activeMutations === 0 && evidence.revisionMatches;
  const readVerified = evidence.application === "ready" && evidence.readSucceeded && stable;
  const ledger: HomeLedgerState = readVerified
    ? {
        repository: "available",
        read: "verified",
        snapshot: evidence.modelAvailable ? "available" : "unavailable",
        classification: evidence.financialLedgerStatus,
      }
    : {
        repository: evidence.application === "error" ? "unavailable" : "available",
        read: "unverified",
        snapshot: "unavailable",
        classification: "unknown",
      };
  const financialValues: HomeVerified<"model"> =
    readVerified && evidence.modelAvailable && ledger.snapshot === "available" && ledger.classification !== "unknown"
      ? { status: "available", value: "model" }
      : {
          status: "unavailable",
          reason: evidence.application === "loading"
            ? "loading"
            : evidence.activeMutations > 0
              ? "mutation"
              : !evidence.revisionMatches
                ? "stale-revision"
                : evidence.application === "error" || !evidence.readSucceeded
                  ? "read-error"
                  : "unknown-ledger",
        };
  return {
    application: evidence.application,
    ledger,
    connectivity: evidence.connectivity,
    synchronization: evidence.synchronization ?? "not-configured",
    financialValues,
  };
}

