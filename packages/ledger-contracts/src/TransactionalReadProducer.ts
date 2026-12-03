import type {
  BatchFor,
  LedgerCollection,
  LedgerCollectionMap,
  NeutralTransactionalReadPort,
  NonEmptyCollections,
  TransactionalReadRequest,
  TransactionalReadResult,
} from "./TransactionalReadPort";
import { validateTransactionalReadRequest } from "./TransactionalReadPort";

export interface TransactionalReadEvidence {
  readonly backend: "opfs-sqlite-wasm" | "indexeddb" | "tauri-sqlite" | "in-memory";
  readonly ledgerIdentity: string;
  readonly readIdentity: string;
  readonly historicalDataProvided: true;
  readonly transactionalEvidence: "backend-transaction-complete";
}

export type TransactionalProducerFailure =
  | "write-during-read"
  | "ledger-changed"
  | "connection-closed"
  | "transaction-failed"
  | "read-failed";

export class TransactionalReadFailure extends Error {
  public constructor(public readonly code: TransactionalProducerFailure) {
    super(code);
    this.name = "TransactionalReadFailure";
  }
}

export interface TransactionalCollectionReader {
  readonly readAtomically: (collections: readonly LedgerCollection[]) => Promise<{
    readonly batch: Readonly<Partial<LedgerCollectionMap>>;
    readonly evidence: TransactionalReadEvidence;
  }>;
}

/**
 * Creates the neutral producer from a backend-owned atomic read boundary.
 * The callback must execute all requested collections in one verified transaction;
 * this layer deliberately cannot manufacture that guarantee from independent reads.
 */
export function createTransactionalReadPort(
  reader: TransactionalCollectionReader,
): NeutralTransactionalReadPort {
  return {
    async read<C extends NonEmptyCollections>(
      request: TransactionalReadRequest<C>,
    ): Promise<TransactionalReadResult<C>> {
      const validation = validateTransactionalReadRequest(request);
      if (!validation.valid) return { status: "unsupported", reason: validation.reason };
      const stableScope = [...request.collections] as NonEmptyCollections;

      try {
        const completed = await reader.readAtomically(stableScope);
        const batch = completed.batch;
        const evidence = completed.evidence;
        const validBackend = [
          "opfs-sqlite-wasm",
          "indexeddb",
          "tauri-sqlite",
          "in-memory",
        ].includes(evidence.backend);
        if (
          !validBackend ||
          typeof evidence.ledgerIdentity !== "string" ||
          evidence.ledgerIdentity.trim() === "" ||
          typeof evidence.readIdentity !== "string" ||
          evidence.readIdentity.trim() === "" ||
          evidence.historicalDataProvided !== true ||
          evidence.transactionalEvidence !== "backend-transaction-complete"
        )
          return { status: "failed", code: "read-failed" };
        const keys = Object.keys(batch);
        if (
          keys.some((key) => !stableScope.includes(key as LedgerCollection)) ||
          keys.length !== stableScope.length
        )
          return { status: "unsupported", reason: "scope-incomplete" };
        for (const collection of stableScope) {
          if (
            !Object.prototype.hasOwnProperty.call(batch, collection) ||
            !Array.isArray(batch[collection])
          ) {
            return { status: "unsupported", reason: "scope-incomplete" };
          }
        }
        return {
          status: "coherent",
          batch: batch as BatchFor<C>,
          provenance: {
            ...evidence,
            scopeEvidence: stableScope as never,
          },
        };
      } catch (cause) {
        if (cause instanceof TransactionalReadFailure) {
          if (
            cause.code === "write-during-read" ||
            cause.code === "ledger-changed" ||
            cause.code === "connection-closed"
          )
            return { status: "invalidated", reason: cause.code };
          if (cause.code === "transaction-failed") return { status: "failed", code: cause.code };
        }
        return { status: "failed", code: "read-failed" };
      }
    },
  };
}
