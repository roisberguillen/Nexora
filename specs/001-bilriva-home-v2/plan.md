# Implementation Plan: Bilriva Home V2

**Branch**: `chore/bilriva-speckit` | **Date**: 2026-11-03 | **Spec**: [spec.md](spec.md)

**Input**: `specs/001-bilriva-home-v2/spec.md`, baseline documentale riconciliata al Passo 267.

## Summary

Passo 269: piano tecnico incrementale, subordinato a revisione e nuova autorizzazione.
Passo 271: correzione documentale controllata dei rilievi 270-01–270-05; nessun task
generato, mapping tecnico approvato o sviluppo autorizzato da questa revisione.
Il risultato del Passo 268, CONDITIONAL GO — TECHNICAL PLANNING ONLY, non autorizza implementazione.
Obiettivo: Home Bilanciata, Entrate/Uscite nella prima riga ordinaria, Risparmi nella seconda
card autonoma e prominente, periodo navigabile, Barre/Torta equivalenti e navigazione mobile
Home / Movimenti / + / Analisi / Menu. Conservare dominio finanziario e infrastruttura.

Il piano distingue evidenze statiche, ipotesi da verificare e verifiche future. Nessuna verifica
runtime è stata eseguita. HOME-007 e HOME-013 restano entrambi
**TECHNICAL MAPPING — PENDING VERIFICATION**. Tutte le 14 approvazioni restano concettuali.

Workflow verificato: integrazione locale GitHub Spec Kit 1.2.2, skill Codex
`.agents/skills/speckit-plan/SKILL.md`, template `.specify/templates/plan-template.md`,
script PowerShell `.specify/scripts/powershell/setup-plan.ps1` e `common.ps1`.
La versione proviene da `.specify/init-options.json`, `.specify/integration.json` e
`.specify/integrations/speckit.manifest.json`; non è una certificazione di un CLI globale.
Il workflow standard prevede ulteriori artefatti e aggiornamento del contesto agente.
La risoluzione feature può persistere metadati attraverso Save-FeatureJson.
Per il vincolo esplicito del mandato, setup e workflow generativo non sono stati eseguiti:
questo documento compila direttamente il template installato. Research, modello,
contratti e quickstart sono trattati qui come evidenze e attività future; nessun altro
artefatto è autorizzato. Non viene dichiarata completata l'intera procedura standard.

Baseline verificata: HEAD `684ecc7c8a5f4a9d235a60a31cee6fe5e3bafe74`,
branch atteso; index pulito; spec.md già modificata e Home Decision Register già untracked.
plan.md inizialmente assente. Nessun merge, rebase o cherry-pick in corso rilevato.

## Technical Context

**Language/Version**: TypeScript 6.0.3; React 19.2.8; Node 24.x (vincolo root >=24.14 <25), pnpm 11.9.0.

**Primary Dependencies**: Vite 8.1.5, React, package workspace @nexora/ui,
@nexora/application, @nexora/domain, @nexora/database e adattatori esistenti.
Tauri è una piattaforma esistente da proteggere, non una nuova integrazione.

**Storage**: ledger e repository esistenti; adattatori browser/native. Nessuna modifica
di schema, chiave storage, migrazione o modello persistente è proposta per il redesign.

**Testing**: Vitest 4.1.10 e Playwright 1.62.0 presenti. Le verifiche elencate sotto sono
future: nel Passo 269 non vengono eseguiti test, build, lint o validatori.

**Target Platform**: web/PWA installabile e shell native esistente; offline-first,
viewport da 320 px a desktop, tastiera, zoom e tecnologie assistive.

**Project Type**: monorepo pnpm; UI React condivisa e dominio finanziario separato.

**Performance Goals**: preservare gli obiettivi di spec.md, sezione Success Criteria;
rilevare baseline e costo delle nuove proiezioni prima di fissare budget tecnici.
Nessun benchmark o nuovo valore prestazionale è approvato qui.

**Constraints**: Constitution 0.3.0; FR-001–017; 42 chiarimenti; DS-TOK-001–015;
Home Gate C; checklist 14/16 e riserve R1–R6. CSS-first, nexoraTokens compatibile,
BigInt/minor units, formatter, ledger, split, trasferimenti, API e route esistenti.
Nessun nuovo HEX, alias, valore tipografico, breakpoint o mapping cromatico definitivo.

**Scale/Scope**: una Home, sei moduli secondari e navigazione condivisa da trattare
con checkpoint separato. Nessuna riscrittura delle altre schermate o del dominio.

## Constitution Check

GATE: valutazione preliminare documentale; da ripetere dopo Fase 1, prima di qualsiasi
implementazione autorizzata. Non equivale al superamento dei gate applicativi.

| Vincolo                               | Riscontro e condizione                                                                      |
| ------------------------------------- | ------------------------------------------------------------------------------------------- |
| Constitution e separazione dominio/UI | Proiezioni presentazionali senza nuove formule contabili o servizi finanziari               |
| Constitution IV, FR-009, US3-S2       | + diretto fullscreen; QuickActionSheet legacy non è il contratto futuro                     |
| Offline-first e integrità dati        | Nessuna modifica a persistenza, recovery, backup o sincronizzazione                         |
| Compatibilità e manutenzione          | API pubbliche e nexoraTokens conservati; ogni impatto condiviso richiede revisione          |
| Accessibilità e responsive            | Evidenze reali ancora necessarie; nessuna conformità runtime dichiarata                     |
| Identità approvata                    | Font, palette e logo documentali preservati; valori tecnici non definiti restano checkpoint |

Home Gate C resta **CLOSED — DOCUMENTATION BASELINE APPROVED (WITH RESERVATIONS)**.
Non riaprire o chiudere automaticamente gate; nessuna modifica a Constitution o FR-009.
Checklist **14/16**, con entrambe le voci ancora aperte:

- Requirements are testable and unambiguous.
- All functional requirements have clear acceptance criteria.

Prima dell'implementazione, associare ogni FR e chiarimento a precondizioni, input,
risultati osservabili, casi limite e tipo di prova; sottoporre le lacune a revisione
documentale autorizzata. Questo piano non modifica checklist o approvazioni.
R1 testabilità/accettazione, R2 accessibilità, R3 responsive, R4 dominio/periodi estremi,
R5 operatività e R6 identità/rendering rimangono aperte.

## Project Structure

### Documentation (this feature)

```text
specs/001-bilriva-home-v2/
├── spec.md                       # preesistente, preservata
├── checklists/requirements.md    # preesistente, 14/16 invariata
└── plan.md                       # unico artefatto autorizzato nel Passo 269
```

Research, data-model, contracts, quickstart e tasks non vengono generati.
Fonti normative: `.specify/memory/constitution.md`;
`docs/ux/bilriva-v2/home-v2-mapping-decision-register.md`, sezioni D–M;
`docs/ux/bilriva-v2/design-token-decision-register.md`, DS-TOK-001–015;
`.codex/reviews/ui-ux/2026-10-24-bilriva-home-v2-gate-c.md`.
La spec, incluse FR-to-Scenario Traceability e Open Decisions Requiring Clarification,
resta il riferimento puntuale per scenari e lacune; questo piano non la sostituisce.

### Source Code (repository root)

| Percorso reale                                    | Responsabilità ed evidenza statica                                                                                         |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| apps/web/src/main.tsx                             | Montaggio React, ordine CSS/font, preferenze applicate prima del mount, registrazione PWA                                  |
| apps/web/src/App.tsx                              | Route hash, ledger loading/error/ready, composizione pagine e callback delle sei azioni rapide                             |
| apps/web/src/dashboard/Dashboard.tsx              | Home legacy, KPI, grafico e moduli secondari; punto di composizione Home                                                   |
| apps/web/src/dashboard/buildDashboardViewModel.ts | Proiezione dashboard da snapshot; periodFor, metriche e buildTopCategories                                                 |
| apps/web/src/date/financialPeriodPresentation.ts  | Formatter esistente del periodo; distingue inizio giorno 1 da intervallo finanziario                                       |
| apps/web/src/appModels.ts                         | Caricamento snapshot e costruzione modelli delle pagine                                                                    |
| packages/ui/src                                   | AppShell, MobileBottomNavigation, SidebarNavigation, MobileNavigationSheet, QuickActionSheet, MetricCard e FinancialAmount |
| packages/ui/src/styles.css                        | Stili condivisi e variabili; impatti cross-surface da censire                                                              |
| packages/ui/src/index.ts                          | Contratto pubblico UI e compatibilità degli export                                                                         |
| apps/web/src/page.css                             | Stili applicativi, temi e consumer globali da proteggere                                                                   |
| apps/web/src/settings/preferences.ts              | Lettura preferenza tema e applicazione data-theme                                                                          |
| packages/domain/src/services/ledgerReports.ts     | Proiezioni contabili e aggregazione cash flow da preservare                                                                |
| packages/domain/src/value-objects                 | Money e LocalDate: precisione e date civili                                                                                |
| packages/application/src                          | Contratti applicativi e accesso snapshot/repository                                                                        |
| packages/database, packages/database-tauri        | Persistenza e adattatori esistenti, fuori dal redesign                                                                     |
| apps/web/src/persistence/openPwaLedger.ts         | Apertura ledger PWA e infrastruttura di persistenza                                                                        |
| apps/web/src/settings/localHostSync.ts            | Client di sincronizzazione, coda ed esiti; integrazione Home non dimostrata                                                |
| apps/web/src/settings/SettingsPage.tsx            | Local Hub attualmente disabilitato tramite flag                                                                            |
| apps/web/vite.config.ts                           | PWA, aggiornamento prompt e cache degli asset                                                                              |
| test/e2e                                          | Suite browser esistente, non eseguita in questo passaggio                                                                  |

**Structure Decision**: mantenere monorepo e livelli esistenti. Composizione e stato
effimero della Home nell'app; package UI conserva contratti condivisi; dominio e
persistenza restano invariati. Verificare i consumer prima di definire eventuali nuovi
moduli: i confini proposti non attestano che esistano già nuovi componenti o servizi.

## Complexity Tracking

Nessuna deroga alla Constitution proposta. Lacune tecniche e autorizzazioni pendenti
sono condizioni di arresto, non eccezioni implicitamente accettate.

## Research e contratti preliminari nello stesso artefatto

### Sequenza delle evidenze e delle autorizzazioni — 270-01

Quattro passaggi distinti si applicano separatamente a HOME-007 e HOME-013:

| Passaggio                           | Evidenza/risultato necessario                                                                                                                | Limite e collegamento alle fasi                                                                                |
| ----------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| 1. Evidenze preliminari             | Analisi delle fonti e dei contratti esistenti, lacune, casi sintetici descritti e risultati attesi derivati dalle regole esistenti           | Fasi 0–1; non richiede la nuova UI né consente di svilupparla per produrre prove                               |
| 2. Approvazione del mapping tecnico | Proposta documentata di fonti, trasformazioni rappresentative, stati e verifiche; decisione esplicita dell'utente sulle evidenze disponibili | Dopo le evidenze preliminari e prima dell'implementazione pertinente; non certifica rendering o runtime futuri |
| 3. Implementazione autorizzata      | Mandato separato per la slice e per le verifiche pertinenti; contratti e perimetro approvati                                                 | Fasi 2–5 secondo dipendenze; test e regressioni accompagnano ogni slice autorizzata                            |
| 4. Validazione finale               | Risultati reali su proiezione e UI, accessibilità, temi e regressioni                                                                        | Verifiche nelle slice e consolidamento in Fase 6; non è prerequisito retroattivo del passaggio 2               |

Se le evidenze preliminari non bastano, registrare la lacuna e arrestare la sola parte
dipendente: non approvare automaticamente il mapping. Eventuali esperimenti, prototipi o
test eseguibili richiedono un mandato distinto che ne definisca perimetro e verifiche.
L'approvazione del mapping non autorizza da sola implementazione, rilascio o chiusura
delle riserve. Un esito negativo della validazione richiede correzione nel perimetro
autorizzato o nuova decisione se cambia il contratto; nessun aggiramento del gate.
Nel Passo 271 entrambi i mapping restano TECHNICAL MAPPING — PENDING VERIFICATION.

### Confini Home/shared e rollback

Prima di intervenire, censire import/export e consumer di MetricCard, FinancialAmount,
AppShell, navigazione, classi CSS e nexoraTokens. Isolare composizione, spaziatura,
superfici e focus Home attraverso un ambito esplicito; nessuna modifica globale a
:focus, palette o classi condivise per ottenere il solo risultato Home.
Non spostare automaticamente la variante featured della MetricCard su Risparmi.
FinancialAmount, formatter, segni e API restano invariati; eventuali limiti emersi
richiedono decisione separata, non correzioni opportunistiche.

Movimenti, Analisi, Conti, Budget, Diario, Prestiti e Investimenti sono consumer da
proteggere. Shell e navigazione sono cross-surface anche quando motivate dalla Home:
presentare inventario impatti, confronto desktop/mobile e piano di regressione per
approvazione specifica prima di modificarle. Nessuna approvazione globale deriva da
questo piano.

Rollback futuro: slice isolabili e revisionabili, conservazione contratti pubblici e
assenza di migrazioni; poter ripristinare la precedente composizione tramite una
correzione revisionata, senza reset dei dati o chiavi utente. Verificare anche cache PWA
e compatibilità degli asset prima di considerare reversibile un rilascio.
Questo passaggio non crea commit, flag o meccanismi di rollback.

#### Evidenze della prima slice — Passo 304

La matrice statica di ruoli, consumer, fallback e rischi per T008 e il perimetro T007
sono registrati nella sezione N del Home Mapping Decision Register. D302-01–04 approvano
il progetto della derivazione applicativa e la posizione dei grafici legacy, senza
autorizzare automaticamente modifiche o superare checkpoint. La slice candidata usa
`appModels.ts` e `App.tsx` per derivazione/propagazione dello stato, `Dashboard.tsx` per
la composizione e selettori `#overview` in `page.css`; test e ampliamenti richiedono
mandato esplicito. CSS/UI shared, view model finanziario, dominio, persistenza, API e
`nexoraTokens` restano protetti. T046 richiede CP1, CP2 e CP5 nel proprio perimetro.

La lettura `readLedgerSnapshot` legge i conti e poi altre collezioni tramite chiamate
separate, alcune concorrenti; propaga gli errori, ma il codice esaminato non dimostra
uno snapshot atomico delle sette collezioni. `loadAppModels` costruisce le proiezioni
dopo la lettura; `App` ricarica i modelli dopo demo e `mutateLedger`. Non è stato
individuato un controllo di generazione in questi percorsi che impedisca a un risultato
più vecchio di sovrascriverne uno più recente. Il lock `withStartupLock` riguarda
l'avvio e non dimostra serializzazione di tutte le letture e mutazioni. Le transazioni
di singole operazioni dei repository non dimostrano atomicità dell'intero snapshot.

Contratto raccomandato per la futura implementazione: `empty` soltanto se la lettura è
riuscita, conti/movimenti/trasferimenti/budget/ricorrenze/prestiti/investimenti sono
presenti e vuoti e la coerenza richiesta per l'osservazione è verificabile; `non-empty`
se almeno una collezione disponibile contiene dati e il risultato non è noto obsoleto;
`unknown` se l'assenza non è verificabile, una collezione manca o il risultato può essere
obsoleto. Errori di lettura seguono il percorso di errore esistente, mai array vuoti.
Zero monetario e assenza di movimenti nel periodo non attestano ledger vuoto. Ricalcolare
dopo demo e mutazioni, senza usare `unknown` come zero finanziario.

Una futura generazione locale delle richieste e l'invalidazione prima delle mutazioni
potrebbero impedire pubblicazioni obsolete rispetto alle sole operazioni controllate da
quell'istanza di `App`; non rileverebbero automaticamente scritture esterne, altre finestre
o modifiche fuori dal coordinamento. Per attestare `empty` sotto concorrenza più ampia
serve evidenza di un meccanismo condiviso tra tutti i writer e lettori, ad esempio una
lettura coerente nel repository o una revisione affidabile verificata prima/dopo la lettura,
su tutti gli adapter. L'eventuale intervento minimo coinvolgerebbe il contratto di lettura
in `packages/application/src/LedgerSnapshot.ts` e i repository/adapter interessati, con
analisi di compatibilità, transazioni e test separatamente autorizzati. Se tale garanzia
non è disponibile, mantenere `unknown` e non attestare il vuoto; non inventare atomicità.
Questa è una proposta, non una modifica o un'approvazione di persistenza.

T007 dipende dalle evidenze T005/T006; T008 da T002/T005; T046 da T007/T008/T045;
T014 da T012/T013/T008. Le analisi del Passo 304 non completano automaticamente i task,
non selezionano checkbox e non superano CP1/CP2/CP5. Accessibilità, contrasto, temi,
consumer, concorrenza, PWA/native e rollback richiedono prove successive autorizzate.

### KPI e modello presentazionale

Prima riga ordinaria Entrate/Uscite affiancate quando possibile; seconda riga Risparmi
in card autonoma più grande e visivamente principale. Reflow accessibile prevalente,
importi sempre completi, tipografia adattiva senza rapporto rigido.
Nessuna modifica a formule, segni, percentuali non definibili, valuta o formatter.
Non aggiungere un patrimonio netto sopra i KPI.
Conservare i sei moduli Budget, Prossime scadenze, Debiti, Investimenti, Movimenti recenti
e Conti, presenti/espansi secondo FR-017 e non sostituiti da soli collegamenti.

Il modello attuale calcola il periodo tramite today/periodFor. Non è provata una API
per il periodo applicato scelto: definire il contratto di proiezione senza alterare la
data corrente artificialmente. Classificare metriche mensili e dati puntuali come saldi
e scadenze prima di sincronizzarli: non filtrare indistintamente tutti i moduli.
Stato proposto solo effimero: periodo applicato, periodo temporaneo, apertura popover,
tipo grafico e focus. Non introdurre entità persistenti, chiavi storage o API finanziarie.

### HOME-008-A: periodo

Riferimenti: FR-006, US2-S3–S14 e US2-S23–S60, US4-S13–S14.
Contratto del periodo e formatter esistente — 270-02:

- Distinguere identificativo del periodo applicato, mese/anno temporanei, data corrente
  reale e giorno di inizio finanziario. Non simulare un periodo scelto cambiando today.
- Ottenere limiti e appartenenza dei movimenti dalle funzioni di dominio esistenti,
  incluse financialPeriodBounds e financialPeriodForDate; nessuna nuova formula UI.
- Per inizio finanziario 1, mostrare mese/anno primario senza intervallo secondario.
  Per inizio diverso da 1, mostrare mese/anno primario e intervallo effettivo completo
  secondario, entrambi riferiti allo stesso periodo, senza troncamento.
- Evidenza statica: formatFinancialPeriod in apps/web/src/date/financialPeriodPresentation.ts
  restituisce mese/anno per startDay 1, ma soltanto l'intervallo negli altri casi;
  buildDashboardViewModel lo usa come periodLabel. Il riuso del solo risultato corrente
  non soddisfa da solo la coppia primaria/secondaria richiesta da FR-006.
- Prima dell'implementazione, censire consumer e contratto del formatter, distinguere
  le due rappresentazioni nella proposta Home e verificare bounds e formattazione.
  Non modificare FinancialAmount, formatter condivisi o relative API automaticamente;
  un eventuale impatto condiviso richiede CP1 e approvazione specifica.
- Verificare in futuro startDay 1 e diverso da 1, cambi mese/anno, periodi futuri,
  anni 0001–0099 e 9999-12 entro i limiti effettivi di LocalDate/bounds/Intl.
  financialPeriodPresentation.test.ts è una base esistente, non una prova V2 superata.
- Soltanto un dataset del periodo attendibile e privo di movimenti pertinenti inclusi
  secondo FR-004 è un mese vuoto: Entrate, Uscite e Risparmi a zero secondo formatter/
  valuta esistenti, percentuale Non disponibile e grafico sostituito da "Nessun movimento
  in questo mese". `expected`, `booked` e `reconciled` pertinenti sono inclusi in KPI e
  categorie Home; `cancelled` è escluso. Un periodo con soli movimenti `expected`
  pertinenti non è vuoto. Dati assenti, incompleti o non verificabili non equivalgono
  a zero e seguono gli stati già specificati in FR-013. Il Budget conserva il filtro
  esistente: `expected` escluso, `booked/reconciled` inclusi. Navigazione e azioni
  autorizzate restano disponibili; non generare dati e non classificare il ledger
  come inizialmente vuoto.

Popover ancorato adattivo, dodici mesi e anno; frecce esterne applicano subito il periodo.
All'apertura copiare il periodo applicato nello stato temporaneo; Applica valida e
sincronizza le proiezioni interessate; Annulla, Escape e chiusura esterna scartano.
Distinguere anno temporaneo incompleto da periodo valido; Applica consente la segnalazione
dell'errore e il focus al controllo responsabile secondo spec.

Preservare griglia di mesi con pulsanti nativi, ordine e colonne coerenti col layout
effettivo, frecce che spostano il focus senza applicare o fare wrap, Home/End,
Enter/Space e singolo punto Tab. Riapertura sul mese applicato, focus iniziale coerente,
ripristino sul trigger per chiusura da tastiera e rispetto del bersaglio esterno quando
il click sposta il focus. Nomi completi accessibili e abbreviazione visiva solo se necessaria.
Non aggiungere automaticamente aria-selected a button, dialog modale, scrim o focus trap.
Sessione corrente soltanto per periodo/tipo grafico. Breakpoint, posizionamento nei limiti
viewport e dettagli ARIA richiedono prova browser/AT, senza inventare soglie.

### HOME-007: dataset grafici

**TECHNICAL MAPPING — PENDING VERIFICATION**.
Evidenza: buildTopCategories aggrega categorie delle spese, gestisce split e valuta,
ordina e infine applica .slice(0,3); il risultato attuale non conserva Altre.
ledgerReports e le regole affectsIncomeExpense sono le fonti da confrontare col cash flow.

Prima di autorizzare il mapping: documentare dataset completo prima del taglio,
denominatore, inclusioni/esclusioni, segni e valute; verificare equivalenza con il totale
di spesa del periodo. Top 3 e residuo Altre devono derivare da importi esatti; mai dalla
sottrazione di percentuali arrotondate. Conservare determinismo nei pareggi e dimostrare
comportamento per zero, meno di quattro categorie, split, trasferimenti, annullamenti,
importi grandi e valute con precisioni diverse.
Un unico dataset alimenta Barre/Torta, legenda permanente e tabella accessibile;
totali e contenuti equivalenti, percentuali coerenti e separatori leggibili.
Identificare la rappresentazione di periodi vuoti, ledger vuoto e dati parziali separatamente.
Prima dell'approvazione del mapping serve una matrice input/output attesi, fondata sulle
fonti esistenti e revisionata per semantica finanziaria e accessibilità progettuale.
Le prove della nuova proiezione e UI seguono l'implementazione separatamente autorizzata:
non sono richieste come prerequisito circolare. Applicare i quattro passaggi sopra.
Il piano non concede l'approvazione del mapping né attesta prove superate.

### HOME-013-A: segnali operativi

**TECHNICAL MAPPING — PENDING VERIFICATION**.
Le seguenti sono fonti candidate osservate, non un mapping tecnico completato.

| Segnale       | Fonte/evidenza                                              | Attendibilità e aggiornamento da verificare                              | Invalidazione/errori da definire                                        |
| ------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Internet      | OfflineBanner e navigator.onLine, eventi online/offline     | Indica connettività riferita dal browser; non raggiungibilità di servizi | Stato iniziale, eventi mancati, staleness; non dedurre integrità ledger |
| Ledger        | App.tsx LedgerState e caricamento snapshot/appModels        | loading/error/ready osservati; ready non dimostra completezza            | Cambi ledger, errore apertura/lettura, snapshot non più attuale         |
| Sync          | settings/localHostSync.ts, coda ed esiti                    | pending/applied/duplicate e tentativi; integrazione Home da provare      | Retry, disconnessione, esito obsoleto, identità ledger/sessione         |
| Conflitti     | Esiti conflict nel client sync                              | Separare conflitto da offline o coda pendente                            | Persistenza/risoluzione e ricalcolo del segnale da verificare           |
| Local Hub     | SettingsPage e client esistente                             | Feature disabilitata; nessuna disponibilità Home certificata             | Non attivare flag, discovery o pairing; assenza non è errore dati       |
| Dati parziali | FR-013; nessun segnale dedicato sufficientemente dimostrato | Ipotesi da confermare con origine e criterio espliciti                   | Non inferire da rete, zero movimenti o ledger ready                     |

Per ogni segnale serve contratto con produttore, scope ledger, momento di osservazione,
lifecycle, aggiornamento, stale/unknown, errore e invalidazione. Verificare race e combinazioni
(offline con ledger pronto, online con errore locale, sync pendente senza conflitto).
L'assenza di evidenza va rappresentata senza falsa rassicurazione o falso allarme.
Nessuna nuova telemetria, attivazione Hub o modifica protocollo è autorizzata.
Richiedere evidenze preliminari e approvazione esplicita del mapping secondo i quattro
passaggi; le prove sulla nuova UI appartengono all'implementazione autorizzata e alla
validazione successiva, senza chiusura automatica di gate o riserve.

Risultati UI già richiesti da FR-006/013 — 270-03. Questa matrice descrive il contratto
approvato, non dimostra che esistano già tutti i segnali necessari per realizzarlo.

| Condizione verificata                                          | Risultato UI richiesto                                                                                                                  | Aggiornamento e limiti                                                                                                  |
| -------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Ledger in caricamento                                          | Stato loading esplicito; non spacciare dati non caricati per valori verificati                                                          | Ricalcolare alla conclusione o all'errore; nessuna deduzione dalla rete                                                 |
| Errore di apertura/lettura                                     | Stato errore distinto da vuoto, offline e parziale                                                                                      | Conservare ledger/backend scelti; nessun fallback silenzioso su altro archivio                                          |
| Ledger iniziale vuoto                                          | Stato di archivio iniziale vuoto distinto dal periodo senza movimenti                                                                   | Basarsi sul ledger, non sulla sola assenza di movimenti nel mese selezionato                                            |
| Periodo senza movimenti rilevanti in ledger disponibile        | KPI a zero, percentuale Non disponibile e messaggio Nessun movimento in questo mese secondo FR-006                                      | Cambio periodo disponibile; nessuna generazione di dati                                                                 |
| Offline verificato e ledger locale selezionato disponibile     | Indicatore discreto Offline · Dati locali; KPI e grafici verificabili consultabili senza blocco                                         | Rimuovere l'indicatore al ritorno verificato online; onLine da solo non prova disponibilità o integrità ledger          |
| Dati incompleti/non verificabili indicati da fonte attendibile | Soli valori verificabili; KPI, percentuali e grafici non attendibili come Non disponibile; avviso contestuale accessibile non bloccante | Nessuna sostituzione con zero, valori precedenti o ricostruzioni; rivalutare al cambio delle evidenze                   |
| Sync pendente, conflitto o Hub non disponibile                 | Mantenere separati i significati dai segnali Internet e ledger; nessuna nuova etichetta, priorità o azione definitiva approvata qui     | Definire proposta nel mapping; non trasformare automaticamente lo stato in offline o dati parziali e non riattivare Hub |

Gli stati possono coesistere: offline non rende incompleto un ledger verificato; online
non sana un errore locale; zero movimenti non prova completezza né parzialità.
Associare ogni risultato alla fonte, scope ledger e lifecycle descritti sopra.
Se manca una fonte attendibile, mantenere la lacuna sospesa senza simulare un segnale
partial o dare rassicurazioni non dimostrate. Testi/stati accessibili e Light/Dark vanno
verificati nell'implementazione autorizzata; nuove priorità fra messaggi richiedono
chiarimento esplicito se incidono sul contratto approvato.

### Navigazione e destinazioni preservate

Evidenza legacy: App.tsx associa le azioni rapide alle destinazioni sotto; la shell
mobile apre ancora QuickActionSheet. La pagina Menu dedicata non è già implementata.
Il contratto riconciliato richiede + diretto a Nuovo movimento fullscreen, senza
long press, gesto nascosto o ulteriore menu. Route Home interna overview invariata.

| Azione             | Destinazione esistente | Conservazione futura e rischio                                        |
| ------------------ | ---------------------- | --------------------------------------------------------------------- |
| Nuovo conto        | #accounts?create       | Collegamento diretto preservato; verificare apertura editor e ritorno |
| Nuovo budget       | #budgets               | Accesso attraverso Menu/sezione; non inventare route create           |
| Diario finanziario | #journal               | Accesso Menu; proteggere storico e callback                           |
| Nuovo prestito     | #loans                 | Accesso Menu/sezione; nessuna nuova route di creazione implicita      |
| Nuovo investimento | #investments           | Accesso Menu/sezione; nessuna nuova route di creazione implicita      |

La pagina Menu deve rendere raggiungibili anche Conti come sezione, oltre al percorso
diretto di creazione. Nuovo movimento usa #new-transaction, con editor standalone/fullscreen
esistente da verificare. Conservare route e funzioni, gestione hash/query, back e focus.
Definire con approvazione specifica l'integrazione tecnica della nuova pagina Menu,
la modifica MobileBottomNavigation e l'impatto su AppShell, SidebarNavigation e desktop.
MobileNavigationSheet esistente non prova la presenza della pagina dedicata.
Non attribuire nuove route o callback al contratto già approvato.

### Design system e compatibilità

DS-TOK-001–005: ownership CSS, CSS-first/adattatori solo necessari, separazione dominio,
naming e tre livelli. DS-TOK-006–008: temi comuni, preferenze e classificazione legacy.
DS-TOK-009–011: matrice hardcoded, mapping motivato e governance.
DS-TOK-012–015: lifecycle/versioning, drift, accessibilità e separazione finanziaria,
operativa e chart. Tutte restano approvate concettualmente, senza nuove approvazioni concrete.

Light/Dark esplicito prevale; system segue OS anche via media query CSS, senza listener JS
automaticamente necessario. Fallback Light per preferenza assente/invalida/non leggibile
o segnale sistema indisponibile. Verificare separatamente assenza storage, valore invalido
e lettura non accessibile; nessuna nuova chiave.

Censire hardcoded e variabili/consumer prima della migrazione. Riferimenti CSS mancanti
osservati staticamente richiedono verifica della cascata: non equivalgono a bug runtime
certificati. Mantenere nexoraTokens, separare Financial da Feedback, bordi decorativi da
funzionali e focus circoscritto Home. Chart usa ruoli ordinali, mai significato finanziario
dedotto dal colore. Balanced è riferimento approvato, non autorizzazione a fissare nuovi
valori, alias, coppie cromatiche, breakpoint o rapporti tipografici.
Checkpoint: proposta motivata, consumer e fallback, contrasto nei temi/stati, revisione
utente prima dell'uso concreto; nessuna modifica globale opportunistica.

Responsabilità e verifiche FR-014/R6 — 270-05. Sono responsabilità tecniche di fase,
non nomine di persone né approvazioni di nuovi asset o valori.

| Oggetto                 | Responsabilità nel piano                                                                | Criterio già approvato ed evidenza futura                                                                                                         |
| ----------------------- | --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Logo Bilriva C          | Fase 0: identificare fonte/asset; Fase 2: proposta d'integrazione; Fasi 3 e 6: verifica | Variante C preservata; master definitivo resta da identificare, nessuna ricostruzione o nuovo asset implicitamente approvato                      |
| Inter Variable          | Fase 2: censire caricamento e ruoli; Fase 3: composizione; Fase 6: controllo            | UI, titoli, navigazione, pulsanti, etichette, messaggi e percentuali usano Inter; nessuna terza famiglia                                          |
| JetBrains Mono Variable | Fasi 2–3: censire consumer e proteggere FinancialAmount; Fase 6: controllo              | Limitato agli importi finanziari e alle colonne numeriche pertinenti; segni, locale, separatori e valuta invariati                                |
| Percentuali e Balanced  | Fasi 2–3: verificare ruoli e cifre tabulari; Fase 6: controllo                          | Percentuali in Inter con cifre tabulari; scala Balanced è riferimento documentale, nessun nuovo valore o rapporto rigido                          |
| Rendering e caricamento | Fase 2: analizzare main.tsx e cache; Fasi 3–4: prove per slice; Fase 6: integrazione    | Verificare font reali/fallback, font-display, CLS, caching PWA e prima apertura offline, importi lunghi, testo grande, zoom 200%, viewport e temi |

main.tsx importa già entrambe le famiglie: ciò non dimostra correttezza dei ruoli o del
rendering Home. I riscontri di fase devono distinguere fonte documentale, asset presente,
stile effettivamente applicato ed esito misurato. Master mancante, mapping non approvato
o resa non verificata restano checkpoint aperti; nessuna approvazione di rendering o
chiusura di R6 deriva dalla sola presenza delle dipendenze.

## Tracciabilità delle 14 decisioni

Identificativi abbreviati: HOME-MAP-CAND-001–014 del Register, sezioni D–J.
Gli agganci DS sono ambiti di verifica, non nuovi mapping di token approvati.

| ID  | Contratto preservato                                                   | Requisiti/evidenze                                  | Fasi e checkpoint                       |
| --- | ---------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------- |
| 001 | Superfici Home: REVIEW                                                 | FR-011/014/017; Register J; DS-001–005/008–011      | 0,2,3; isolamento e valori da approvare |
| 002 | HOME-002-A: gerarchia contestuale, una primaria per gruppo             | FR-014/017; Register J; DS-003/010/015              | 2,3; contesti e stati                   |
| 003 | Financial/Feedback: SPLIT                                              | FR-004/014; Register E; DS-003/015                  | 1,2,6; segni/API invariati              |
| 004 | HOME-004-C riconciliata: prima Entrate/Uscite, poi Risparmi prominente | FR-001–004/010/017; Register J                      | 1,3,6; importi completi e reflow        |
| 005 | Bordi decorativi/funzionali: SPLIT                                     | FR-010/014; Register J; DS-014                      | 2,4,6; contrasto reale                  |
| 006 | HOME-006-A: focus solo Home, REVIEW                                    | FR-006/010/014; Register J; DS-014                  | 2,4,6; nessun :focus globale            |
| 007 | Top 3 + Altre, Barre/Torta equivalenti: REVIEW                         | FR-004–007; Register J; DS-015                      | 1,4,6; mapping PENDING                  |
| 008 | HOME-008-A: popover ancorato adattivo, REVIEW                          | FR-006/010; Register J                              | 1,3,4,6; tastiera/AT/reflow             |
| 009 | Balanced: ADAPT                                                        | FR-010/014/017; Register F; spec tipografia         | 2,3,6; nessun nuovo valore              |
| 010 | Dati presentazionali quantitativi: OUT OF SCOPE                        | FR-004/015; Register G                              | 0,1,6; nessuna formula nuova            |
| 011 | Compatibilità legacy: RETAIN                                           | FR-015; Register H; DS-008–013                      | 0,2,6; API/nexoraTokens                 |
| 012 | HOME-012-B riconciliata: Menu e + diretto, REVIEW                      | FR-008/009/016; US3-S2; Constitution IV; Register J | 0,1,5,6; cross-surface                  |
| 013 | HOME-013-A: segnali discreti, SPLIT                                    | FR-013/015; Register J; DS-015                      | 1,4,6; mapping PENDING                  |
| 014 | Budget: SPLIT, stato operativo distinto da finanziario                 | FR-004/014/017; Register I                          | 1,2,3,6; dominio invariato              |

FR-012/reduced motion si applica trasversalmente alle interazioni; FR-015 a tutte le fasi.
Le 42 clarification e i dettagli degli scenari restano vincolanti, anche quando non
ripetuti nella matrice. Non reinterpretare REVIEW/SPLIT come decisioni ancora non
approvate: sono trattamenti concettuali approvati con limiti tecnici preservati.

### Tracciabilità FR → user story → fase → verifica → accettazione — 270-04

I riferimenti USn-Sx sono quelli della matrice FR-to-Scenario Traceability di spec.md.
Le sintesi seguenti richiamano criteri già approvati; non sostituiscono il testo completo
degli scenari e non attestano test superati. Le 42 clarification restano vincolanti:
in una futura decomposizione associare ogni scenario pertinente ai chiarimenti che lo
precisano, senza considerare sufficiente la sola presenza di una riga FR.

| FR     | Scenari esistenti                               | Fasi      | Verifica futura                                      | Criterio approvato da dimostrare                                                                                                                                                                                         |
| ------ | ----------------------------------------------- | --------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| FR-001 | US1-S1/S4; US4-S12                              | 1,3,6     | Proiezioni e ordine visivo/assistivo, reflow         | Entrate poi Uscite; affiancamento quando leggibile, reflow senza troncamento                                                                                                                                             |
| FR-002 | US1-S2/S3                                       | 1,3,6     | KPI, percentuale, importi lunghi e zoom              | Risparmi autonomo, più grande e principale; percentuale solo se definibile                                                                                                                                               |
| FR-003 | US1-S1                                          | 3,6       | Composizione Home                                    | Nessun KPI patrimonio netto sopra Entrate/Uscite                                                                                                                                                                         |
| FR-004 | US1-S1/S4                                       | 0,1,3,4,6 | Confronto proiezioni e casi finanziari sintetici     | Q02: `expected/booked/reconciled` inclusi nei KPI Home e categorie; `cancelled` escluso da Home e Budget; Budget mantiene `booked/reconciled` e non `expected`; regole esistenti, nessuna nuova formula o mutazione dati |
| FR-005 | US2-S1/S2/S15; US4-S8                           | 1,4,6     | Dataset esatto e confronto Barre/Torta               | Top 3 + Altre solo quando presenti residui; importi, percentuali e totale identici                                                                                                                                       |
| FR-006 | US2-S3–S14/S23–S60; US4-S13/S14                 | 0,1,3,4,6 | Periodo, bounds, input, tastiera e focus             | Tutti i comportamenti FR-006, incluso formato primario/secondario, temporaneo/applicato e mese vuoto                                                                                                                     |
| FR-007 | US2-S1/S2/S15; US4-S8                           | 1,4,6     | Grafici, legenda, tabella e AT                       | Titolo, periodo, descrizione, legenda permanente e tabella equivalente; separatori Torta                                                                                                                                 |
| FR-008 | US3-S1/S3                                       | 0,1,5,6   | Ordine e accesso navigazione mobile                  | Home / Movimenti / + / Analisi / Menu                                                                                                                                                                                    |
| FR-009 | US3-S2                                          | 1,5,6     | Attivazione ordinaria del +                          | Nuovo movimento fullscreen diretto senza menu intermedio                                                                                                                                                                 |
| FR-010 | US4-S1/S11/S12/S14                              | 2,3,4,5,6 | Viewport, testo grande, zoom e focus                 | Nessun overflow orizzontale; priorità e controlli accessibili                                                                                                                                                            |
| FR-011 | US4-S3/S5/S6                                    | 1,2,3,4,6 | Temi, preferenze, contrasto e AT                     | Equivalenza funzionale Light/Dark/System e requisiti accessibili del progetto                                                                                                                                            |
| FR-012 | US4-S4/S7                                       | 2,4,6     | Reduced motion e aggiornamenti finanziari            | Preferenza rispettata; niente animazioni decorative finanziarie non necessarie                                                                                                                                           |
| FR-013 | US2-S11–S14/S16–S21; US4-S4/S6                  | 0,1,4,6   | Fonti/lifecycle e matrice risultati UI               | Loading/errore/vuoto/mese vuoto/offline/parziale distinti; niente dati inventati                                                                                                                                         |
| FR-014 | US4-S5–S11                                      | 0,2,3,4,6 | Logo, ruoli, font, cifre tabulari, cache e rendering | Variante C e riferimenti approvati rispettati; nessun nuovo mapping automatico                                                                                                                                           |
| FR-015 | US1-S4; US2-S7/S35                              | 0–6       | Contratti e regressioni sulle superfici toccate      | Database, backup, Hub, storage key, package e API preservati                                                                                                                                                             |
| FR-016 | FR-016 diretto; US4-S3/S13 (contesto indiretto) | 0,3,5,6   | Verifica del nome visibile e della route/hash        | `Home` visibile su desktop/mobile; `overview` e identificativi interni invariati; US4-S3/S13 sono soltanto contesto indiretto, non nuovi scenari o fondamento diretto                                                    |
| FR-017 | US4-S12/S15                                     | 1,3,6     | Presenza e lettura dei sei moduli                    | Moduli visibili/espansi, griglia desktop e colonna mobile; nessuna sostituzione con soli link                                                                                                                            |

| Fase | Collegamento alle user story e prova di uscita                                                                                                                    |
| ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0    | US1–US4: inventario dei moduli e consumer riferito ai FR della matrice; lacune dichiarate, nessun esito runtime richiesto                                         |
| 1    | US1-S1–S4, scenari US2 sopra, US3-S1–S3 e US4 pertinenti: contratti/input/output attesi revisionabili; mapping ancora sospesi fino a decisione esplicita          |
| 2    | US4-S3–S11: proposta tracciata di ruoli, font e isolamento; inventario asset/logo e consumer; valori concreti approvati separatamente                             |
| 3    | US1-S1–S4, US4-S9–S13/S15: verifiche della slice su KPI, etichette periodo e moduli, prima di dichiarare completata la composizione                               |
| 4    | US2-S1–S60 e US4-S2–S8/S13/S14: verifiche della slice per grafici, periodo e stati applicabili; nessuno scenario escluso tacitamente perché il mapping è pendente |
| 5    | US3-S1–S3, FR-016 e vincoli Register J: navigazione, cinque funzioni, query e ritorno verificati nel perimetro cross-surface autorizzato                          |
| 6    | US1–US4 e SC-001–SC-007: consolidamento delle prove per slice e regressioni integrate, con esiti/limiti e riserve ancora espliciti                                |

CP2 richiede, prima dell'implementazione pertinente, una corrispondenza revisionabile
fra FR, scenari, chiarimenti, precondizioni/input, risultato atteso, fase e tipo di
verifica. Ogni lacuna va descritta e sottoposta a revisione autorizzata; non inventare
criteri mancanti né marcare automaticamente la checklist. La futura generazione Spec Kit,
se autorizzata, dovrà organizzare i task per US1–US4 e collegarli alle fasi tecniche;
le sette fasi non sostituiscono le user story. Qui non sono generati task esecutivi.

## Fasi proposte e condizioni di avanzamento

Tutte le fasi sono pianificazione, non task esecutivi né autorizzazioni.
Ogni avanzamento richiede mandato successivo e checkpoint soddisfatti.

### Fase 0 — Verifica architetturale

- **Obiettivo**: inventario confermato di consumer, dipendenze e limiti.
- **Moduli**: App, main, dashboard, appModels, UI exports/stili, preferenze, persistence e sync.
- **Dipendenze**: baseline/spec/Register/Constitution preservati.
- **Invarianti**: nessuna modifica finanziaria, dati, route o token condivisi.
- **Evidenze necessarie**: mappa consumer e responsabilità, stato attuale versus target, PWA/native.
- **Rischi**: propagazione CSS e shell, assunzioni su API e codice legacy.
- **Verifiche future**: ricerca consumer e confronto schermate/route effettive.
- **Accettazione**: perimetro Home/shared esplicito, dipendenze reali e rollback descritti.
- **Arresto**: baseline inattesa, consumer non censiti o impatti condivisi senza approvazione.

### Fase 1 — Contratti e verifiche preliminari

- **Obiettivo**: rendere verificabili dataset, segnali, periodo e criteri FR.
- **Moduli**: buildDashboardViewModel, ledgerReports come riferimento immutato, App ledger state,
  localHostSync, preferences, FinancialAmount e MetricCard come contratti.
- **Dipendenze**: Fase 0; chiarimenti e criteri mancanti sottoposti a revisione.
- **Invarianti**: precisione, split/trasferimenti, API, tutti i contratti approvati.
- **Evidenze necessarie**: dataset completo/importi, lifecycle segnali, periodo applicato/temporaneo,
  matrice FR/scenari/input/output e assenza di mutazioni persistenti.
- **Rischi**: Altre inesatta, periodo simulato tramite today, falsi stati offline/partial.
- **Verifiche future**: analisi preliminare dei contratti/proiezioni esistenti, casi attesi,
  lifecycle e limiti date; eventuali prove eseguibili solo con mandato distinto.
  Le prove sulla nuova UI restano nelle slice implementative e in Fase 6.
- **Accettazione**: dossier preliminari revisionabili e lacune R1 esplicite; gate Constitution
  riesaminato. Prima dell'implementazione pertinente occorre una decisione esplicita sul mapping;
  l'analisi preliminare non richiede di costruire la nuova UI per essere completata.
- **Arresto**: evidenze insufficienti o criteri essenziali ambigui; nessun avanzamento della
  relativa implementazione HOME-007/HOME-013 finché il mapping non è approvato.
  Le parti indipendenti richiedono perimetro autorizzato separatamente.

### Fase 2 — Preparazione del design system

- **Obiettivo**: strategia CSS-first isolata e ruoli semantici tracciabili.
- **Moduli**: styles.css, page.css, exports UI e consumer Home solo nel futuro perimetro approvato.
- **Dipendenze**: inventario Fase 0, contratti Fase 1, revisione valori concreti.
- **Invarianti**: DS-TOK-001–015, temi, nexoraTokens, Financial/Feedback, nessuna deriva globale.
- **Evidenze necessarie**: matrice hardcoded e consumer, ownership, fallback, coppie/stati e lifecycle;
  inventario logo C/master, ruoli Inter/JetBrains Mono e cifre tabulari secondo la matrice FR-014/R6.
- **Rischi**: alias mancanti, contrasto e regressioni in Movimenti/Analisi.
- **Verifiche future**: cascata CSS, rendering temi, focus e contratti export.
- **Accettazione**: proposta concreta approvata, isolamento dimostrato e regressioni pianificate.
- **Arresto**: valori non approvati, modifica globale o incompatibilità pubblica.

### Fase 3 — Struttura della Home

- **Obiettivo**: composizione Bilanciata, KPI, sei moduli e periodo coerente.
- **Moduli**: Dashboard e proiezione presentazionale; componenti condivisi con API invariate.
- **Dipendenze**: contratti periodo e KPI, strategia Fase 2, decisioni responsive ancora necessarie.
- **Invarianti**: HOME-004-C, FR-001–004/017; importi completi, formatter e dominio intatti.
- **Evidenze necessarie**: layout/reflow e distinzione dati mensili/puntuali; nessun featured trasferito.
- **Rischi**: perdita prominenza Risparmi, importi tagliati, moduli ridotti a link.
- **Verifiche future**: valute/importi estremi, zoom, viewport previsti, ordine lettura;
  etichette periodo primarie/secondarie e font reali/fallback prima di accettare la slice.
- **Accettazione**: prime Entrate/Uscite, poi Risparmi autonomo; reflow prevalente e moduli presenti.
- **Arresto**: necessità di cambiare FinancialAmount/formule o layout privo di criteri verificabili.

### Fase 4 — Interazioni e visualizzazioni

- **Obiettivo**: popover, grafici equivalenti, focus e indicatori discreti.
- **Moduli**: Dashboard, proiezioni Home, interazioni/accessibilità nel confine approvato.
- **Dipendenze**: Fasi 1–3; mapping 007/013 esplicitamente approvati sulle evidenze preliminari
  e mandato implementativo separato prima delle relative integrazioni.
- **Invarianti**: FR-005–007/011–013, stato sessione, nessuna modalizzazione automatica.
- **Evidenze necessarie**: contratto tastiera/AT, dati unici, legenda/tabella, segnali attendibili.
- **Rischi**: focus perso, totali diversi, falsi allarmi o falsa disponibilità.
- **Verifiche future**: interazioni, annulla/applica, date limite, chart edge cases, combinazioni operative.
- **Accettazione**: equivalenza dati e accesso, interazioni conformi agli scenari, nessuna approvazione implicita.
- **Arresto**: mapping pendente, dati ricostruiti da percentuali, focus trap/scrim non autorizzati.

### Fase 5 — Navigazione

- **Obiettivo**: cinque voci mobile, + diretto fullscreen, Menu dedicato e destinazioni preservate.
- **Moduli**: App, AppShell, MobileBottomNavigation, SidebarNavigation, MobileNavigationSheet,
  QuickActionSheet e pagine destinazione come consumer da proteggere.
- **Dipendenze**: inventario Fase 0 e contratti pertinenti Fase 1; approvazione specifica
  cross-surface e integrazione tecnica Menu. Le attività indipendenti dai grafici/segnali
  non richiedono la loro validazione finale, ma un perimetro separatamente autorizzato.
- **Invarianti**: overview interno, #accounts?create, cinque destinazioni e funzioni esistenti.
- **Evidenze necessarie**: percorso da ogni pagina, back/query/editor, desktop/mobile e focus.
- **Rischi**: azioni irraggiungibili, route inventate, regressioni shell fuori Home.
- **Verifiche future**: accesso diretto, ritorno, refresh, hash/query e navigazione da tastiera.
- **Accettazione**: FR-008/009/016 e US3-S2; nessun menu multiplo sul + o funzione eliminata.
- **Arresto**: destinazione non verificata, nuova route assunta approvata o impatti non autorizzati.

### Fase 6 — Verifiche e regressioni

- **Obiettivo**: consolidare le verifiche già svolte per ogni slice autorizzata con regressioni
  integrate finanziarie, UI, accessibilità e offline/PWA; non rinviare qui i primi test funzionali.
- **Moduli**: superfici cambiate e consumer, suite Vitest/Playwright e verifiche manuali future.
- **Dipendenze**: autorizzazione a implementare/verificare; fasi pertinenti completate con evidenze.
- **Invarianti**: nessun dato reale in fixture/log; ledger/API/formattazione e infrastruttura protetti.
- **Evidenze necessarie**: risultati riproducibili per FR/scenari, temi, viewport, AT, cache e recovery.
- **Rischi**: dichiarazioni di conformità senza runtime, cache vecchia, regressioni native/shared.
- **Verifiche future**: matrice seguente, controlli progressivi adeguati al perimetro e gate autorizzati.
- **Accettazione**: risultati e limiti revisionati; ogni riserva chiusa solo con mandato/evidenza separati.
- **Arresto**: regressioni, criteri non misurabili, mapping non approvato o prove mancanti.

## Strategia di verifica futura

La presenza delle suite sotto è evidenza statica, non esito positivo né copertura completa.
Preparare fixture sintetiche; associare ciascun caso ai requisiti e chiarimenti applicabili.
Ogni futura slice funzionale deve includere le verifiche pertinenti prima della propria
accettazione; Fase 6 ne consolida gli esiti. Registrare per ogni prova scenario, input,
risultato atteso/ottenuto e limite residuo, senza chiudere automaticamente R1–R6.

| Area                   | Base esistente osservata                                                 | Verifiche da predisporre/estendere                                                                                      |
| ---------------------- | ------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| 1 Unitari              | buildDashboardViewModel.test.ts, FinancialAmount.test.tsx                | Stato periodo temporaneo/applicato, dataset completo e residuo                                                          |
| 2 Integrazione         | Dashboard.test.tsx, test/e2e/dashboard.spec.ts                           | Sincronizzazione periodo/KPI/grafici e sei moduli                                                                       |
| 3 Finanziarie          | buildDashboardViewModel.test.ts, Money.test.ts, FinancialAmount.test.tsx | Split, trasferimenti esclusi, annullamenti, segni, valute e importi grandi                                              |
| 4 Tastiera             | test/e2e/app-shell.spec.ts come base shell                               | Popover completo, griglia, Escape/outside, focus e Menu                                                                 |
| 5 Tecnologie assistive | Nessuna prova Home V2 AT dimostrata                                      | Nomi/ruoli/stati, lettura importi e tabella con screen reader reale                                                     |
| 6 Contrasto/focus      | tokens.test.ts non certifica contrasto                                   | Temi, stati, bordi funzionali, focus visibile e grafici reali                                                           |
| 7 Responsive/zoom      | Playwright config e suite dashboard/shell                                | 320/768/1024/1440, zoom/reflow, importi e popover senza overflow                                                        |
| 8 Date/periodi         | LocalDate.test.ts, financialPeriodPresentation.test.ts e test proiezione | Limiti anno/mese, bisestili, input incompleto, startDay 1/diverso da 1, etichette primaria/secondaria, range e timezone |
| 9 Chart/totali         | Dashboard.test.tsx e proiezione                                          | Barre/Torta stesso dataset, Top 3 + Altre, pareggi/zero/residui                                                         |
| 10 Navigazione         | app-shell.spec.ts, transactions.spec.ts, budgets.spec.ts                 | + fullscreen da ogni superficie, cinque azioni, back e query create                                                     |
| 11 PWA/cache           | startup.spec.ts, configurazione PWA                                      | Installazione, update prompt, asset precedenti e ritorno offline                                                        |
| 12 Offline/sync        | localHostSync.test.ts, startup.spec.ts                                   | Offline con ledger pronto, errori locali online, retry/conflict/stale/partial                                           |
| 13 Shared              | FinancialAmount.test.tsx, tokens.test.ts, c3-shell-audit.spec.ts         | Movimenti/Analisi/altre pagine, API/export e nexoraTokens invariati                                                     |

Percorsi unitari: apps/web/src/dashboard/ per proiezione/Dashboard;
packages/ui/src/ per FinancialAmount/tokens; apps/web/src/settings/ per preferences
e localHostSync; packages/domain/src/value-objects/ per Money/LocalDate.
E2E in test/e2e; c4-income-expense-flow.spec.ts e c4-transfer-flow.spec.ts
sono basi aggiuntive finanziarie, non prove già eseguite per V2.

Aggiungere verifica reduced motion, storage assente/invalido/non leggibile e sistema
indisponibile. Distinguere WCAG 2.2 AA da requisiti più forti del progetto:
target 44 px ove richiesto non è automaticamente il minimo AA; non attribuire
Focus Appearance 2.4.13 ad AA. Contrasto, focus, AT e responsive richiedono rendering
reale, non soltanto ispezione token. Nessun test eseguito nel Passo 269.

## Checkpoint, lacune e decisioni utente

| Checkpoint             | Evidenza richiesta                                                                                                      | Chi/condizione prima di avanzare                                                                                      |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| CP1 Confini condivisi  | Consumer, impatto shell/CSS/export e rollback                                                                           | Approvazione specifica per ogni intervento cross-surface                                                              |
| CP2 Testabilità R1     | FR/scenari/chiarimenti con precondizioni, input, risultati attesi, fase e verifica; lacune esplicite                    | Revisione documentale autorizzata prima dell'implementazione pertinente; checklist non chiusa qui                     |
| CP3 HOME-007           | Dossier preliminare su fonte completa, totali, residuo, casi attesi e accessibilità progettuale                         | Approvazione esplicita del mapping prima dell'implementazione; prove sulla nuova UI successive, consolidate in CP8    |
| CP4 HOME-013           | Dossier preliminare fonti/lifecycle/stale/error/partial e risultati UI attesi; lacune dichiarate                        | Approvazione esplicita del mapping prima dell'implementazione; prove runtime successive in CP8; Hub disabilitato      |
| CP5 Design system      | Valori/alias/coppie, hardcoded, temi, consumer e responsabilità logo/font/cifre tabulari                                | Approvazione concreta separata; master logo e rendering non certificati qui                                           |
| CP6 Periodo/responsive | Contratto proiezione/bounds/etichette e consumer formatter prima dello sviluppo; prove tastiera/AT/viewport nelle slice | Nessuna nuova formula o modifica automatica al formatter; lacune risolte senza cambiare FR; validazione finale in CP8 |
| CP7 Navigazione        | Integrazione Menu, cinque percorsi e impatto desktop/mobile                                                             | Approvazione tecnica cross-surface; contratti concettuali già preservati                                              |
| CP8 Evidenze finali    | Matrice regressioni e risultati reali                                                                                   | Revisione prima di chiusura riserve/rilascio; mandato separato                                                        |

Questioni residue: dettaglio layout/densità dei moduli, soglie responsive e valori
concreti, integrazione del periodo nelle proiezioni, origine attendibile dei dati
parziali, lifecycle segnali e approccio tecnico alla pagina Menu. Non richiedono
riapprovare le 14 decisioni concettuali: richiedono distinguere prove tecniche da
nuove scelte che incidano sul contratto e sottoporre queste ultime all'utente.

Quickstart futuro, senza esecuzione: ripartire da baseline verificata e nuovo mandato;
rileggere spec/Register/questo piano, risolvere CP1–CP7 pertinenti, autorizzare la sola
slice successiva e la relativa verifica. Nessuna generazione tasks, implementazione,
commit o push deriva dalla presenza di questo documento.

## Stato di consegna

Piano pronto per revisione documentale; **non costituisce implementation readiness**.
Research e contratti preliminari sono contenuti qui entro i limiti autorizzati; prove,
mapping e decisioni concrete restano aperti. Checklist 14/16, R1–R6, Home Gate C,
42 chiarimenti, FR-001–017, DS-TOK-001–015 e 14 approvazioni restano invariati.
Correzioni documentali 270-01–270-05 integrate nel Passo 271; la loro verifica documentale
non approva mapping, rendering o readiness implementativa. Il piano aggiornato richiede
una nuova revisione prima di autorizzare la generazione controllata di tasks.md.
Arresto al Passo 271; nessun avanzamento autonomo.
