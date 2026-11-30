# UI/UX change review — BILRIVA V2 technical reconciliation

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-11-30
Schermata: Home V2, Design System globale e rebranding BILRIVA
Route: `overview` e superfici condivise autorizzate
Flusso principale: riconciliazione fonti, implementazione statica ed evidenze già registrate
Reviewer/fase: Codex — passo operativo 1, audit tecnico/documentale
Modifiche: rapporto documentale; nessuna modifica applicativa

## Baseline e metodo

Baseline locale e remota: `6220eb2870fcb035634cef32397d6c84456acef4` su `main`.
Il working tree contiene soltanto la modifica metadata-only preesistente a
`apps/web/src-tauri/Cargo.toml`; non è stata inclusa. Sono state consultate `AGENTS.md`,
`docs/CURRENT_SOURCES.md`, gli indici `docs/context/`, lo stato `.codex/state/`, la
specification Home V2, plan, tasks, checklist, i registri Home/Design Token e la
documentazione brand. L'audit distingue ispezione statica, evidenza documentale pregressa
ed evidenza runtime già registrata; non sono stati eseguiti nuovi test, build o runtime.

## Matrice riconciliata

| Ambito | Stato | Evidenza | Residuo / dipendenza |
|---|---|---|---|
| FR-001–FR-004 KPI e proiezioni | IMPLEMENTATO — VERIFICA MANCANTE | `Dashboard.tsx`, `buildDashboardViewModel.ts`, FinancialAmount; mapping Q02 documentato | Evidenze runtime complete e nuove verifiche CP8 non eseguite in questo passo |
| FR-005/FR-007 grafici | IMPLEMENTATO — VERIFICA MANCANTE | `ExpenseChart.tsx`, Barre/Torta, tabella accessibile, quattro categorie | HOME-007 e CP3/CP8 restano da chiudere formalmente |
| FR-006 periodo | IMPLEMENTATO — VERIFICA MANCANTE | `PeriodSelector.tsx`, `financialPeriodPresentation.ts` | R4 e CP6 non dichiarati chiusi |
| FR-008/FR-009/FR-016 shell e + | IMPLEMENTATO — VERIFICA MANCANTE | `App.tsx`, navigazione e route `overview` | Verifica assistiva/native e CP7/CP8 residue |
| FR-010–FR-013 temi, responsive e stati | IMPLEMENTATO — VERIFICA MANCANTE | `page.css`, stati App/Home, evidenze Chromium pregresse | R1/R2/R3/R5 aperte; nessun nuovo test autorizzato |
| FR-014 Financial Precision | IMPLEMENTATO — VERIFICA MANCANTE | CSS e registro DS-TOK; Inter/JetBrains Mono e cifre tabulari presenti | R6: rendering completo e master vettoriale non certificati |
| FR-015 contratti | COMPLETATO E VERIFICATO DOCUMENTALMENTE | identificatori, storage, ledger, backup e API non alterati nel diff auditato | Runtime completo non riesaminato |
| FR-017 gerarchia moduli | IMPLEMENTATO — VERIFICA MANCANTE | `Dashboard.tsx` e CSS Home | Regressione globale non rieseguita |
| DS-TOK-001–015 | IMPLEMENTATO — VERIFICA MANCANTE | `design-token-decision-register.md`, CSS-first e alias legacy | Approvazione concettuale non equivale a evidenza runtime globale |
| Rebranding BILRIVA C | IMPLEMENTATO — VERIFICA MANCANTE | asset `apps/web/public/brand`, manifest, Tauri config | Asset derived raster; master vettoriale, installazione PWA e launcher NOT RUN |
| Movimenti V2 readiness | COMPLETATO E VERIFICATO DOCUMENTALMENTE | componenti condivisi, FinancialAmount, periodi, stati e contratti già individuati | Nessuna nuova funzionalità progettata; apprendimento preferenze e doppia data richiedono decisioni future |

## Riserve preservate

HOME-007 e HOME-013 restano `TECHNICAL MAPPING — PENDING VERIFICATION`.
Home Gate C resta `CLOSED — DOCUMENTATION BASELINE APPROVED (WITH RESERVATIONS)`.
Checklist 14/16, CP1, CP2, CP5 e R1–R6 non vengono dichiarati superati.
Il Local Hub resta differito secondo PMA-3 e non viene riaperto.
Windows Narrator resta `MANUAL REVIEW REQUIRED`; master vettoriale BILRIVA non disponibile.

## Design System e brand

Il CSS resta la fonte operativa della resa; `nexoraTokens` e gli alias legacy sono preservati.
Financial, Application, Operational e Chart restano separati nel registro. La variante C del
brand è derivata esclusivamente dalla tavola PNG fornita, con classificazione
`derived from provided brand board — pending official vector master verification`.
Package ID e identificatori tecnici NEXORA restano invariati.

## Preparazione Movimenti V2

Riutilizzabili: `FinancialAmount`, `MetricCard`, periodo/formatter, stati ledger, tabella
accessibile, chart primitives, App Shell/navigation e token CSS. Dipendenze: FR-015,
Financial Precision e contratti di trasferimento. Rischi da trattare in una fase autorizzata:
preferenze apprese non devono alterare decisioni finanziarie; i trasferimenti con doppia data
devono preservare atomicità, segni, accredito riconosciuto e distinzione interna.

## Verifiche

| Area | ID | Esito | Evidenza / N.A. |
| --- | --- | --- | --- |
| Universale | U-01 | PASS | Audit documentale e statico completato; nessun codice modificato. |
| Mobile | M-01 | N/A | Nessuna nuova prova runtime autorizzata. |
| Desktop | D-01 | N/A | Nessuna nuova prova runtime autorizzata. |
| Tablet | T-01 | N/A | Nessuna nuova prova runtime autorizzata. |
| Visuale | V-01 | PASS | Asset, CSS e riserve confrontati con fonti e review pregresse. |
| Ricerca | R-01 | N/A | Fuori perimetro dell'audit. |
| Form | F-01 | N/A | Fuori perimetro dell'audit. |
| Feedback | FB-01 | PASS | Stati e limiti documentali riconciliati; nessuna nuova asserzione runtime. |
| Accessibilità | A-01 | N/A | Evidenze pregresse conservate; Narrator non dichiarato verificato. |
| Finanza | FN-01 | PASS | Invarianti e contratti staticamente preservati. |
| Performance | P-01 | N/A | Nessuna nuova misura eseguita. |

## Decisione

P0 aperti: Nessuno
P1/P2 aperti: riserve R1–R6, HOME-007, HOME-013, CP1/CP2/CP5/CP8, master vettoriale,
PWA installata, launcher native, Narrator e verifiche runtime non rieseguite.
## Esito finale

Esito: PASS
Decisione complessiva: PASS WITH RESERVATIONS.
