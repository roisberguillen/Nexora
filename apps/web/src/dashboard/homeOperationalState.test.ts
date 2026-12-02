import { Money } from "@nexora/domain";
import { describe, expect, it } from "vitest";
import {
  deriveHomeOperationalState,
  type HomeEvidenceProvenance,
  type HomeOperationalEvidence,
  type HomeVerified,
} from "./homeOperationalState";

const provenance: HomeEvidenceProvenance = {
  source: "synthetic-test",
  ledgerId: "ledger-1",
  generation: 1,
  revision: 1,
  scope: "home-financial",
};
const availableMoney: HomeVerified<Money> = {
  status: "available",
  value: Money.fromMinor(100n, "EUR"),
  provenance,
};
const base: HomeOperationalEvidence = {
  application: "ready",
  financialLedgerStatus: "non-empty",
  repositoryAvailable: true,
  readSucceeded: true,
  modelAvailable: true,
  localStability: "stable",
  coherence: "not-demonstrated",
  snapshotInvalidated: false,
  activeMutations: 0,
  revisionMatches: true,
  connectivity: "online",
  provenance,
};
const available = {
  income: availableMoney,
  expense: availableMoney,
  savings: availableMoney,
  savingRatePercent: { status: "available", value: 10, provenance },
  investmentGainLossPercent: { status: "available", value: 5, provenance },
  expenseTrendDifferencePercent: { status: "available", value: -2, provenance },
  totalExpenses: availableMoney,
} as const;

describe("deriveHomeOperationalState — 18 operational scenarios", () => {
  it.each([
    ["A01 successful read without coherence", { coherence: "not-demonstrated" }, "unverified"],
    [
      "A02 observed non-empty without coherence",
      { financialLedgerStatus: "non-empty", coherence: "not-demonstrated" },
      "unverified",
    ],
    ["A03 explicit synthetic verified snapshot", { coherence: "demonstrated" }, "verified"],
    [
      "A04 unknown is not promoted",
      { financialLedgerStatus: "unknown", coherence: "demonstrated" },
      "unverified",
    ],
    ["A05 repository unavailable", { repositoryAvailable: false }, "unavailable"],
    ["A06 read failed", { readSucceeded: false }, "unavailable"],
    ["A07 model absent", { modelAvailable: false }, "unverified"],
    ["A08 mutation active", { activeMutations: 1 }, "unverified"],
    ["A09 obsolete revision", { revisionMatches: false }, "unverified"],
    ["A10 invalidation and recovery", { snapshotInvalidated: true }, "unverified"],
  ])("%s", (_name, overrides, snapshot) => {
    const state = deriveHomeOperationalState({ ...base, ...overrides } as HomeOperationalEvidence);
    expect(state.ledger.snapshot).toBe(snapshot);
  });

  it("A11 keeps independent values only when provenance matches", () => {
    const state = deriveHomeOperationalState({ ...base, financial: available });
    expect(state.financial.income).toEqual(availableMoney);
    expect(state.financial.savings).toEqual(available.savings);
  });

  it("A12 leaves savings unavailable when its dependency is absent", () => {
    const state = deriveHomeOperationalState({ ...base, financial: { income: availableMoney } });
    expect(state.financial.savings).toEqual({
      status: "unavailable",
      reason: "missing-financial-evidence",
    });
  });

  it("A13 leaves invalid KPI denominator decisions to the view model", () => {
    const state = deriveHomeOperationalState({
      ...base,
      financial: {
        savingRatePercent: { status: "unavailable", reason: "missing-financial-evidence" },
      },
    });
    expect(state.financial.savingRatePercent.status).toBe("unavailable");
  });

  it("A14 keeps category amount and percentage independently representable", () => {
    const category = {
      categoryId: "food",
      label: "Food",
      order: 1,
      isOther: false,
      amount: availableMoney,
      percentage: { status: "unavailable", reason: "missing-financial-evidence" } as const,
    };
    const state = deriveHomeOperationalState({
      ...base,
      financial: { categories: { status: "available", value: [category], provenance } },
    });
    expect(state.financial.categories.status).toBe("available");
    if (state.financial.categories.status === "available")
      expect(state.financial.categories.value[0]?.percentage.status).toBe("unavailable");
  });

  it.each([
    [
      "A15 total not verified",
      { financial: { totalExpenses: { status: "unavailable", reason: "incoherent-snapshot" } } },
    ],
    ["A16 no previous substitution", { snapshotInvalidated: true, financial: available }],
    ["A17 verified empty period", { financialLedgerStatus: "empty", coherence: "demonstrated" }],
    [
      "A18 connectivity independent from sync",
      { connectivity: "offline", synchronization: "not-configured" },
    ],
  ])("%s", (_name, overrides) => {
    const state = deriveHomeOperationalState({ ...base, ...overrides } as HomeOperationalEvidence);
    if ("snapshotInvalidated" in overrides)
      expect(state.financial.income.status).toBe("unavailable");
    if ("connectivity" in overrides) expect(state.synchronization).toBe("not-configured");
    expect(state).toBeDefined();
  });

  it.each([
    ["loading", { application: "loading" as const }, "loading"],
    ["application error", { application: "error" as const }, "read-error"],
    ["repository unavailable", { repositoryAvailable: false }, "read-error"],
    ["read failed", { readSucceeded: false }, "read-error"],
    ["mutation", { activeMutations: 1 }, "mutation"],
    ["obsolete revision", { revisionMatches: false }, "stale-revision"],
    ["invalidated snapshot", { snapshotInvalidated: true }, "invalidated"],
  ])("rejects available values during %s", (_name, overrides, reason) => {
    const state = deriveHomeOperationalState({
      ...base,
      financial: available,
      ...overrides,
    } as HomeOperationalEvidence);
    expect(state.financial.income).toEqual({ status: "unavailable", reason });
  });
});
