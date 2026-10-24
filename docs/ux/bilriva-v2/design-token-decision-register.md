# Bilriva v2 — Design Token Decision Register

## Identità del registro

- Progetto: Bilriva v2, evoluzione identitaria di NEXORA.
- Perimetro: Design System globale Bilriva v2.
- Adozione: progressiva, con Home come prima superficie.
- Stato delle decisioni registrate: `APPROVED — CONCEPTUAL ARCHITECTURE`.
- Fonte dell'approvazione: `Explicit user approval — Passo 227`.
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

## Decisioni non ancora approvate

| ID | Decisione | Stato |
|---|---|---|
| DS-TOK-006 | Contratto Light/Dark | `PROPOSED — NOT APPROVED` |
| DS-TOK-007 | Precedenza del tema | `PROPOSED — NOT APPROVED` |
| DS-TOK-008 | Compatibilità legacy `nexoraTokens` | `PROPOSED — NOT APPROVED` |
| DS-TOK-009 | Gestione dei valori hardcoded | `PROPOSED — NOT APPROVED` |
| DS-TOK-010 | Token di componente | `PROPOSED — NOT APPROVED` |
| DS-TOK-011 | Governance dei nuovi token | `PROPOSED — NOT APPROVED` |
| DS-TOK-012 | Versionamento e deprecazione | `PROPOSED — NOT APPROVED` |
| DS-TOK-013 | Controlli anti-drift | `PROPOSED — NOT APPROVED` |
| DS-TOK-014 | Contrasto e accessibilità | `PROPOSED — NOT APPROVED` |
| DS-TOK-015 | Protezione delle semantiche finanziarie | `PROPOSED — NOT APPROVED` |

## Matrice delle dipendenze

| Decisione approvata | Decisioni future | Dipendenza |
|---|---|---|
| DS-TOK-001 | DS-TOK-013 | Ownership e controllo del drift |
| DS-TOK-002 | DS-TOK-008 | Compatibilità legacy |
| DS-TOK-003 | DS-TOK-015 | Separazione dominio/presentazione |
| DS-TOK-004 | DS-TOK-009, DS-TOK-012 | Hardcoded, naming e deprecazione |
| DS-TOK-005 | DS-TOK-010, DS-TOK-011 | Component token e governance |
| DS-TOK-001, DS-TOK-003 | DS-TOK-006, DS-TOK-007 | Light/Dark e precedenza del tema |
| DS-TOK-005 | DS-TOK-014 | Contrasto e semantiche |

Queste sono dipendenze progettuali e non approvazioni implicite.

## Invarianti e limiti

- La Home Gate C resta invariata.
- `spec.md`, `requirements.md` e la review Gate C non vengono modificati.
- Restano invariati 42 chiarimenti, FR-001–FR-017, checklist 14/16 e riserve R1–R6.
- Il dominio finanziario, ledger, formule, saldi, trasferimenti e split restano invariati.
- Backup, Local Hub, sincronizzazione e offline-first restano invariati.
- Route, package e identificatori tecnici NEXORA non vengono rinominati.
- Nessun planning, task, implementazione o nuovo Gate è autorizzato.
- Nessuna verifica runtime è dichiarata superata.
- Il file resta non tracciato finché non verrà autorizzato staging/commit.
- Il registro non rappresenta un nuovo Gate approvato.

## Governance del registro

Questo documento registra decisioni concettuali già approvate dall'utente nel Passo 227. Non modifica la baseline e non autorizza la loro implementazione.

La creazione del file è stata autorizzata esclusivamente per questo passaggio. Non sono stati creati indici, checklist, review o documenti accessori.
