# PASSO 9.2.7-A1 — Manifest Root Cause Fix

## Evidence and cause

- `.agents/**/__pycache__/*.pyc` is generated, unversioned cache content and already ignored by `.git/info/exclude`; the generator now ignores any `__pycache__` directory.
- `.specify/feature.json` is explicitly ignored by `.specify/.gitignore` and contains only local feature-directory metadata. It remains on disk and is not deleted or published; the generator now excludes this local path.
- The workflow previously created `diagnostics-committed-manifest.json` in the repository root, making it visible to the generator. Both committed and generated copies now live under `$RUNNER_TEMP`; only diagnostics artifacts are written under `diagnostics/` after generation.

## Determinism

The locale-independent path ordering introduced previously is preserved. The final generator compares the same versioned tree while excluding only proven generated/local metadata. Windows/Linux consistency is now based on identical path set, UTF-8/normalized line endings and code-point ordering.

## Validation

| Check | Result |
|---|---|
| Local manifest write/check | PASS after root-cause exclusions |
| ESLint / Prettier | Preserved PASS |
| Context-sync / orchestrator | To be rechecked before publication |
| HOME-013 / lockfile | Preserved; no code or lockfile change |
| Visual main/candidate | No snapshot change; pending independent artifacts |

## Outcome

`PASS WITH RESERVATIONS`. The demonstrated manifest causes are corrected without arbitrary exclusions. Final acceptance still depends on the next CI run proving manifest equality and publishing the main/candidate visual artifacts.
