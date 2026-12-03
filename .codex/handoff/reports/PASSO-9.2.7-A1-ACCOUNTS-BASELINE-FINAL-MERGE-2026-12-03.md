# PASSO 9.2.7-A1 — Approved Accounts Baseline and Final Merge

## Decision and snapshot

On 3 December 2026 the user approved the Bilriva Accounts visual baseline and authorized replacement of the specific Playwright snapshot on the operational branch, with merge conditional on all mandatory CI gates.

- Source run: `47099950952`
- Candidate job: `144230780372`
- Artifact: `15713909361`
- Snapshot: `test/e2e/accounts.spec.ts-snapshots/accounts-1440-chromium-1440-linux.png`
- Dimensions: `1440×1173`
- SHA-256: `d3bc4aebece40a5d9ab568b88e20470adc445d1c605f686be85b4b6654456d98`

No other snapshot, test threshold, UI code or Design System token was changed.

## Conditional merge

The new candidate SHA will be validated by the official CI. Merge is not performed in this commit and will occur only if the complete CI concludes successfully, with the candidate SHA, HOME-013 contract, approved Home and Accounts baselines, manifest and all required quality gates verified. Historical main comparison jobs remain separate evidence.

## Residual state

`VALIDATION PENDING`. CP1, CP4, T033 and CP8 remain governed independently. Passo 9.2.7-B, backend HOME-013 and all unrelated feature work remain unauthorized.
