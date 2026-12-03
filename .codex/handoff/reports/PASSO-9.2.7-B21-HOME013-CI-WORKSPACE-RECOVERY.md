# PASSO 9.2.7-B.2.1 — CI-assisted Workspace Recovery

## Result

**ARTIFACT READY — RECOVERY REQUIRED**.

Added `.github/workflows/home013-b-workspace-recovery.yml`. It runs only by manual dispatch on the approved branch, checks the exact baseline SHA, installs Node 24.15.0 and pnpm 11.9.0, applies the approved workspace dependency in an isolated checkout, generates the lockfile through pnpm, runs frozen install and doctor, and uploads only the package manifest, lockfile, diff, and hashes. The runner has `contents: read` and never commits or pushes.

## Local limitation

The local official command remains unavailable because Corepack cannot resolve `registry.npmjs.org` (`ENOTFOUND`). No local package or lockfile change was applied. The artifact must be recovered from the workflow run before B.2.1 implementation continues.

## Next step

Dispatch the workflow on `codex/home013-b-backend-producer`, retrieve its run/artifact IDs and hashes, verify the diff, then apply only the verified `packages/database/package.json` and `pnpm-lock.yaml`. B.3 OPFS and B.4 Tauri remain excluded.
