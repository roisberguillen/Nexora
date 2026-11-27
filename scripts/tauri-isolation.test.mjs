import { randomUUID } from "node:crypto";
import assert from "node:assert/strict";
import test from "node:test";

import {
  PRODUCTION_IDENTIFIER,
  TEST_DATABASE_URL,
  TEST_IDENTIFIER_PREFIX,
  assertNoExistingDatabase,
  assertSafeIsolatedPlan,
  isolatedTauriPlan,
} from "./tauri-isolation.mjs";

const baseConfig = {
  identifier: PRODUCTION_IDENTIFIER,
  productName: "Nexora",
  build: { devUrl: "http://127.0.0.1:5173", frontendDist: "../dist" },
};

test("uses a fresh non-production identifier and keeps the relative SQLite contract", () => {
  const plan = isolatedTauriPlan({ baseConfig, runId: randomUUID() });

  assert.match(plan.identifier, new RegExp(`^${TEST_IDENTIFIER_PREFIX}`));
  assert.notEqual(plan.identifier, PRODUCTION_IDENTIFIER);
  assert.equal(plan.databaseUrl, TEST_DATABASE_URL);
  assert.equal(plan.override.build.beforeDevCommand, "");
  assert.equal(plan.override.bundle.active, false);
  assert.equal(assertSafeIsolatedPlan(plan), plan);
});

test("rejects an invalid or production identity before launch", () => {
  assert.throws(() => isolatedTauriPlan({ baseConfig, runId: "../personal-db" }), /UUID/);
  assert.throws(
    () => isolatedTauriPlan({ baseConfig: { ...baseConfig, identifier: "com.example.other" } }),
    /production Tauri identifier/,
  );
});

test("fails closed when a production or reused test database is present", () => {
  const plan = isolatedTauriPlan({ baseConfig, runId: randomUUID() });
  assert.throws(
    () => assertNoExistingDatabase(plan, (candidate) => candidate === plan.databasePaths[0]),
    /generated test identity/,
  );
  assert.throws(
    () =>
      assertNoExistingDatabase(plan, (candidate) => candidate === plan.productionDatabasePaths[0]),
    /production SQLite/,
  );
  assert.equal(
    assertNoExistingDatabase(plan, (candidate) => candidate === plan.productionDatabasePaths[0], {
      allowExistingProduction: true,
    }),
    true,
  );
});
