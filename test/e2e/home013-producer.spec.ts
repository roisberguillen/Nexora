import { expect, test } from "@playwright/test";

test.describe("HOME-013 browser transactional producer", () => {
  test("reads the selected IndexedDB ledger through the real browser boundary", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      window.localStorage.setItem("nexora.ledger-storage.v1", "indexeddb");
    });
    await page.goto("/?e2e=1#overview");
    const result = await page.waitForFunction(async () => {
      const read = (
        window as Window & {
          __NEXORA_E2E_TRANSACTIONAL_READ__?: () => Promise<unknown>;
        }
      ).__NEXORA_E2E_TRANSACTIONAL_READ__;
      if (read === undefined) return undefined;
      return read();
    });
    const evidence = await result.jsonValue();
    expect(evidence).toMatchObject({
      status: "coherent",
      backend: "indexeddb",
      collections: { accounts: expect.any(Number), transactions: expect.any(Number) },
    });
  });
});
