import { access, readFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const required = [
  "AGENTS.md",
  "docs/CURRENT_SOURCES.md",
  "docs/context/PROJECT_CONTEXT.md",
  "docs/context/PROJECT_STATE.md",
  "docs/context/CHANGE_LOG.md",
  "docs/context/SOURCES_INDEX.md",
  "docs/context/SKILLS_INDEX.md",
  ".codex/skills/nexora-context-sync/SKILL.md",
];
const failures = [];
for (const relative of required) {
  try {
    await access(path.join(root, relative));
  } catch {
    failures.push(`missing required source: ${relative}`);
  }
}
const sources = await readFile(path.join(root, "docs/context/SOURCES_INDEX.md"), "utf8");
for (const link of sources.matchAll(/\]\(([^)]+)\)/g)) {
  if (link[1].startsWith("http") || link[1].startsWith("#")) continue;
  const target = path.resolve(
    path.dirname(path.join(root, "docs/context/SOURCES_INDEX.md")),
    link[1],
  );
  try {
    await access(target);
  } catch {
    failures.push(`broken source link: ${link[1]}`);
  }
}
if (failures.length) {
  console.error(failures.join("\n"));
  process.exitCode = 1;
} else
  console.log(
    `Context sync check passed: ${required.length} required sources and indexed links verified.`,
  );
