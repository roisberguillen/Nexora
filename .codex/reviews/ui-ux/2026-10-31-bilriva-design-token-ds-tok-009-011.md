# UI/UX change review — DS-TOK-009–011

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-10-31
Schermata: Design System Bilriva v2 — Decision Register DS-TOK-009–011; nessuna schermata applicativa modificata.
Route: N/A — nessuna route applicativa introdotta o modificata.
Flusso principale: Registrazione e tracciabilità delle approvazioni architetturali concettuali.
Reviewer/fase: Codex — Review documentale Passo 243.
Modifiche: Verifica del diff documentale del Passo 242: fonte Passo 241, riepilogo 11 decisioni approvate e 4 non approvate, contratti DS-TOK-009–011, classificazione, naming, governance e collegamenti. Creazione della sola presente review, senza modifica del Decision Register o del codice.

## Perimetro, baseline e fonti

Oggetto: `docs/ux/bilriva-v2/design-token-decision-register.md` e relativo diff rispetto a HEAD.
Baseline verificata: branch `chore/bilriva-speckit`, HEAD
`9924d9f45a7018a6b0d14c7328e88a8951abd14b`, index pulito, registro unico file tracciato
modificato e non staged, nessun file non tracciato e nessun merge/rebase rilevato.
`git diff --check` senza errori; avviso Git LF→CRLF senza alterazioni sostanziali nel diff.

Data verificata: orologio UTC 2026-10-31 22:32:04, corrispondente al 2026-10-31 23:32:04
in Europe/Rome, UTC+01:00. Directory presente e percorso finale assente prima della creazione.

Fonti consultate nella sessione: `AGENTS.md`, `docs/CURRENT_SOURCES.md`,
`.specify/memory/constitution.md`, `.codex/orchestration/bilriva-ui-ux-workflow.md`,
`.codex/skills/quality-gates/SKILL.md`, `.codex/skills/nexora-ui/SKILL.md`,
`.githooks/pre-commit`, `scripts/validate-ui-ux-review.mjs`, registro corrente,
review `2026-10-31-bilriva-design-token-ds-tok-006-008.md`, review storica
`2026-10-24-bilriva-design-token-decision-register.md`, review Home Gate C
`2026-10-24-bilriva-home-v2-gate-c.md`, specifica Home e checklist dei requisiti.
Sono disponibili nella conversazione il Decision Brief del Passo 240, l'approvazione del
Passo 241 e il rapporto di aggiornamento del Passo 242.
Le review storiche rimangono invariate e non attestano controlli runtime del presente aggiornamento.

## Stati e integrità delle decisioni

| Decisioni | Stato | Fonte |
|---|---|---|
| DS-TOK-001–005 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 227 |
| DS-TOK-006–008 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 235 |
| DS-TOK-009–011 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 241 |
| DS-TOK-012–015 | PROPOSED — NOT APPROVED | Nessuna approvazione |

Il diff completo conserva le sezioni e le righe sintetiche DS-TOK-001–008, le righe
DS-TOK-012–015 e le precedenti relazioni della matrice. Aggiunge le tre sezioni approvate,
le rispettive righe sintetiche e i collegamenti; rimuove soltanto DS-TOK-009–011 dall'elenco
delle non approvate e aggiorna identità, conteggio, fonte e riepilogo di governance.
Non emergono perdite di decisioni precedenti o modifiche estranee al perimetro documentale.
La fonte approvativa è l'utente nel Passo 241, non questa review o una verifica automatica.

## DS-TOK-009 — Hardcoded visuali

Il registro conserva temporaneamente gli hardcoded necessari alla compatibilità e subordina
la sostituzione progressiva per superficie a inventario, consumer, verifica semantica,
classificazione motivata, mapping documentato, valutazione dei temi e validazione pertinente.
Sono definiti DIRECT, ADAPT, SPLIT, MERGE, RETAIN, REVIEW e OUT OF SCOPE con i rispettivi criteri.
La coincidenza HEX non dimostra equivalenza e la sostituzione globale indiscriminata è esclusa.

La matrice del Passo 240 resta consultiva: nessun mapping puntuale, valore o nome concreto
è approvato. Ogni mapping considera fallback, ruolo, consumer, proprietà, stato e tema;
shadow e scrim richiedono verifica della composizione e trasparenza; gli inline style
cromatici seguono la classificazione e SVG/adattatori JS rispettano CSS-first.
Percentuali e coordinate dei dati non diventano automaticamente token cromatici.
Le eccezioni indicano motivo, perimetro e riesame; un hardcoded non giustifica da solo un component token.
Inventario completo, mapping, Light/Dark/System, contrasto, focus, grafici, overlay,
compatibilità, regressioni e rollback sono indicati come NON ESEGUITI.

## DS-TOK-010 — Component token

Semantic token come default; component token soltanto per specializzazioni stabili,
documentate e motivate da consumer reali, con dipendenza dal semantic layer e senza palette autonoma.
Gerarchia `Primitive → Semantic → Component`; dipendenze `Component → Semantic → Primitive`.
Naming concettuale `component.<nome>.<parte>.<proprietà>.<stato>` e possibile rappresentazione
CSS `--bilriva-component-<nome>-<parte>-<proprietà>-<stato>` sono distinti dai nomi concreti non approvati.

Sono presenti tutti i gruppi P1–P9: Button/IconButton, Card/MetricCard, FinancialAmount,
PeriodSelector, Dialog/Popover, Navigation, Charts/AccessibleDataTable, OperationalStatus,
FormField/Validation. Il documento li identifica come gruppi contrattuali, non necessariamente
componenti pubblici già implementati. Nessun catalogo concreto o nuovo componente è approvato.
Sono esclusi duplicazioni inutili e cataloghi cromatici autonomi; varianti e dimensioni non
generano automaticamente colori. Stati interattivi, applicativi, finanziari e operativi restano distinti.
Consumer, dipendenze, varianti, stati, parità dei temi, accessibilità, legacy, cicli,
duplicazioni e protezione degli importi restano verifiche future NON ESEGUITE.

## DS-TOK-011 — Governance

Ogni proposta richiede bisogno documentato, consumer, ricerca degli equivalenti, semantica,
layer motivato, temi, compatibilità, accessibilità e protezione finanziaria/offline.
Sono distinti approvazione concettuale, autorizzazione implementativa e validazione del risultato.
Sono documentati i campi minimi delle future proposte, la procedura concettuale, i ruoli funzionali
e l'approvazione dell'utente. Le eccezioni sono motivate, tracciabili e autorizzate, senza autoapprovazione urgente.

Non sono introdotti generatori, pipeline, dipendenze, lint rule, CI o soglie quantitative.
La sequenza di governance non è un piano operativo e i campi non sono un template implementato.
Completezza, duplicati, semantica, tracciabilità, layer, compatibilità, accessibilità e
regressioni sono future verifiche NON ESEGUITE. Le policy dettagliate DS-TOK-012–015 restano non approvate.

## Matrice delle 11 aree

| Area | ID | Esito | Evidenza / motivazione |
|---|---|---|---|
| Universale | U-243-1 | PASS | Registro e diff distinguono 11 decisioni approvate e 4 non approvate; DS-TOK-009–011 riportano la fonte esatta Passo 241 senza alterare DS-TOK-001–008. |
| Mobile | M-243-1 | N/A | Il Passo 242 modifica soltanto il registro; nessun layout o componente mobile implementato e nessun viewport provato. |
| Desktop | D-243-1 | N/A | Nessun layout desktop modificato o rendering applicativo verificato. |
| Tablet | T-243-1 | N/A | Nessun layout tablet modificato e nessuna prova di orientamento o reflow eseguita. |
| Visuale | V-243-1 | PASS | DS-TOK-009 documenta classificazione e limiti dei mapping; DS-TOK-010 subordina le specializzazioni ai ruoli semantici senza approvare palette o token concreti. |
| Ricerca | R-243-1 | N/A | Nessun intervento sulla ricerca globale, sui risultati o sui relativi flussi applicativi. |
| Form | F-243-1 | N/A | Nessun form applicativo o validazione dei campi modificati; i campi delle proposte sono requisiti documentali. |
| Feedback | FB-243-1 | PASS | DS-TOK-010 distingue offline, conflitto sync e disconnessione Local Hub; DS-TOK-011 richiede eccezioni motivate e autorizzate senza autoapprovazione. Nessun banner o notifica testato. |
| Accessibilità | A-243-1 | PASS | Le nuove sezioni indicano contrasto, focus, temi e accessibilità runtime fra le verifiche future NON ESEGUITE; nessuna conformità WCAG o prova assistiva attestata. |
| Finanza | FN-243-1 | PASS | DS-TOK-009 vieta mapping che cambino calcoli o classificazioni; DS-TOK-003/005 preservate separano dominio e colori, income da success, expense da error e Chart dai significati contabili. |
| Performance | P-243-1 | N/A | Nessun CSS, TypeScript, asset o comportamento runtime modificato; nessuna misura di performance, CLS o caricamento eseguita. |

Gli esiti sono valutati sul perimetro corrente: cinque controlli documentali PASS e sei aree N/A.
Non sono risultati di test dell'applicazione.

## Coerenza architetturale, Home e dominio

CSS-first e CSS owner dei valori visuali runtime restano invariati, insieme a tre layer,
naming gerarchico, ruoli Light/Dark comuni, precedenza esplicita e fallback Light per tema non valido,
compatibilità `nexoraTokens` e adozione globale progressiva Home first.
La palette Home resta nel proprio perimetro: nessuna estensione automatica all'applicazione.

Home Gate C: `Closed — Documentation Baseline Approved (with Reservations)`.
Restano invariati 42 chiarimenti, FR-001–FR-017, checklist 14/16, riserve R1–R6, palette
Light/Dark, tipografia, route e contratti di pagina. Le riserve non sono dichiarate risolte:
R1 testabilità/accettazione, R2 accessibilità, R3 responsive, R4 dominio e periodi estremi,
R5 segnali operativi/dati parziali, R6 identità/rendering/font/grafici/PWA.

BigInt, minor units, saldi, segni, formule, ledger, split, trasferimenti, view model, backup,
sincronizzazione, offline-first e Local Hub non vengono modificati. Income è distinto da success,
expense da error, offline da Local Hub disconnesso, conflitto sync da assenza di rete,
colori Chart da classificazioni contabili. Nessun test finanziario eseguito.

## Formato, limiti ed esito

Lo script corrente è stato letto: richiede manifest esatto, sei metadati non vuoti, undici aree
con PASS/N/A ed evidenze, assenza dei placeholder riconosciuti, dicitura P0 ed esito PASS/PASS_CON_P1.
L'hook configurato in `.githooks` richiama lo script; la modalità pre-commit legge le review staged.
Anche la modalità con percorso esplicito non è stata eseguita. Il controllo è solo statico.
Manifest, metadati, undici righe ed evidenze sono stati confrontati con le regole lette.

STATIC FORMAT CHECK — COMPLETE

Nessun P0 o P1 rilevato nel perimetro documentale dell'aggiornamento. Le riserve Home e le
verifiche future restano aperte e non costituiscono test superati.

P0 aperti: Nessuno
Esito: PASS

PASS riguarda esclusivamente la registrazione documentale DS-TOK-009–011. Non certifica
Design System implementato, colori sostituiti, mapping approvati, componenti creati, contrasto,
WCAG, grafici, overlay, compatibilità runtime o PWA/offline. Nessun test, build, lint,
browser, server, validatore o hook eseguito. Nessuno staging temporaneo o index alternativo.
La sola scrittura del Passo 243 è questa nuova review; registro e review storiche restano intatti.
Nessuno staging, commit, push, planning, task generation, comando Spec Kit o implementazione.
Nessuna approvazione DS-TOK-012–015 e nessun avanzamento automatico al Passo 244.
