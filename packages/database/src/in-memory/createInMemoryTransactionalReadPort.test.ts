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
      const before = result.batch.accounts[0]?.name;
      const account = result.batch.accounts[0]!;
      await repository.updateAccount(account.update({ name: "changed" }));
      expect((await repository.findAccountById(account.id))?.name).toBe("changed");
      expect(result.batch.accounts[0]?.name).toBe(before);
    }
  });

  it("keeps read identities distinct across ports sharing a ledger identity", async () => {
    const repository = new InMemoryLedgerRepository();
    const first = await createInMemoryTransactionalReadPort(repository, "shared").read({
      collections: ["accounts"],
      historicalDataRequired: true,
    });
    const second = await createInMemoryTransactionalReadPort(repository, "shared").read({
      collections: ["accounts"],
      historicalDataRequired: true,
    });
    if (first.status === "coherent" && second.status === "coherent")
      expect(first.provenance.readIdentity).not.toBe(second.provenance.readIdentity);
  });
});
