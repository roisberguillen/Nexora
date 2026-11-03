# Bilriva V2 — Home V2 Mapping Decision Register

## A — Identità e scopo

Registro documentale dei 14 candidati HOME-MAP-CAND individuati nella Decision Brief del
Passo 253. Gli identificativi sono riferimenti di analisi, non nuove decisioni DS-TOK.
Il perimetro delle 14 approvazioni è esclusivamente Home V2, sul piano concettuale.
Il documento è complementare al [Design Token Decision Register](design-token-decision-register.md)
e non sostituisce né riapre DS-TOK-001–015 o la baseline Home Gate C.

Implementation authorization: NOT GRANTED
Concrete mapping authorization: NOT GRANTED

L'approvazione di un principio non approva nomi di token, valori, alias, adapter, componenti,
API o modifiche CSS. Non dimostra disponibilità tecnica, isolamento Home o validazione runtime.

## B — Fonti

- Decision Brief — Passo 253: rapporto nella conversazione Codex; origine dei candidati,
  della tassonomia e delle evidenze. Il Passo 253 non costituisce approvazione.
- Approvazione esplicita — Passo 254: dichiarazione dell'utente trasmessa nel mandato e
  rapporto di registrazione nella conversazione, verificati prima di questa persistenza.
  Fonte esatta: `Explicit user approval — Passo 254`.
- Consolidamento — Passo 264: mandato esplicito dell'utente che trasmette le nove approvazioni
  successive al Passo 256 e i contratti HOME-004-C, HOME-002-A, HOME-006-A, HOME-008-A,
  HOME-012-B, HOME-007 e HOME-013-A. Provenienza e limiti sono dettagliati nella sezione J.
- Riconciliazione esplicita dell'utente — Passo 265, confermata nel mandato 266 e persistita
  con autorizzazione del Passo 267: HOME-004-C e HOME-012-B. Il mandato 267 completa la
  collocazione delle cinque funzioni nelle rispettive sezioni raggiungibili dalla pagina Menu.
  La conferma è direttamente disponibile nei mandati 266–267 della conversazione;
  non viene inventato un distinto messaggio approvativo originale del Passo 265.
- Mandato esplicito dell'utente — Passo 285: decisione di prodotto Q02 sull'inclusione di
  `expected` nei KPI e nelle categorie Home, mantenendo distinto il filtro Budget. La decisione
  chiarisce la semantica contabile di presentazione e non approva mapping tecnici o nuovi candidati.
- [Design Token Decision Register](design-token-decision-register.md): 15/15 decisioni
  `APPROVED — CONCEPTUAL ARCHITECTURE`; fonti Passo 227 per 001–005, Passo 235 per 006–008,
  Passo 241 per 009–011 e Passo 247 per 012–015.
- [Home V2 specification](../../../specs/001-bilriva-home-v2/spec.md): requisiti FR-001–FR-017,
  palette e tipografia documentali, contratti di grafici, periodo e navigazione.
- [Checklist Home](../../../specs/001-bilriva-home-v2/checklists/requirements.md): 14/16.
- [Review Home Gate C](../../../.codex/reviews/ui-ux/2026-10-24-bilriva-home-v2-gate-c.md):
  baseline documentale e riserve R1–R6.
- [AGENTS.md](../../../AGENTS.md), [CURRENT_SOURCES](../../CURRENT_SOURCES.md) e
  [Constitution](../../../.specify/memory/constitution.md): governance e protezioni.

Dichiarazione approvativa: «Approvo esplicitamente, soltanto sul piano concettuale e nel
perimetro Home V2, HOME-MAP-CAND-003, 009, 010, 011 e 014 secondo la Decision Brief del
Passo 253 e con tutte le relative limitazioni.»

## C — Riepilogo

Total candidates: 14
Conceptually approved for Home V2: 14
Not approved: 0
Concrete token mappings approved by Passo 254: 0
Implementation authorized: NO

Storia: al Passo 255 erano approvati concettualmente 5 candidati e 9 erano proposti.
Al Passo 264 sono consolidati 14/14; nessun mapping tecnico o cromatico concreto è approvato
da questo consolidamento. Per 007 e 013: `TECHNICAL MAPPING — PENDING VERIFICATION`.

Totale approvativo: `14 / 14 APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Le 15 approvazioni architetturali DS-TOK rimangono distinte dalle 14 approvazioni Home.
CSS-first e ownership CSS dei valori visuali runtime, gerarchia Primitive → Semantic → Component,
compatibilità `nexoraTokens`, Light/Dark/System, governance, adozione progressiva Home first,
separazione Financial/Application/Operational/Chart e WCAG 2.2 A/AA applicabili restano vincolanti.

## D — Matrice decisionale completa

La classificazione DS-TOK-009 è quella del Passo 253; non autorizza sostituzioni.
Le fonti successive approvano il solo contratto concettuale. La fonte originaria delle proposte resta il Passo 253; classificazioni, dipendenze, lacune e limiti della matrice sono preservati.

| ID | Oggetto | Classe DS-TOK-009 | Stato approvativo | Fonte | Perimetro | Principali dipendenze | Evidenze mancanti | Limiti |
|---|---|---|---|---|---|---|---|---|
| HOME-MAP-CAND-001 | Background/Surface/Text | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Approvazione esplicita successiva al Passo 256 (trasmessa nel Passo 264; numero non specificato) | Candidato Home; impatto shared da verificare | Root CSS, pannelli, temi | Scope, consumer e coppie effettive | Nessuna sostituzione globale o palette aggiuntiva |
| HOME-MAP-CAND-002 | Action/stati interattivi | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 258 | Candidato Home; azioni condivise | Primary, hover, container, testo on-action | Stati e contrasto dei controlli reali | Primary non definisce da solo tutti i mapping |
| HOME-MAP-CAND-003 | Separazione Financial/feedback | SPLIT | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 254 | Home V2 concettuale | FinancialAmount, MetricCard, view model | Consumer, contesto economico, resa e compatibilità | Nessun HEX, adapter o modifica globale financial |
| HOME-MAP-CAND-004 | KPI featured e prominenza Risparmi | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 257; riconciliazione Passo 265 confermata nel mandato 266 | Candidato Home; componente condiviso | MetricCard, layout e superficie | Coppie on-featured, reflow e stati | Seconda riga ordinaria, card Risparmi più grande; FR-001 prevalente; nessuna palette autonoma o variante concreta |
| HOME-MAP-CAND-005 | Border subtle/strong | SPLIT | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Stessa approvazione esplicita di 001 (trasmessa nel Passo 264) | Candidato Home; bordi condivisi | Card, input, stati | Proprietà, confini decorativi/funzionali e contrasto | Nessun alias outline automatico |
| HOME-MAP-CAND-006 | Focus | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 259 | Candidato Home; focus globale | Controlli, overlay, cascata | Scope e colori adiacenti effettivi | Nessuna modifica globale del focus |
| HOME-MAP-CAND-007 | Chart ordinali Top 3 + Altre | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 262 | Candidato Home | Dataset, grafici, legenda e tabella | Dataset completo, totale, Altre e distinguibilità | Trend due mesi non equivalente al target |
| HOME-MAP-CAND-008 | Overlay/popover | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 260 | Candidato Home; primitive condivise | Alpha/backdrop, focus, posizionamento | Compositing, ancoraggio, fallback e tastiera | Nessun dialog, scrim o focus trap automaticamente approvato |
| HOME-MAP-CAND-009 | Tipografia Balanced Home | ADAPT | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 254 | Home V2 concettuale | Font, ruoli tipografici, importi e layout | Misure, rendering, reflow, zoom e compatibilità | Nessuna nuova dimensione, scala, variante o regola globale |
| HOME-MAP-CAND-010 | Dati presentazionali separati dal colore | OUT OF SCOPE | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 254 | Home V2 concettuale; esclusione dal mapping cromatico | barSize, percentuali, progressi e dataset | Conservazione dei valori e rappresentazione quantitativa | Nessuna modifica algoritmica o sostituzione inline automatica |
| HOME-MAP-CAND-011 | Compatibilità nexoraTokens | RETAIN | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 254 | Applicazione dei contratti legacy al percorso Home V2 | Export, tipi, valori, test e consumer | Consumer non censiti, compatibilità e PWA/cache | Nessuna rinomina, deprecazione o conversione HEX→var() |
| HOME-MAP-CAND-012 | Navigation | REVIEW | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 261; riconciliazione Passo 265 confermata nel mandato 266, collocazione Passo 267 | Dipendenza globale della Home | AppShell, activeRoute, link e QuickActionSheet | Perimetro cross-surface, flussi, stati e focus | + diretto fullscreen; cinque funzioni nelle sezioni via Menu; nessuna implementazione cross-surface autorizzata |
| HOME-MAP-CAND-013 | Operational/offline | SPLIT | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 263 | Candidato Home; segnali condivisi | Internet, ledger locale, Sync e Local Hub | Segnale attendibile e disponibilità del ledger | Nessuna equivalenza offline/conflitto/Hub |
| HOME-MAP-CAND-014 | Stato budget distinto dai feedback | SPLIT | APPROVED — CONCEPTUAL HOME SCOPE ONLY | Explicit user approval — Passo 254 | Home V2 concettuale | Soglie, progressi, classificazioni e testo | Coerenza stato/rappresentazione e accessibilità | Nessun mapping concreto, token budget o formula nuova |

## E — HOME-MAP-CAND-003 — Semantiche finanziarie

Stato: `APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Fonte: `Explicit user approval — Passo 254`.

Separare concettualmente i ruoli finanziari Home dai feedback applicativi: il riuso legacy
di success/danger per positive/negative non determina automaticamente Income/Expense/Savings.
Il tone visuale resta distinto dal segno numerico e dalla classificazione contabile.
Preservare FinancialAmount, MetricCard, API pubbliche, formatter, BigInt/minor units,
precisione, segni, saldi, ledger, split, trasferimenti e view model.
Non modificare l'algoritmo che mostra il segno positivo.

Nessun mapping HEX concreto, adapter tecnico o modifica globale delle classi financial è approvato.
Non estendere l'approvazione ai consumer non Home. Verifiche future, non eseguite:
consumer e contesto economico, zero/negativi, compatibilità delle API e resa nei temi.

## F — HOME-MAP-CAND-009 — Tipografia Balanced

Stato: `APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Fonte: `Explicit user approval — Passo 254`.

Collegare concettualmente i ruoli Home alla tipografia Balanced già approvata nella specifica.
Preservare Inter Variable per UI e percentuali, JetBrains Mono Variable per importi e colonne
numeriche pertinenti, cifre tabulari, leggibilità degli importi lunghi, segni, valute, decimali,
locale, reflow, zoom e movimento ridotto ove pertinente.

Nessuna nuova dimensione, scala, variante, famiglia, nome di token, breakpoint o regola globale
è approvata. Nessuna riduzione o troncamento degli importi. Misure, font reali/fallback,
rendering e compatibilità devono essere verificati prima dell'implementazione; non sono verifiche eseguite.

## G — HOME-MAP-CAND-010 — Dati presentazionali

Stato: `APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Fonte: `Explicit user approval — Passo 254`.

Percentuali, coordinate e dimensioni derivate dai dati restano distinte dai token cromatici.
Preservare barSize, `--bar-size`, valori percentuali, progressi budget, dimensioni di barre
e segmenti, algoritmi, formule e dataset. OUT OF SCOPE riguarda il mapping cromatico,
non una rimozione dei consumer quantitativi dal prodotto.

Nessuna sostituzione automatica degli inline styles o nuovo token cromatico è approvato.
La conservazione dei valori e della rappresentazione quantitativa richiede verifiche future,
non eseguite; il documento non modifica calcoli o visualizzazioni.

## H — HOME-MAP-CAND-011 — Compatibilità legacy

Stato: `APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Fonte: `Explicit user approval — Passo 254`.

Conservare nexoraTokens come API legacy: nome, export, forma, struttura, tipi, valori,
test e consumer conosciuti, tutelando anche eventuali consumer non censiti.
È l'applicazione di DS-TOK-008 e DS-TOK-012 al percorso Home V2, non una nuova migrazione approvata.

Nessuna rinomina in bilrivaTokens, deprecazione concreta, rimozione, modifica dei valori,
conversione automatica HEX→var() o secondo catalogo cromatico è autorizzata.
Inventario consumer, compatibilità e PWA/cache restano verifiche future non eseguite.

## I — HOME-MAP-CAND-014 — Stato budget

Stato: `APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Fonte: `Explicit user approval — Passo 254`.

Separare concettualmente gli stati budget dagli esiti applicativi generici: non dedurre
automaticamente success, warning o error da uno stato del dominio budget.
Preservare soglie, classificazioni, calcoli, consumo, progressi, fuori-budget, segni,
percentuali, testo esplicativo e comprensibilità senza colore.

Nessun mapping cromatico o token budget concreto è approvato. Non modificare formule,
componenti o messaggi e non estendere automaticamente la decisione ad altre superfici.
Coerenza delle soglie esistenti con la rappresentazione e accessibilità richiedono verifiche future non eseguite.

### Decisione di prodotto Q02 — inclusione contabile Home

Fonte: mandato esplicito dell'utente — Passo 285. Questa decisione è distinta dalle 14
approvazioni concettuali HOME-MAP-CAND e non cambia il loro stato.

Per i movimenti pertinenti secondo filtri di tipo, periodo, valuta e categoria già previsti,
la Home mantiene `expected` nei KPI e nelle categorie; il filtro Budget resta quello esistente.

| Stato | KPI Home | Categorie Home | Budget |
|---|---|---|---|
| `expected` | Incluso | Incluso | Escluso |
| `booked` | Incluso | Incluso | Incluso |
| `reconciled` | Incluso | Incluso | Incluso |
| `cancelled` | Escluso | Escluso | Escluso |

Le formule, le regole di dominio, i trasferimenti, le rettifiche, gli split, le valute, la
precisione, gli annullamenti e la semantica dei saldi/degli altri modelli restano invariati.
La matrice non modifica `Transaction.affectsIncomeExpense()` o `ledgerReports` e non costituisce
approvazione del mapping HOME-007: `TECHNICAL MAPPING — PENDING VERIFICATION` resta invariato.

### Tracciabilità FR-016 e chiarimento 05

FR-016 è il riferimento diretto per il nome visibile `Home` su desktop e mobile e per preservare
route/hash e identificativo tecnico `overview`. US4-S3/S13 sono riferimenti indiretti di contesto;
non costituiscono asserzioni autonome sulla nomenclatura. T016/T043 verificano direttamente i
criteri documentali FR-016 senza aggiungere scenari approvati o rinominare route.

## J — Nove candidati successivamente approvati: contratti e sospensioni tecniche

Stato attuale di tutti i nove candidati: `APPROVED — CONCEPTUAL HOME SCOPE ONLY`.
Il mandato dell'utente del Passo 264 trasmette le approvazioni successive al Passo 256:
per 001/005 non specifica un numero di passo; per gli altri riporta i Passi 257–263.
I messaggi originali di tali passi non sono disponibili nel contesto di questa registrazione;
la provenienza verificabile è la conferma esplicita contenuta nel mandato del Passo 264.
Non vengono inventati date, reviewer o numeri di passo per 001/005.

### Contratti concettuali consolidati

- **001 — Background/Surface/Text**: associazione concettuale dei consumer Home ai ruoli
  Background, Surface e Text. Fonte: approvazione esplicita successiva al Passo 256,
  trasmessa nel Passo 264. Nessuna sostituzione root globale, assegnazione cromatica concreta
  o modifica shared autorizzata.
- **005 — Border subtle/strong**: separazione concettuale tra bordi decorativi e confini
  funzionali. Fonte: stessa approvazione esplicita di 001. Nessun alias automatico da outline,
  valore cromatico o mapping puntuale autorizzato.
- **004 — HOME-004-C**, fonte `Explicit user approval — Passo 257`: soluzione C,
  riconciliata dall'approvazione esplicita del Passo 265 confermata nel mandato 266.
  Entrate e Uscite restano i primi due KPI, affiancati nella prima riga del layout ordinario.
  Risparmi segue nella seconda riga in card autonoma, più grande e visivamente principale.
  Tipografia dell'importo adattiva senza rapporto dimensionale rigido; importi, segni,
  decimali e valute sempre completi e leggibili, con periodo coerente con Home.
  Il reflow accessibile di FR-001 prevale sulla disposizione rigidamente a due righe;
  ordine logico Entrate → Uscite → Risparmi. Nessun trasferimento automatico di
  MetricCard.isFeatured, modifica a FinancialAmount, formatter, formule o API, nuovo valore
  tipografico concreto, breakpoint, token o colore è autorizzato.
- **002 — HOME-002-A**, fonte `Explicit user approval — Passo 258`: gerarchia contestuale;
  ogni gruppo operativo può avere una primaria, senza primarie concorrenti nello stesso gruppo.
  Primary, Secondary, Selected, Feedback, Focus-visible e Disabled restano distinti.
  Nessun mapping cromatico concreto o cambiamento al comportamento dei controlli esistenti.
- **006 — HOME-006-A**, fonte `Explicit user approval — Passo 259`: focus circoscritto
  alla Home V2, visibile, accessibile e distinguibile da hover, pressed e selected.
  CSS globali, componenti condivisi e regole globali :focus-visible invariati; DS-TOK-014 preservato.
- **008 — HOME-008-A**, fonte `Explicit user approval — Passo 260`: popover ancorato e
  adattivo con mese/anno, dodici mesi, Applica/Annulla, selezione temporanea distinta dal periodo
  applicato e aggiornamento coerente della Home. Tastiera, focus e responsive preservati.
  Nessuna conversione automatica in dialog, focus trap, scrim o blocco dello scorrimento.
- **012 — HOME-012-B**, fonte `Explicit user approval — Passo 261`: pagina Menu dedicata;
  riconciliata dall'approvazione esplicita del Passo 265 confermata nel mandato 266 e
  completata dalla collocazione approvata nel Passo 267.
  Navigazione mobile Home / Movimenti / + / Analisi / Menu. Il pulsante + apre direttamente
  Nuovo movimento fullscreen: nessun QuickActionSheet intermedio, long press, gesto nascosto
  o menu multiplo nell'attivazione ordinaria del +. Le altre cinque funzioni restano accessibili
  dalle rispettive sezioni attraverso la pagina Menu, senza una nuova sezione Azioni rapide.
  Nessuna destinazione o funzionalità esistente deve essere eliminata.
  Nessuna modifica a route, AppShell, MobileBottomNavigation o componenti shared autorizzata.
  L'intervento cross-surface richiede pianificazione e approvazione separate; la compatibilità
  runtime resta da verificare. Le destinazioni e i loro comportamenti sono precisati sotto.
- **007 — HOME-007**, fonte `Explicit user approval — Passo 262`: approvato soltanto il
  comportamento Barre/Torta con dataset unico, Top 3 + Altre, totale preservato, percentuali
  coerenti, periodo selezionato, legenda e alternativa tabellare accessibile.
  Stato tecnico: `TECHNICAL MAPPING — PENDING VERIFICATION`.
  Restano da verificare aggregazione completa prima di .slice(0,3), categorie residue effettive,
  conservazione del totale, equivalenza Barre/Torta, precisione, segni, valute e calcoli.
  Nessuna di queste verifiche è dichiarata completata.
- **013 — HOME-013-A**, fonte `Explicit user approval — Passo 263`: indicatori discreti
  e contestuali, separando Internet, disponibilità verificata del ledger locale, sincronizzazione
  e conflitti, stato Local Hub. Non dedurre integrità o disponibilità dei dati da navigator.onLine
  e non riattivare Local Hub. Stato tecnico: `TECHNICAL MAPPING — PENDING VERIFICATION`;
  mapping tecnico e fonti operative sospesi fino a verifica documentata.

### Destinazioni preservate attraverso Menu e sezioni

| Sezione raggiungibile dalla pagina Menu | Funzione preservata | Destinazione esistente | Comportamento da preservare |
|---|---|---|---|
| Conti | Nuovo conto | #accounts?create | Apertura diretta dell'editor esistente |
| Budget | Nuovo budget | #budgets | Accesso alla sezione e al comando di creazione esistente |
| Diario finanziario | Funzioni del diario | #journal | Azioni esistenti, senza avviare automaticamente una registrazione |
| Prestiti | Nuovo prestito | #loans | Gestione di creazione e modifica esistente |
| Investimenti | Nuovo investimento | #investments | Gestione delle posizioni esistente |

L'accesso alla sezione non equivale automaticamente alla creazione diretta. Non vengono
inventati route o callback e non viene attestata una pagina Menu già implementata.

### Storia e riconciliazione della divergenza HOME-012-B / FR-009

La formulazione storica di HOME-012-B, trasmessa nel Passo 264, conservava le azioni rapide
del +, in divergenza da FR-009 e Constitution IV, che prevedono Nuovo movimento diretto.
L'approvazione esplicita del Passo 265, confermata nel mandato 266 e completata nel Passo 267,
risolve concettualmente la divergenza: + diretto e cinque funzioni conservate nelle sezioni
attraverso Menu. La vecchia formulazione rimane qui documentata soltanto come storia.
FR-009, US3-S2 e Constitution IV restano invariati. Il codice legacy può ancora usare
QuickActionSheet: riconciliazione concettuale e persistenza documentale non attestano
implementazione, compatibilità runtime o completamento dell'intervento cross-surface.

### Storia della sospensione e lacune tecniche preservate

Al Passo 255 i nove candidati erano `PROPOSED — NOT APPROVED`; la tabella seguente conserva
le evidenze mancanti, le dipendenze e le ragioni allora documentate. Non rappresenta lo stato
approvativo attuale: le lacune tecniche restano aperte anche dopo l'approvazione concettuale.

| Candidato | Evidenza mancante e dipendenze | Motivo storico della sospensione e decisione tecnica ancora necessaria |
|---|---|---|
| 001 — Background/Surface/Text | Scope root, pannelli, consumer e coppie Light/Dark | Evitare propagazione globale; decidere mapping e perimetro dopo verifica |
| 002 — Action/stati interattivi | Controlli, testo on-action, hover/pressed/disabled e contrasto | Primary non basta; decidere le associazioni per stato |
| 004 — KPI featured | MetricCard, superficie, testo, reflow e temi | Prominenza non determina palette; decidere adattamento visuale compatibile |
| 005 — Border subtle/strong | Card/input, proprietà e confini funzionali | Outline legacy ha usi diversi; decidere mapping decorativo/funzionale |
| 006 — Focus | Regola globale, overlay e colori adiacenti | Scope e resa non dimostrati; decidere mapping senza regressioni shared |
| 007 — Chart | Dataset completo, Altre, totale, legenda, tabella e percezione | Legacy non equivalente; decidere mapping ordinale dopo verifica dei dati |
| 008 — Overlay/popover | Alpha/compositing, ancoraggio, fallback, focus e tastiera | Sheet legacy non prova equivalenza; decidere trattamento coerente col popover approvato |
| 012 — Navigation | Shell, route, flussi, selected, focus e responsive | Dipendenza cross-surface; decisione globale distinta dal mapping interno Home |
| 013 — Operational/offline | Segnali Internet/ledger/Sync/Hub e attendibilità | Fonti diverse; decidere mapping operativo dopo verifica dei segnali |

## K — Home Gate C

Stato preservato: `Closed — Documentation Baseline Approved (with Reservations)`.
Restano invariati 42 chiarimenti, FR-001–FR-017, checklist 14/16 e riserve R1–R6:
testabilità/accettazione, accessibilità, responsive, periodi estremi/regressioni finanziarie,
segnali operativi/dati parziali e identità/rendering/font/grafici/PWA.

Palette Home Light/Dark, tipografia Balanced, period selector, grafici e navigazione
mantengono i contratti della specifica. Le riserve rimangono aperte.
Le 14 approvazioni concettuali non cambiano Gate C né estendono la palette Home al resto dell'app.
La sezione J conserva storia e riconciliazione concettuale HOME-012-B/FR-009; FR-009 resta invariato.

## L — Rischi e verifiche future

Le evidenze statiche seguenti provengono dalla Decision Brief del Passo 253 e dall'audit
del Passo 252 nella conversazione; non sono prove runtime o difetti visuali certificati.

| Ambito | Evidenza statica riportata | Rischio e verifica futura non eseguita |
|---|---|---|
| CSS globale/shared | Root e classi FinancialAmount/MetricCard sono condivisi | Propagazione non Home; censire scope e cascata, verificare isolamento |
| FinancialAmount/MetricCard | Tone e classi visuali; MetricCard lega il segno positivo al tone | Preservare API, segno, precisione e formatter; verificare consumer |
| Semantiche finanziarie | Success/danger riusati; Analytics DeltaRow e insight assegnano tone con criteri distinti | Non equiparare segno e valutazione; nessuna correzione Analytics autorizzata |
| Light/Dark | Override legacy parziali e valori fissi | Verificare coppie, stati, System e primo rendering |
| Variabili CSS | Riferimenti senza definizione trovata nello scope apps/packages del Passo 253 | Border/text/hover, error e sidebar collapsed: risoluzione runtime sconosciuta; nessun alias automatico |
| Accessibilità | Regole focus, ARIA e responsive presenti in parte | Contrasto effettivo, compositing, tastiera, target, zoom/reflow e tecnologie assistive |
| Grafici/dataset | Trend due mesi e Top 3 legacy distinti dal target | Verificare Top 3 + Altre, totale invariato, legenda e tabella equivalente |
| Navigazione | AppShell e navigazione servono più superfici | Verificare flussi, route preservate e focus; autorizzazione distinta |
| PWA/cache | CSS e asset condivisi; fallback PWA | Verificare client/versioni, avvio offline, font e rollback |
| Offline/Sync/Local Hub | Fonti operative distinte; disponibilità ledger non deducibile dal colore | Verificare segnali affidabili, senza riattivare o ampliare Local Hub |
| Legacy | nexoraTokens esportato con test; consumer esterni non censiti | Verificare compatibilità prima di qualsiasi futura migrazione/deprecazione |

Nessun test, misura di contrasto, verifica browser, tecnologia assistiva, regressione finanziaria
o validazione PWA viene dichiarato eseguito o superato. Nessuna conformità WCAG è attestata.

## M — Governance

Questo documento registra le decisioni e non avvia lavori, planning, task o roadmap.
Nessuna implementazione è autorizzata; nessun mapping cromatico concreto è approvato dal Passo 254.
Nessun file applicativo, API, componente, CSS, tema, preferenza o dato viene modificato da questa registrazione.
Non sono autorizzati alias, adapter, automazioni, deprecazioni concrete, versioni o scadenze.
La tutela della compatibilità non approva una futura migrazione.

Ogni futura decisione concreta e ogni intervento richiedono approvazioni separate.
DS-TOK-001–015, dominio finanziario, database, ledger, saldi, split, trasferimenti,
backup, sincronizzazione, offline-first e Local Hub restano preservati.
La sola creazione documentale del Passo 255 riguarda questo file, senza review accessorie,
staging, commit, push, test, build, lint o validatori. Nessun avanzamento automatico al Passo 256.

Nota storica: il periodo precedente descrive il Passo 255. Il Passo 264 aggiorna soltanto
questo registro preesistente; non crea altri file, non modifica specifica, Constitution,
Design Token Decision Register o codice e non autorizza staging, commit, push, merge,
planning, implementazione, build, test, lint o validatori. Arresto al Passo 264;
il Passo 265 richiede una nuova autorizzazione esplicita.

Nota di riconciliazione — Passo 267: sono autorizzati soltanto l'aggiornamento di questo
registro e i chiarimenti pertinenti in spec.md. Nessuna realizzazione cross-surface, nuovo
mapping tecnico/cromatico, API, componente o verifica runtime è autorizzata o attestata.
HOME-007 e HOME-013 restano TECHNICAL MAPPING — PENDING VERIFICATION.
Nessun avanzamento al Passo 268 o generazione di plan.md/tasks.md.

Nota di riconciliazione — Passo 285: Q02 è recepita come contratto documentale di prodotto
distinto dalle approvazioni HOME-MAP-CAND. HOME-007 e HOME-013 restano
TECHNICAL MAPPING — PENDING VERIFICATION; CP2/CP3, checklist 14/16 e riserve R1–R6 non sono
automaticamente superati o chiusi. Nessun comportamento di codice viene attestato.
