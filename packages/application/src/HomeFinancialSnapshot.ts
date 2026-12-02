import type {
  Account,
  Budget,
  Category,
  InvestmentPosition,
  Loan,
  RecurringRule,
  Transaction,
  TransactionSplit,
  Transfer,
} from "@nexora/domain";

/** Request context; ledger identity is produced by the backend, never asserted by the caller. */
export interface HomeFinancialSnapshotRequest {
  readonly period: string;
  readonly previousPeriod: string;
  readonly currency: string;
  readonly financialMonthStartDay: number;
  readonly requestKey: string;
}

export const HOME_FINANCIAL_COLLECTIONS = [
  "accounts",
  "transactions",
  "transfers",
  "transactionSplits",
  "categories",
  "investmentPositions",
  "budgets",
  "loans",
  "recurringRules",
] as const;

export type HomeFinancialCollection = (typeof HOME_FINANCIAL_COLLECTIONS)[number];

/** A complete, immutable declaration of the nine collections required by Home. */
export interface HomeFinancialSnapshotScope {
  readonly kind: "home-financial-v1";
  readonly collections: typeof HOME_FINANCIAL_COLLECTIONS;
  readonly currentPeriod: string;
  readonly previousPeriod: string;
  readonly currency: string;
  readonly financialMonthStartDay: number;
  readonly historicalDataRequired: true;
}

export interface HomeFinancialSnapshot {
  readonly accounts: readonly Account[];
  readonly transactions: readonly Transaction[];
  readonly transfers: readonly Transfer[];
  readonly transactionSplits: readonly TransactionSplit[];
  readonly categories: readonly Category[];
  readonly investmentPositions: readonly InvestmentPosition[];
  readonly budgets: readonly Budget[];
  readonly loans: readonly Loan[];
  readonly recurringRules: readonly RecurringRule[];
}

export type HomeFinancialBackend = "opfs-sqlite-wasm" | "indexeddb" | "tauri-sqlite" | "in-memory";

export interface HomeFinancialSnapshotProvenance {
  readonly backend: HomeFinancialBackend;
  readonly ledgerIdentity: string;
  readonly readIdentity: string;
  readonly scope: HomeFinancialSnapshotScope;
  readonly transactionalEvidence: "backend-transaction-complete";
  readonly applicationRevision?: number;
}

export type HomeFinancialSnapshotErrorCode =
  | "capability-missing"
  | "scope-incomplete"
  | "transaction-failed"
  | "read-failed"
  | "write-during-read"
  | "ledger-changed"
  | "connection-closed"
  | "request-obsolete";

export type HomeFinancialSnapshotResult =
  | {
      readonly status: "coherent";
      readonly snapshot: HomeFinancialSnapshot;
      readonly provenance: HomeFinancialSnapshotProvenance;
    }
  | { readonly status: "unsupported"; readonly reason: "capability-missing" | "scope-incomplete" }
  | {
      readonly status: "invalidated";
      readonly reason:
        "write-during-read" | "ledger-changed" | "connection-closed" | "request-obsolete";
    }
  | { readonly status: "failed"; readonly code: "transaction-failed" | "read-failed" };

/** Optional capability. Legacy LedgerRepository implementations do not need this method. */
export interface HomeFinancialSnapshotCapability {
  readonly readHomeFinancialSnapshot: (
    request: HomeFinancialSnapshotRequest,
  ) => Promise<HomeFinancialSnapshotResult>;
}
