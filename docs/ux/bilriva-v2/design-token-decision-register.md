# Bilriva v2 — Design Token Decision Register

## Identità del registro

- Progetto: Bilriva v2, evoluzione identitaria di NEXORA.
- Perimetro: Design System globale Bilriva v2.
- Adozione: progressiva, con Home come prima superficie.
- Stato delle decisioni registrate: `15 / 15 APPROVED — CONCEPTUAL ARCHITECTURE`.
- Fonti dell'approvazione: `Explicit user approval — Passo 227` per DS-TOK-001–005; `Explicit user approval — Passo 235` per DS-TOK-006–008; `Explicit user approval — Passo 241` per DS-TOK-009–011; `Explicit user approval — Passo 247` per DS-TOK-012–015.
- Data: non registrata; non viene inventata.
- Reviewer: non registrati; non vengono inventati.
- Limite: approvazione concettuale soltanto; non autorizza implementazione, migrazione o modifica dei token esistenti.

Questo registro è documentale. Non costituisce un nuovo Gate, non modifica la Constitution, la specifica Home o il workflow Bilriva.

## Registro sintetico

| ID | Titolo | Decision statement | Stato | Vincoli principali | Verifiche future |
|---|---|---|---|---|---|
| DS-TOK-001 | Single Source of Truth | CSS possiede i valori visuali risolti a runtime | `APPROVED — CONCEPTUAL ARCHITECTURE` | Niente copie cromatiche indipendenti; owner esplicito | Ownership, drift, temi, override, compatibilità |
| DS-TOK-002 | Strategia CSS-first | CSS-first con adattatori TypeScript solo quando necessari | `APPROVED — CONCEPTUAL ARCHITECTURE` | Nessun generatore, package o toolchain iniziale | Consumatori JS reali, grafici, PWA/offline |
| DS-TOK-003 | Confine CSS/UI/TypeScript/dominio | Separazione rigorosa dei contratti | `APPROVED — CONCEPTUAL ARCHITECTURE` | Il dominio non dipende da CSS, DOM o Browser API | Import, view model, grafici, invarianti |
| DS-TOK-004 | Naming semantico | Naming gerarchico `<domain>.<role>.<variant-or-state>` | `APPROVED — CONCEPTUAL ARCHITECTURE` | Alias tracciabili; nessuna rinomina tecnica automatica | Grammatica completa, collisioni, deprecazioni |
| DS-TOK-005 | Tassonomia token | `Component → Semantic → Primitive` | `APPROVED — CONCEPTUAL ARCHITECTURE` | Niente cicli; finanza, stati e grafici distinti | Dependency graph, component token, contrasto |
| DS-TOK-006 | Contratto Light/Dark | Ruoli semantici condivisi con valori risolti per tema | `APPROVED — CONCEPTUAL ARCHITECTURE` | CSS-first; nessuna duplicazione autonoma degli HEX in TypeScript | Custom properties, parità semantica, componenti reali, offline/PWA |
| DS-TOK-007 | Precedenza del tema | Preferenza esplicita, poi sistema, poi fallback `light` | `APPROVED — CONCEPTUAL ARCHITECTURE` | Nessuna autorità concorrente; chiave di storage preservata | Light/Dark/System, reload, primo rendering, offline |
| DS-TOK-008 | Compatibilità legacy `nexoraTokens` | Adozione progressiva senza sostituzione immediata | `APPROVED — CONCEPTUAL ARCHITECTURE` | Export, test e superfici legacy preservati; mapping documentato | Consumer, mapping, regressioni, PWA/offline |
| DS-TOK-009 | Gestione dei valori hardcoded | Conservazione compatibile e sostituzione progressiva per superficie dopo inventario e mapping verificato | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 241`; nessuna sostituzione globale o equivalenza dedotta dal solo HEX | Consumer, temi, contrasto, regressioni e rollback |
| DS-TOK-010 | Token di componente | Semantic token predefiniti; specializzazioni motivate da consumer reali | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 241`; dipendenza dal semantic layer, nessuna palette autonoma | Consumer, stati, temi, accessibilità e compatibilità |
| DS-TOK-011 | Governance dei nuovi token | Proposte documentate e approvazione esplicita distinta dall'implementazione | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 241`; governance leggera, nessun tooling automaticamente introdotto | Duplicati, semantica, tracciabilità, layer e regressioni |
| DS-TOK-012 | Versionamento e deprecazione | Compatibilità progressiva e ritiro autorizzato dopo verifica dei consumer | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 247`; alias temporanei verificati, lifecycle distinto dalla migrazione | Consumer, API, temi, PWA/offline e rollback |
| DS-TOK-013 | Controlli anti-drift | Inventario e controlli proporzionati per superficie, con divergenze classificate | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 247`; CSS owner, automazione separatamente autorizzata | Ruoli, alias, adapter, temi e consumer |
| DS-TOK-014 | Contrasto e accessibilità | Validazione dei consumer reali secondo WCAG 2.2 A/AA applicabili e requisiti progettuali | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 247`; nessuna conformità attestata o modifica automatica della palette | Contrasto, focus, tastiera, tecnologie assistive, zoom e reflow |
| DS-TOK-015 | Protezione delle semantiche finanziarie | Mapping visuali contestuali separati dal dominio e dagli stati applicativi/operativi | `APPROVED — CONCEPTUAL ARCHITECTURE` | Fonte: `Explicit user approval — Passo 247`; dati, precisione e significati non cromatici preservati | Formatter, view model, temi e regressioni per superficie |

## DS-TOK-001 — Single Source of Truth

### Decision Statement

Per i valori visuali risolti a runtime, CSS è la fonte proprietaria del Design System Bilriva v2. I ruoli semantici Light/Dark devono avere una proprietà chiara e non devono essere mantenuti come copie indipendenti in TypeScript.

### Motivazione ed evidenze

Il repository contiene sistemi paralleli:

- `packages/ui/src/tokens.ts` esporta `nexoraTokens`;
- `packages/ui/src/tokens.test.ts` verifica alcuni valori legacy;
- `packages/ui/src/styles.css` contiene le custom properties usate dal rendering;
- `apps/web/src/page.css` contiene override e tema dark;
- sono presenti valori hardcoded in CSS e valori inline per visualizzazioni/progressi.

L'attuale repository non dispone quindi già di una Single Source of Truth effettiva. Una specifica documentale comune non è sufficiente se i valori restano duplicati e modificabili indipendentemente.

### Vincoli

- Ogni token visuale deve avere un owner.
- Nessun HEX duplicato senza motivazione documentata.
- I componenti devono consumare ruoli semantici.
- `nexoraTokens` resta compatibile fino a migrazione verificata.
- I valori visuali restano distinti dalle costanti tecniche.
- Il dominio finanziario non consuma token visuali.

### Alternative considerate

- Copie manuali CSS/TypeScript: escluse perché mantengono il drift.
- `getComputedStyle` universale: escluso perché non adatto al dominio, a SSR o ai contratti statici.
- Sostituzione immediata di `nexoraTokens`: esclusa per rischio di regressioni.
- Generatore immediato: rinviato perché richiederebbe toolchain e decisioni ulteriori.

### Conseguenze e dipendenze

La futura migrazione dovrà distinguere styling runtime, riferimenti statici e valori tecnici legacy. La decisione dipende da DS-TOK-006/007 per il tema e da DS-TOK-013 per il controllo del drift.

### Verifiche future

- ownership effettiva dei token;
- drift CSS/TypeScript;
- override concorrenti;
- Light/Dark sui componenti reali;
- compatibilità dei consumatori legacy.

### Esclusioni

Non modifica `tokens.ts`, CSS, componenti, test, dominio o toolchain.

## DS-TOK-002 — Strategia CSS-first

### Decision Statement

Il Design System Bilriva v2 adotta una strategia CSS-first. Gli adattatori TypeScript sono ammessi solo quando richiesti da consumatori reali, come visualizzazioni JavaScript, contratti statici o compatibilità legacy.

### Motivazione ed evidenze

Il rendering corrente usa principalmente classi CSS e custom properties. `nexoraTokens` è esportato e testato, ma non risultano consumatori applicativi diretti nell'audit statico. La gestione dei temi è già basata su `data-theme` e CSS.

### Vincoli

- Nessun adattatore per ogni token per impostazione predefinita.
- Nessuna duplicazione manuale degli HEX.
- Nessun generatore iniziale.
- Nessun nuovo package o toolchain.
- Nessuna migrazione simultanea di tutte le schermate.
- Compatibilità legacy preservata.

### Alternative considerate

- TypeScript-first: rinviato per il costo di emissione e sincronizzazione CSS.
- Sorgente neutrale con generatore: rinviata per complessità, dipendenze e rischio di migrazione.

### Conseguenze e dipendenze

La strategia richiede un confine chiaro per grafici SVG/Canvas e altri consumatori JS. Dipende da DS-TOK-003 e DS-TOK-008.

### Verifiche future

- quali componenti richiedono realmente valori in JavaScript;
- grafici SVG e possibili Canvas;
- cambio tema;
- PWA/offline;
- test statici e runtime.

### Esclusioni

Non introduce adattatori, generatori, librerie, package o modifiche alla build.

## DS-TOK-003 — Confine CSS/UI/TypeScript/dominio

### Decision Statement

Il Design System separa rigorosamente i seguenti contratti:

**CSS**

- styling;
- custom properties;
- temi e stati visuali.

**UI e componenti**

- composizione;
- presentazione dei dati;
- accessibilità;
- interazioni;
- assegnazione dei ruoli visuali.

**TypeScript**

- tipi;
- contratti statici;
- logica UI;
- adattatori realmente necessari;
- compatibilità legacy.

**Dominio finanziario**

- ledger;
- calcoli;
- importi e valute;
- saldi;
- formule;
- trasferimenti e split;
- date e periodi;
- regole contabili.

### Vincoli

- Il dominio non dipende da CSS, DOM o Browser API.
- I colori non determinano classificazioni finanziarie.
- Nessuna modifica a formule, semantica contabile o modello dati.
- Route, package, backup, Local Hub e offline-first restano invariati.

### Alternative considerate

- Importare token visuali nel dominio: escluso.
- Calcolare la semantica finanziaria nel componente: escluso.
- Usare il colore per derivare segno o classificazione: escluso.

### Conseguenze e dipendenze

I view model esistenti rimangono il confine tra dati e presentazione. La decisione dipende da DS-TOK-015 e dai controlli sui consumi futuri.

### Verifiche future

- confini degli import;
- consumi dei token nei componenti;
- grafici e visualizzazioni;
- invarianti finanziarie;
- preservazione dei view model.

### Esclusioni

Non modifica dominio, database, ledger, backup, Local Hub, sincronizzazione o storage.

## DS-TOK-004 — Naming gerarchico semantico

### Decision Statement

I token Bilriva adottano una grammatica logica gerarchica:

`<domain>.<role>.<variant-or-state>`

Esempi concettuali:

- `color.surface.default`;
- `color.text.primary`;
- `color.finance.income`;
- `color.finance.expense`;
- `color.state.error`;
- `color.state.offline`;
- `color.chart.category-1`.

Rappresentazioni CSS concettuali:

- `--bilriva-color-surface-default`;
- `--bilriva-color-finance-income`;
- `--bilriva-color-state-offline`.

Gli esempi definiscono la convenzione approvata, non token già implementati.

### Vincoli

- Brand, finanza, stati e grafici devono restare distinti.
- Gli alias devono essere tracciabili.
- Le collisioni devono essere prevenute.
- `nexoraTokens` non viene rinominato automaticamente.
- Route, package e identificatori tecnici restano invariati.

### Alternative considerate

- Naming flat: respinto per ambiguità e collisioni.
- Naming component-first come contratto pubblico: respinto perché duplica ruoli semantici.

### Conseguenze e dipendenze

La grammatica dovrà essere completata prima di un catalogo eseguibile. Dipende da DS-TOK-009 e DS-TOK-012.

### Verifiche future

- completezza della grammatica;
- unicità dei nomi;
- compatibilità CSS;
- compatibilità componenti;
- alias e deprecazioni.

### Esclusioni

Non rinomina token, route, package o identificatori nel passaggio corrente.

## DS-TOK-005 — Primitive → Semantic → Component

### Decision Statement

Il Design System adotta tre livelli concettuali con direzione delle dipendenze:

`Component → Semantic → Primitive`

**Primitive**: valori fondamentali senza significato applicativo specifico.

**Semantic**: ruoli visuali e funzionali condivisi.

**Component**: applicazioni locali a componenti e varianti realmente necessarie.

### Vincoli

- I componenti consumano semantic token quando disponibili.
- I component token richiedono una necessità specifica.
- Non sono ammessi alias circolari.
- Component → Primitive diretto richiede motivazione documentata.
- Income/Savings ≠ Success.
- Expense ≠ Error.
- Offline ≠ Local Hub disconnesso.
- Chart colors non codificano universalmente i segni finanziari.
- Light/Dark risolvono gli stessi ruoli semantici.

### Alternative considerate

- Component-first come livello principale: escluso perché favorisce duplicazioni.
- Primitive usate direttamente nei componenti: escluso salvo eccezione documentata.

### Conseguenze e dipendenze

La tassonomia governa i futuri componenti P1–P9. Dipende da DS-TOK-010, DS-TOK-011 e DS-TOK-014.

### Verifiche future

- dependency graph;
- alias e cicli;
- ownership dei component token;
- contrasto;
- coerenza Light/Dark;
- compatibilità legacy.

### Esclusioni

Non introduce valori concreti, token CSS/TypeScript, motion token o palette aggiuntive.

## DS-TOK-006 — Contratto Light/Dark

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 235`.

### Decision statement

Bilriva v2 utilizza ruoli semantici condivisi tra Light e Dark. I valori visuali runtime sono
risolti attraverso custom properties CSS secondo il contratto CSS-first approvato: il ruolo
semantico mantiene la stessa identità nei due temi e cambiano i valori assegnati, non il
significato del token.

### Vincoli approvati

- CSS è proprietario dei valori visuali runtime.
- Il modello è `Primitive → Semantic → Component` e i component token dipendono dai semantic token.
- Non sono ammesse duplicazioni autonome degli HEX in TypeScript.
- Alias espliciti e tracciabili; override locali soltanto come eccezioni documentate.
- Grafici, SVG, dialog e overlay devono seguire coerentemente il tema.
- Eventuali adattatori JavaScript devono rispettare CSS-first.
- La risoluzione del tema è indipendente dalla rete.
- La palette Home approvata resta vincolante per il proprio perimetro e non viene estesa
  automaticamente alle altre schermate.

### Verifiche future

Risoluzione effettiva delle custom properties, parità semantica Light/Dark, grafici e SVG,
dialog/popover/overlay, focus, contrasto sui componenti reali, superfici legacy e offline/PWA.
Queste verifiche non sono dichiarate eseguite.

## DS-TOK-007 — Precedenza e risoluzione del tema

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 235`.

### Decision statement

La risoluzione del tema segue questo ordine: preferenza esplicita `light` o `dark` dell'utente;
quando l'utente seleziona `system`, `prefers-color-scheme`; in assenza di una preferenza valida
o leggibile, fallback deterministico `light`. Se `system` è selezionato ma il segnale di sistema
non è disponibile, il fallback è `light`.

### Vincoli approvati

- Una scelta esplicita non viene sovrascritta dal sistema operativo.
- `system` non introduce una terza palette autonoma.
- La chiave di storage esistente è preservata; non si introducono nuove chiavi senza decisione specifica.
- Si evitano autorità concorrenti; i listener JavaScript non sono imposti se non necessari.
- La modalità `system` può seguire `prefers-color-scheme` tramite media query CSS, senza
  richiedere automaticamente un listener JavaScript aggiuntivo.
- Componenti condivisi, overlay e grafici restano coerenti e il tema è indipendente dalla rete.

### Verifiche future

Light/Dark/System, reload e persistenza, storage assente, valore storage invalido, storage non
accessibile in lettura, cambio del tema OS, primo
rendering e flash, overlay, grafici e avvio offline. Queste verifiche non sono dichiarate eseguite.

## DS-TOK-008 — Compatibilità legacy `nexoraTokens`

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 235`.

### Decision statement

`nexoraTokens` deve essere preservato durante l'adozione progressiva del Design System Bilriva v2.
La migrazione mantiene compatibilità degli export pubblici, dei test legacy e delle superfici non
ancora migrate; non è autorizzata la sostituzione immediata del sistema NEXORA.

### Vincoli approvati

- Inizialmente si preservano nome, forma ed export di `nexoraTokens` e i test legacy.
- I mapping sono graduali e documentati; alias soltanto con equivalenza semantica dimostrata.
- `ADAPT` è usato per trasformazioni controllate, `SPLIT` quando un token legacy rappresenta più
  ruoli e `REVIEW` quando la semantica non è accertata.
- Si conservano temporaneamente gli override legacy necessari e si evitano due sistemi visuali
  indipendenti permanenti.
- Non si duplicano nuovi HEX in TypeScript, né si rinominano automaticamente package, route,
  storage key o identificatori tecnici.
- Nessuna deprecazione senza inventario consumer, mapping e verifiche di compatibilità.
- PWA, offline-first e dominio finanziario restano protetti.

### Verifiche future

Consumer indiretti ed esterni, Matrice completa degli hardcoded con identificazione e
classificazione dei valori cromatici legacy prima di una futura migrazione,
mapping legacy → semantic token, export e test,
regressioni delle superfici migrate/non migrate, parità Light/Dark, PWA/offline, grafici e
componenti condivisi. Nessuna migrazione o deprecazione è autorizzata in questo passo.

## DS-TOK-009 — Gestione dei valori hardcoded

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 241`.

### Decision statement

I valori visuali hardcoded legacy necessari alla compatibilità vengono inizialmente preservati.
La futura sostituzione avviene progressivamente per superficie soltanto dopo inventario delle
occorrenze, identificazione dei consumer, verifica semantica, classificazione motivata, mapping
documentato, valutazione Light/Dark e validazione delle regressioni pertinenti.
La coincidenza di un valore HEX non dimostra equivalenza semantica. Nessuna sostituzione
globale immediata è autorizzata.

### Classificazione approvata

| Classe | Significato |
|---|---|
| DIRECT | Equivalenza dimostrata di ruolo, consumer, proprietà, stato e tema |
| ADAPT | Trasformazione documentata necessaria, incluse eventuali composizioni con trasparenza |
| SPLIT | Separazione di ruoli differenti rappresentati dallo stesso valore o token legacy |
| MERGE | Riunificazione soltanto con identità semantica dimostrata, senza perdere distinzioni intenzionali |
| RETAIN | Conservazione temporanea motivata, con criterio di riesame |
| REVIEW | Evidenza insufficiente sul ruolo o sui consumer: nessuna migrazione prematura |
| OUT OF SCOPE | Esclusione motivata dal contratto cromatico |

La classificazione è approvata come metodo. La matrice rappresentativa del Passo 240 resta
evidenza consultiva: i singoli mapping, valori e nomi concreti di token non sono approvati.

### Vincoli approvati

- Nessuna sostituzione indiscriminata di HEX tramite ricerca/sostituzione.
- Ogni mapping considera ruolo, consumer, proprietà, stato, tema e fallback.
- Shadow e scrim richiedono verifica della trasparenza, della composizione e del contesto.
- Gli inline style cromatici seguono la stessa classificazione.
- Percentuali e coordinate derivanti dai dati non diventano automaticamente token cromatici.
- SVG e adattatori JavaScript rispettano CSS-first.
- Le eccezioni legacy documentano motivo, perimetro e criterio di riesame.
- Un hardcoded non giustifica automaticamente un component token.
- Nessun mapping modifica calcoli, significati o classificazioni finanziarie.

### Verifiche future

NON ESEGUITE: inventario completo per superficie, consumer effettivi, mapping semantico,
Light/Dark/System, contrasto e focus, grafici e overlay, compatibilità legacy, regressioni e
rollback. Nessuna migrazione applicativa o introduzione di token è autorizzata da questo passo.

## DS-TOK-010 — Token di componente

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 241`.

### Decision statement

I componenti consumano direttamente semantic token quando questi sono sufficienti. Un component
token può essere introdotto soltanto per una specializzazione stabile, documentata e motivata
da consumer reali. I component token dipendono dal semantic layer e non creano palette indipendenti.

### Gerarchia e naming concettuale

Gerarchia vincolante: `Primitive → Semantic → Component`.
Dipendenze: `Component → Semantic → Primitive`.

Grammatica concettuale approvata: `component.<nome>.<parte>.<proprietà>.<stato>`.

Possibile rappresentazione CSS: `--bilriva-component-<nome>-<parte>-<proprietà>-<stato>`.

La grammatica non approva nomi concreti, un catalogo di component token o nuovi componenti.
Le singole specializzazioni richiedono evidenze future.

### Vincoli approvati

- Semantic token come scelta predefinita; component token soltanto con bisogno dimostrato.
- Consumer e ruolo sono documentati, senza duplicazioni cromatiche inutili o palette autonome.
- Le identità semantiche restano coerenti tra Light e Dark.
- Varianti e dimensioni non generano automaticamente nuovi token cromatici o palette.
- Hover, focus, pressed, selected e disabled mantengono ruoli distinguibili.
- Error, warning, success e info restano separati dai significati finanziari.
- Offline, conflitto sync e disconnessione Local Hub mantengono significati distinti.
- I mapping legacy sono espliciti; le eccezioni sono motivate e riesaminabili.

### Gruppi contrattuali P1–P9

- P1 Button/IconButton.
- P2 Card/MetricCard.
- P3 FinancialAmount.
- P4 PeriodSelector.
- P5 Dialog/Popover.
- P6 Navigation.
- P7 Charts/AccessibleDataTable.
- P8 OperationalStatus.
- P9 FormField/Validation.

Sono gruppi contrattuali, non necessariamente componenti pubblici già implementati.

### Verifiche future

NON ESEGUITE: inventario consumer, dipendenze semantiche, varianti e stati, parità Light/Dark,
accessibilità runtime, compatibilità delle superfici legacy, assenza di cicli o duplicazioni
e protezione degli importi finanziari.

## DS-TOK-011 — Governance dei nuovi token

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 241`.

### Decision statement

Ogni nuovo token richiede un bisogno documentato, consumer identificati, ricerca degli
equivalenti esistenti, verifica del ruolo semantico, scelta motivata del layer, valutazione
Light/Dark, compatibilità legacy, accessibilità, protezione finanziaria/offline e approvazione
esplicita prima dell'introduzione.

Approvazione concettuale, autorizzazione implementativa e validazione del risultato sono distinte.

### Strategia e campi minimi

La governance è leggera e documentata. Non sono automaticamente introdotti generatori, nuove
pipeline, dipendenze, lint rule, CI aggiuntiva o soglie quantitative.

Le future proposte indicano:

- identificativo, nome, layer e ruolo;
- problema, consumer e alternative esistenti;
- ownership e Light/Dark o motivazione di inapplicabilità;
- riferimento Home quando pertinente e mapping legacy;
- rischio di duplicazioni e accessibilità;
- impatto finanziario/offline ed evidenze;
- stato decisionale e responsabile funzionale;
- criteri di validazione ed eventuali dipendenze di deprecazione.

Sono requisiti concettuali per future proposte, non un template implementato.

### Procedura concettuale

Bisogno → ricerca token esistenti → semantica → layer → temi → mapping legacy → accessibilità
→ finanza/offline → approvazione esplicita → introduzione separatamente autorizzata
→ validazione → documentazione → monitoraggio del drift.

La sequenza definisce governance e non costituisce un piano operativo autorizzato.

### Responsabilità ed eccezioni

Si distinguono i ruoli funzionali di proponente, revisore del catalogo, revisore
semantico/architetturale, responsabile dell'approvazione, implementatore autorizzato,
revisore UI/UX e QA. Nel processo attuale l'approvazione delle decisioni compete all'utente.
Non vengono assegnati nuovi incarichi o permessi.

Nessuna autoapprovazione urgente: ogni eccezione deve essere motivata, tracciabile e autorizzata.

### Verifiche future e limiti

NON ESEGUITE: completezza delle proposte, identificazione dei duplicati, coerenza semantica,
tracciabilità delle approvazioni, correttezza del layer, compatibilità, accessibilità e regressioni.

DS-TOK-011 non approva autonomamente le politiche di versionamento, deprecazione, anti-drift,
accessibilità o protezione delle semantiche finanziarie: i contratti concettuali DS-TOK-012–015
sono stati approvati separatamente nel Passo 247, nei limiti delle rispettive sezioni.

## DS-TOK-012 — Versionamento e deprecazione

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 247`.

### Decision statement

I token evolvono mediante compatibilità progressiva, alias temporanei semanticamente verificati
e rimozioni esplicitamente autorizzate. Ogni deprecazione documenta consumer, sostituto,
motivazione, condizioni di uscita, evidenze e rollback.

### Lifecycle e compatibilità

Lifecycle concettuale: `PROPOSED → APPROVED → ACTIVE → DEPRECATED → RETIRED`.

- `PROPOSED`: contratto candidato documentato secondo DS-TOK-011.
- `APPROVED`: approvazione concettuale esplicita; non implica disponibilità tecnica.
- `ACTIVE`: token introdotto nel perimetro dichiarato con autorizzazione e validazione separate.
- `DEPRECATED`: ancora disponibile per compatibilità, con sostituto o motivo di ritiro documentato.
- `RETIRED`: rimosso nel perimetro dichiarato dopo verifica delle condizioni e autorizzazione.

La migrazione dei consumer è distinta dal lifecycle del token: consumer non censiti, censiti,
parzialmente migrati o migrati/verificati non determinano automaticamente lo stato del token.
Revisione del Design System, versione del package e release applicativa restano distinte.

### Vincoli approvati

- Preservare nome, export, struttura e contratti legacy di `nexoraTokens`.
- Verificare equivalenza semantica degli alias, senza sincronizzare forzatamente ruoli distinti.
- Non sostituire automaticamente stringhe HEX con `var()` presumendo compatibilità dell'API.
- Comunicare token, ragione, sostituto, consumer, perimetro, stato e condizioni di ritiro.
- La finestra di deprecazione dipende da condizioni verificabili, senza scadenze fisse o numeri di release inventati.
- Prima della rimozione verificare consumer interni e potenzialmente esterni, temi, superfici e PWA/offline,
  inclusa la compatibilità dei client e delle risorse in cache pertinenti.
- Richiedere inventario aggiornato, migrazione verificata, rollback dimostrabile e decisione tracciata di ritiro.

### Verifiche future e limiti

NON ESEGUITE: inventario completo dei consumer, compatibilità API e alias, migrazione,
Light/Dark/System, superfici legacy, client/cache PWA, offline, regressioni e rollback.
Nessuna rimozione attuale, rinomina, modifica API, nuova versione package o sostituzione automatica è autorizzata.

## DS-TOK-013 — Controlli anti-drift

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 247`.

### Decision statement

La corrispondenza fra ruoli documentati, valori CSS runtime, adapter necessari e consumer viene
controllata mediante inventario e verifiche proporzionate per superficie. Ogni divergenza è
classificata e motivata prima della correzione; l'automazione futura richiede autorizzazione distinta
e non diventa una seconda fonte cromatica.

### Classificazione delle divergenze

| Categoria | Criterio di verifica |
|---|---|
| VALUE DRIFT | Valori divergenti per un ruolo dimostrato realmente equivalente |
| SEMANTIC DRIFT | Uno stesso nome viene utilizzato per significati differenti |
| ALIAS DRIFT | Alias o fallback non coerenti con ruolo, ownership o risoluzione prevista |
| THEME DRIFT | Ruolo o comportamento incoerente fra Light/Dark/System |
| COMPONENT DRIFT | Specializzazione non governata rispetto al semantic layer |
| DOCUMENTATION DRIFT | Codice e contratto documentato non corrispondono nel medesimo perimetro |

Una differenza numerica non dimostra automaticamente una violazione semantica: occorre verificare
equivalenza del ruolo, contesto e differenze intenzionali.

### Vincoli approvati

- CSS mantiene ownership dei valori visuali runtime; adapter TypeScript soltanto quando necessari e con mapping documentato.
- Inventariare ruoli, consumer, alias, owner e stato lifecycle secondo DS-TOK-012.
- Esaminare hardcoded nuovi/modificati, fallback, catene alias e dipendenze dei component token.
- Verificare Light/Dark/System e stati pertinenti per superficie.
- Documentare eccezioni motivate, perimetro e condizione di riesame.
- Distinguere differenza accertata, rischio ed evidenza insufficiente; nessuna correzione globale automatica.
- Collegare approvazioni e nuove proposte a DS-TOK-011; separare evidenza statica e verifica runtime.
- Il validatore di formato delle review non dimostra correttezza semantica, contrasto o veridicità delle evidenze.

### Verifiche future e limiti

NON ESEGUITE: inventario completo, equivalenza dei ruoli, risoluzione effettiva degli alias,
coerenza adapter/documentazione, temi, specializzazioni e regressioni dei consumer.
Non sono approvati generatori, script, lint rule, pipeline CI, soglie quantitative, controlli
bloccanti o modifiche automatiche dei token. L'eventuale automazione è separatamente autorizzata.

## DS-TOK-014 — Contrasto e accessibilità

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 247`.

### Decision statement

Una migrazione visuale può essere dichiarata conforme soltanto dopo la validazione dei consumer
reali, delle coppie cromatiche, degli stati e dei contesti pertinenti secondo i criteri applicabili
WCAG 2.2 A/AA e i requisiti progettuali più restrittivi già approvati. I token sono prerequisiti,
non una certificazione preventiva.

### Criteri e vincoli approvati

- Testo ordinario: almeno 4,5:1 quando applicabile; testo grande: almeno 3:1 quando applicabile.
- Componenti e grafica necessari: almeno 3:1 rispetto ai colori adiacenti, con le eccezioni pertinenti.
- Valutare coppie foreground/background effettive, testo primario/secondario e testo sui grafici.
- Considerare alpha, compositing, backdrop, shadow, immagini, superfici traslucide e overlay.
- Focus visibile e non completamente oscurato; operabilità da tastiera e assenza di trappole.
- Focus Appearance 2.4.13 è AAA, non un requisito automaticamente AA.
- Target WCAG AA: almeno 24×24 CSS px oppure eccezione applicabile verificata;
  resta il target progettuale di 44×44 px ove previsto.
- Il colore non è l'unico mezzo per comunicare dati o stati: testo, icone appropriate e semantica accessibile mantengono il significato.
- Verificare nome, ruolo, stato, istruzioni ed errori dei form, con associazioni e annunci pertinenti.
- Grafici con legenda, etichette e alternativa tabellare/testuale coerente; pattern soltanto se necessari e approvati.
- Distinguere bordi decorativi e funzionali, stati interattivi e controlli realmente disabled,
  considerando le eccezioni normative senza eliminare i requisiti progettuali di leggibilità.
- Verificare zoom, testo al 200%, reflow equivalente a 320 CSS px per contenuti verticali con eccezioni pertinenti,
  tecnologie assistive, viewport/dispositivi e movimento ridotto.
- Conservare parità funzionale Light/Dark/System, inclusi primo rendering, transizioni e fallback.

### Verifiche future e limiti

NON ESEGUITE: rapporti cromatici effettivi, rendering e compositing, contrasto dei consumer,
focus e tastiera, annunci e tecnologie assistive, zoom/reflow, grafici, form, stati operativi,
temi e regressioni. Le evidenze future devono distinguere controlli statici, misure e prove runtime.
Nessuna conformità WCAG è attestata. Nessuna palette viene modificata automaticamente;
eventuali correzioni agli HEX Home richiedono decisione separata.

## DS-TOK-015 — Protezione delle semantiche finanziarie

### Stato e fonte

`APPROVED — CONCEPTUAL ARCHITECTURE` — `Explicit user approval — Passo 247`.

### Decision statement

Classificazioni e valori derivano dai contratti finanziari esistenti; i ruoli visuali sono assegnati
mediante mapping espliciti e contestuali. Significati economici, stati applicativi, stati operativi
e serie dei grafici restano distinti, preservando dati, precisione e rappresentazioni non cromatiche equivalenti.

### Domini concettuali

| Dominio | Significati |
|---|---|
| Financial | Income, expense, saving, balance, neutral, positive/negative display, transfer e stato budget |
| Application | Success, error, warning, info, selected e disabled |
| Operational | Offline, sync pending/conflict, Local Hub connected/disconnected e stato backup |
| Chart | Serie, categorie, other, confronto e focus/highlight |

Queste categorie concettuali non diventano automaticamente nuovi nomi di token e non ridefiniscono
le classificazioni contabili.

### Vincoli approvati

- `income` ≠ `success`; `expense` ≠ `error`; positivo/negativo non significa automaticamente corretto/errato.
- Tone visuale ≠ segno numerico: la valutazione contestuale di un delta resta distinta dal suo valore.
- Offline ≠ Local Hub disconnesso; sync conflict ≠ assenza di rete.
- Colori Chart ≠ categorie contabili; legenda, valori e alternative accessibili preservano l'interpretazione.
- Stato budget distinto dal tipo expense; soglie e classificazioni provengono dal dominio esistente.
- Preservare BigInt, minor units, precisione, saldi, segni, formule, ledger, split e trasferimenti.
- Proteggere formatter e view model, valute e locale, conservazione dei dati, backup e sincronizzazione.
- Preservare offline-first e Local Hub; un indicatore cromatico non dimostra integrità o disponibilità dei dati locali.
- I significati finanziari rimangono interpretabili senza colore e coerenti fra superfici e temi.

### Verifiche future e limiti

NON ESEGUITE: mapping per superficie, zero/negativi/grandi importi, valute, formatter,
neutralità dei trasferimenti, split senza doppio conteggio, soglie budget, rappresentazioni
non cromatiche, parità dei temi, conservazione dei dati e regressioni finanziarie/visuali.
Nessuna modifica al dominio, dato, formula, API o mapping concreto è autorizzata da questo passo.

## Decisioni non ancora approvate

Nessuna fra DS-TOK-001–015: tutte le 15 decisioni sono approvate esclusivamente come architettura concettuale.

## Matrice delle dipendenze

| Decisione approvata | Dipendenze e decisioni collegate | Dipendenza |
|---|---|---|
| DS-TOK-001 | DS-TOK-013 | Ownership e controllo del drift |
| DS-TOK-002 | DS-TOK-008 | Compatibilità legacy |
| DS-TOK-003 | DS-TOK-015 | Separazione dominio/presentazione |
| DS-TOK-004 | DS-TOK-009, DS-TOK-012 | Hardcoded, naming e deprecazione |
| DS-TOK-005 | DS-TOK-010, DS-TOK-011 | Component token e governance |
| DS-TOK-001, DS-TOK-003 | DS-TOK-006, DS-TOK-007 | Light/Dark e precedenza del tema |
| DS-TOK-006 | DS-TOK-009, DS-TOK-010, DS-TOK-014 | Ruoli approvati e componenti futuri |
| DS-TOK-007 | DS-TOK-006 | Risoluzione coerente dei temi |
| DS-TOK-008 | DS-TOK-009, DS-TOK-010, DS-TOK-012, DS-TOK-013 | Compatibilità e migrazione progressiva |
| DS-TOK-005 | DS-TOK-014 | Contrasto e semantiche |
| DS-TOK-009 | DS-TOK-010, DS-TOK-011 | Classificazione dei mapping, specializzazioni e approvazione dei nuovi token |
| DS-TOK-010 | DS-TOK-009, DS-TOK-011 | Mapping legacy e governance delle specializzazioni |
| DS-TOK-011 | DS-TOK-009, DS-TOK-010 | Valutazione degli hardcoded e scelta del layer |
| DS-TOK-009, DS-TOK-010, DS-TOK-011 | DS-TOK-012, DS-TOK-013, DS-TOK-014, DS-TOK-015 | Politiche future di versionamento/deprecazione, anti-drift, accessibilità e semantiche finanziarie |

Queste sono dipendenze progettuali e non approvazioni implicite.

Per DS-TOK-009–011 i collegamenti a DS-TOK-012–015 riguardano implementazione, validazione e governance
successive. I quattro contratti concettuali sono approvati separatamente nel Passo 247;
le dipendenze non autorizzano implementazione, automazioni, mapping concreti o rimozioni.

| Decisione approvata | Dipendenze e decisioni collegate | Dipendenza |
|---|---|---|
| DS-TOK-012 | DS-TOK-008, DS-TOK-009, DS-TOK-011, DS-TOK-013 | Compatibilità, migrazione classificata, approvazione e controllo del lifecycle |
| DS-TOK-013 | DS-TOK-001, DS-TOK-002, DS-TOK-009, DS-TOK-010, DS-TOK-011, DS-TOK-012 | Ownership CSS, adapter, consumer, specializzazioni e tracciabilità |
| DS-TOK-014 | DS-TOK-006, DS-TOK-007, DS-TOK-010, DS-TOK-013, DS-TOK-015 | Temi, componenti, evidenze e significati accessibili |
| DS-TOK-015 | DS-TOK-003, DS-TOK-005, DS-TOK-009, DS-TOK-010, DS-TOK-014 | Separazione del dominio, mapping visuali e rappresentazioni non cromatiche |

## Invarianti e limiti

- La Home Gate C resta invariata.
- `spec.md`, `requirements.md` e la review Gate C non vengono modificati.
- Restano invariati 42 chiarimenti, FR-001–FR-017, checklist 14/16 e riserve R1–R6.
- Il dominio finanziario, ledger, formule, saldi, trasferimenti e split restano invariati.
- Backup, Local Hub, sincronizzazione e offline-first restano invariati.
- Route, package e identificatori tecnici NEXORA non vengono rinominati.
- Nessun planning, task, implementazione o nuovo Gate è autorizzato.
- Nessuna verifica runtime è dichiarata superata.
- Il file resta non staged e non commit-tato finché non verrà autorizzato un'operazione Git separata.
- Il registro non rappresenta un nuovo Gate approvato.

## Governance del registro

Questo documento registra decisioni concettuali già approvate dall'utente nei Passi 227, 235, 241 e 247. Non modifica la baseline e non autorizza la loro implementazione.

- Architecture approval: completa, `15 / 15 APPROVED — CONCEPTUAL ARCHITECTURE`.
- Document persistence: aggiornata nel working tree durante il Passo 248.
- Git commit: ancora da autorizzare per questo aggiornamento.
- Implementation readiness: non dimostrata.
- Runtime validation: non eseguita.

La creazione del file è stata autorizzata esclusivamente per questo passaggio. Non sono stati creati indici, checklist, review o documenti accessori.
