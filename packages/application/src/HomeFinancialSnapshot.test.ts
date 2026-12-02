import { describe, expect, it } from "vitest";
import {
  HOME_FINANCIAL_COLLECTIONS,
  type HomeFinancialSnapshot,
  type HomeFinancialSnapshotResult,
} from "./HomeFinancialSnapshot";

const emptySnapshot = (): HomeFinancialSnapshot => ({
  accounts: [],
  transactions: [],
  transfers: [],
  transactionSplits: [],
  categories: [],
  investmentPositions: [],
  budgets: [],
  loans: [],
  recurringRules: [],
});

describe("HomeFinancialSnapshot additive contract", () => {
  it("requires all nine readonly collections in the coherent branch", () => {
    const result: HomeFinancialSnapshotResult = {
      status: "coherent",
      snapshot: emptySnapshot(),
      provenance: {
        backend: "in-memory",
        ledgerIdentity: "test-ledger",
        readIdentity: "read-1",
        scope: {
          kind: "home-financial-v1",
          collections: HOME_FINANCIAL_COLLECTIONS,
          currentPeriod: "2026-08",
          previousPeriod: "2026-07",
          currency: "EUR",
          financialMonthStartDay: 1,
          historicalDataRequired: true,
        },
        transactionalEvidence: "backend-transaction-complete",
      },
    };
    expect(Object.keys(result.snapshot)).toHaveLength(9);
  });

  const nonCoherent: readonly HomeFinancialSnapshotResult[] = [
    { status: "unsupported", reason: "capability-missing" },
    { status: "unsupported", reason: "scope-incomplete" },
    { status: "invalidated", reason: "request-obsolete" },
    { status: "failed", code: "read-failed" },
  ];
  it.each(nonCoherent)("keeps non-coherent branches free of a certified snapshot", (result) => {
    expect(result).not.toHaveProperty("snapshot");
  });

  it("preserves legacy capability optionality", () => {
    const legacyRepository = { listAccounts: async () => [] };
    expect("readHomeFinancialSnapshot" in legacyRepository).toBe(false);
  });

  it("does not make the application revision a transaction certificate", () => {
    const result: HomeFinancialSnapshotResult = {
      status: "coherent",
      snapshot: emptySnapshot(),
      provenance: {
        backend: "in-memory",
        ledgerIdentity: "ledger",
        readIdentity: "read",
        scope: {
          kind: "home-financial-v1",
          collections: HOME_FINANCIAL_COLLECTIONS,
          currentPeriod: "2026-08",
          previousPeriod: "2026-07",
          currency: "EUR",
          financialMonthStartDay: 1,
          historicalDataRequired: true,
        },
        transactionalEvidence: "backend-transaction-complete",
        applicationRevision: 4,
      },
    };
    expect(result.provenance.transactionalEvidence).toBe("backend-transaction-complete");
    expect(result.provenance.applicationRevision).toBe(4);
  });
});
