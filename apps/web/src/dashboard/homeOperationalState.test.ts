import { describe, expect, it } from "vitest";
import { deriveHomeOperationalState, type HomeOperationalEvidence } from "./homeOperationalState";

const base: HomeOperationalEvidence = {
  application: "ready", financialLedgerStatus: "non-empty", repositoryAvailable: true,
  readSucceeded: true, modelAvailable: true, localStability: "stable", coherence: "not-demonstrated",
  activeMutations: 0, revisionMatches: true, connectivity: "online",
};

describe("deriveHomeOperationalState", () => {
  it("keeps a successful non-empty read unverified without coherence evidence", () => {
    const state = deriveHomeOperationalState(base);
    expect(state.ledger.snapshot).toBe("unverified");
    expect(state.ledger.classification).toBe("non-empty");
    expect(state.financial.income).toEqual({ status: "unavailable", reason: "incoherent-snapshot" });
  });

  it("allows verified classification only with explicit coherence evidence", () => {
    const state = deriveHomeOperationalState({ ...base, coherence: "demonstrated" });
    expect(state.ledger).toEqual({ repository: "available", read: "succeeded", snapshot: "verified", classification: "non-empty", localStability: "stable" });
    expect(state.financial.expense.status).toBe("unavailable");
  });

  it("does not promote unknown or failed reads", () => {
    const unknown = deriveHomeOperationalState({ ...base, financialLedgerStatus: "unknown" });
    const failed = deriveHomeOperationalState({ ...base, readSucceeded: false });
    expect(unknown.ledger.snapshot).toBe("unverified");
    expect(failed.ledger).toMatchObject({ read: "failed", snapshot: "unavailable", classification: "unknown" });
  });

  it("keeps financial values individually unavailable during mutation or stale revision", () => {
    const mutation = deriveHomeOperationalState({ ...base, activeMutations: 1 });
    const stale = deriveHomeOperationalState({ ...base, revisionMatches: false });
    expect(mutation.financial.savings).toEqual({ status: "unavailable", reason: "mutation" });
    expect(stale.financial.categories).toEqual({ status: "unavailable", reason: "stale-revision" });
  });

  it("keeps connectivity and synchronization independent from financial trust", () => {
    const state = deriveHomeOperationalState({ ...base, connectivity: "offline", synchronization: "not-configured" });
    expect(state.connectivity).toBe("offline");
    expect(state.synchronization).toBe("not-configured");
    expect(state.financial.totalExpenses.status).toBe("unavailable");
  });

  it("supports independently available values without inventing missing ones", () => {
    const state = deriveHomeOperationalState({
      ...base,
      coherence: "demonstrated",
      financial: { income: { status: "available", value: { amountMinor: 100n } as never } },
    });
    expect(state.financial.income.status).toBe("available");
    expect(state.financial.expense).toEqual({ status: "unavailable", reason: "missing-financial-evidence" });
  });
});
