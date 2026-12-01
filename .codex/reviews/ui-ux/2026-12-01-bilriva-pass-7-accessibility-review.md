# UI/UX review — BILRIVA Passo 7 accessibility audit

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-12-01
Schermata: Home V2 and adaptive shell
Route: `overview`, shell navigation
Flusso principale: axe-core, semantic structure, keyboard/focus and chart table audit
Reviewer/fase: Codex — Passo operativo 7
Modifiche: handoff/review only; no CSS/components/tests

## Verifiche

| Area | ID | Esito | Evidenza / N.A. |
| --- | --- | --- | --- |
| Universale | U-01 | PASS | Existing Home/Shell suites invoked with isolated Chrome. |
| Mobile | M-01 | PASS | Six-project configuration; mobile focus/overflow assertions covered. |
| Desktop | D-01 | PASS | Desktop shell focus and chart assertions covered. |
| Tablet | T-01 | PASS | Existing 768 project included. |
| Visuale | V-01 | N/A | Audit accessibility, no new visual baseline. |
| Ricerca | R-01 | N/A | Fuori perimetro principale. |
| Form | F-01 | N/A | Fuori perimetro. |
| Feedback | FB-01 | PASS | Empty/demo status semantics covered. |
| Accessibilità | A-01 | PASS | Axe/keyboard covered; AT, zoom, target-size and reduced-motion pending. |
| Finanza | FN-01 | PASS | Amounts/percentages/table semantics preserved. |
| Performance | P-01 | N/A | CLS assigned to Passo 9. |

## Decisione

P0 correnti: Nessuno
P1 correnti: Nessuno
P0 aperti: Nessuno
P1/P2 aperti: AT/manual review, zoom/text, month-grid specialist matrix, target-size, reduced-motion, official browser environment, HOME-007, HOME-013, CP1–CP8, R1–R6.

## Esito finale

Esito: PASS
Decisione complessiva: PASS WITH RESERVATIONS.
