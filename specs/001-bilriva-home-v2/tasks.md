---
description: "Controlled task generation — Bilriva Home V2 — Passo 273"
---

# Tasks: Bilriva Home v2

**Input**: [spec.md](spec.md) e [plan.md](plan.md), piano corretto al Passo 271 e
verificato al Passo 272: CONDITIONAL GO — 5/5 PLAN FINDINGS RESOLVED.
**Remediation**: Passo 275, correzioni documentali 274-01–274-04; nessun task eseguito.
**Date**: 2026-11-03.
**Prerequisites**: spec.md e plan.md obbligatori; Constitution e registri come vincoli.
Gli artefatti accessori del workflow standard non sono generati né richiesti implicitamente.

**Authorization**: TASK-GENERATION-ONLY. Nessun task è stato eseguito o è autorizzato
dalla sua presenza in questo documento, inclusi i PRELIMINARY.
Tutte le caselle restano aperte. Nessuna approvazione tecnica, checkpoint, riserva,
checklist o gate viene chiuso dalla generazione.

**Tests**: previsti dal mandato e dalla Constitution per ogni futura slice funzionale.
Predisposizione ed esecuzione sono attività future non autorizzate in questo passo.
I casi vanno definiti dai contratti prima dello sviluppo; eventuale esecuzione anticipata
su codice esistente richiede un mandato esplicito. Le prove della nuova UI seguono
la sua implementazione autorizzata e non bloccano circolarmente l'approvazione del mapping.

**Organization**: Setup, Foundational, US1–US4 con priorità originali, infine Polish
e regressioni trasversali. Le fasi Spec Kit di questo elenco non coincidono con le
fasi tecniche 0–6 del piano: ogni task specifica il proprio collegamento.

## Format: `[ID] [P?] [Story] Description`

Formato locale: `- [ ] Tnnn [USn] Descrizione con percorso`; nei blocchi Setup,
Foundational e Polish l'etichetta story è omessa secondo le convenzioni installate.
Categoria, fase tecnica, dipendenze, checkpoint ed esito atteso sono annotazioni sotto
la riga del task, senza alterare la sintassi checklist.

- **PRELIMINARY**: analisi/raccolta evidenze senza modifiche applicative; nuovo mandato richiesto.
- **CONDITIONAL — BLOCKED**: proposta/revisione subordinata a evidenze e decisioni esplicite;
  nessun agente può approvare autonomamente il mapping o i valori.
- **IMPLEMENTATION — NOT AUTHORIZED**: sviluppo, test e regressioni futuri; servono
  autorizzazione esplicita di esecuzione e soddisfacimento dei checkpoint pertinenti.
- **[P]**: nessun marcatore assegnato; nessuna parallelizzazione implementativa presunta.
- **Dipendenze**: output necessario, non semplice ordinamento numerico; gli ID seguono
  l'ordine deterministico dei blocchi documentali. Una dipendenza in una story successiva
  impone di raccoglierne prima l'evidenza, senza autorizzare l'intera story.
- **Checkpoint**: riferimenti CP1–CP8 definiti in plan.md. Per un task esecutivo,
  l'assenza di approvazione o evidenza necessaria significa STOP, anche se la casella
  di un task precedente fosse stata marcata per errore.
  Distinguere sempre il ruolo: un task produttore di evidenza non richiede il
  superamento del checkpoint cui consegnerà tale evidenza. CP8 è un gate di revisione
  finale, non un permesso preventivo per T053/T054 o per l'esame differito T055.
  Restano necessari mandato specifico e tutti gli altri prerequisiti pertinenti.
- **Evidenze per slice**: T049/T050/T052/T054 possono raccogliere riscontri progressivi
  sui soli componenti già realizzati e autorizzati. Una dipendenza dalla loro evidenza
  pertinente non richiede di completare l'intero task trasversale né slice future.
  Ogni riscontro deve identificare slice, versione dei componenti/stili, perimetro,
  esito e limiti; la casella globale resta aperta finché mancano gli ambiti previsti.
  Nessuna prova incrementale qui descritta è stata eseguita o autorizzata.

## Path Conventions

Percorsi relativi alla radice del repository NEXORA:
`apps/web/src`, `packages/ui/src`, `packages/domain/src`, `test/e2e`.
Quando sono indicati più file, i nomi abbreviati condividono la directory esplicitata
nello stesso task. Non sono attestati nuovi componenti, servizi, route o file Menu.
I percorsi citati sono fonti/possibili destinazioni future, non autorizzazioni di modifica.
Gli esiti PRELIMINARY sono riportati in chat salvo un nuovo mandato che autorizzi
espressamente un artefatto; non modificare documenti o caselle di questo elenco automaticamente.

## Workflow locale verificato

GitHub Spec Kit 1.2.2, integrazione Codex in skills e script PowerShell:
`.agents/skills/speckit-tasks/SKILL.md` e `.specify/templates/tasks-template.md`.
Template adattato sostituendo gli esempi con attività reali; nessuna nuova infrastruttura,
schema, autenticazione o toolchain introdotta.
`setup-tasks.ps1` ispezionato senza eseguirlo: richiama Get-FeaturePathsEnv in common.ps1,
che può persistere metadati feature. Per il mandato a file unico, generazione diretta
di tasks.md. `.specify/extensions.yml` assente: nessun hook before_tasks/after_tasks.
Nessuna esecuzione di slash command generativi né dichiarazione di workflow standard
eseguito integralmente. Research, data-model, quickstart e contracts restano assenti
dal perimetro di creazione; se necessari, T010 ne segnalerà motivazione e autorizzazione
da richiedere prima di produrli. Nessuna creazione automatica prevista.

## Baseline e invarianti

Branch `chore/bilriva-speckit`; HEAD `684ecc7c8a5f4a9d235a60a31cee6fe5e3bafe74`.
Index pulito. Preesistenti: spec.md modificata, Home Mapping Register e plan.md untracked.
tasks.md inizialmente assente; nessuna operazione Git incompleta rilevata.
Questo è l'unico artefatto creato nel Passo 273.

Preservare Constitution, 14 decisioni Home, DS-TOK-001–015, FR-001–017 e 42 chiarimenti.
Home Gate C resta CLOSED — DOCUMENTATION BASELINE APPROVED (WITH RESERVATIONS);
checklist 14/16, R1–R6 aperte. Restano aperte entrambe le voci:
Requirements are testable and unambiguous; All functional requirements have clear acceptance criteria.

API, FinancialAmount, formatter, nexoraTokens (nome/export/forma/tipi/valori), BigInt/minor
units, saldi, ledger, split, trasferimenti e valute invariati. Nessun importo float,
trasferimento classificato entrata/spesa, rinomina tecnica, migrazione o reset dati.
CSS-first; nessun nuovo HEX/alias/valore tipografico/breakpoint/mapping concreto qui.
Nessuna modifica a PWA, sync o Local Hub per deduzione; Hub resta disabilitato.
I test usano dati sintetici e non riportano dati reali nei log.

Fonti vincolanti aggiuntive: docs/ux/bilriva-v2/home-v2-mapping-decision-register.md
(sezioni D–M), design-token-decision-register.md, .specify/memory/constitution.md,
specs/001-bilriva-home-v2/checklists/requirements.md e
.codex/reviews/ui-ux/2026-10-24-bilriva-home-v2-gate-c.md.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: rilevare baseline e fonti; nessuna inizializzazione o configurazione da creare.

- [ ] T001 Rilevare branch, HEAD, index, operazioni incomplete e file preesistenti di specs/001-bilriva-home-v2/ senza modificarli.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0. Dipendenze: —. Checkpoint: baseline.
  - Risultato/accettazione: Baseline documentata; arresto se inattesa o se esiste lavoro non autorizzato.

- [ ] T002 Confrontare spec.md, plan.md e i due registri in docs/ux/bilriva-v2/ con Constitution, checklists/requirements.md e review Gate C.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0. Dipendenze: T001. Checkpoint: CP2.
  - Risultato/accettazione: Fonti, 14 decisioni, 17 FR, 42 chiarimenti, checklist 14/16 e R1–R6 identificati; gap espliciti.

- [ ] T003 Censire responsabilità e consumer da apps/web/src/App.tsx, main.tsx, appModels.ts e packages/ui/src/index.ts.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0. Dipendenze: T001. Checkpoint: CP1.
  - Risultato/accettazione: Mappa Home/shared/PWA/native con file e consumer reali; nessun componente presunto.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: contratti e dipendenze preliminari. Sono bloccanti solo i prerequisiti
pertinenti alla slice: CP3/CP4 non bloccano per deduzione tutte le altre storie.
Approvare un prerequisito non autorizza la story implementativa.

- [ ] T004 Dettagliare la tracciabilità di specs/001-bilriva-home-v2/spec.md per US1–US4: scenari, chiarimenti, input, risultato atteso, fase e task di questo elenco.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T002. Checkpoint: CP2.
  - Risultato/accettazione: Ogni FR e scenario pertinente collegato a prova e criterio esistente; criteri incompleti segnalati, non inventati.

- [ ] T005 Inventariare consumer di packages/ui/src/MetricCard.tsx, FinancialAmount.tsx, styles.css, tokens ed export e di apps/web/src/page.css.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0–1. Dipendenze: T003. Checkpoint: CP1.
  - Risultato/accettazione: Contratti pubblici, dipendenze non Home, Financial/Feedback, bordi, focus e variabili classificati; nessuna migrazione.

- [ ] T006 Analizzare rollback delle slice Home/shell e cache da apps/web/vite.config.ts e apps/web/src/main.tsx.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0–1. Dipendenze: T003. Checkpoint: CP1.
  - Risultato/accettazione: Strategia di ripristino revisionabile senza reset dati/schema/storage; rischi asset precedenti e native espliciti.

- [ ] T007 Predisporre per revisione il perimetro condiviso di packages/ui/src e apps/web/src/page.css.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 1–2. Dipendenze: T005,T006. Checkpoint: CP1.
  - Risultato/accettazione: Proposta circoscritta con consumer, API preservate, regressioni e rollback; decisione utente registrata solo se realmente ricevuta.
  - Blocco: impatti condivisi non approvati. Evidenza: inventario T005 e rollback T006. Richiesta: approvazione specifica del perimetro, senza estensione automatica ad altre superfici.

- [ ] T008 Proporre mapping CSS-first Home per i consumer di apps/web/src/dashboard/Dashboard.tsx e packages/ui/src/styles.css.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 2. Dipendenze: T002,T005. Checkpoint: CP5.
  - Risultato/accettazione: Matrice hardcoded/ruoli/consumer, temi e fallback pronta per revisione; nexoraTokens invariato; nessun valore nuovo assegnato.
  - Blocco: mapping/alias/valori concreti non approvati. Evidenza: classificazione DS-TOK-009, semantiche Financial/Feedback, bordi, focus e Chart ordinali. Richiesta: approvazione esplicita dei valori e dello scope.

- [ ] T009 Sottoporre la disponibilità del master logo C e la proposta asset/font/PWA di apps/web/src/main.tsx a revisione.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 2. Dipendenze: T002,T003,T044. Checkpoint: CP5.
  - Risultato/accettazione: Fonte e asset esistenti distinti da master definitivo mancante; nessuna ricostruzione, nuova famiglia o valore CSS approvato per deduzione.
  - Blocco: asset definitivi o integrazione concreta non autorizzati. Evidenza: provenienza asset e ruoli FR-014; analisi rendering T044 se necessaria alla proposta. Richiesta: decisione esplicita solo sugli elementi ancora aperti, senza chiudere R6.

- [ ] T010 Esaminare dipendenze incrociate e lacune di specs/001-bilriva-home-v2/tasks.md rispetto al piano.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T004,T005. Checkpoint: CP2.
  - Risultato/accettazione: Task indipendenti distinguibili da quelli bloccati; criteri mancanti associati a evidenze da raccogliere; nessuna approvazione o esecuzione.

---

## Phase 3: User Story 1 - Comprendere la situazione del mese (Priority: P1)

**Goal**: KPI e sei moduli della Home Bilanciata senza modificare il dominio.
**Independent Test**: ledger sintetico con entrate/uscite/trasferimenti; ordine, valori,
segni, periodo e percentuale conformi a US1-S1–S4 senza mutazioni persistenti.
T013 definisce i casi prima della realizzazione; T016/T017 verificano la slice realizzata.

- [ ] T011 [US1] Verificare in apps/web/src/dashboard/buildDashboardViewModel.ts e packages/domain/src/services/ledgerReports.ts le proiezioni KPI, saldi, split, trasferimenti, annullamenti, valute e periodo.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T002,T003. Checkpoint: CP2.
  - Risultato/accettazione: Casi attesi da regole esistenti; matrice Q02 documentata in spec.md verificata per KPI/categorie Home (`expected` incluso) e Budget (`expected` escluso); distinzione dati mensili/puntuali chiarita; nessuna formula nuova o test eseguito.

- [ ] T012 [US1] Analizzare la composizione KPI e i sei moduli in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T005,T011. Checkpoint: CP1,CP2.
  - Risultato/accettazione: Target Entrate→Uscite→Risparmi e presenza di Budget/Prossime uscite/Debiti/Investimenti/Movimenti recenti/Conti confrontati col legacy; nessun trasferimento automatico di isFeatured.

- [ ] T013 [US1] Predisporre casi di regressione KPI in apps/web/src/dashboard/buildDashboardViewModel.test.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3. Dipendenze: T011,T012. Checkpoint: CP2; CP6 per casi periodo.
  - Risultato/accettazione: US1-S1–S4: risultati esatti e nessuna mutazione; fixture sintetiche distinguono `expected`, `booked`, `reconciled` e `cancelled` secondo FR-004; un periodo con soli movimenti `expected` pertinenti non è vuoto; percentuale non definibile non inventata.

- [ ] T014 [US1] Realizzare la gerarchia KPI in apps/web/src/dashboard/Dashboard.tsx nel perimetro autorizzato.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3. Dipendenze: T012,T013,T008. Checkpoint: CP1 se shared,CP2,CP5.
  - Risultato/accettazione: Entrate/Uscite prima riga ordinaria, Risparmi seconda card autonoma più grande; nome visibile Home e overview interno invariato; reflow prevalente e importi completi; FinancialAmount/API/segni/formatter invariati. La formulazione legacy «Solo operazioni contabilizzate di questo mese» è una correzione presentazionale futura da includere nella slice, senza approvare qui un copy sostitutivo. Questo task compone i componenti: l'accettazione della resa avviene in T016 dopo disponibilità effettiva degli stili T046, non per il solo superamento di CP5.

- [ ] T015 [US1] Preservare i sei moduli secondari in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3. Dipendenze: T012,T014. Checkpoint: CP2; CP5 per resa concreta.
  - Risultato/accettazione: FR-017: tutti visibili/espansi, griglia desktop e colonna mobile; niente soli link, pannelli non approvati, nuovi KPI o aggregazioni. La composizione conserva lo spazio del selettore periodo prima dei KPI; T028 ne integra le etichette e T029 i controlli. La sola integrazione strutturale non certifica la resa CSS.

- [ ] T016 [US1] Estendere e svolgere le verifiche della slice KPI/moduli in apps/web/src/dashboard/Dashboard.test.tsx e test/e2e/dashboard.spec.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3. Dipendenze: T014,T015,T046. Checkpoint: CP2,CP5.
  - Risultato/accettazione: US1-S1–S4 e US4-S9–S12/S15: ordine assistivo, Risparmi prominente, importi/valute lunghi, zero e percentuali non definibili; nessun overflow o troncamento. Verificare che il nome `Home` sia visibile su desktop e mobile e che route/hash `overview` resti invariato; `US4-S3/S13` sono contesto indiretto, mentre FR-016 è il riferimento diretto. Verificare la matrice FR-004, inclusi i periodi con soli movimenti `expected` pertinenti che non devono risultare vuoti, e che un messaggio di zero richieda un dataset attendibile realmente privo di movimenti inclusi. Registrare la formulazione legacy «Solo operazioni contabilizzate di questo mese» come da correggere nella presentazione senza fissare qui il copy sostitutivo. Accettare la slice soltanto con stili pertinenti effettivamente presenti e riscontri Home T049/T050, regressioni CSS/shared T052 e rollback T054 relativi alla stessa slice. Non attendere la chiusura globale di tali task né la navigazione futura; se servono asset/font ulteriori, attendere la relativa integrazione T047.

- [ ] T017 [US1] Verificare regressioni finanziarie della slice tramite test/e2e/c4-income-expense-flow.spec.ts e c4-transfer-flow.spec.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3,6. Dipendenze: T013,T014,T015. Checkpoint: CP2.
  - Risultato/accettazione: Entrate/uscite/split/trasferimenti/annullamenti invariati prima e dopo consultazione secondo la matrice FR-004; il Budget mantiene separatamente il filtro `booked/reconciled`. Separare risultati nuovi da evidenze storiche.

---

## Phase 4: User Story 2 - Esplorare l'andamento mensile (Priority: P1)

**Goal**: periodo, grafici equivalenti e stati operativi pertinenti.
**Independent Test**: scenari US2-S1–S60 applicabili, inclusi contratto periodo e fonti
verificate; dati e risultati attesi confrontabili senza formule UI nuove.
T018–T021 raccolgono evidenze, T022–T025 espongono le decisioni necessarie;
T026–T037 restano non autorizzati e dipendono dai gate della rispettiva slice.

HOME-007 e HOME-013: **TECHNICAL MAPPING — PENDING VERIFICATION** per entrambi.
Sequenza obbligatoria: analisi codice esistente → proposta → approvazione esplicita →
implementazione autorizzata → validazione successiva. Nessuna prova sulla UI ancora
inesistente come condizione preliminare, nessun prototipo implicitamente autorizzato.

- [ ] T018 [US2] Censire apps/web/src/date/financialPeriodPresentation.ts e relativi consumer, apps/web/src/dashboard/buildDashboardViewModel.ts e funzioni di periodo del dominio.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T002,T003. Checkpoint: CP6.
  - Risultato/accettazione: Identificativo, today reale, startDay, bounds, etichette e gap API periodo selezionato distinti; startDay 1 versus diverso da 1 documentati.

- [ ] T019 [US2] Analizzare buildTopCategories in apps/web/src/dashboard/buildDashboardViewModel.ts e packages/domain/src/services/ledgerReports.ts prima di .slice(0,3).
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T011. Checkpoint: CP3.
  - Risultato/accettazione: Fonte completa secondo FR-004, incluse le spese `expected` pertinenti e gli altri stati previsti dalla matrice; categorie residue, ordinamento/pareggi, split, trasferimenti, valuta, precisione e denominatore descritti con input/output attesi; Altre non deriva da percentuali arrotondate.

- [ ] T020 [US2] Analizzare packages/ui/src/OfflineBanner.tsx, apps/web/src/App.tsx, apps/web/src/appModels.ts, apps/web/src/settings/localHostSync.ts e apps/web/src/settings/SettingsPage.tsx.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0–1. Dipendenze: T002,T003. Checkpoint: CP4.
  - Risultato/accettazione: Matrice condizione attendibile→contenuto visibile→non disponibile→uscita; Internet/ledger/sync/conflict/Hub/partial distinti, scope/lifecycle/stale/unknown/errore e invalidazione documentati; Hub disabilitato.

- [ ] T021 [US2] Derivare da FR-006 e US2-S23–S60 il contratto del controllo periodo in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1. Dipendenze: T004,T018. Checkpoint: CP6.
  - Risultato/accettazione: Popover ancorato, anno numerico, 12 button nativi, 4×3/3×4, focus/Tab/Home/End/frecce ai bordi, selezione temporanea, validazione e chiusure mappati; ARIA concreto e soglie restano aperti.

- [ ] T022 [US2] Proporre contratto di periodo e doppia etichetta Home con riferimento a apps/web/src/date/financialPeriodPresentation.ts e apps/web/src/dashboard/buildDashboardViewModel.ts.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 1. Dipendenze: T018,T021. Checkpoint: CP6; CP1 se formatter shared.
  - Risultato/accettazione: Bounds dal dominio, mese/anno primario e intervallo secondario coerenti; consumer e compatibilità preservati.
  - Blocco: contratto tecnico non verificato e qualsiasi impatto shared non approvato. Evidenza: T018/T021 e casi startDay/estremi. Richiesta: revisione del contratto; approvazione specifica prima di eventuali modifiche al formatter condiviso.

- [ ] T023 [US2] Predisporre e sottoporre il mapping tecnico HOME-007 per apps/web/src/dashboard/buildDashboardViewModel.ts e Dashboard.tsx.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 1. Dipendenze: T019. Checkpoint: CP3.
  - Risultato/accettazione: Proposta di unico dataset Barre/Torta coerente con FR-004, comprese le spese `expected` pertinenti; Top 3 + Altre, totali esatti, percentuali, legenda e tabella revisionabile senza implementare la nuova UI. CP3 e il mapping tecnico restano sospesi fino a evidenze e approvazione esplicita.
  - Blocco: TECHNICAL MAPPING — PENDING VERIFICATION. Evidenza: dossier T019 e casi sintetici descritti. Richiesta: approvazione esplicita utente del mapping; prove nuova UI solo dopo implementazione autorizzata.

- [ ] T024 [US2] Predisporre e sottoporre il mapping tecnico HOME-013 per apps/web/src/App.tsx e dashboard/Dashboard.tsx.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 1. Dipendenze: T020. Checkpoint: CP4.
  - Risultato/accettazione: Fonti attendibili, priorità da chiarire, stati verificati versus unknown e risultati UI di plan.md esplicitati; nessuna fonte inventata.
  - Blocco: TECHNICAL MAPPING — PENDING VERIFICATION. Evidenza: dossier T020 e lacune partial/lifecycle. Richiesta: approvazione esplicita utente del mapping; Hub resta disabilitato e nessuna prova UI anticipata richiesta.

- [ ] T025 [US2] Proporre tecnica di ancoraggio/fallback e semantica accessibile del popover di apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 1–2. Dipendenze: T021,T022. Checkpoint: CP6,CP5; CP1 se primitive shared.
  - Risultato/accettazione: Proposta coerente con button nativi, singolo Tab, selezione distinta dal focus, nessun dialog/scrim/trap automatico.
  - Blocco: dettagli ARIA/posizionamento/soglie concreti da verificare e approvare ove richiesto. Evidenza: contratto T021 e piano prove AT/viewport. Richiesta: approvazione dei soli elementi ancora aperti; esperimenti eseguibili con mandato distinto.

- [ ] T026 [US2] Predisporre test del contratto periodo in apps/web/src/dashboard/buildDashboardViewModel.test.ts e apps/web/src/date/financialPeriodPresentation.test.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3–4. Dipendenze: T022. Checkpoint: CP2,CP6.
  - Risultato/accettazione: Casi today distinto dal selezionato, identificativo e bounds dal dominio, startDay 1/diverso da 1 e coppia etichette coerente senza alterare i contratti legacy; percentuale Non disponibile quando non definibile. Definire anche il caso iniziale sul periodo corrente e il reset di sessione US2-S14, senza chiavi o persistenza nuove.

- [ ] T027 [US2] Integrare il periodo applicato nelle proiezioni Home in apps/web/src/dashboard/buildDashboardViewModel.ts e appModels.ts solo nel perimetro approvato.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3. Dipendenze: T026. Checkpoint: CP2,CP6; CP1 per impatti condivisi.
  - Risultato/accettazione: Periodo corrente predefinito all'apertura, identificativo applicato distinto da today reale e bounds dal dominio; KPI/grafico e contenuti dipendenti sincronizzati, saldi/scadenze puntuali non filtrati indiscriminatamente. La scelta periodo resta nella sessione corrente e alla chiusura/riapertura si ripristina il comportamento predefinito della spec, senza storage nuovo o today simulato. Per un periodo verificato senza movimenti rilevanti: Entrate/Uscite/Risparmi a zero secondo formatter/valuta, percentuale Non disponibile; non applicare questo caso a errore, ledger non verificabile o dati parziali.

- [ ] T028 [US2] Comporre etichetta primaria e intervallo secondario in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3. Dipendenze: T027,T022. Checkpoint: CP2,CP6.
  - Risultato/accettazione: FR-006/017: selettore periodo nell'intestazione prima dei KPI nell'ordine visivo e di lettura; startDay 1 solo mese/anno, altrimenti mese/anno primario più intervallo effettivo completo secondario dello stesso periodo; identificativo e bounds coerenti, nessun cambio automatico al formatter condiviso.

- [ ] T029 [US2] Realizzare lo stato applicato/temporaneo del popover in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T025,T027,T028. Checkpoint: CP2,CP5,CP6.
  - Risultato/accettazione: Selettore prima dei KPI, frecce esterne immediate di un mese; periodo applicato distinto da mese/anno temporanei copiati all'apertura. Applica valido conferma/chiude; Annulla/Escape/outside scartano senza cambiare periodo applicato. Input anno vuoto/incompleto ammesso senza normalizzazioni; Applica resta disponibile per tentare, errore contestuale mantiene aperto e dati invariati. Tipologia Barre/Torta e periodo restano nella sola sessione e tornano ai default definiti dalla spec alla riapertura, senza nuovi default arbitrari né persistenza. T034 verifica interazioni e resa dopo integrazione di componenti e stili.

- [ ] T030 [US2] Realizzare tastiera e focus della griglia mesi in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T029. Checkpoint: CP2,CP6.
  - Risultato/accettazione: US2-S23–S60: 12 button, 4×3/3×4, frecce solo focus senza wrap, Home/End, un Tab, rientro ultimo focus, riapertura sul mese applicato, focus errore responsabile, nessun trap; blur solo non chiude.

- [ ] T031 [US2] Integrare la proiezione rappresentativa Top 3 + Altre in apps/web/src/dashboard/buildDashboardViewModel.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T023,T027. Checkpoint: CP2,CP3.
  - Risultato/accettazione: Aggregazione completa prima del taglio con le spese pertinenti incluse da FR-004, residuo esatto e Altre omessa con ≤3 categorie; ordinamento deterministico, stessa valuta e precisione, nessuna nuova formula finanziaria.

- [ ] T032 [US2] Realizzare Barre/Torta in apps/web/src/dashboard/Dashboard.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T031,T008. Checkpoint: CP2,CP3,CP5.
  - Risultato/accettazione: Unico dataset coerente con FR-004 e totale per entrambi; legenda permanente nome/importo/percentuale, titolo/periodo/descrizione, tabella equivalente, separatori Torta e ruoli Chart ordinali approvati; non usare colori finanziari come classificazione. Soltanto un mese con dataset attendibile e nessun movimento pertinente incluso è vuoto: il grafico è sostituito da Nessun movimento in questo mese, senza Altre artificiale; `expected` pertinenti sono inclusi e dati non verificabili non diventano zero. La scelta del tipo grafico non persiste oltre la sessione. T035 accetta la resa solo dopo disponibilità degli stili T046 e integrazione T032.

- [ ] T033 [US2] Integrare i soli segnali operativi approvati in apps/web/src/App.tsx e dashboard/Dashboard.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T024,T027,T008. Checkpoint: CP2,CP4,CP5; CP1 per segnali shared.
  - Risultato/accettazione: Loading, errore di apertura/lettura, ledger iniziale vuoto e mese senza movimenti restano distinti. Solo nel mese verificato senza movimenti: tre KPI a zero, percentuale Non disponibile, grafico sostituito da Nessun movimento in questo mese, navigazione/azioni autorizzate disponibili senza generare dati. Offline · Dati locali solo con fonte attendibile approvata e ledger disponibile, consultazione non bloccata; rimuoverlo al ritorno verificato online. Partial: soli valori verificabili, KPI/percentuali/grafici non attendibili come Non disponibile e avviso accessibile non bloccante; azioni già autorizzate sicure sui dati verificabili preservate. Nessuno zero o valore precedente sostitutivo in errore/partial/ledger non verificabile. Internet, Sync, conflitti, stale/unknown e Hub separati, senza inventare fonti o riattivare Hub; CP4 resta da approvare.

- [ ] T034 [US2] Estendere e svolgere test periodo/popover in apps/web/src/dashboard/Dashboard.test.tsx e test/e2e/dashboard.spec.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T028,T029,T030,T046. Checkpoint: CP2,CP5,CP6.
  - Risultato/accettazione: US2-S3–S14/S23–S60 e US4-S13/S14: periodo corrente iniziale, identificativo/bounds/etichette coerenti e selettore prima dei KPI; apertura e selezione temporanea non cambiano dati, Applica valido conferma, Annulla/Escape/outside scartano, errore mantiene aperto e ritento disponibile. Verificare reset di periodo e Barre/Torta alla riapertura US2-S14 senza nuova persistenza, mese vuoto con tre KPI zero/percentuale Non disponibile/messaggio grafico e navigazione disponibile. Tastiera, focus responsabile/ritorno al trigger da tastiera/target esterno, reflow mentre aperto, viewport stretto, zoom e clipping su componenti e CSS integrati. Accettazione richiede evidenze pertinenti T049/T050/T052/T054, non completamento di slice future.

- [ ] T035 [US2] Estendere e svolgere test chart in apps/web/src/dashboard/buildDashboardViewModel.test.ts e Dashboard.test.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T031,T032,T046. Checkpoint: CP2,CP3,CP5.
  - Risultato/accettazione: US2-S1/S2/S12/S14/S15 e US4-S8: dataset identici secondo FR-004, incluse spese `expected`; totali/percentuali/etichette preservati, residui/pareggi/zero, split/trasferimenti/valute/importi grandi; legenda/tabella equivalenti e separatori reali. Solo un dataset attendibile senza movimenti pertinenti inclusi è vuoto e sostituito dal messaggio approvato; dati non verificabili non diventano zero. Tipo grafico limitato alla sessione e reset alla riapertura. Resa accettabile solo con CSS pertinente e riscontri di accessibilità/shared/rollback della slice T049/T052/T054; nessuna dipendenza dalla futura shell.

- [ ] T036 [US2] Predisporre e svolgere test stati in apps/web/src/dashboard/Dashboard.test.tsx con riferimento a apps/web/src/settings/localHostSync.test.ts e packages/ui/src/OfflineBanner.test.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4. Dipendenze: T033,T046. Checkpoint: CP2,CP4,CP5.
  - Risultato/accettazione: US2-S11–S13/S16–S21: loading/errore/ledger vuoto distinti; mese verificato vuoto con tre KPI zero, percentuale Non disponibile e messaggio grafico, senza dati generati. Offline con ledger pronto mantiene consultazione; ritorno verificato online rimuove l'indicatore; indisponibilità Sync/Hub non lo sostituisce. Partial mostra solo dati verificabili, Non disponibile e avviso non bloccante, senza zero/valori precedenti e senza perdere azioni autorizzate sicure; online non sana errore locale. Unknown/stale/conflict e invalidazione verificati senza fonti simulate come reali, race o riattivazione Hub. Usare le evidenze pertinenti T049/T052/T054 prima di accettare la slice. Il reset US2-S14 è verificato esplicitamente da T034/T035.

- [ ] T037 [US2] Svolgere regressioni periodi estremi in packages/domain/src/value-objects/LocalDate.test.ts, apps/web/src/date/financialPeriodPresentation.test.ts e apps/web/src/dashboard/buildDashboardViewModel.test.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 4,6. Dipendenze: T026,T027,T034. Checkpoint: CP2,CP6.
  - Risultato/accettazione: Anni 0001–0099 e 9999-12, bisestili, bounds/shift e Intl verificati nei limiti esistenti; nessuna correzione arbitraria, sostituzione o ampliamento del dominio.

---

## Phase 5: User Story 3 - Passare rapidamente alle azioni principali da mobile (Priority: P1)

**Goal**: navigazione Home / Movimenti / + / Analisi / Menu, con + diretto fullscreen.
**Independent Test**: US3-S1–S3, cinque funzioni preservate attraverso Menu/sezioni,
#accounts?create diretto, nessuna perdita dati/contesto, destinazioni accessibili.
La pagina Menu non è già implementata: la sua integrazione tecnica resta CP1/CP7.

- [ ] T038 [US3] Censire callback e destinazioni in apps/web/src/App.tsx, packages/ui/src/AppShell.tsx, MobileBottomNavigation.tsx, SidebarNavigation.tsx e MobileNavigationSheet.tsx.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0–1. Dipendenze: T003. Checkpoint: CP1,CP7.
  - Risultato/accettazione: Legacy/target separati; #new-transaction e #accounts?create e cinque funzioni raggiungibili documentati, back/query/focus e desktop inclusi; Menu non attestato già esistente.

- [ ] T039 [US3] Sottoporre proposta di integrazione Menu e navigazione per apps/web/src/App.tsx e packages/ui/src/AppShell.tsx.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 1,5. Dipendenze: T038,T006. Checkpoint: CP1,CP7.
  - Risultato/accettazione: Mappa accessi Conti/Budget/Diario/Prestiti/Investimenti, #accounts?create diretto e + fullscreen; nessuna nuova route/gesto nascosto/sezione Azioni rapide inventata.
  - Blocco: intervento cross-surface e integrazione Menu non approvati. Evidenza: T038, consumer, regressioni e rollback T006. Richiesta: approvazione specifica della soluzione; se manca un contratto di accesso fermarsi, non scegliere automaticamente una route nuova.

- [ ] T040 [US3] Predisporre casi navigazione in test/e2e/app-shell.spec.ts e packages/ui/src/AppShell.test.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 5. Dipendenze: T039. Checkpoint: CP1,CP2,CP7.
  - Risultato/accettazione: US3-S1–S3 e FR-016: ordine voci, + diretto, Menu e ritorno, focus, query create, nessuna perdita di funzione.

- [ ] T041 [US3] Integrare la pagina Menu dedicata nel perimetro approvato di apps/web/src/App.tsx e navigazione di packages/ui/src.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 5. Dipendenze: T039,T040. Checkpoint: CP1,CP7.
  - Risultato/accettazione: Cinque sezioni/funzioni preservate; #accounts?create diretto; Budget #budgets, Diario #journal senza creazione automatica, Prestiti #loans e Investimenti #investments; nessuna route nuova dedotta.

- [ ] T042 [US3] Adeguare packages/ui/src/MobileBottomNavigation.tsx e AppShell.tsx al contratto approvato.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 5. Dipendenze: T041,T040. Checkpoint: CP1,CP7; CP5 per stili concreti.
  - Risultato/accettazione: Home/Movimenti/+/Analisi/Menu; + a Nuovo movimento fullscreen senza QuickActionSheet intermedio, long press o gesto nascosto; desktop e overview preservati.

- [ ] T043 [US3] Svolgere test della slice in test/e2e/app-shell.spec.ts e transactions.spec.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 5. Dipendenze: T041,T042. Checkpoint: CP1,CP2,CP7.
  - Risultato/accettazione: Nuovo movimento diretto, cinque accessi, back/hash/query/refresh, tastiera/AT, annuncio destinazione e regressioni desktop/mobile; nessun flusso condiviso perso. Verificare il nome `Home` visibile su desktop/mobile e la route/hash `overview` invariata secondo il requisito diretto FR-016; US4-S3/S13 restano riferimenti indiretti di contesto, non prova autonoma della nomenclatura. Accettare la shell dopo i riscontri pertinenti T049/T052/T054 e disponibilità degli stili effettivamente necessari; non basta l'approvazione di CP5 per considerarli realizzati.

---

## Phase 6: User Story 4 - Usare la Home in modo accessibile e responsivo (Priority: P2)

**Goal**: identità, accessibilità e capacità funzionale equivalenti nei contesti approvati.
**Independent Test**: US4-S1–S15, viewport/zoom/testo grande, tastiera e AT,
Light/Dark/System, contrasto, reduced motion, grafici e importi completi.
I contratti di accessibilità sono trasversali anche alle storie P1; la priorità P2
non consente di rinviarli dopo una dichiarazione di completamento delle altre slice.

- [ ] T044 [US4] Inventariare font e asset da apps/web/src/main.tsx e cache da apps/web/vite.config.ts rispetto a FR-014.
  - Categoria: **PRELIMINARY**. Fase tecnica: 0–1. Dipendenze: T002,T003. Checkpoint: CP5.
  - Risultato/accettazione: Logo/master C distinto da asset esistente, Inter UI/percentuali, JetBrains Mono importi, cifre tabulari, fallback/font-display/CLS/offline e lacune documentati.

- [ ] T045 [US4] Analizzare cascata temi, stati e focus in packages/ui/src/styles.css, apps/web/src/page.css e settings/preferences.ts.
  - Categoria: **PRELIMINARY**. Fase tecnica: 1–2. Dipendenze: T005,T044. Checkpoint: CP1,CP5.
  - Risultato/accettazione: Light/Dark/System e fallback/storage separati; bordi decorativi/funzionali, Financial/Feedback e focus Home classificati; nessuna modifica globale.

- [ ] T046 [US4] Applicare solo i mapping Home approvati in apps/web/src/page.css e nel perimetro CSS autorizzato.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 2. Dipendenze: T007,T008,T045. Checkpoint: CP1,CP2,CP5.
  - Risultato/accettazione: Rendere effettivamente disponibili gli stili Home approvati, con scope dimostrabile, ruoli tipografici sui font già presenti e controlli CSS/shared della slice T052 e rollback pertinente T054. Nessun :focus globale o migrazione non autorizzata; nexoraTokens/API/export/valori legacy preservati. CP5 approva mapping/valori ma non certifica la presenza del CSS. T046 non dipende da completamento di T014/T029/T032: realizza gli stili disponibili nel proprio perimetro; eventuali adattamenti dopo integrazione componenti sono serializzati nello stesso task con mandato specifico. La resa Home è accettata solo dopo entrambe le parti, senza dipendenze inverse.

- [ ] T047 [US4] Integrare soltanto asset/font approvati nella Home in apps/web/src/dashboard/Dashboard.tsx e relativo CSS autorizzato.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 2–3. Dipendenze: T009,T044,T046. Checkpoint: CP1 se shared,CP2,CP5.
  - Risultato/accettazione: Variante C soltanto con master/fonte verificati e integrazione approvata, Inter per UI/percentuali e JetBrains Mono per importi pertinenti; cifre tabulari, importi completi e Balanced adattivo. Documentare comportamento reale dei font e fallback, font-display e caricamento senza assegnare qui valori nuovi; nessuna terza famiglia. T050/T051 verificano rendering/CLS/cache della slice: presenza dei package o approvazione CP5 non attesta resa reale e non chiude R6.

- [ ] T048 [US4] Verificare temi e compatibilità tramite apps/web/src/settings/preferences.test.ts e packages/ui/src/tokens.test.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 2–4. Dipendenze: T046. Checkpoint: CP2,CP5.
  - Risultato/accettazione: Light/Dark/System equivalenti; preferenza esplicita prevale, system CSS-first, fallback Light; storage assente/invalido/non leggibile e segnale OS assente; nessuna nuova chiave, listener non automaticamente richiesto.

- [ ] T049 [US4] Svolgere verifica accessibile della UI realizzata con riferimento a test/e2e/dashboard.spec.ts e app-shell.spec.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3–4. Dipendenze: T046; componenti realizzati della slice in esame. Checkpoint: CP2,CP5; CP1 se shared, CP6 per periodo, CP7 per shell, CP3/CP4 per relative parti.
  - Risultato/accettazione: Produrre per ogni slice disponibile evidenze US4-S2–S8/S13/S14 su tastiera/AT reali, nomi/ruoli/stati, focus, contrasto Light/Dark/System, confini funzionali e reduced motion. Prerequisiti di ambito: KPI T014/T015; periodo T028–T030; chart T032; operativo T033; shell T041/T042; identità T047 solo quando verificata. Non dipendere dai test di accettazione T016/T034/T035/T036/T043: questi consumano le evidenze pertinenti di T049. Nessuna attesa obbligatoria della shell per la prova KPI e nessuna conformità dedotta dai token; consolidare gli ambiti completati in T053.

- [ ] T050 [US4] Svolgere verifiche rendering/reflow tramite test/e2e/dashboard.spec.ts sui componenti realizzati.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 3–4. Dipendenze: T046; componenti realizzati della slice in esame. Checkpoint: CP2,CP5; CP6 per periodo.
  - Risultato/accettazione: Produrre evidenze per slice, senza aspettare T016/T034: KPI/moduli dopo T014/T015, periodo dopo T028–T030, identità dopo T047 quando applicabile. US4-S1/S9–S15: 320/375/390/768/1024/1440, zoom 200%, testo grande, importi lunghi, sei moduli e popover senza overflow/clipping; Risparmi prominente e selettore prima dei KPI. Verificare Inter UI/percentuali, JetBrains Mono importi, cifre tabulari, font effettivi/fallback e font-display; osservare e riportare layout shift/CLS durante caricamento/sostituzione font in Light/Dark/System, senza inventare soglie non approvate. Riscontri per ambito alimentano T016/T034 e T053; nessuna chiusura automatica R6.

- [ ] T051 [US4] Verificare PWA/cache e offline con test/e2e/startup.spec.ts e riferimento a apps/web/vite.config.ts e main.tsx.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 2–4,6. Dipendenze: T046,T048; T047 per nuovi asset/font, T033 solo per stati operativi integrati. Checkpoint: CP2,CP5; CP4 per stati operativi.
  - Risultato/accettazione: Verifiche PWA/cache per slice CSS/asset senza attendere la nuova gestione operativa quando non pertinente; font effettivi/fallback, font-display e prima apertura offline nei limiti supportati, update prompt/cache precedente senza perdita dati, backend persistente invariato. Dopo T033 verificare anche stati operativi approvati; riportare font/cache osservati in collegamento ai riscontri CLS T050. Nessuna modifica a Sync/Hub/native né approvazione implicita di asset o valori; T053 consolida i risultati.

- [ ] T052 [US4] Verificare compatibilità shared tramite packages/ui/src/FinancialAmount.test.tsx, tokens.test.ts e test/e2e/c3-shell-audit.spec.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 2,3–5,6. Dipendenze: T046; ulteriori modifiche della sola slice esaminata. Checkpoint: CP1,CP2,CP5; CP7 solo per shell/navigazione.
  - Risultato/accettazione: Separare evidenze CSS/shared subito dopo T046; evidenze Home dopo i componenti pertinenti T014/T015, T028–T033; evidenze shell dopo T041/T042. Il ramo CSS non dipende da T042 o CP7. API/nexoraTokens/segni/formatter invariati e Movimenti/Analisi/Conti/Budget/Diario/Prestiti/Investimenti protetti per ogni modifica effettiva. Riscontri della slice alimentano T016/T034–T036/T043 senza attenderne l'accettazione; T053 consolida. Il task resta globalmente aperto fino alle verifiche pertinenti di tutte le slice autorizzate previste.

---

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: consolidare evidenze già prodotte per slice e verificare le regressioni
integrate. Non è il primo momento in cui eseguire i test. Nessun refactoring generico,
commit, push, deploy o chiusura automatica compreso in questa fase.

- [ ] T053 Consolidare regressioni integrate nei test/e2e/dashboard.spec.ts, app-shell.spec.ts e suite pertinenti elencate nel piano.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 6. Dipendenze: T016,T017,T034,T035,T036,T037,T043,T048,T049,T050,T051,T052. Checkpoint: produttore/consolidatore di evidenze per CP8, non richiede CP8 superato; CP1–CP7 applicabili già soddisfatti per le attività verificate.
  - Risultato/accettazione: Dopo mandato esecutivo specifico e prerequisiti tecnici, consolidare risultati SC-001–SC-007 e US1–US4, limiti e regressioni integrate. Nessun primo test rinviato qui, nessuna accettazione finale automatica: il dossier va a T055/T056. CP8 sarà revisionato soltanto dopo la produzione delle evidenze; nessun risultato ereditato dal documento.

- [ ] T054 Verificare il rollback delle slice applicative/asset riferite ad apps/web/src/dashboard/Dashboard.tsx, App.tsx e apps/web/vite.config.ts.
  - Categoria: **IMPLEMENTATION — NOT AUTHORIZED**. Fase tecnica: 2–6. Dipendenze: T006; modifiche effettive della slice, non i suoi test di accettazione. Checkpoint: CP1 se shared e altri CP pertinenti; produttore di evidenze per CP8, non richiede CP8 superato.
  - Risultato/accettazione: Dopo mandato specifico, verificare rollback per slice: CSS dopo T046, Home dopo i componenti pertinenti T014/T015 o T028–T033, asset dopo T047, shell dopo T041/T042. Verificare la compatibilità cache pertinente anche in T051, senza far attendere la shell ai riscontri CSS. I risultati della singola slice precedono la sua accettazione T016/T034–T036/T043; a fine percorso consolidare tutte le evidenze per T055/CP8. Nessun reset ledger/schema/storage key/dati, nessun CP8 preventivamente superato o chiusura automatica di riserve.

- [ ] T055 Esaminare evidenze delle slice rispetto a specs/001-bilriva-home-v2/spec.md, plan.md, checklist e Gate C.
  - Categoria: **PRELIMINARY**. Fase tecnica: 6, differito alla fase finale. Dipendenze: T053,T054. Checkpoint: CP2 e verifica del dossier destinato a CP8; non richiede CP8 superato.
  - Risultato/accettazione: Con futuro mandato di sola analisi, esaminare e consolidare documentariamente le evidenze già prodotte, copertura FR/scenari/chiarimenti e riserve residue; riportarle in chat. Non è candidato alla prima raccolta preliminare e non produce nuove prove runtime, modifiche o chiusure automatiche dei documenti protetti.

- [ ] T056 Sottoporre la valutazione finale basata su specs/001-bilriva-home-v2/spec.md e plan.md all'utente.
  - Categoria: **CONDITIONAL — BLOCKED**. Fase tecnica: 6. Dipendenze: T055. Checkpoint: decisione finale CP8 sulle evidenze T053–T055; nessun superamento preventivo richiesto per sottoporle a revisione.
  - Risultato/accettazione: Decisione esplicita distinta dalla raccolta prove; eventuali nuovi artefatti o aggiornamenti documentali richiedono autorizzazione propria.
  - Blocco: dossier T055 non pronto o decisione finale non ricevuta. Evidenza: T053/T054 prodotte con mandato e revisione T055. Richiesta: sottoporre il dossier con mandato di revisione, poi attendere decisione esplicita dell'utente su CP8; presentare prove non equivale ad approvarle. Nessuna autorizzazione implicita a chiudere riserve/checklist, rilasciare, fare commit o push.

---

## Tracciabilità FR → User Story → Scenario → Fase → Task → Verifica → Accettazione

I riferimenti USn-Sx provengono da spec.md, sezione FR-to-Scenario Traceability.
Le sintesi non sostituiscono i dettagli normativi: T004 deve collegare anche i 42
chiarimenti e segnalare gap. Nessun criterio incompleto viene inventato o chiuso.
Le fasi in tabella sono quelle tecniche del piano; T004/T010 valgono trasversalmente.

| FR     | US/scenari                                      | Fase tecnica | Task specifici                     | Verifica e criterio approvato                                                                                                                                                                                                            |
| ------ | ----------------------------------------------- | ------------ | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-001 | US1-S1/S4; US4-S12                              | 1,3,6        | T011–T016,T050                     | Entrate poi Uscite; affiancate se leggibili, reflow condizionale senza troncamenti/overflow e con ordine assistivo invariato                                                                                                             |
| FR-002 | US1-S2/S3                                       | 1,3,6        | T012–T014,T016,T050                | Risparmi autonomo, più grande e principale; importo completo e percentuale solo se definibile                                                                                                                                            |
| FR-003 | US1-S1                                          | 3,6          | T012,T014,T016                     | Nessun KPI patrimonio netto sopra Entrate/Uscite                                                                                                                                                                                         |
| FR-004 | US1-S1/S4                                       | 0,1,3,4,6    | T011,T013,T017,T019,T031,T035,T037 | Matrice stati: `expected` incluso in KPI/categorie Home e escluso dal Budget; `booked/reconciled` inclusi; `cancelled` escluso; regole di dominio, split/valute/precisione invariati                                                     |
| FR-005 | US2-S1/S2/S15; US4-S8                           | 1,4,6        | T019,T023,T031,T032,T035           | Stesso dataset Barre/Torta, spese pertinenti secondo FR-004, Top 3 decrescente + residuo Altre solo se presente; totale/importi/percentuali/etichette invariati                                                                          |
| FR-006 | US2-S3–S14/S23–S60; US4-S13/S14                 | 0,1,3,4,6    | T018,T021,T022,T025–T030,T032–T037 | Periodo corrente iniziale, identificativo/bounds/etichette coerenti, temporaneo/applicato, Applica/annulla e reset di sessione; mese vuoto con tre KPI zero, percentuale Non disponibile e messaggio grafico; tastiera/input dettagliati |
| FR-007 | US2-S1/S2/S15; US4-S8                           | 1,4,6        | T023,T032,T035,T049                | Titolo, periodo, descrizione, legenda permanente e tabella equivalente; separatori Torta e informazione non solo cromatica                                                                                                               |
| FR-008 | US3-S1/S3                                       | 0,1,5,6      | T038–T043                          | Ordine Home/Movimenti/+/Analisi/Menu e accesso reale a tutte le destinazioni                                                                                                                                                             |
| FR-009 | US3-S2                                          | 1,5,6        | T038–T043                          | Un comando + apre direttamente Nuovo movimento fullscreen senza menu intermedio                                                                                                                                                          |
| FR-010 | US4-S1/S11/S12/S14                              | 2,3,4,5,6    | T016,T025,T030,T034,T043,T050      | Nessun overflow a 320/768/1024/1440; controlli e contenuti prioritari raggiungibili, anche zoom/testo grande                                                                                                                             |
| FR-011 | US4-S3/S5/S6                                    | 1,2,3,4,6    | T045–T049,T051                     | Equivalenza Light/Dark/System, focus/stati/contrasto accessibili; fallback preferenze preservato                                                                                                                                         |
| FR-012 | US4-S4/S7                                       | 2,4,6        | T045,T046,T049                     | Reduced motion rispettato e nessuna animazione finanziaria decorativa obbligatoria                                                                                                                                                       |
| FR-013 | US2-S11–S14/S16–S21; US4-S4/S6                  | 0,1,4,6      | T020,T024,T027,T032–T036,T051      | Loading/errore/ledger vuoto/mese vuoto/offline/partial distinti; ritorno verificato online rimuove indicatore, valori non verificabili Non disponibile, niente zero/dato precedente sostitutivo; azioni sicure preservate                |
| FR-014 | US4-S5–S11                                      | 0,2,3,4,6    | T008,T009,T044–T051                | Master C verificato prima dell'uso; Inter/JetBrains pertinenti e cifre tabulari; prove reali fallback/font-display/CLS, temi/contrasto/zoom/viewport e PWA/cache; nessun asset o valore nuovo approvato                                  |
| FR-015 | US1-S4; US2-S7/S35                              | 0–6          | T003,T005–T007,T017,T037,T051–T055 | Dati, package, API, storage, backup, ledger, Hub e identificatori protetti; rollback senza reset                                                                                                                                         |
| FR-016 | FR-016 diretto; US4-S3/S13 (contesto indiretto) | 0,3,5,6      | T014,T016,T038–T043,T052           | Verifica diretta del nome visibile `Home` su desktop/mobile e route/hash `overview`/identificatori preservati; gli scenari citati sono contesto, non asserzioni dirette sulla nomenclatura                                               |
| FR-017 | US4-S12/S13/S15                                 | 1,3,4,6      | T012,T014–T016,T028,T029,T034,T050 | Selettore periodo prima dei KPI; Entrate/Uscite prima riga ordinaria, Risparmi autonomo e prominente seconda; sei moduli visibili/espansi, griglia desktop/colonna mobile, reflow e importi completi                                     |

### Chiarimenti → scenari → implementazione → verifica osservabile

Gli ordinali 01–42 identificano soltanto l'ordine delle domande nella sezione
Clarifications / Session 2026-10-23 di spec.md, non nuovi requisiti o task.
La tabella rafforza la tracciabilità documentale senza dichiarare eseguite le prove:
nessuno dei 42 chiarimenti è qui marcato come verificato a runtime. T004 mantiene
la responsabilità di rilevare eventuali gap residui, non sostituisce i collegamenti sotto.

| Ordinale / oggetto del chiarimento  | Scenari approvati                                             | Task implementativi | Verifica e risultato osservabile                                                                                                                             |
| ----------------------------------- | ------------------------------------------------------------- | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01 Proiezioni di dominio            | US1-S1/S4                                                     | T014,T027,T031      | T013/T017/T035: valori uguali alle regole esistenti, nessuna mutazione                                                                                       |
| 02 Stesse spese Barre/Torta         | US2-S1/S2                                                     | T031,T032           | T035: importi/dataset/totale equivalenti                                                                                                                     |
| 03 Periodi futuri o privi di dati   | US2-S11/S12/S30                                               | T027,T029,T032,T033 | T034/T036/T037: navigazione consentita, nessun dato inventato                                                                                                |
| 04 Preferenze nella sola sessione   | US2-S14                                                       | T027,T029,T032      | T034/T035: chiudere/riaprire ripristina default della spec senza nuova persistenza                                                                           |
| 05 Nomenclatura Home                | FR-016 (riferimento diretto); US4-S3/S13 (contesto indiretto) | T014,T042           | T016/T043: criterio diretto FR-016, `Home` visibile su desktop/mobile e route/hash `overview` conservato; scenari non usati come asserzioni dirette sul nome |
| 06 Top 3 + Altre                    | US2-S1/S2/S15                                                 | T031,T032           | T035: residuo esatto e Altre assente se non necessaria                                                                                                       |
| 07 Mese senza movimenti             | US2-S12/S13                                                   | T027,T032,T033      | T034/T035/T036: tre KPI zero, percentuale Non disponibile, messaggio al posto del grafico, azioni disponibili                                                |
| 08 Offline con dati locali          | US2-S16–S18                                                   | T033                | T036/T051: indicatore attendibile, consultazione disponibile, rimozione al ritorno online verificato                                                         |
| 09 Dati incompleti/non verificabili | US2-S19–S21                                                   | T033                | T036: soli valori verificabili e Non disponibile, avviso non bloccante, nessuna sostituzione                                                                 |
| 10 Financial Precision              | US2-S22; US4-S5/S11                                           | T014,T046,T047      | T049/T050: gerarchia leggibile, superfici sobrie, informazione non solo cromatica                                                                            |
| 11 Base cromatica documentale       | US4-S5                                                        | T046                | T049/T052: applicazione dei soli mapping approvati e consumer protetti                                                                                       |
| 12 Stati applicativi                | US4-S6                                                        | T033,T046           | T036/T049: ruoli e testo separati dalla semantica finanziaria                                                                                                |
| 13 Bordi e stati interattivi        | US4-S7                                                        | T046                | T049: confini funzionali distinguibili, focus e stati percepibili senza solo colore                                                                          |
| 14 Ruoli Chart ordinali             | US2-S1/S2/S15; US4-S8                                         | T032,T046           | T035/T049: ordine categorie, legenda/tabella e separatori; niente significato finanziario dedotto                                                            |
| 15 Famiglie tipografiche            | US4-S9                                                        | T046,T047           | T050: Inter UI/percentuali, JetBrains Mono importi pertinenti, cifre tabulari e formatter invariato                                                          |
| 16 Scala Balanced                   | US4-S10                                                       | T014,T046,T047      | T016/T050: gerarchia adattiva e importi completi nei contesti previsti                                                                                       |
| 17 Reflow Entrate/Uscite            | US1-S1; US4-S9–S12                                            | T014,T046           | T016/T050: ordine Entrate→Uscite, reflow condizionale senza taglio/overflow                                                                                  |
| 18 Balanced Layout                  | US4-S11                                                       | T014,T015,T046      | T016/T050: densità/reflow con valori approvati; nessun nuovo breakpoint dedotto                                                                              |
| 19 Selettore prima dei KPI          | US4-S13; FR-017                                               | T015,T028,T029      | T034/T050: precedenza visiva e assistiva del selettore                                                                                                       |
| 20 Home Bilanciata e moduli         | US4-S12/S15                                                   | T014,T015           | T016/T050: sei moduli presenti, visibili ed espansi, niente soli link                                                                                        |
| 21 Frecce e scelta diretta          | US2-S3/S4/S8                                                  | T027,T029           | T034: frecce esterne di un mese, scelta diretta senza selezione giorno                                                                                       |
| 22 Formato periodo finanziario      | US2-S9/S10                                                    | T027,T028           | T026/T034/T037: startDay 1 solo mese/anno, altrimenti anche intervallo completo coerente                                                                     |
| 23 Popover dedicato                 | US2-S4; US4-S13                                               | T029,T030           | T034/T049: ancoraggio riconoscibile, nessuna conversione automatica in dialog                                                                                |
| 24 Temporaneo e Applica/Annulla     | US2-S4/S7/S24/S25/S28/S29                                     | T029                | T034: solo Applica valido modifica il periodo applicato                                                                                                      |
| 25 Chiusura sicura e focus          | US2-S5–S8                                                     | T029,T030           | T034: Escape/outside annullano, focus tastiera al trigger, esterno al target, blur senza effetti                                                             |
| 26 Dodici mesi e anno               | US2-S23–S26                                                   | T029,T030           | T034: tutti i mesi disponibili, selezione temporanea senza giorno                                                                                            |
| 27 Campo numerico anno              | US2-S23/S25                                                   | T029                | T034: anno diretto, nessun cambiamento dei dati prima della conferma                                                                                         |
| 28 Validazione progressiva          | US2-S27/S31–S38                                               | T029                | T034/T037: vuoto/parziale correggibile, niente errore definitivo prematuro o normalizzazione                                                                 |
| 29 Tentativo Applica non valido     | US2-S27/S33–S38                                               | T029                | T034: Applica disponibile, messaggio associato, popover aperto, dati invariati, ritento possibile                                                            |
| 30 Focus sul controllo responsabile | US2-S27/S38/S39; US4-S14                                      | T029,T030           | T034/T049: focus al responsabile effettivo, non sempre all'anno                                                                                              |
| 31 Focus iniziale                   | US2-S40                                                       | T030                | T034: mese applicato focalizzato, anno raggiungibile, nessuna selezione automatica                                                                           |
| 32 Frecce versus Invio/Spazio       | US2-S41/S46                                                   | T030                | T034: frecce solo focus, attivazione solo scelta temporanea, Applica unico aggiornamento                                                                     |
| 33 Griglia adattiva                 | US2-S42/S56                                                   | T030,T046           | T034/T050: 4×3 o 3×4, tutti i mesi visibili, stati e focus preservati                                                                                        |
| 34 Movimento e bordi griglia        | US2-S43–S46                                                   | T030                | T034: righe/colonne reali, arresto ai bordi, nessun wrap                                                                                                     |
| 35 Singolo punto Tab                | US2-S47/S48                                                   | T030                | T034/T049: Tab/Shift+Tab escono, anno e comandi raggiungibili, nessun trap                                                                                   |
| 36 Rientro nella griglia            | US2-S49/S50                                                   | T030                | T034: ultimo focus nella stessa apertura, mese applicato alla riapertura                                                                                     |
| 37 Home/End                         | US2-S51–S53                                                   | T030                | T034: Gennaio/Dicembre dell'anno temporaneo, solo focus senza applicazione                                                                                   |
| 38 Dodici button nativi             | US2-S54–S56                                                   | T030                | T034/T049: semantica nativa, singolo Tab e distinzione focus/selezione                                                                                       |
| 39 Semantica selezione              | US2-S57/S58                                                   | T030                | T034/T049: stato separato dal focus, solo semantica approvata dopo verifica; nessun ARIA scelto automaticamente                                              |
| 40 Etichette mesi                   | US2-S59                                                       | T030,T046           | T034/T049/T050: nome accessibile completo/stabile italiano, abbreviazione visiva solo necessaria                                                             |
| 41 Ancoraggio/fallback              | US2-S60                                                       | T029,T046           | T034/T050: relazione col trigger, niente clipping/overflow, errori e comandi raggiungibili                                                                   |
| 42 Disposizione moduli              | US4-S12/S15                                                   | T015,T046           | T016/T050: griglia desktop e colonna mobile, moduli visibili/espansi                                                                                         |

Per T030 i risultati della tabella dettagliano i casi già inclusi nel contratto
US2-S23–S60, senza approvare attributi ARIA, soglie o nuovi comportamenti.
Ogni risultato necessita ancora della propria prova futura autorizzata; asset/font
e mapping tecnici pendenti non sono certificati dalla copertura documentale.

## Tracciabilità delle 14 decisioni e DS-TOK

| HOME-MAP-CAND                           | Collegamento ai task          | Limite preservato                                                                         |
| --------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------- |
| 001 Background/Surface/Text             | T005,T008,T045,T046,T049      | Scope Home, nessuna sostituzione root globale                                             |
| 002 HOME-002-A                          | T008,T045,T046,T049           | Una primaria contestuale per gruppo; stati distinti                                       |
| 003 Financial/Feedback                  | T005,T011,T014,T045,T046,T052 | Tone distinto da segno/dominio; API FinancialAmount invariata                             |
| 004 HOME-004-C                          | T012–T016,T050                | Risparmi prominente seconda riga ordinaria; niente isFeatured automatico                  |
| 005 Bordi                               | T005,T008,T045,T046,T049      | Decorativo distinto da funzionale; nessun alias automatico                                |
| 006 HOME-006-A                          | T005,T025,T030,T046,T049      | Focus Home circoscritto, nessuna regola globale automatica                                |
| 007 HOME-007                            | T019,T023,T031,T032,T035      | Mapping tecnico pendente, dataset esatto                                                  |
| 008 HOME-008-A                          | T021,T025,T029,T030,T034      | Popover ancorato; nessun dialog/scrim/trap automatico                                     |
| 009 Balanced                            | T009,T044,T047,T050           | Riferimento documentale, nessuna nuova scala concreta                                     |
| 010 Quantitativi OUT OF SCOPE cromatico | T011,T019,T031,T035           | Non rimuovere consumer o algoritmi quantitativi; nessun inline convertito automaticamente |
| 011 nexoraTokens RETAIN                 | T005,T007,T046,T052           | Nome/export/forma/tipi/valori legacy invariati                                            |
| 012 HOME-012-B                          | T038–T043                     | + diretto, Menu dedicato e cinque funzioni; scope shared da approvare                     |
| 013 HOME-013-A                          | T020,T024,T033,T036,T051      | Mapping pendente, Internet/ledger/sync/conflict/Hub separati                              |
| 014 Budget SPLIT                        | T011,T012,T015,T045,T046,T049 | Soglie/classificazioni/progressi/testo invariati, niente semantica feedback dedotta       |

DS-TOK-001–005: T005/T008/T045/T046 (ownership CSS, CSS-first, separazione, naming e layer).
DS-TOK-006–008: T005/T045/T048/T052 (temi e compatibilità).
DS-TOK-009–011: T005/T007/T008 (classificazione hardcoded, mapping e governance).
DS-TOK-012–015: T006/T008/T019/T020/T045/T049/T052/T054 (lifecycle, drift,
accessibilità e separazione semantiche). Nessuna deprecazione o nuovo catalogo
implicitamente previsto. Le 15 approvazioni restano concettuali.

## Dependencies & Execution Order

### Phase Dependencies

Setup e Foundational producono evidenze, non un permesso generale di iniziare.
T001 precede qualsiasi task autorizzato nella futura sessione; T002/T004 fissano fonti
e tracciabilità. Le dipendenze specifiche riportate sotto ogni task prevalgono su
letture automatiche del template che avvierebbero tutte le storie insieme.

- US1: T011/T012 + CP2/CP5, e CP1 ove shared, precedono la composizione KPI;
  T046 e i riscontri pertinenti T049/T050/T052/T054 precedono l'accettazione T016.
- US2: ramo periodo T018→T021→T022→T025; ramo chart T019→T023;
  ramo operativo T020→T024. Ogni ramo richiede il proprio mandato prima dello sviluppo.
- US3: T038→T039, con inventario/rollback, precede qualunque modifica shell/Menu.
- US4: T044/T045 e CP5/CP1 precedono CSS/asset concreti; i controlli su UI realizzata
  attendono soltanto le slice che devono effettivamente verificare.
- Finale: T053 consolida regressioni, T054 consolida i rollback già verificati per slice;
  T055 esamina il dossier e T056 richiede la decisione finale CP8. Nessuno di questi
  produttori richiede CP8 già superato; nessuna chiusura automatica di riserve/checklist.

### User Story Dependencies

T019 usa la verifica finanziaria T011: la parte chart dipende da quel contratto,
non dall'intero redesign US1. Il periodo selezionato T027 va integrato nei test KPI
quando pertinente; T014 non presume di aver realizzato il selettore.
US1 può essere verificata sul periodo disponibile senza approvare automaticamente
chart o segnali. Il completamento integrato richiede poi i relativi scenari.

T044 alimenta la proposta asset T009; raccogliere tale evidenza prima di richiedere
la decisione. Questa è una dipendenza di evidenza verso un blocco
documentale precedente, non un ciclo con l'implementazione US4.
T007 dipende da consumer/rollback, non da T046 o T042: non richiede il codice nuovo
per approvare il perimetro. Analogamente T023/T024 non dipendono da T031/T033.

T046 realizza gli stili; CP5 ne approva soltanto il mapping. Composizione Home e CSS
possono richiedere integrazione serializzata, ma non dipendono dai rispettivi test di
accettazione. T049/T050/T052/T054 producono evidenze per l'ambito già realizzato:
CSS dopo T046, KPI dopo T014/T015, periodo dopo T028–T030, grafici dopo T032,
operativo dopo T033, identità dopo T047 ove pertinente, shell dopo T041/T042.
T016/T034–T036/T043 consumano i soli riscontri pertinenti, non il completamento
globale di quei task. Nessun arco inverso dai produttori ai consumatori delle prove.
La compatibilità CSS e il rollback CSS non attendono T042/CP7; solo i riscontri shell
li richiedono. T053/T055 attendono invece il consolidamento dei risultati previsti.
Nessuna priorità story consente di consegnare controlli inaccessibili in attesa di US4.

| Ambito della slice | Prerequisito tecnico per produrre le prove                              | Evidenze prima dell'accettazione                                                              | Consumatore / consolidamento             |
| ------------------ | ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------- |
| CSS/shared         | CSS pertinente applicato in T046, con mapping CP5 e scope CP1 approvati | T048 per temi, T052[CSS] per consumer, T054[CSS] per rollback; T051[CSS] se cache interessata | Accettazione della slice CSS e poi T053  |
| KPI/moduli Home    | Componenti T014/T015 integrati con CSS T046                             | T049[KPI], T050[KPI], T052[Home-KPI], T054[Home-KPI]                                          | T016, poi T053                           |
| Periodo/popover    | T028–T030 integrati con CSS T046                                        | T049[periodo], T050[periodo], T052[Home-periodo], T054[Home-periodo]                          | T034, poi T053                           |
| Grafici            | T031/T032, CP3 approvato e CSS T046                                     | T049[chart], T052[Home-chart], T054[Home-chart], con dati esatti                              | T035, poi T053                           |
| Stati operativi    | T033, CP4 approvato e CSS T046                                          | T049[stati], T052[Home-stati], T054[Home-stati]; T051[stati] quando pertinente                | T036, poi T053                           |
| Navigazione/shell  | T041/T042 e stili pertinenti, CP1/CP7 approvati                         | T049[shell], T052[shell], T054[shell]                                                         | T043, poi T053                           |
| Asset/font         | T047 con asset/font approvati e CSS T046                                | T050[identità], T051[asset/cache], T052/T054 ove pertinenti                                   | Accettazione della slice identità e T053 |

Le annotazioni tra parentesi quadre nella tabella sono ambiti di evidenza, non nuovi
task o marcatori [P]. Il prerequisito è codice/stile applicato nella slice autorizzata,
non il completamento del task che richiede quelle stesse prove per essere accettato.
Ad esempio T046 può produrre CSS disponibile prima dell'accettazione della sua slice;
T052[CSS] lo verifica senza attendere T016/T042, e solo poi si accetta quella resa.
Ciò evita cicli fra implementazione, verifica e accettazione senza saltare test o gate.

### Within Each User Story

1. Mandato per raccolta evidenze → analisi esistente senza modifica applicativa.
2. Proposta → approvazione esplicita dei soli elementi ancora sospesi.
3. Mandato implementativo → predisposizione casi/test pertinenti → sviluppo circoscritto.
4. Verifiche della slice realizzata → regressioni su consumer effettivi.
5. Stop se prove negative, contratto da cambiare o approvazioni mancanti.
6. Consolidamento finale, senza rilascio o operazioni Git automatiche.

## Checkpoint CP1–CP7 e consolidamento CP8

Tutti i checkpoint sono **NOT PASSED BY TASK GENERATION**.
Un dossier pronto per revisione non equivale a decisione approvativa.

| CP  | Evidenze richieste / task produttori                                              | Superamento e decisione                                                                        | Task dipendenti / attività bloccate                                                                                           | Arresto                                                                                               |
| --- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| CP1 | Consumer/API/scope e rollback: T003,T005,T006; proposta T007/T039                 | Approvazione specifica utente del perimetro cross-surface                                      | T014/T022/T025/T027/T033/T047 se shared; T041,T042,T046,T052,T054                                                             | Consumer non censiti, modifica globale/contratto non approvata                                        |
| CP2 | FR/scenari/chiarimenti/input/output attesi: T004,T010,T011,T012,T018–T021         | Revisione documentale delle lacune prima della slice pertinente; criteri nuovi solo con utente | Tutti i task implementativi e accettazione delle slice                                                                        | Criteri essenziali ambigui o mancanti; non chiudere checklist 14/16                                   |
| CP3 | Dossier completo/residui/totali/casi attesi: T019,T023                            | Approvazione esplicita mapping HOME-007 sulle evidenze preliminari                             | T031,T032,T035; relative parti integrate T049/T053                                                                            | Evidenze insufficienti o mapping non approvato; niente UI anticipata                                  |
| CP4 | Fonti/lifecycle/unknown/partial/risultati attesi: T020,T024                       | Approvazione esplicita mapping HOME-013; Hub resta disabilitato                                | T033,T036 e soli riscontri operativi T049/T051/T053, non prove cache/font indipendenti                                        | Fonte non attendibile, segnali inventati o modifica protocollo/Hub                                    |
| CP5 | Ruoli/consumer/valori, asset/font: T005,T008,T009,T044,T045                       | Approvazione concreta separata ove necessaria; riferimento documentale non è CSS definitivo    | T014/T015/T025/T032/T033/T042 per resa concreta; T046–T051                                                                    | Valori/asset non approvati, scope globale o regressione nexoraTokens                                  |
| CP6 | Periodo/bounds/formatter/consumer e proposta popover: T018,T021,T022,T025         | Contratti verificati; decisione su elementi aperti; impatti shared anche CP1                   | T026–T030,T034,T037 e riscontri periodo T049/T050, non prove KPI/CSS indipendenti                                             | today simulato, formula UI nuova, formatter modificato implicitamente o comportamento FR-006 alterato |
| CP7 | Destinazioni reali/back/query/focus e rollback: T038,T039,T006                    | Approvazione specifica della soluzione navigazione/Menu                                        | T040–T043 e parti shell T052                                                                                                  | Route/gesto nascosto inventato, cinque funzioni perse, intervento shared non approvato                |
| CP8 | Evidenze prodotte e consolidate da T053/T054, esaminate documentariamente da T055 | Decisione finale esplicita richiesta da T056 dopo il dossier, senza autochiusura R1–R6         | Dichiarazione finale di completamento/rilascio; non blocca preventivamente T053/T054/T055 o la presentazione del dossier T056 | Prove mancanti/negative o limiti non accettati; nessun superamento automatico                         |

Un checkpoint tecnico superato non sostituisce il mandato a eseguire i task dipendenti.
Per CP1–CP7, gli inventari e le proposte producono evidenze per la successiva decisione,
non richiedono come prerequisito la medesima decisione che devono preparare.
CP8 è già definito nel piano e qui non viene aggiunto né modificato funzionalmente:
mandato + prerequisiti tecnici → prove T053/T054 → esame T055 → revisione/decisione T056.
Non usare il superamento CP8 come prerequisito dei suoi produttori di evidenza.
Non creare false dipendenze globali: ad esempio CP4 non blocca l'inventario font T044
o la raccolta callback T038. Nessun task runtime è sbloccato durante il Passo 273.

## Parallel Opportunities

Nessun [P] assegnato in questo documento. Dopo inventario e mandato, alcune raccolte
di evidenza potranno essere indipendenti; un eventuale scheduling dovrà confermare
file/output separati e assenza di contratti pendenti condivisi.
Nessun numero di agenti o lavoro parallelo è autorizzato da questo elenco.

### Parallel Example: User Story 1

T014/T015/T016 toccano Dashboard o le sue prove: serializzare la modifica e verificare
la slice prima di dichiararla completa. Nessun esempio eseguibile parallelo autorizzato.

### Parallel Example: User Story 2

Periodo/chart/segnali possono avere analisi distinte, ma T027/T031 condividono il
view model e T028–T033 Dashboard/App. Non implementarli in parallelo senza nuovi confini.

### Parallel Example: User Story 3

T041/T042 condividono integrazione shell/route: serializzare, poi T043.
La raccolta evidenze T038 non autorizza il nuovo Menu.

### Parallel Example: User Story 4

T046/T047 condividono CSS/consumer; le prove T049–T052 richiedono l'integrazione della
sola slice esaminata e ambienti coerenti, poi consolidano i risultati. Non attendono
necessariamente l'intera navigazione e non certificano temi da soli test token.

## Implementation Strategy

### MVP First (User Story 1 Only)

Candidato per una futura slice: KPI e sei moduli US1, con contratti finanziari e
design approvati, controlli accessibili e regressioni pertinenti. Non equivale al
completamento di Home V2 né consente di omettere periodo, grafici o navigazione.
Prima raccolta preliminare autorizzabile: T001–T006 e le analisi story pertinenti,
con perimetro/uscite espliciti e senza esecuzione automatica di altri task.

### Incremental Delivery

Se autorizzata: evidenze → decisioni necessarie → slice con proprie prove →
revisione → successiva slice autorizzata. Periodo, chart, operativo e navigazione
rimangono rami separati. T053 consolida le prove, non supplisce ai test delle slice.
Nessun deploy/demo, commit o push viene inferito dal template.

### Verifiche progressive e regressioni

- Preliminari: T001–T006,T010–T012,T018–T021,T038,T044,T045; analisi, nessun test eseguito.
- Unitari/proiezioni/formattazione: T013,T026,T035,T037,T048,T052.
- Integrazione e finanziari: T016,T017,T034–T036,T043,T053.
- Tastiera/AT/contrasto/focus: T030,T034,T043,T049; nessun WCAG PASS dedotto dai token.
- Responsive/zoom/importi/periodi estremi: T016,T034,T037,T050.
- PWA/cache/offline/Sync: T036,T048,T051; Hub non viene attivato per test.
- Compatibilità shared e rollback: T052,T054.
- Temi e reduced motion: T045,T048–T050.
- In fase autorizzata futura, gate lint/typecheck/build/test proporzionati al rischio
  e alle regole repository; qui non viene eseguito alcun comando di verifica runtime.
- Requisiti progettuali touch 44×44 ove applicabili distinti dal minimo WCAG AA;
  Focus Appearance 2.4.13 non va attribuito ad AA. Non cambiare palette per correggere
  contrasto senza decisione approvata.

## Lacune e attività ancora sospese

HOME-007 e HOME-013 restano **TECHNICAL MAPPING — PENDING VERIFICATION**.
Restano da approvare fonti/mapping e, ove necessari, valori, scope condiviso,
integrazione Menu, impatti formatter e asset definitivi. I dettagli non determinati
non sono riempiti con nuovi valori o route. Se impediscono una descrizione esecutiva
precisa, fermare la relativa attività alla proposta condizionata, richiedere decisione
e aggiornamento autorizzato dei task prima dell'esecuzione.

T010/T004 raccolgono i gap di accettazione e gli eventuali artefatti futuri necessari;
non autorizzano a creare research.md, data-model.md, quickstart.md, contracts,
nuove specifiche o registri. T055/T056 non autorizzano modifiche a spec, plan,
Constitution, checklist, Gate C, changelog o stato .codex.

## Notes e stato di consegna

56 task: **17 PRELIMINARY**, **9 CONDITIONAL — BLOCKED**,
**30 IMPLEMENTATION — NOT AUTHORIZED**.
US1: 7; US2: 20; US3: 6; US4: 9; Setup/Foundational/Polish: 14.
Copertura documentale: FR-001–017, US1–US4, fasi tecniche 0–6 e CP1–CP7
più consolidamento CP8. Nessuna casella marcata.

Passo 273: solo tasks.md creato. Passo 275: solo tasks.md modificato per 274-01–274-04.
Nessun task eseguito, nessun test/build/lint/validatore,
nessuno staging/commit/push/merge o modifica applicativa.
Checklist 14/16 e R1–R6 aperte, 14 decisioni concettuali e DS-TOK-001–015 preservati.
TASKS READY FOR RE-REVIEW non significa execution readiness. La tracciabilità dei 42
chiarimenti è documentata sopra; nessuna loro verifica runtime è dichiarata superata.
Arresto al Passo 275; non procedere al Passo 276 senza nuova autorizzazione esplicita.
