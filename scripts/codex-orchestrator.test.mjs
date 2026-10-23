import assert from "node:assert/strict";
import { mkdir, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";

import {
  classifyTask,
  createCheckpoint,
  findNextRoadmapPhase,
  formatClassification,
  parseRoadmapTasks,
  resolveNextTask,
  canAdvance,
  loadPolicy,
  parseYamlSubset,
  validateRepository,
} from "./codex-orchestrator.mjs";

const root = path.resolve(import.meta.dirname, "..");

async function classify(task, files = []) {
  return classifyTask(await loadPolicy(root), { task, files });
}

test("routing policy is valid JSON-compatible YAML", async () => {
  const source = await readFile(
    path.join(root, ".codex/orchestration/routing-policy.yaml"),
    "utf8",
  );
  assert.equal(parseYamlSubset(source).version, 1);
});

test("classifies representative tasks and does not promise model switching", async () => {
  const policy = await loadPolicy(root);
  const examples = [
    ["allinea il padding della card", "ui_layout", "ECONOMY"],
    ["aggiungi una migrazione SQLite additiva", "database_migration", "ADVANCED"],
    ["implementa Google Drive con cartella scelta", "google_drive", "ADVANCED"],
    ["sincronizzazione operation log del Local Hub", "local_hub", "CRITICAL"],
  ];
  for (const [task, category, profile] of examples) {
    const result = classifyTask(policy, { task, phase: "test" });
    assert.equal(result.category, category);
    assert.equal(result.profile, profile);
    assert.equal(result.switchNecessary, false);
    assert.match(formatClassification(result), /Switch necessario: no/);
  }
});

test("classifies Italian Home visual hierarchy as UI layout", async () => {
  const result = await classify("Analizza la gerarchia visiva della Home Bilriva");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ECONOMY");
});

test("classifies English visual hierarchy as UI layout", async () => {
  const result = await classify("Analyze the visual hierarchy of Bilriva Home");
  assert.equal(result.category, "ui_layout");
});

test("classifies a UI UX specification as UI layout", async () => {
  const result = await classify("Prepara una specifica UI/UX per la Home Bilriva");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ECONOMY");
});

test("route ignores clearly negated Italian synchronization scope but keeps risk", async () => {
  const result = await classify("Analizza UI/UX senza modificare sincronizzazione");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("route ignores clearly negated English synchronization scope but keeps risk", async () => {
  const result = await classify("Analyze UI/UX without touching synchronization");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("route ignores clearly negated backup scope but keeps advanced risk", async () => {
  const result = await classify("Analyze UI/UX without changing backup");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ADVANCED");
  assert.equal(result.dataRisk, "medium");
});

test("ambiguous no backup is not neutralized", async () => {
  const result = await classify("Analyze UI/UX, no backup");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ADVANCED");
  assert.equal(result.dataRisk, "medium");
});

test("ambiguous non sincronizzazione remains critical", async () => {
  const result = await classify("Analizza UI/UX, non sincronizzazione");
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("positive synchronization remains critical", async () => {
  const result = await classify("Analyze UI/UX and verify synchronization");
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("positive Italian synchronization remains critical", async () => {
  const result = await classify("Verifica operativa sincronizzazione italiana");
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
});

test("positive Local Hub remains critical", async () => {
  const result = await classify("Verifica una regressione nel Local Hub");
  assert.equal(result.category, "local_hub");
  assert.equal(result.profile, "CRITICAL");
});

test("positive pairing preserves Local Hub route after negated scope", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare Local Hub, ma correggi un problema di pairing",
  );
  assert.equal(result.category, "local_hub");
  assert.equal(result.profile, "CRITICAL");
});

test("positive synchronization outside negated scope remains critical", async () => {
  const result = await classify(
    "Senza modificare synchronization, verifica synchronization replay",
  );
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
});

test("conflict recovery remains a critical synchronization task", async () => {
  const result = await classify("Esegui conflict recovery");
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
});

test("data loss terms are never neutralized", async () => {
  const result = await classify("Analyze UI/UX, do not delete data");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "high");
});

test("file-derived Tauri risk is never neutralized", async () => {
  const result = await classify("Analyze UI/UX without modifying Local Hub", [
    "apps/web/src-tauri/src/lib.rs",
  ]);
  assert.equal(result.category, "tauri_desktop");
  assert.equal(result.profile, "CRITICAL");
});

test("sync is not matched inside syncing", async () => {
  const result = await classify("Analyze UI/UX with syncing behavior");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ECONOMY");
});

test("sync-service is treated conservatively as an identifier", async () => {
  const result = await classify("Analyze UI/UX with sync-service behavior");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ECONOMY");
});

test("partial action without a scope term does not neutralize anything", async () => {
  const result = await classify("Analyze UI/UX without modifying");
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ECONOMY");
});

test("English without modifying and without touching forms are supported", async () => {
  const first = await classify("Analyze UI/UX without modifying synchronization");
  const second = await classify("Analyze UI/UX without touching synchronization");
  assert.equal(first.category, "ui_layout");
  assert.equal(second.category, "ui_layout");
  assert.equal(first.profile, "CRITICAL");
  assert.equal(second.profile, "CRITICAL");
});

test("neutralizes a coordinated Italian exclusion list", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione, Local Hub e backup",
  );
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("neutralizes the exact Bilriva Home exclusion list", async () => {
  const result = await classify(
    "Prepara la specifica UI/UX della Home Bilriva v2 senza modificare sincronizzazione, Local Hub, backup, database o ledger.",
  );
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("neutralizes a coordinated English exclusion list", async () => {
  const result = await classify(
    "Analyze UI/UX without changing synchronization, Local Hub and backup",
  );
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "medium");
});

test("keeps Local Hub when a pairing operation follows the exclusion", async () => {
  const result = await classify("Analizza UI/UX senza modificare Local Hub, ma correggi pairing");
  assert.equal(result.category, "local_hub");
  assert.equal(result.profile, "CRITICAL");
});

test("keeps synchronization when conflict verification follows the exclusion", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione e verifica i conflitti",
  );
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
});

test("keeps Local Hub when a correction follows a coordinated exclusion", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione, Local Hub e backup; correggi Local Hub",
  );
  assert.equal(result.category, "local_hub");
  assert.equal(result.profile, "CRITICAL");
});

test("keeps a repeated positive synchronization instruction", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione, poi verifica synchronization",
  );
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
});

test("does not neutralize an incomplete or ambiguous list", async () => {
  const incomplete = await classify("Analizza UI/UX senza modificare sincronizzazione e");
  const ambiguous = await classify("Analizza UI/UX, no backup");
  assert.equal(incomplete.category, "synchronization");
  assert.equal(incomplete.profile, "CRITICAL");
  assert.equal(ambiguous.category, "ui_layout");
  assert.equal(ambiguous.profile, "ADVANCED");
});

test("keeps real Local Hub operations critical", async () => {
  const result = await classify("Correggi un errore nel Local Hub");
  assert.equal(result.category, "local_hub");
  assert.equal(result.profile, "CRITICAL");
});

test("keeps real synchronization operations critical", async () => {
  const result = await classify("Verifica e correggi i conflitti di sincronizzazione");
  assert.equal(result.category, "synchronization");
  assert.equal(result.profile, "CRITICAL");
});

test("preserves data-loss risk from the original task", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione, Local Hub e backup, ma do not delete data",
  );
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
  assert.equal(result.dataRisk, "high");
});

test("preserves src-tauri path risk while neutralizing a UI exclusion", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione, Local Hub e backup",
    ["apps/web/src-tauri/src/lib.rs"],
  );
  assert.equal(result.category, "tauri_desktop");
  assert.equal(result.profile, "CRITICAL");
});

test("does not neutralize sync inside compound identifiers", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sync-service, syncing o syncState",
  );
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "ECONOMY");
});

test("stops a list at an unapproved scope term", async () => {
  const result = await classify(
    "Analizza UI/UX senza modificare sincronizzazione, Local Hub e database",
  );
  assert.equal(result.category, "ui_layout");
  assert.equal(result.profile, "CRITICAL");
});

test("escalates after two failed attempts and detects manual profile gap", async () => {
  const policy = await loadPolicy(root);
  const result = classifyTask(policy, {
    task: "correggi bug localizzato",
    failedAttempts: 2,
    currentProfile: "ECONOMY",
  });
  assert.equal(result.profile, "ADVANCED");
  assert.equal(result.switchNecessary, true);
});

test("creates a persistent checkpoint without touching application data", async () => {
  const temporaryRoot = path.join(tmpdir(), `nexora-orchestrator-${crypto.randomUUID()}`);
  try {
    await mkdir(temporaryRoot, { recursive: true });
    const relativePath = await createCheckpoint(temporaryRoot, {
      task: "security review",
      phase: "15",
      profile: "CRITICAL",
      risk: "high",
    });
    const contents = await readFile(path.join(temporaryRoot, relativePath), "utf8");
    assert.match(contents, /CRITICAL; high/);
    assert.match(contents, /security review/);
  } finally {
    await rm(temporaryRoot, { recursive: true, force: true });
  }
});

test("rejects non-JSON YAML input instead of accepting an ambiguous policy", () => {
  assert.throws(() => parseYamlSubset("version: 1"), /JSON-compatible YAML/);
});

test("derives the next phase from the first planned roadmap row", () => {
  assert.equal(
    findNextRoadmapPhase("| 8 | Importazione | completata |\n| 9 | Backup Engine | pianificata |"),
    "9",
  );
  assert.equal(findNextRoadmapPhase("| 17 | Hardening | completata |"), undefined);
});

test("permits a current active phase before the next planned roadmap phase", async () => {
  const result = await validateRepository(root);
  assert.deepEqual(result.errors, []);
});

test("validates all required routes, profiles, skills and roadmap state", async () => {
  const result = await validateRepository(root);
  assert.deepEqual(result.errors, []);
  assert.equal(result.routeCount, 17);
});

const progressFixture = `| 12.5.E.1 | complete — PASS |\n| 12.5.E.2 | complete — PASS |\n| 12.5.E.3 | pending |\n| 12.5.F | planned |`;

test("resolves only the declared immediate next task", () => {
  const result = resolveNextTask({
    progress: progressFixture,
    currentTask: "- Status: COMPLETE\n- Next task: `12.5.E.3` — Data Integrity",
  });
  assert.deepEqual(result.task, { id: "12.5.E.3", description: "pending" });
  assert.equal(parseRoadmapTasks(progressFixture).length, 4);
  assert.equal(
    resolveNextTask({ progress: progressFixture, currentTask: "- Status: IN_PROGRESS" }).canAdvance,
    false,
  );
});

test("rejects an attempt to skip the immediate roadmap task", () => {
  assert.equal(
    resolveNextTask({
      progress: progressFixture,
      currentTask: "- Task: 12.5.E.1\n- Status: COMPLETE\n- Next task: `12.5.F`",
    }).canAdvance,
    false,
  );
});

test("canAdvance is false for every missing hard-gate condition", () => {
  const checks = {
    statusComplete: true,
    gatesPass: true,
    evidencePresent: true,
    commitPresent: true,
    pushVerified: true,
    treeClean: true,
    noBlockers: true,
  };
  for (const key of Object.keys(checks)) {
    const failed = { ...checks, [key]: false };
    assert.equal(canAdvance(failed).canAdvance, false, key);
    assert.deepEqual(canAdvance(failed).failures, [key]);
  }
});

test("returns ROADMAP_COMPLETE only when no incomplete task remains", () => {
  assert.deepEqual(
    resolveNextTask({ progress: "| 1 | complete — PASS |", currentTask: "- Status: COMPLETE" }),
    {
      canAdvance: true,
      task: "ROADMAP_COMPLETE",
    },
  );
});
