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

export interface TransactionalCollectionReader {
  readonly evidence: TransactionalReadEvidence;
  readonly readAtomically: (
    collections: readonly LedgerCollection[],
  ) => Promise<Readonly<Partial<LedgerCollectionMap>>>;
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

      try {
        const batch = await reader.readAtomically(request.collections);
        for (const collection of request.collections) {
          if (!Object.prototype.hasOwnProperty.call(batch, collection)) {
            return { status: "unsupported", reason: "scope-incomplete" };
          }
        }
        return {
          status: "coherent",
          batch: batch as BatchFor<C>,
          provenance: {
            ...reader.evidence,
            scopeEvidence: request.collections,
          },
        };
      } catch (cause) {
        const reason = cause instanceof Error ? cause.message : "";
        if (reason.includes("write-during-read"))
          return { status: "invalidated", reason: "write-during-read" };
        if (reason.includes("ledger-changed"))
          return { status: "invalidated", reason: "ledger-changed" };
        if (reason.includes("connection-closed"))
          return { status: "invalidated", reason: "connection-closed" };
        if (reason.includes("transaction-failed"))
          return { status: "failed", code: "transaction-failed" };
        return { status: "failed", code: "read-failed" };
      }
    },
  };
}
