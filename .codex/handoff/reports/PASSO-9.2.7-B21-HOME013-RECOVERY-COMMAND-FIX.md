# PASSO 9.2.7-B.2.1 — Workspace Recovery Command Fix

## Status

**WORKSPACE RECOVERY RUNNING**.

The workflow now edits `packages/database/package.json` deterministically with Node.js, preserves the fixed source checkout and tool versions, runs both frozen online and frozen/offline installs, and publishes `home013-b-workspace-recovery-validated` only when every required step succeeds. Diagnostic artifacts remain separate and are not considered validated recovery.

Run/job/artifact IDs and hashes will be recorded after the new GitHub Actions run completes. No lockfile or package dependency was changed locally.
