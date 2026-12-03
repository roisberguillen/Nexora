import { describe, expect, it } from "vitest";
import {
  createTransactionalReadPort,
  TransactionalReadFailure,
  type TransactionalCollectionReader,
} from "./TransactionalReadProducer";

const evidence = {
  backend: "in-memory" as const,
  ledgerIdentity: "ledger-1",
  readIdentity: "read-1",
  historicalDataProvided: true as const,
  transactionalEvidence: "backend-transaction-complete" as const,
};

function reader(
  readAtomically: TransactionalCollectionReader["readAtomically"],
): TransactionalCollectionReader {
  return { readAtomically };
}

describe("transactional read producer", () => {
  it("returns a coherent scoped batch with complete provenance", async () => {
    const port = createTransactionalReadPort(
      reader(async () => ({ batch: { accounts: [{ id: "a" }] as never }, evidence })),
    );
    const result = await port.read({ collections: ["accounts"], historicalDataRequired: true });
    expect(result).toEqual({
      status: "coherent",
      batch: { accounts: [{ id: "a" }] },
      provenance: { ...evidence, scopeEvidence: ["accounts"] },
    });
  });

  it("fails closed for incomplete, duplicate, empty and unknown scopes", async () => {
    const port = createTransactionalReadPort(
      reader(async () => ({ batch: { accounts: [] as never }, evidence })),
    );
    for (const request of [
      { collections: [], historicalDataRequired: true },
      { collections: ["accounts", "accounts"], historicalDataRequired: true },
      { collections: ["unknown"], historicalDataRequired: true },
      { collections: ["accounts"] },
    ]) {
      const result = await port.read(request as never);
      expect(result).toEqual({ status: "unsupported", reason: "scope-incomplete" });
    }
  });

  it("does not emit a partial batch when the backend omits a requested collection", async () => {
    const port = createTransactionalReadPort(
      reader(async () => ({ batch: { accounts: [] as never }, evidence })),
    );
    const result = await port.read({
      collections: ["accounts", "categories"],
      historicalDataRequired: true,
    } as never);
    expect(result).toEqual({ status: "unsupported", reason: "scope-incomplete" });
  });

  it("stabilizes scope before an asynchronous reader can mutate the caller array", async () => {
    const collections = ["accounts"];
    let received: readonly string[] = [];
    let release!: () => void;
    const suspended = new Promise<void>((resolve) => {
      release = resolve;
    });
    const port = createTransactionalReadPort({
      readAtomically: async (scope) => {
        received = scope;
        await suspended;
        return { batch: { accounts: [] as never }, evidence };
      },
    });
    const pending = port.read({
      collections: collections as ["accounts"],
      historicalDataRequired: true,
    });
    collections[0] = "categories";
    release();
    const result = await pending;
    expect(received).toEqual(["accounts"]);
    expect(result.status).toBe("coherent");
    if (result.status === "coherent") {
      expect(result.batch).toEqual({ accounts: [] });
      expect(result.provenance.scopeEvidence).toEqual(["accounts"]);
    }
  });

  it("rejects invalid provenance without batch or provenance", async () => {
    const port = createTransactionalReadPort({
      readAtomically: async () => ({
        batch: { accounts: [] as never },
        evidence: { ...evidence, backend: "unknown" as never },
      }),
    });
    await expect(
      port.read({ collections: ["accounts"], historicalDataRequired: true }),
    ).resolves.toEqual({
      status: "failed",
      code: "read-failed",
    });
  });

  it.each([
    ["ledgerIdentity", { ledgerIdentity: " " }],
    ["readIdentity", { readIdentity: "" }],
    ["historicalDataProvided", { historicalDataProvided: false }],
    ["transactionalEvidence", { transactionalEvidence: "other" }],
  ])("rejects invalid provenance field %s", async (_field, override) => {
    const port = createTransactionalReadPort({
      readAtomically: async () => ({
        batch: { accounts: [] as never },
        evidence: { ...evidence, ...override } as never,
      }),
    });
    await expect(
      port.read({ collections: ["accounts"], historicalDataRequired: true }),
    ).resolves.toMatchObject({ status: "failed" });
  });

  it.each([
    ["write-during-read", "invalidated", "write-during-read"],
    ["ledger-changed", "invalidated", "ledger-changed"],
    ["connection-closed", "invalidated", "connection-closed"],
    ["transaction-failed", "failed", "transaction-failed"],
    ["other failure", "failed", "read-failed"],
  ])("classifies %s without provenance", async (message, status, reason) => {
    const port = createTransactionalReadPort(
      reader(async () => {
        throw message === "other failure"
          ? new Error(message)
          : new TransactionalReadFailure(message as never);
      }),
    );
    const result = await port.read({ collections: ["accounts"], historicalDataRequired: true });
    expect(result).toEqual(
      status === "invalidated" ? { status, reason } : { status, code: reason },
    );
  });
});
