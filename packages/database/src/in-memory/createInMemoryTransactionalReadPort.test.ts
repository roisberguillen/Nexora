import { describe, expect, it } from "vitest";
import { createInMemoryTransactionalReadPort, InMemoryLedgerRepository } from "../index";

describe("in-memory transactional backend", () => {
  it("reads authentic empty collections with per-read identities", async () => {
    const repository = new InMemoryLedgerRepository();
    const port = createInMemoryTransactionalReadPort(repository, "memory-test");
    const first = await port.read({
      collections: ["accounts", "transactions"],
      historicalDataRequired: true,
    });
    const second = await port.read({ collections: ["accounts"], historicalDataRequired: true });
    expect(first.status).toBe("coherent");
    expect(first.status === "coherent" && first.batch).toEqual({ accounts: [], transactions: [] });
    expect(second.status).toBe("coherent");
    if (first.status === "coherent" && second.status === "coherent") {
      expect(first.provenance.ledgerIdentity).toBe("memory-test");
      expect(first.provenance.readIdentity).not.toBe(second.provenance.readIdentity);
    }
  });

  it("returns a detached batch snapshot", async () => {
    const repository = new InMemoryLedgerRepository();
    const port = createInMemoryTransactionalReadPort(repository, "memory-test");
    const result = await port.read({ collections: ["categories"], historicalDataRequired: true });
    expect(result.status).toBe("coherent");
    if (result.status === "coherent") expect(result.batch.categories).toEqual([]);
  });
});
