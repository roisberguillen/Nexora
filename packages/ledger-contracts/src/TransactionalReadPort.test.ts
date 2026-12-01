import { describe, expect, it } from "vitest";
import { expectTypeOf } from "vitest";
import {
  LEDGER_COLLECTIONS,
  type BatchFor,
  type NeutralTransactionalReadPort,
  type TransactionalReadResult,
  type TransactionalReadRequest,
  type NonEmptyCollections,
  validateTransactionalReadRequest,
} from "./TransactionalReadPort";
import type { Account, Category, Transaction } from "@nexora/domain";

describe("neutral transactional read contract", () => {
  it("exposes the nine supported collections", () => {
    expect(LEDGER_COLLECTIONS).toHaveLength(9);
    expect(new Set(LEDGER_COLLECTIONS).size).toBe(9);
  });

  it("validates non-empty unique scopes without certifying a transaction", () => {
    expect(
      validateTransactionalReadRequest({ collections: ["accounts"], historicalDataRequired: true }),
    ).toEqual({ valid: true });
    expect(
      validateTransactionalReadRequest({
        collections: ["accounts", "categories"],
        historicalDataRequired: true,
      }),
    ).toEqual({ valid: true });
    expect(
      validateTransactionalReadRequest({ collections: [], historicalDataRequired: true }),
    ).toEqual({ valid: false, reason: "scope-incomplete" });
    expect(
      validateTransactionalReadRequest({
        collections: ["accounts", "accounts"],
        historicalDataRequired: true,
      }),
    ).toEqual({ valid: false, reason: "scope-incomplete" });
    expect(
      validateTransactionalReadRequest({ collections: ["unknown"], historicalDataRequired: true }),
    ).toEqual({ valid: false, reason: "scope-incomplete" });
  });

  it("fails closed for malformed runtime inputs and accepts the complete scope", () => {
    const invalidValues: readonly unknown[] = [
      null,
      undefined,
      42,
      {},
      { collections: "accounts", historicalDataRequired: true },
      { collections: ["accounts"], historicalDataRequired: false },
      { collections: ["accounts", 7], historicalDataRequired: true },
    ];
    for (const value of invalidValues) {
      expect(validateTransactionalReadRequest(value)).toEqual({
        valid: false,
        reason: "scope-incomplete",
      });
    }
    expect(
      validateTransactionalReadRequest({
        collections: [...LEDGER_COLLECTIONS],
        historicalDataRequired: true,
      }),
    ).toEqual({ valid: true });
  });

  it("derives batch keys from the requested tuple", () => {
    type Requested = BatchFor<["accounts", "transactions"]>;
    expectTypeOf<Requested["accounts"]>().toEqualTypeOf<readonly Account[]>();
    expectTypeOf<Requested["transactions"]>().toEqualTypeOf<readonly Transaction[]>();
    expectTypeOf<Requested>().not.toHaveProperty("categories");
  });

  it("rejects union members and union tuples instead of widening the batch", () => {
    // @ts-expect-error an element union cannot certify both collections
    const memberUnion: BatchFor<["accounts" | "categories"]> = { accounts: [] };
    const tupleUnion: BatchFor<["accounts"] | ["categories"]> = { accounts: [] };
    // @ts-expect-error the broad collection tuple cannot certify a complete batch
    const broad: BatchFor<readonly [import("./TransactionalReadPort").LedgerCollection]> = {
      accounts: [],
    };
    expect(memberUnion).toBeDefined();
    expect(tupleUnion).toBeDefined();
    expect(broad).toBeDefined();
    expectTypeOf<BatchFor<["accounts"] | ["categories"]>>().not.toHaveProperty("transactions");
  });

  it("supports the complete literal HOME-013 tuple without widening", () => {
    type CompleteRequest = TransactionalReadRequest<typeof LEDGER_COLLECTIONS>;
    type CompleteBatch = BatchFor<typeof LEDGER_COLLECTIONS>;
    expectTypeOf<CompleteRequest["collections"]>().toEqualTypeOf<typeof LEDGER_COLLECTIONS>();
    expectTypeOf<CompleteBatch["accounts"]>().toEqualTypeOf<readonly Account[]>();
    expectTypeOf<CompleteBatch["categories"]>().toEqualTypeOf<readonly Category[]>();
  });

  it("keeps the port declarative and read-only", () => {
    expectTypeOf<NeutralTransactionalReadPort>().toHaveProperty("read");
    expectTypeOf<NeutralTransactionalReadPort["read"]>().toBeFunction();
  });

  it("distinguishes coherent and non-coherent result branches", () => {
    const coherent: TransactionalReadResult<["categories"]> = {
      status: "coherent",
      batch: { categories: [] as readonly Category[] },
      provenance: {
        backend: "in-memory",
        ledgerIdentity: "ledger",
        readIdentity: "read",
        scopeEvidence: ["categories"],
        historicalDataProvided: true,
        transactionalEvidence: "backend-transaction-complete",
      },
    };
    expect(coherent.status).toBe("coherent");
  });

  it("rejects certified data on non-coherent branches at compile time", () => {
    // @ts-expect-error unsupported cannot expose a batch
    const unsupported: TransactionalReadResult<["accounts"]> = {
      status: "unsupported",
      reason: "scope-incomplete",
      batch: { accounts: [] },
    };
    // @ts-expect-error invalidated cannot expose provenance
    const invalidated: TransactionalReadResult<["accounts"]> = {
      status: "invalidated",
      reason: "connection-closed",
      provenance: undefined,
    };
    expect(unsupported).toBeDefined();
    expect(invalidated).toBeDefined();
  });
});

const widenedRequest: TransactionalReadRequest<NonEmptyCollections> = {
  // @ts-expect-error a widened array is not a statically complete non-empty scope
  collections: [] as readonly string[],
  historicalDataRequired: true,
};
void widenedRequest;
