import { describe, expect, it } from "vitest";
import { deriveHomeOperationalState } from "./homeOperationalState";

const ready = {
  application: "ready" as const,
  financialLedgerStatus: "non-empty" as const,
  modelAvailable: true,
  readSucceeded: true,
  activeMutations: 0,
  revisionMatches: true,
  connectivity: "online" as const,
};

describe("deriveHomeOperationalState", () => {
  it("exposes a verified non-empty model only after a stable successful read", () => {
    const state = deriveHomeOperationalState(ready);
    expect(state.ledger).toEqual({ repository: "available", read: "verified", snapshot: "available", classification: "non-empty" });
    expect(state.financialValues).toEqual({ status: "available", value: "model" });
  });

  it("keeps unknown and unavailable during a mutation", () => {
    const state = deriveHomeOperationalState({ ...ready, activeMutations: 1 });
    expect(state.ledger.read).toBe("unverified");
    expect(state.ledger.classification).toBe("unknown");
    expect(state.financialValues).toEqual({ status: "unavailable", reason: "mutation" });
  });

  it("does not convert an unverified empty observation into zero financial data", () => {
    const state = deriveHomeOperationalState({ ...ready, financialLedgerStatus: "empty", readSucceeded: false });
    expect(state.financialValues).toEqual({ status: "unavailable", reason: "read-error" });
    expect(state.ledger.classification).toBe("unknown");
  });

  it("rejects obsolete revisions and keeps the browser signal independent", () => {
    const state = deriveHomeOperationalState({ ...ready, revisionMatches: false, connectivity: "offline" });
    expect(state.financialValues.status).toBe("unavailable");
    expect(state.connectivity).toBe("offline");
    expect(state.synchronization).toBe("not-configured");
  });

  it("requires a model for an empty verified ledger", () => {
    const state = deriveHomeOperationalState({ ...ready, financialLedgerStatus: "empty", modelAvailable: false });
    expect(state.ledger.snapshot).toBe("unavailable");
    expect(state.financialValues.status).toBe("unavailable");
  });
});
