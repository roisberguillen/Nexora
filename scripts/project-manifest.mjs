import { createHash } from "node:crypto";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const root = process.cwd();
const manifestPath = path.join(root, "PROJECT_MANIFEST.json");
const ignoredDirectories = new Set([
  ".git",
  ".tmp-stitch-instructions",
  "backups",
  "coverage",
  "dist",
  "node_modules",
  "playwright-report",
  "target",
  "test-results",
  "__pycache__",
]);
const ignoredFiles = new Set(["PROJECT_MANIFEST.json"]);
const ignoredLocalPaths = new Set([
  ".codex/tmp",
  ".codex/tools",
  ".specify/feature.json",
  "apps/web/.env",
  "apps/web/src-tauri/gen",
  "Nexora-desktop.exe",
  "outputs",
]);

function normalizeLineEndings(contents) {
  return contents.replaceAll("\r\n", "\n");
}

function canonicalizeManifestContents(contents) {
  if (contents.includes(0)) {
    return contents;
  }

  return Buffer.from(normalizeLineEndings(contents.toString("utf8")), "utf8");
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (ignoredDirectories.has(entry.name)) {
      continue;
    }

    const absolutePath = path.join(directory, entry.name);
    const relativePath = path.relative(root, absolutePath).replaceAll(path.sep, "/");

    if (ignoredLocalPaths.has(relativePath)) {
      continue;
    }

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(absolutePath)));
      continue;
    }

    if (!ignoredFiles.has(relativePath)) {
      files.push(relativePath);
    }
  }

  return files;
}

async function describeFile(relativePath) {
  const absolutePath = path.join(root, relativePath);
  const contents = await readFile(absolutePath);
  const canonicalContents = canonicalizeManifestContents(contents);

  return {
    path: relativePath,
    size: canonicalContents.byteLength,
    sha256: createHash("sha256").update(canonicalContents).digest("hex"),
  };
}

async function buildManifest() {
  const packageJson = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
  // Use a locale-independent bytewise ordering so Windows and Linux produce
  // identical manifests for the same versioned tree.
  const paths = (await collectFiles(root)).sort((left, right) =>
    left < right ? -1 : left > right ? 1 : 0,
  );
  const files = await Promise.all(paths.map(describeFile));

  return {
    project: "Nexora",
    version: packageJson.version,
    files,
  };
}

const expected = `${JSON.stringify(await buildManifest(), null, 2)}\n`;
const mode = process.argv[2];

if (mode === "--write") {
  await writeFile(manifestPath, expected, "utf8");
  process.stdout.write("PROJECT_MANIFEST.json updated.\n");
} else if (mode === "--check") {
  const actual = normalizeLineEndings(await readFile(manifestPath, "utf8"));
  if (actual !== expected) {
    process.stderr.write("PROJECT_MANIFEST.json is stale. Run pnpm manifest:update.\n");
    process.exitCode = 1;
  } else {
    process.stdout.write("PROJECT_MANIFEST.json is current.\n");
  }
} else {
  process.stderr.write("Usage: node scripts/project-manifest.mjs --write|--check\n");
  process.exitCode = 2;
}
