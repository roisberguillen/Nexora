# PASSO 9.2.7-A1 — Final Visual Acceptance

## Evidence

- Run: `46984829560`
- Candidate job: `143835554108`, artifact `15661755490`
- Main job: `143835554128`, artifact `15661139380`
- Candidate and main actual screenshot SHA-256: `19b759ba121b71802f3ac8e364d215b2b3e3c4c03c077db0912434012ac124ca`
- Candidate and main expected snapshot SHA-256: `2ab06d69ac538c600cc7bcd09eaff4b718342043399fc3ca3fb2952fcfdda7c3`
- Candidate and main diff SHA-256: `c65554f52be9bcbecd78adb866cf2f8f3901e2e5bd6d0819e70cfb0373e7e616`

Both branches therefore render the same current page pixel-for-pixel. Both fail only against the committed expected image: expected `1440×2055`, actual `1440×3353`, 468970 differing pixels. The expected image visibly contains the legacy Nexora dark shell, September zero-KPI layout and older module set; the actual image contains the approved BILRIVA shell, Financial Precision palette, July dataset and current Home modules. This classifies the failure as an obsolete baseline, not a candidate regression.

## Acceptance matrix

| Area | Main vs candidate | Result |
|---|---|---|
| Screenshot actual | SHA identical | VERIFIED |
| KPI hierarchy | Same current implementation | VERIFIED |
| Home modules and ledger | Same current implementation | VERIFIED |
| Desktop layout and spacing | Same current implementation | VERIFIED |
| Overflow/reflow | No differential evidence in paired run | VERIFIED with runtime reservation |
| Accessibility | Existing 24 passing tests retained | VERIFIED with runtime reservation |
| Expected snapshot | Legacy Nexora baseline | OBSOLETE — approval required to replace |

## Decision

`PASS WITH RESERVATIONS`. A new candidate baseline is justified and should be generated from the candidate artifact, but the official snapshot is deliberately not replaced by this mandate. User approval is required before accepting the new image and closing A1. No application code or visual implementation was changed.
