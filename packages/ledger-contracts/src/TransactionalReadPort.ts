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

export const LEDGER_COLLECTIONS = [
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

export interface LedgerCollectionMap {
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

export type LedgerCollection = keyof LedgerCollectionMap;
export type NonEmptyCollections = readonly [LedgerCollection, ...LedgerCollection[]];

type IsUnion<T, Whole = T> = T extends unknown ? ([Whole] extends [T] ? false : true) : never;
type HasUnionMember<T extends readonly unknown[]> = T extends readonly [infer Head, ...infer Tail]
  ? IsUnion<Head> extends true
    ? true
    : HasUnionMember<Tail>
  : false;
type IsFixedTuple<T extends readonly unknown[]> = number extends T["length"] ? false : true;
type IsPreciseCollections<C extends NonEmptyCollections> =
  IsUnion<C> extends true
    ? false
    : IsFixedTuple<C> extends false
      ? false
      : HasUnionMember<C> extends true
        ? false
        : true;

export interface TransactionalReadRequest<C extends NonEmptyCollections> {
  readonly collections: IsPreciseCollections<C> extends true ? C : never;
  readonly historicalDataRequired: true;
}

export type BatchFor<C extends readonly LedgerCollection[]> = [C] extends [NonEmptyCollections]
  ? C extends NonEmptyCollections
    ? IsPreciseCollections<C> extends true
      ? { readonly [K in C[number]]: LedgerCollectionMap[K] }
      : never
    : never
  : never;

export interface TransactionalProvenance<C extends NonEmptyCollections> {
  readonly backend: "opfs-sqlite-wasm" | "indexeddb" | "tauri-sqlite" | "in-memory";
  readonly ledgerIdentity: string;
  readonly readIdentity: string;
  readonly scopeEvidence: IsPreciseCollections<C> extends true ? C : never;
  readonly historicalDataProvided: true;
  readonly transactionalEvidence: "backend-transaction-complete";
}

export type TransactionalReadErrorCode =
  | "capability-missing"
  | "scope-incomplete"
  | "transaction-failed"
  | "read-failed"
  | "write-during-read"
  | "ledger-changed"
  | "connection-closed";

export type TransactionalReadResult<C extends NonEmptyCollections> =
  | {
      readonly status: "coherent";
      readonly batch: BatchFor<C>;
      readonly provenance: TransactionalProvenance<C>;
    }
  | {
      readonly status: "unsupported";
      readonly reason: "capability-missing" | "scope-incomplete";
      readonly batch?: never;
      readonly provenance?: never;
    }
  | {
      readonly status: "invalidated";
      readonly reason: "write-during-read" | "ledger-changed" | "connection-closed";
      readonly batch?: never;
      readonly provenance?: never;
    }
  | {
      readonly status: "failed";
      readonly code: "transaction-failed" | "read-failed";
      readonly batch?: never;
      readonly provenance?: never;
    };

export interface NeutralTransactionalReadPort {
  read<C extends NonEmptyCollections>(
    request: TransactionalReadRequest<C>,
  ): Promise<TransactionalReadResult<C>>;
}

export type ScopeValidationResult =
  { readonly valid: true } | { readonly valid: false; readonly reason: "scope-incomplete" };

export function validateTransactionalReadRequest(request: unknown): ScopeValidationResult {
  if (!isRecord(request) || request.historicalDataRequired !== true) {
    return { valid: false, reason: "scope-incomplete" };
  }
  if (!Array.isArray(request.collections) || request.collections.length === 0) {
    return { valid: false, reason: "scope-incomplete" };
  }
  const seen = new Set<LedgerCollection>();
  for (const collection of request.collections) {
    if (!isLedgerCollection(collection) || seen.has(collection)) {
      return { valid: false, reason: "scope-incomplete" };
    }
    seen.add(collection);
  }
  return { valid: true };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isLedgerCollection(value: unknown): value is LedgerCollection {
  return typeof value === "string" && (LEDGER_COLLECTIONS as readonly string[]).includes(value);
}
