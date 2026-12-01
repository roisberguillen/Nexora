# UI/UX review — BILRIVA Passo 9 final gate preparation

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-12-01
Schermata: Home V2 final gate evidence
Route: `overview`, shell and PWA
Flusso principale: traceability, integrated regressions and CP8 decision package
Reviewer/fase: Codex — Passo operativo 9
Modifiche: handoff-only; no application changes

## Verifiche

| Area | ID | Esito | Evidenza / N.A. |
| --- | --- | --- | --- |
| Universale | U-01 | PASS | Baseline/context and current regression evidence reconciled. |
| Mobile | M-01 | PASS | Prior six-viewport evidence retained. |
| Desktop | D-01 | PASS | Current 1440 regression 5/5. |
| Tablet | T-01 | PASS | Prior 768 evidence retained. |
| Visuale | V-01 | PASS | Financial Precision/PWA correction evidence. |
| Ricerca | R-01 | N/A | Fuori perimetro. |
| Form | F-01 | N/A | Fuori perimetro. |
| Feedback | FB-01 | PASS | Startup/offline/status evidence. |
| Accessibilità | A-01 | PASS | Prior axe/keyboard/popover evidence; AT pending. |
| Finanza | FN-01 | PASS | BigInt/persistence/chart chain reconciled; HOME-007 pending. |
| Performance | P-01 | N/A | Detailed performance/CLS assigned residual. |

## Decisione

P0 correnti: Nessuno
P1 correnti: HOME-007 percentage presentation; HOME-013/CP4; official/native/PWA runtime reservations
P0 aperti: Nessuno
P1/P2 aperti: CP1–CP8, R1–R6, two Spec Kit checklist items.

## Esito finale

Esito: PASS
Decisione complessiva: PASS WITH RESERVATIONS.

Handoff Passo 9.1: dossier HOME-013 pubblicato; CP4 e T033 restano pending.

Passo 9.1.1: ExpenseChart presenta le percentuali categoria con due decimali fissi (`it-IT`); test componente e regressioni matematiche verdi. HOME-007/CP3 restano pending approval.

Handoff 9.1.1: contratto HOME-013 proposto con matrici complete; CP4 e T033 restano pending.

Passo 9.1.2: rettifica documentale HOME-013 consolidata; indicatore offline limitato a ledger verificato offline, senza modifiche applicative o shared.

Passo 9.2: implementazione HOME-013 bloccata in gate preliminare; nessuna modifica applicativa, shared o visuale pubblicata.

Passo 9.2.1: adapter operativo Home puro aggiunto e testato; non integrato nella UI, indicatore offline sospeso e componenti shared invariati.

Handoff 9.2.1: adapter implementato con integrazione UI ancora bloccata; nessun indicatore offline Home aggiunto.

Passo 9.2.2: adapter rettificato; lettura riuscita e stabilità locale non certificano la coerenza dello snapshot, disponibilità finanziaria individuale aggiunta, integrazione UI e indicatore offline ancora sospesi.

Handoff 9.2.2: trust rectification pubblicata; adapter corretto ma non integrato, nessuna modifica shared.

Passo 9.2.3: guardie D5–D9 rettificate nell’adapter locale; 18 scenari coperti, integrazione Dashboard e indicatore offline ancora sospesi.

Handoff 9.2.3: proposta cross-backend di coerenza pubblicata; nessuna modifica shared o integrazione Home eseguita.

Passo 9.2.4: contratto A+C e preparazione CP1 documentati; nessuna implementazione shared o integrazione Dashboard.

Passo 9.2.5: capacità transazionali esistenti consolidate e contratto CP1 pronto per revisione; nessuna implementazione eseguita.

Passo 9.2.6: contratto TypeScript additivo applicativo pubblicato con nove collezioni; nessuna implementazione backend o integrazione UI.

Passo 9.2.6: contratto TypeScript additivo `@nexora/application` con nove collezioni e risultati discriminati; nessuna implementazione backend o integrazione UI.

## Passo 9.1 — HOME-007

La presentazione delle percentuali delle categorie Home ora applica arrotondamento BigInt half-up a due decimali nel view-model, senza modificare il formatter globale. Test mirati 28/28 e build web verdi; HOME-007 e CP3 restano sottoposti ad approvazione formale.
