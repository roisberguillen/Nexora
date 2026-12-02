# PASSO 9.2.7-A1 — Manifest and Visual Closure

## Baseline

- Branch: `codex/home013-a1-contract-hardening`
- Starting SHA: `4fce6abaddbd1d0ee54c06c799ef19c428609db6`
- Main: `5cf7c6e0452d40dd571150578dc748cff65a6e16` (unchanged)
- Reference run: `46981111713`
- Cargo preserved and excluded.

## Manifest closure

The generator used locale-sensitive `localeCompare("en")`, which can order paths differently across Windows/Linux ICU environments. It now uses a deterministic code-point ordering. The workflow emits committed/generated SHA-256, unified diff, status and generated-file diagnostics after installation, while restoring the committed manifest. Local `--write`/`--check` pass after the change.

## Visual closure preparation

The diagnostic workflow now runs the Dashboard snapshot independently against main and the final candidate SHA, with separate artifacts. It does not update snapshots or alter thresholds. Existing evidence (24 pass, 1 fail; expected 1440×2055 vs actual 1440×3353) remains classified as unresolved until the same-environment comparison artifacts identify regression versus stale baseline.

## Validation

| Gate | Result |
|---|---|
| Manifest generator/check | PASS locally |
| Prettier workflow/script check | PASS after YAML correction |
| ESLint | PASS — 0 errors, 0 warnings |
| HOME-013 contract | Preserved; prior independent evidence PASS |
| Frozen/offline pnpm | Prior CI evidence PASS (run 143822108432) |
| Visual main/candidate comparison | PENDING next CI run |

## Outcome

`PASS WITH RESERVATIONS`. A1 is not yet READY FOR FINAL ACCEPTANCE because the new CI run must publish manifest comparison artifacts and same-environment main/candidate visual artifacts. No snapshot was replaced, main was not modified, and Passo 9.2.7-B remains unauthorized.
