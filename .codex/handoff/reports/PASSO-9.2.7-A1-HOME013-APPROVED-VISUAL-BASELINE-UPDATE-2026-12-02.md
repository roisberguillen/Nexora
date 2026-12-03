# PASSO 9.2.7-A1 — Approved Visual Baseline Update

## Decision

On 2 December 2026 the user explicitly approved the new Bilriva Dashboard visual baseline and authorized replacement of the Playwright snapshot on the operational branch only. The approval is limited to that single image.

## Snapshot evidence

- Source run: `46984829560`
- Candidate job: `143835554108`
- Artifact: `15661755490`
- Source dimensions: `1440 × 3353`
- Published snapshot: `test/e2e/dashboard.spec.ts-snapshots/dashboard-1440-chromium-1440-linux.png`
- SHA-256: `19b759ba121b71802f3ac8e364d215b2b3e3c4c03c077db0912434012ac124ca`
- Verified byte size: `298781`

Only the named Linux Chromium Dashboard snapshot was replaced. No other snapshot, test threshold or application visual code was changed.

## Workflow and validation

The diagnostic workflow now uses `${{ github.sha }}` for candidate matrix entries, so acceptance runs target the triggering post-baseline-update commit rather than the historical pre-baseline SHA. Main remains an explicit comparison reference.

Previously green independent gates remain preserved: ESLint, Prettier, typecheck, build, general suite, HOME-013 contract, frozen/offline install, manifest and context-sync. The post-update CI run is still required to re-confirm the Dashboard suite and final manifest.

## Residual reservations

Status: `VALIDATION PENDING`. HOME-013, CP1, CP4, T033 and CP8 remain governed by their own acceptance decisions. No merge to main and no Passo 9.2.7-B.
