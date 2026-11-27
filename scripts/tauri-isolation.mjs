import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";

export const PRODUCTION_IDENTIFIER = "com.rgpictures.nexora";
export const TEST_IDENTIFIER_PREFIX = `${PRODUCTION_IDENTIFIER}.test.`;
export const TEST_DATABASE_URL = "sqlite:nexora.db";

function requireAbsoluteDirectory(value, label) {
  if (typeof value !== "string" || value.length === 0 || !path.isAbsolute(value)) {
    throw new Error(`${label} must be an absolute path.`);
  }
  const resolved = path.resolve(value);
  if (resolved.split(path.sep).includes("..")) {
    throw new Error(`${label} must not contain parent traversal.`);
  }
  return resolved;
}

function safeRunId(runId) {
  if (typeof runId !== "string" || !/^[0-9a-f-]{36}$/i.test(runId)) {
    throw new Error("The isolated Tauri run id must be a UUID.");
  }
  return runId.toLowerCase();
}

export function windowsDataRoots(env = process.env) {
  const roots = [
    env.APPDATA,
    env.LOCALAPPDATA,
    path.join(os.homedir(), "AppData", "Roaming"),
    path.join(os.homedir(), "AppData", "Local"),
  ].filter((value) => typeof value === "string" && value.length > 0);
  return [...new Set(roots.map((value) => path.resolve(value)))];
}

export function isolatedTauriPlan({ baseConfig, runId = randomUUID(), env = process.env } = {}) {
  if (baseConfig?.identifier !== PRODUCTION_IDENTIFIER) {
    throw new Error("The production Tauri identifier is not the expected Nexora identifier.");
  }
  const normalizedRunId = safeRunId(runId);
  const identifier = `${TEST_IDENTIFIER_PREFIX}${normalizedRunId}`;
  const roots = process.platform === "win32" ? windowsDataRoots(env) : [os.tmpdir()];
  const appDataDirs = roots.map((root) => path.join(root, identifier));
  const databasePaths = appDataDirs.map((directory) => path.join(directory, "nexora.db"));
  const productionDatabasePaths = roots.map((root) =>
    path.join(root, PRODUCTION_IDENTIFIER, "nexora.db"),
  );

  return {
    identifier,
    runId: normalizedRunId,
    databaseUrl: TEST_DATABASE_URL,
    appDataDirs,
    databasePaths,
    productionDatabasePaths,
    override: {
      identifier,
      productName: `${baseConfig.productName ?? "Nexora"} Isolated Test`,
      build: {
        beforeDevCommand: "",
        devUrl: baseConfig.build?.devUrl ?? "http://127.0.0.1:5173",
        frontendDist: baseConfig.build?.frontendDist,
      },
      bundle: { active: false },
    },
  };
}

export function assertSafeIsolatedPlan(plan) {
  if (!plan?.identifier?.startsWith(TEST_IDENTIFIER_PREFIX)) {
    throw new Error("The Tauri identifier is not isolated from production.");
  }
  if (plan.identifier === PRODUCTION_IDENTIFIER || plan.databaseUrl !== TEST_DATABASE_URL) {
    throw new Error("The isolated plan would use the production database identity.");
  }
  if (plan.override?.build?.beforeDevCommand !== "" || plan.override?.bundle?.active !== false) {
    throw new Error("The isolated plan must disable automatic commands and bundling.");
  }
  for (const directory of plan.appDataDirs ?? []) {
    requireAbsoluteDirectory(directory, "isolated app-data directory");
    if (directory.endsWith(path.join(PRODUCTION_IDENTIFIER))) {
      throw new Error("The isolated app-data directory resolves to production.");
    }
  }
  return plan;
}

export function assertNoExistingDatabase(
  plan,
  exists = existsSync,
  { allowExistingProduction = false } = {},
) {
  const existingProduction = plan.productionDatabasePaths.filter(exists);
  if (!allowExistingProduction && existingProduction.length > 0) {
    throw new Error(
      `Refusing isolated Tauri start because production SQLite exists: ${existingProduction.join(", ")}`,
    );
  }
  const existingTest = plan.databasePaths.filter(exists);
  if (existingTest.length > 0) {
    throw new Error(
      `Refusing isolated Tauri start because the generated test identity is not fresh: ${existingTest.join(", ")}`,
    );
  }
  return true;
}

export function writeIsolatedConfig(plan, destination) {
  assertSafeIsolatedPlan(plan);
  const absoluteDestination = requireAbsoluteDirectory(
    path.dirname(destination),
    "config directory",
  );
  if (!absoluteDestination.startsWith(path.resolve(os.tmpdir()))) {
    throw new Error("The isolated Tauri config must be written below the OS temp directory.");
  }
  mkdirSync(absoluteDestination, { recursive: true });
  writeFileSync(destination, `${JSON.stringify(plan.override, null, 2)}\n`, "utf8");
  return path.resolve(destination);
}
