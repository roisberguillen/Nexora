# PASSO 9.2.7-A1 — Final Acceptance and Authorized Merge

## Acceptance decision

The user-approved Home and Accounts baselines, HOME-013 contract, manifest and candidate quality gates were verified on candidate `dab3bccd4c8db64c8ea21896a8c3e6beb3f5374a`. The official CI `47106493084` completed successfully for all candidate jobs; the independent diagnostics historical main comparisons are the only failures and are not candidate regressions.

The candidate was merged into main by a non-force fast-forward from `5cf7c6e0452d40dd571150578dc748cff65a6e16` to `dab3bccd4c8db64c8ea21896a8c3e6beb3f5374a`.

## Evidence

- Candidate CI: Android ARM64 pipeline, Android ARM64 signed, Desktop Windows and Verify — PASS.
- Context Sync `47106493125`: PASS.
- Independent candidate diagnostics: contract, lint, format, typecheck, build, tests, manifest, frozen/offline, Dashboard and Accounts — PASS.
- Home baseline SHA-256: `19b759ba121b71802f3ac8e364d215b2b3e3c4c03c077db0912434012ac124ca`.
- Accounts baseline SHA-256: `d3bc4aebece40a5d9ab568b88e20470adc445d1c605f686be85b4b6654456d98`.
- Manifest check: PASS; Context Sync local: PASS.

The 450 PASS / 0 FAIL / 245 SKIPPED result is the post-reconciliation Playwright result; the prior 451 count included the obsolete baseline assertion and is not a reduction caused by new skips.

## Post-merge status

Main now points to `dab3bccd4c8db64c8ea21896a8c3e6beb3f5374a`. Post-merge CI and Context Sync runs for the new main HEAD are still in progress, so the precise outcome is `A1 ACCEPTED — MERGED — POST-MERGE VALIDATION PENDING`.

CP1, CP4, T033 and CP8 remain independently governed. HOME-013 backend work, Passo 9.2.7-B and release are not started.
