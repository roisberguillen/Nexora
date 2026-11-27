import { randomUUID } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

import {
  assertNoExistingDatabase,
  assertSafeIsolatedPlan,
  isolatedTauriPlan,
  writeIsolatedConfig,
} from "./tauri-isolation.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appRoot = path.join(root, "apps", "web");
const baseConfigPath = path.join(appRoot, "src-tauri", "tauri.conf.json");
const baseConfig = JSON.parse(readFileSync(baseConfigPath, "utf8"));
const plan = assertSafeIsolatedPlan(isolatedTauriPlan({ baseConfig, runId: randomUUID() }));
assertNoExistingDatabase(plan, existsSync, { allowExistingProduction: true });

const productionSnapshot = new Map(
  plan.productionDatabasePaths.map((candidate) => {
    if (!existsSync(candidate)) return [candidate, undefined];
    const stat = statSync(candidate);
    return [candidate, `${stat.size}:${stat.mtimeMs}`];
  }),
);

const tempDir = mkdtempSync(path.join(os.tmpdir(), "nexora-tauri-isolated-"));
const configPath = writeIsolatedConfig(plan, path.join(tempDir, "tauri.override.json"));
const cliPath = path.join(root, "node_modules", "@tauri-apps", "cli", "tauri.js");
const durationMs = Number(process.env.NEXORA_TAURI_TEST_DURATION_MS ?? 120_000);
if (!Number.isInteger(durationMs) || durationMs < 10_000 || durationMs > 900_000) {
  throw new Error("NEXORA_TAURI_TEST_DURATION_MS must be between 10000 and 900000.");
}

console.log(`TAURI_ISOLATION_IDENTIFIER=${plan.identifier}`);
console.log(`TAURI_ISOLATION_CONFIG=${configPath}`);
console.log(`TAURI_ISOLATION_DATABASE_CANDIDATES=${plan.databasePaths.join(";")}`);

const child = spawn(
  process.execPath,
  [cliPath, "dev", "--config", configPath, "--no-watch", "--no-dev-server"],
  {
    cwd: appRoot,
    env: { ...process.env, NEXORA_TAURI_ISOLATED_TEST: "1" },
    stdio: "inherit",
    windowsHide: true,
  },
);

let verifiedPath;
let productionPath;
const startedAt = Date.now();
const poll = setInterval(() => {
  verifiedPath = plan.databasePaths.find(existsSync);
  productionPath = plan.productionDatabasePaths.find((candidate) => {
    if (!existsSync(candidate)) return false;
    const stat = statSync(candidate);
    return productionSnapshot.get(candidate) !== `${stat.size}:${stat.mtimeMs}`;
  });
  if (productionPath !== undefined) {
    console.error(`TAURI_ISOLATION_FAILURE=production_database_changed:${productionPath}`);
    child.kill();
  }
  if (verifiedPath !== undefined) {
    console.log(`TAURI_ISOLATION_VERIFIED=${verifiedPath}`);
  }
  if (Date.now() - startedAt >= durationMs) child.kill();
}, 500);

const exitCode = await new Promise((resolve) => {
  child.once("exit", (code, signal) => resolve(code ?? (signal === null ? 1 : 0)));
  child.once("error", () => resolve(1));
});
clearInterval(poll);

if (productionPath !== undefined) {
  process.exitCode = 2;
} else if (verifiedPath === undefined) {
  console.error("TAURI_ISOLATION_FAILURE=test_database_not_observed");
  process.exitCode = 3;
} else {
  console.log("TAURI_ISOLATION_RESULT=verified");
  process.exitCode = exitCode === 0 ? 0 : 4;
}
