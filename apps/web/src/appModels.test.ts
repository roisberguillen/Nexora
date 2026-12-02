/// <reference types="node" />
import { DatabaseSync } from "node:sqlite";
import {
  initializeSqliteLedger,
  InMemoryLedgerRepository,
  type BrowserLedger,
  type SqliteDatabase,
} from "@nexora/database";
import { Account } from "@nexora/domain";
import { describe, expect, it, vi } from "vitest";

import { classifyFinancialLedger, loadAppModels } from "./appModels";

describe("financial ledger observation", () => {
  const empty = () => Array.from({ length: 7 }, () => [] as unknown[]);

  it("does not infer an empty ledger without a consistent observation", () => {
    expect(classifyFinancialLedger(empty(), false)).toBe("unknown");
    expect(classifyFinancialLedger(empty(), true)).toBe("empty");
  });
  it.each([0, 1, 2, 3, 4, 5, 6])("recognizes data in collection %i", (index) => {
    const collections = empty();
    collections[index]!.push({});
    expect(classifyFinancialLedger(collections, false)).toBe("non-empty");
  });
  it("treats missing collections as unknown even when another contains data", () => {
    expect(classifyFinancialLedger([[{}], [], [], [], [], [], undefined], true)).toBe("unknown");
  });
});

describe("loadAppModels", () => {
  it("derives empty and non-empty through a real SQLite repository", async () => {
    const database = new DatabaseSync(":memory:");
    const adapter: SqliteDatabase = {
      async execute(sql) {
        database.exec(sql);
      },
      async query<Row extends object>(sql: string, parameters = []) {
        return database.prepare(sql).all(...parameters) as unknown as readonly Row[];
      },
      async run(sql, parameters = []) {
        database.prepare(sql).run(...parameters);
      },
    };
    try {
      const { repository } = await initializeSqliteLedger({ database: adapter });
      const ledger = {
        repository,
        storageKind: "opfs",
        schemaVersion: 1,
        close: async () => {},
      } as BrowserLedger;
      expect((await loadAppModels(ledger)).financialLedgerStatus).toBe("empty");
      await repository.saveAccount(
        Account.create({
          id: "sqlite-account",
          name: "Synthetic",
          type: "checking",
          currency: "EUR",
        }),
      );
      expect((await loadAppModels(ledger)).financialLedgerStatus).toBe("non-empty");
    } finally {
      database.close();
    }
  });
  it("uses an adapter absence proof for an empty ledger", async () => {
    const repository = Object.assign(new InMemoryLedgerRepository(), {
      hasFinancialEntities: vi.fn(async () => false),
    });
    const ledger = {
      repository,
      storageKind: "indexeddb",
      schemaVersion: 1,
      close: async () => {},
    } as BrowserLedger;
    expect((await loadAppModels(ledger)).financialLedgerStatus).toBe("empty");
    await ledger.repository.saveAccount(
      Account.create({ id: "synthetic", name: "Synthetic", type: "checking", currency: "EUR" }),
    );
    expect((await loadAppModels(ledger)).financialLedgerStatus).toBe("non-empty");
  });

  it("does not publish empty when another writer appears between model and presence reads", async () => {
    const repository = new InMemoryLedgerRepository();
    const ledger = {
      repository: Object.assign(repository, {
        hasFinancialEntities: async () => {
          await repository.saveAccount(
            Account.create({ id: "late", name: "Late", type: "checking", currency: "EUR" }),
          );
          return true;
        },
      }),
      storageKind: "indexeddb",
      schemaVersion: 1,
      close: async () => {},
    } as BrowserLedger;
    expect((await loadAppModels(ledger)).financialLedgerStatus).toBe("unknown");
  });

  it("propagates an atomic presence read error", async () => {
    const repository = Object.assign(new InMemoryLedgerRepository(), {
      hasFinancialEntities: vi.fn().mockRejectedValue(new Error("presence read failed")),
    });
    const ledger = {
      repository,
      storageKind: "indexeddb",
      schemaVersion: 1,
      close: async () => {},
    } as BrowserLedger;
    await expect(loadAppModels(ledger)).rejects.toThrow("presence read failed");
  });
  it("does not treat an invalid presence result as proof of emptiness", async () => {
    const repository = Object.assign(new InMemoryLedgerRepository(), {
      hasFinancialEntities: vi.fn().mockResolvedValue(undefined),
    });
    const ledger = {
      repository,
      storageKind: "indexeddb",
      schemaVersion: 1,
      close: async () => {},
    } as BrowserLedger;
    expect((await loadAppModels(ledger)).financialLedgerStatus).toBe("unknown");
  });
  it("propaga il fallimento del repository senza inventare dati di fallback", async () => {
    const ledger = {
      repository: {
        listAccounts: async () => Promise.reject(new Error("repository unavailable")),
      },
    } as unknown as BrowserLedger;

    await expect(loadAppModels(ledger)).rejects.toMatchObject({
      code: "NX-READ-ACCOUNTS",
      name: "LedgerReadError",
    });
  });
});
