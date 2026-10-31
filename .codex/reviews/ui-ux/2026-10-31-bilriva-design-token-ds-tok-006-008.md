# UI/UX change review — DS-TOK-006–008

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-10-31
Schermata: Design System Bilriva v2 — Decision Register DS-TOK-006–008; nessuna schermata applicativa modificata.
Route: N/A — nessuna route introdotta o modificata.
Flusso principale: Registrazione e tracciabilità delle approvazioni architetturali concettuali.
Reviewer/fase: Codex — Passo 237, review documentale delle approvazioni DS-TOK-006–008.
Modifiche: Review del diff documentale del Decision Register: approvazioni DS-TOK-006–008, contratti, verifiche future, riepiloghi e dipendenze; completamenti mirati del Passo 236-B. Creazione della sola presente review, senza modificare il registro o il codice.

## Perimetro ed evidenze

Oggetto: `docs/ux/bilriva-v2/design-token-decision-register.md`.
Baseline: branch `chore/bilriva-speckit`, HEAD
`c6a0a3c92dcd035e982148942ceae0c9264f9f5c`, index pulito.
Prima della creazione risultava modificato soltanto il registro, non staged, senza file non
tracciati. Il diff esaminato contiene 104 righe aggiunte e 8 rimosse e supera `git diff --check`.
La data è verificata dall'orologio UTC 2026-10-31 20:49:53, corrispondente al 2026-10-31 in
Europe/Rome (21:49:53, UTC+01:00).

Fonti consultate in lettura: `AGENTS.md`, `docs/CURRENT_SOURCES.md`,
`.specify/memory/constitution.md`, `.codex/orchestration/bilriva-ui-ux-workflow.md`,
`.codex/skills/quality-gates/SKILL.md`, `.codex/skills/nexora-ui/SKILL.md`,
`.githooks/pre-commit`, `scripts/validate-ui-ux-review.mjs`, registro corrente e relativo diff,
review storica `2026-10-24-bilriva-design-token-decision-register.md`, review
`2026-10-24-bilriva-home-v2-gate-c.md`, specifica Home e checklist dei requisiti.
Le review precedenti restano testimonianze storiche invariate, non evidenze runtime del nuovo aggiornamento.

Il diff riguarda identità del registro, registro sintetico, nuove sezioni DS-TOK-006–008,
elenco delle decisioni non approvate, dipendenze e riepilogo di governance. La sostituzione di
“non tracciato” con “non staged” descrive correttamente il file già tracciato. Non emergono
modifiche documentali estranee non spiegabili né cancellazioni dei contenuti approvati DS-TOK-001–005.

## Decisioni e fonte dell'approvazione

| Decisioni | Stato | Fonte |
| --- | --- | --- |
| DS-TOK-001–005 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 227 |
| DS-TOK-006–008 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 235 |
| DS-TOK-009–015 | PROPOSED — NOT APPROVED | Nessuna approvazione |

Le sezioni DS-TOK-001–005 e le righe DS-TOK-009–015 sono preservate nel diff.
L'approvazione deriva esclusivamente dall'utente, come dichiarato nel mandato del Passo 237
e registrato nel documento; non deriva da questa review, da un automatismo o da test tecnici.

- DS-TOK-006: ruoli semantici comuni Light/Dark, stessa identità e significato, valori runtime
  risolti tramite custom properties CSS. CSS-first, alias tracciabili, override documentati,
  component token dipendenti dai semantic token, nessuna duplicazione autonoma degli HEX in
  TypeScript e nessuna dipendenza dalla rete. La palette Home resta limitata al proprio perimetro.
- DS-TOK-007: Light/Dark esplicito prevale; `system` segue `prefers-color-scheme`; preferenza
  assente, invalida o non leggibile produce fallback `light`; anche il segnale di sistema
  indisponibile in modalità `system` produce fallback `light`. Chiave esistente preservata.
- DS-TOK-008: nome, forma ed export di `nexoraTokens`, test legacy e superfici non migrate
  restano protetti nell'adozione progressiva. Mapping e alias richiedono semantica documentata;
  ADAPT, SPLIT e REVIEW distinguono trasformazione, separazione dei ruoli e semantica incerta.
  Nessuna sostituzione immediata, migrazione o deprecazione è autorizzata da questo passo.

L'approvazione è concettuale: non attesta implementazione né validazione runtime.
Le dipendenze informative non approvano DS-TOK-009–015 o le loro future politiche specifiche.

## Verifiche documentali delle 11 aree

| Area | ID | Esito | Evidenza / motivazione |
| --- | --- | --- | --- |
| Universale | U-237-1 | PASS | Identificativi e riepiloghi distinguono DS-TOK-001–005 approvate al Passo 227, DS-TOK-006–008 approvate al Passo 235 e DS-TOK-009–015 non approvate; fonte e limiti sono espliciti. |
| Mobile | M-237-1 | N/A | Nessun codice o layout mobile modificato; nessun test mobile o viewport eseguito. |
| Desktop | D-237-1 | N/A | Nessun codice o layout desktop modificato; nessuna verifica del rendering applicativo eseguita. |
| Tablet | T-237-1 | N/A | Nessun codice o layout tablet modificato; nessuna prova su dispositivi o orientamenti eseguita. |
| Visuale | V-237-1 | PASS | DS-TOK-006 conserva identità semantica Light/Dark e ownership CSS dei valori runtime; la palette Home non viene generalizzata e contrasto e grafici restano verifiche future. |
| Ricerca | R-237-1 | N/A | Nessuna modifica alla ricerca globale o ai relativi flussi. |
| Form | F-237-1 | N/A | Nessuna modifica a form, campi, validazioni o messaggi applicativi. |
| Feedback | FB-237-1 | PASS | DS-TOK-003/005 e gli invarianti restano intatti: offline è distinto da Local Hub disconnesso; la riserva Home R5 mantiene distinti connettività Internet, sincronizzazione e disponibilità dei dati, senza verifica runtime. |
| Accessibilità | A-237-1 | PASS | DS-TOK-006 elenca focus, contrasto su componenti reali, dialog, popover e overlay come verifiche future; la review non certifica conformità WCAG. |
| Finanza | FN-237-1 | PASS | Il contratto legacy preserva il dominio; DS-TOK-003/005 mantengono ledger, formule e view model separati dai token, income distinto da success, expense da error e colori Chart dalle classificazioni contabili. |
| Performance | P-237-1 | N/A | Nessun codice, CSS, font o asset modificato; performance, CLS e tempi di caricamento non sono stati misurati. |

## Controlli specifici del Passo 236-B

- DS-TOK-007 consente media query CSS per `system`, senza imporre automaticamente un listener
  JavaScript aggiuntivo; la precedenza e i fallback approvati sono conservati.
- Le verifiche future distinguono storage assente, valore storage invalido e storage non
  accessibile in lettura, senza introdurre chiavi nuove o dichiarare prove eseguite.
- DS-TOK-008 richiede la “Matrice completa degli hardcoded”, con identificazione e
  classificazione dei valori cromatici legacy prima della futura migrazione. La matrice non
  è stata creata e DS-TOK-009 resta non approvata.
- La matrice usa “Dipendenze e decisioni collegate”; identificativi e relazioni preesistenti
  sono preservati. Le righe aggiunte documentano soltanto le dipendenze delle nuove decisioni.

## Home Gate C e confini protetti

Stato Home: `Closed — Documentation Baseline Approved (with Reservations)`.
Restano invariati 42 chiarimenti, FR-001–FR-017, checklist 14/16, palette Light/Dark Home,
tipografia, route e identificatori tecnici. Nessuna autorizzazione al redesign implementativo.

Riserve Home preservate e non risolte:

- R1: testabilità e criteri di accettazione della checklist.
- R2: accessibilità runtime, tastiera, screen reader, zoom e semantica concreta.
- R3: responsive, reflow, misure, clipping e posizionamento.
- R4: periodi estremi e regressioni del dominio finanziario.
- R5: segnali offline, ledger locale e dati parziali, distinti da Local Hub e sincronizzazione.
- R6: identità, rendering, contrasto, font, grafici, CLS e PWA.

BigInt e minor units, segni degli importi, ledger, formule, split, trasferimenti, backup,
Local Hub, sincronizzazione, offline-first e view model finanziari non vengono modificati.
La compatibilità documentata non dimostra da sola l'assenza di regressioni implementative.

## Verifiche future e limiti

Restano da eseguire prima di dichiarare conforme una futura implementazione:

- Light/Dark/System runtime, risoluzione delle custom properties e parità semantica;
- reload, persistenza e storage assente, invalido o non accessibile;
- primo rendering, flash e cambio tema del sistema operativo;
- grafici, SVG, dialog, popover, overlay, focus e contrasto;
- inventario dei consumer, matrice completa degli hardcoded e mapping legacy;
- export e test di `nexoraTokens`, componenti legacy e superfici migrate/non migrate;
- PWA/offline e regressioni finanziarie.

Nessuna di queste verifiche è dichiarata superata. Nessun test, browser, server, build, lint,
certificazione di accessibilità o misurazione di performance è stato eseguito nel Passo 237.

## Formato e governance

Letti lo script corrente e l'hook configurato tramite `core.hooksPath=.githooks`.
Lo script richiede manifest esatto, sei campi non vuoti, undici aree con PASS/N/A ed evidenza,
assenza dei placeholder riconosciuti, dicitura P0 ed esito PASS oppure PASS_CON_P1.
La modalità pre-commit legge le review dall'index; lo script dispone anche di un percorso
esplicito, ma nessuna modalità è stata invocata. Nessun hook, staging temporaneo o index
alternativo è stato utilizzato. Il confronto con le regole è esclusivamente statico.

STATIC FORMAT CHECK — COMPLETE

Nessun P0 o P1 rilevato nel perimetro documentale recensito. Le riserve Home e i rischi runtime
futuri restano aperti e non vengono dichiarati risolti dalla presente review.

P0 aperti: Nessuno
Esito: PASS

PASS riguarda esclusivamente la correttezza documentale dell'aggiornamento DS-TOK-006–008.
Non certifica UI implementata, palette globali aggiuntive, accessibilità, test runtime o
approvazione di DS-TOK-009–015. Il Passo 237 crea soltanto questa review, preservando il diff
del registro e le review storiche; nessuno staging, commit, push, planning, task generation,
comando Spec Kit o implementazione. Nessun avanzamento automatico al Passo 238.
