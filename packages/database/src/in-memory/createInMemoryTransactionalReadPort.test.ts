import { describe, expect, it } from "vitest";
import { createInMemoryTransactionalReadPort, InMemoryLedgerRepository } from "../index";
import { createDemoLedgerSeed } from "../seed/demoLedgerSeed";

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

  it("reads non-empty typed financial entities and keeps the snapshot stable", async () => {
    const repository = new InMemoryLedgerRepository();
    const seed = createDemoLedgerSeed();
    await repository.insertDemoIfEmpty(seed);
    const port = createInMemoryTransactionalReadPort(repository, "memory-seeded");
    const result = await port.read({
      collections: ["accounts", "transactions"],
      historicalDataRequired: true,
    });
    expect(result.status).toBe("coherent");
    if (result.status === "coherent") {
      expect(result.batch.accounts).toHaveLength(seed.accounts.length);
      expect(result.batch.transactions).toHaveLength(seed.transactions.length);
      const before = result.batch.accounts[0]?.name;
      const account = result.batch.accounts[0]!;
      await repository.updateAccount(account.update({ name: "changed" }));
      expect((await repository.listAccounts())[0]?.name).toBe("changed");
      expect(result.batch.accounts[0]?.name).toBe(before);
    }
  });
});
