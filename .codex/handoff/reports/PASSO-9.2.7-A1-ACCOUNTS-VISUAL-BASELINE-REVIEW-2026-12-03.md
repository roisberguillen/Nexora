# PASSO 9.2.7-A1 — Accounts Visual Baseline Review

## CI evidence

- Run: `47099950952`
- Candidate job: `144230780372`; artifact `15713909361`
- Main job: `144230781153`; artifact `15715582619`
- Candidate/main actual SHA-256: `d3bc4aebece40a5d9ab568b88e20470adc445d1c605f686be85b4b6654456d98`
- Candidate/main diff SHA-256: `5d0b443fb272f17aeb860c637ad49d03ee77681ffa0a0b96159443a444e9519c`
- Candidate/main expected SHA-256: `81f91609b7c3f585463fba75afaffe8e61acc38ea957c4462a1125f4778866fc`
- All image classes are `1440×1173`.

The main and candidate actual screenshots are byte-identical. Both differ from the expected snapshot by the same diff. The expected image visibly contains the previous Nexora dark-blue shell and blue accent; actual images contain the approved BILRIVA shell and Financial Precision teal surfaces. The difference is therefore an obsolete baseline, not a candidate regression.

## Decision

The evidence justifies proposing the candidate actual image as the new Accounts baseline. The official snapshot `test/e2e/accounts.spec.ts-snapshots/accounts-1440-chromium-1440-linux.png` was not changed. User approval specific to Conti is required before replacement.

## Outcome

`PASS WITH RESERVATIONS`. Artifact IDs and hashes are available for independent review. No UI, test expectation, dependency, HOME-013 or other snapshot changes were made.
