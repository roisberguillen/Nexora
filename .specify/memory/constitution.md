<!--
Sync Impact Report
- Version change: 0.2.0 template → 0.3.0
- Modified principles: replaced placeholder principles with Bilriva governance for financial
  integrity, architecture, visual identity, UX/accessibility, and quality.
- Added sections: Additional Constraints; Development Workflow; taxonomy; rebranding
  compatibility; Spec Kit governance.
- Removed sections: none; unresolved template placeholders were replaced.
- Follow-up TODOs: formalize palette tokens and HEX values, identify the logo vector master,
  recover Design System v1.0 if available, define Altro behavior, and verify external UI/UX
  tool sources and licenses.
-->

# Bilriva Constitution

Bilriva è la nuova identità del prodotto evoluto da NEXORA: un'applicazione personale di
finanza offline-first per registrare, comprendere e gestire entrate, uscite, risparmi, conti,
sottoconti, trasferimenti, budget, ricorrenze, prestiti e investimenti.

Questa Constitution governa il redesign Bilriva v2 e non autorizza implicitamente modifiche al
dominio finanziario, alla persistenza, ai backup o alla sincronizzazione.

## Core Principles

### I. Integrità contabile e conservazione dei dati

Le modifiche UI non devono alterare autonomamente saldi, movimenti, trasferimenti, categorie,
repository, schema, migrazioni, backup, restore o sincronizzazione. Gli importi devono usare
minor units intere o Decimal; il floating point non è consentito per importi o saldi.

Un trasferimento interno deve rimanere atomico e neutro nei report: non può aumentare entrate,
uscite, risparmio o patrimonio aggregato. Movimenti previsti e contabilizzati devono restare
distinti. Valute diverse non devono essere sommate senza conversione esplicita e regole di
arrotondamento documentate.

Lo storico deve essere conservato. Archiviazioni, merge, eliminazioni logiche e correzioni devono
essere reversibili o accompagnati da checkpoint, backup e rollback verificabili. Le migrazioni
devono preservare i dati esistenti e ogni modifica che attraversa dominio e persistenza richiede
specifica, analisi d'impatto e test di regressione.

### II. Separazione architetturale e compatibilità multipiattaforma

Bilriva deve preservare la separazione fra interfaccia, livello applicativo, dominio finanziario,
contratti repository e adapter di persistenza, rispettando la struttura reale del progetto senza
presumere l'esistenza di un package o modulo non verificato.

La logica finanziaria non deve essere spostata nei componenti visuali. La UI deve consumare
proiezioni e comandi applicativi; il dominio deve contenere entità, value object e invarianti;
gli adapter devono implementare i contratti repository senza introdurre regole divergenti.

La compatibilità deve essere mantenuta fra PWA, SQLite WASM/OPFS, IndexedDB, SQLite nativo
Tauri, desktop e Android. Il backend scelto per un ledger non deve essere sostituito
silenziosamente da un archivio alternativo in caso di errore.

### III. Identità visiva Bilriva e accessibilità

Bilriva v2 usa il logo variante C, “Più decisa”, come riferimento visivo approvato. Sono ammessi
il marchio principale, il simbolo isolato, le versioni orizzontale e compatta e le applicazioni
positive o negative documentate.

La palette cromatica Bilriva v2 approvata comprende blu petrolio, verde smeraldo e corallo.
L'approvazione della palette non autorizza a inventare codici HEX, ruoli semantici dettagliati,
font UI, master vettoriali o nuove varianti: tali elementi devono essere formalizzati in una
specifica tecnica di design.

Light, Dark e modalità automatica devono mantenere equivalenza funzionale, contrasto adeguato e
leggibilità. Il colore non può essere l'unico veicolo di informazione. Le animazioni devono
rispettare la preferenza di movimento ridotto.

### IV. UX Bilriva v2 e tutela del contesto finanziario

Home e Analisi sono schermate separate con ruoli complementari. La Home deve mostrare Entrate e
Uscite affiancate, Risparmi in una card più grande nella seconda riga, importo e percentuale del
risparmio quando definibile, grafici mensili selezionabili fra barre e torta e cambio mese. Non
deve mostrare una card patrimonio o saldo complessivo sopra i KPI principali.

Analisi deve offrire modalità a sezioni o pagina unica scorrevole, memorizzare la preferenza,
presentare Panoramica, Categorie, Andamento e Budget e supportare filtri indipendenti per periodo,
conto e sottoconto. I preset temporali includono mese corrente, 3, 6 e 12 mesi e, dove appropriato,
intervallo personalizzato Da/A. I periodi parziali e completi devono essere distinti.

La navigazione mobile primaria è `Home · Movimenti · + · Analisi · Menu`. Il pulsante centrale
`+` deve aprire direttamente Nuovo movimento, non un menu di azioni multiple.

Creazione e modifica di movimenti, conti, sottoconti e categorie devono usare editor fullscreen,
campi principali immediatamente visibili, dettagli secondari in “Altre opzioni”, Salva sempre
disponibile e conferma prima di abbandonare modifiche non salvate.

Movimenti deve supportare entrate, uscite, trasferimenti e rettifiche, con selezione dipendente
macro categoria/sottocategoria e conto/sottoconto solo quando pertinente. Split, tag e dettagli
devono rispettare i contratti del dominio.

Un conto N26 deve mostrare prima il totale e poi una sezione Spaces inizialmente chiusa,
espandibile con i singoli saldi. Il totale non deve contare due volte conto principale e Spaces.
Gli spostamenti fra conto e Space sono trasferimenti interni.

Le macrocategorie devono essere schede compatte con icona, nome e conteggio delle sottocategorie;
le sottocategorie devono essere inizialmente nascoste ed espandibili. Archiviazione, merge ed
eliminazione non devono compromettere lo storico.

### V. Processo verificabile e qualità non negoziabile

Ogni comportamento funzionale deve avere test pertinenti. Le modifiche devono essere verificate
con lint, typecheck, build e test proporzionati al rischio; i flussi essenziali richiedono test
end-to-end quando vengono modificati.

Una modifica è completa solo quando i criteri di accettazione sono dimostrati, l'accessibilità
base è verificata, i viewport da 320 px a desktop sono controllati, il funzionamento offline è
verificato e non rimangono regressioni P0 o P1 non accettate.

## Additional Constraints

### Offline-first, backup e Local Hub

- Consultazione e registrazione devono funzionare localmente senza rete, nei limiti dei backend
  supportati.
- I backup supportati sono esclusivamente il file cifrato `.nexora` e Google Drive.
- Il backup deve verificare manifest, checksum, cifratura, compatibilità schema, checkpoint e
  rollback.
- Local Hub è sincronizzazione locale e non è una destinazione di backup.
- Local Hub richiede pairing esplicito, autorizzazione, revoca, operation log, idempotenza e
  conflitti espliciti.
- Local Hub non deve essere riattivato o ampliato senza trust model approvato, revisione di
  sicurezza indipendente e test negativi e di recovery.

### Accessibilità e responsive

- Tutte le funzioni devono essere utilizzabili da tastiera con focus visibile.
- I target touch devono essere almeno 44×44 px ove applicabile.
- Errori e stati devono essere annunciabili e associati ai relativi campi.
- Loading, vuoto, errore, offline e conflitto devono essere espliciti.
- I grafici devono avere descrizione testuale e, quando utile, una tabella accessibile.
- Nessuna funzione deve dipendere soltanto da colore, hover o animazione.
- Light, Dark e automatico devono conservare la stessa capacità funzionale.

### Tassonomia di riferimento approvata

La tassonomia di riferimento approvata comprende 13 macrocategorie e 50 righe di classificazione
nel foglio principale del file fornito dall'utente. Le denominazioni, le relazioni e i dati
originali devono essere mantenuti senza modifiche automatiche.

I fogli `Fisse`, `Variabili`, `Ricorrenti` e `Imprevisti` sono viste sovrapposte e non devono
essere sommati né trasformati in categorie ulteriori. La gestione della macrocategoria `Altro`,
che nel foglio principale non ha una sottocategoria valorizzata, resta una decisione aperta.

Le classificazioni fissa, variabile, ricorrente e imprevista non devono essere convertite
automaticamente in regole di dominio senza una specifica dedicata.

### Rebranding e compatibilità tecnica

Bilriva può sostituire Nexora nell'identità visuale e nella terminologia UI, ma il rebranding non
deve rinominare automaticamente database, package name, storage key, identificatori, migrazioni,
formato `.nexora` o contratti repository.

Ogni rinomina tecnica richiede specifica, compatibilità backward, migrazione esplicita, rollback
e test sui dati esistenti.

### Strumenti UI/UX

Il processo prevede l'integrazione coordinata di UI UX Pro Max, Taste Skill, Awesome Claude Design
e Design Motion Principles. Questi strumenti non devono essere considerati installati o disponibili
finché non sono verificati per sorgente, licenza, versione, capacità e compatibilità con Codex.

Gli agenti e le skill Codex esistenti devono essere preservati. Nessuno strumento esterno può
prevalere sui principi di questa Constitution.

### Fonti e gerarchia delle decisioni

Le decisioni v2 esplicitamente approvate prevalgono sulle precedenti decisioni UX limitatamente
agli aspetti sostituiti. Le regole v1.1 non sostituite restano applicabili. Il Design System v1.0
non è disponibile in questa sessione e non viene ricostruito.

In caso di conflitto prevalgono, nell'ordine:

1. integrità dei dati e sicurezza;
2. questa Constitution;
3. requisiti funzionali approvati;
4. accessibilità e comportamento responsive;
5. Design System e dettagli visuali.

## Development Workflow

GitHub Spec Kit 1.2.2 è già installato nel repository e integrato con Codex. Dopo l'approvazione,
questa Constitution governa specifiche, chiarimenti, piani, task, implementazioni e revisioni.

Il flusso obbligatorio è:

`Constitution → specifica → chiarimenti → piano → task → implementazione → test → revisione`

Ogni specifica deve indicare requisiti, contratti interessati, file coinvolti, dipendenze, criteri
di accettazione, accessibilità, Light/Dark, responsive, offline, regressioni e rollback.

Prima di modificare il codice deve essere verificato l'inventario dei componenti e dei contratti
reali. Nessuna specifica deve presumere package, file, agenti o strumenti non presenti.

Ogni modifica funzionale deve aggiornare le evidenze pertinenti e, quando completa, la documentazione
di progetto e il changelog secondo le regole operative del repository.

## Governance

Questa Constitution prevale sulle pratiche incompatibili con i suoi principi. Ogni modifica deve
dimostrare conformità a integrità contabile, compatibilità dei dati, accessibilità, offline-first
e sicurezza quando pertinenti.

Gli emendamenti richiedono una revisione motivata che indichi principi modificati, impatto sulle
specifiche, migrazioni necessarie, test richiesti e piano di rollback. La versione segue il
versionamento semantico: MINOR per nuovi principi o ampliamenti sostanziali, PATCH per chiarimenti
non semantici, MAJOR per rimozioni o ridefinizioni incompatibili.

La conformità deve essere riesaminata durante specify, plan, tasks, implement e i gate finali.
Una decisione non documentata non può essere trattata come requisito approvato.

**Version**: 0.3.0 | **Ratified**: 2026-10-22 | **Last Amended**: 2026-10-22
