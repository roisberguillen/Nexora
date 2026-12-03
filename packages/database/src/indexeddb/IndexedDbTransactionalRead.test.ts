import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { openIndexedDbLedger } from "./openIndexedDbLedger";
import { createDemoLedgerSeed, seedDemoLedger } from "../seed/demoLedgerSeed";

describe("IndexedDB transactional producer", () => {
  it("reads requested stores in one real readonly transaction", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-${Date.now()}` });
    try {
      const result = await ledger.repository.createTransactionalReadPort("idb-test").read({
        collections: ["accounts", "transactions", "categories"],
        historicalDataRequired: true,
      });
      expect(result.status).toBe("coherent");
      if (result.status === "coherent") {
        expect(result.provenance.backend).toBe("indexeddb");
        expect(result.provenance.transactionalEvidence).toBe("backend-transaction-complete");
        expect(result.batch).toEqual({ accounts: [], transactions: [], categories: [] });
      }
    } finally {
      await ledger.close();
    }
  });

  it("maps non-empty financial records to domain entities and preserves values", async () => {
    const ledger = await openIndexedDbLedger({ databaseName: `home013-seeded-${Date.now()}` });
    try {
      const seed = createDemoLedgerSeed();
      await seedDemoLedger(ledger.repository);
      const result = await ledger.repository.createTransactionalReadPort("idb-seeded").read({
        collections: ["accounts", "transactions", "categories"],
        historicalDataRequired: true,
      });
      expect(result.status).toBe("coherent");
      if (result.status === "coherent") {
        expect(result.batch.accounts).toHaveLength(seed.accounts.length);
        const expectedTransactions = [
          ...seed.transactions,
          ...seed.transfers.flatMap((bundle) => [
            bundle.debitTransaction,
            bundle.creditTransaction,
            ...(bundle.feeTransaction ? [bundle.feeTransaction] : []),
          ]),
        ];
        expect(result.batch.transactions).toHaveLength(expectedTransactions.length);
        expect(new Set(result.batch.transactions.map((item) => item.id)).size).toBe(
          expectedTransactions.length,
        );
        for (const expected of expectedTransactions) {
          const actual = result.batch.transactions.find((item) => item.id === expected.id);
          expect(actual?.amount.amountMinor).toBe(expected.amount.amountMinor);
          expect(actual?.amount.currency).toBe(expected.amount.currency);
          expect(actual?.kind).toBe(expected.kind);
          expect(actual?.accountId).toBe(expected.accountId);
        }
        expect(result.batch.accounts[0]).toHaveProperty("currency");
        expect(typeof result.batch.transactions[0]?.amount.amountMinor).toBe("bigint");
      }
    } finally {
      await ledger.close();
    }
  });
});
