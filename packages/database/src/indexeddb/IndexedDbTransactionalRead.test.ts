import "fake-indexeddb/auto";
import { describe, expect, it } from "vitest";
import { openIndexedDbLedger } from "./openIndexedDbLedger";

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
});
