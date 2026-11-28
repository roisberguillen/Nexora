# UI/UX change review — Bilriva Home V2 finale

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-11-26
Schermata: Home V2 e prima slice D295/D302
Route: overview
Flusso principale: Home con ledger popolato, vuoto o non verificabile
Reviewer/fase: Codex — review tecnica e UI/UX finale
Modifiche: valutazione della Home, del ledger, degli adapter, del CSS e dei test nel working tree

## Baseline e limiti

Branch chore/bilriva-speckit; HEAD 3b50057bf9f074d2081071b0672336ed8fc0b964;
38 file modificati non staged, index vuoto, nessun file untracked o operazione Git incompleta
all'inizio. Diff: 1287 aggiunte e 204 rimozioni, più baseline binaria. Questa review non è
indipendente dall'autore del precedente intervento. Solo dati sintetici nei test.

Consultati Constitution, spec.md, plan.md, tasks.md, requirements checklist, Home Mapping e
Design Token Decision Register, Gate C documentale e review checkpoint Spec Kit. HOME-007
e HOME-013 restano TECHNICAL MAPPING — PENDING VERIFICATION. Gate C resta Closed with
Reservations come baseline documentale; CP1, CP2 e CP5 non sono dichiarati globalmente superati.

## Rilievi

**P1 — Seed dimostrativo con stato finanziario incerto.** Dashboard.tsx:272-292 abilita la
CTA demo in unknown; App.tsx:303-323 non richiede empty. Il seed in
packages/database/src/seed/demoLedgerSeed.ts:244-262,334-341,377-383 verifica conti,
categorie, movimenti e trasferimenti, non le altre collezioni D302. Una prova nella sessione
su InMemoryLedgerRepository sintetico ha creato un budget globale e poi eseguito seedDemoLedger:
esito created, un budget mantenuto e quattro conti demo creati. Non è stata riprodotta
end-to-end la transizione UI verso unknown con questo budget. Rischio: mescolamento di dati
demo e dati finanziari esistenti dopo un'azione esplicita. Condizione: proteggere il seed
con una prova adeguata e verificare concorrenza e percorsi di errore. Proprietario da assegnare.

**P2 — Recupero dopo mutazione fallita.** App.tsx:353-381 imposta unknown prima della
mutazione; se operation rifiuta, il finally decrementa il contatore ma la propagazione
dell'errore salta il reload successivo. La Home può rimanere non verificabile fino a una
nuova lettura. Analisi statica; caso UI non riprodotto end-to-end.

**P1 di completezza Home V2.** La navigazione mobile esistente usa Panoramica, Movimenti,
Conti, Analisi e Profilo e il + apre QuickActionSheet (MobileBottomNavigation.tsx:9,
AppShell.tsx:144-154). FR-009, FR-016 e Constitution IV richiedono Home, Movimenti, +,
Analisi, Menu, ingresso diretto e nome Home. Il selettore periodo e il grafico Barre/Torta
Top 3 + Altre FR-005 non sono realizzati. Non sono regressioni attribuite alla slice:
D302 conserva i grafici legacy e i mapping HOME-007/HOME-013 restano sospesi. La Home V2
completa non può essere accettata come implementata.

## D302 e contratti

IndexedDB usa una transazione readonly sulle sette raccolte; SQLite usa una sola
istruzione EXISTS sulle sette tabelle. L'assenza richiede false esplicito; errori propagati,
risposta non valida o capacità assente non diventano empty. Il cestino può produrre presenza
conservativa. La prova vale al punto di lettura: non rende atomici tutti gli aggregati e non
aggiorna automaticamente altre schede. Il test tra schede dimostra la rilettura dopo reload.
Tauri è coperto da mock del ponte, non da processo nativo.

Q02: expected, booked e reconciled inclusi nelle proiezioni pertinenti; cancelled escluso;
Budget filtra booked/reconciled. Risparmi da cashFlow.net; Money, minor units, formatter e
trasferimenti preservati nel diff esaminato. D295 pone disponibilità in Conti e separa i
moduli; D309 usa i valori autorizzati per Dark/System scuro. Nessuna conformità completa
a tutte le superfici è attestata.

## Evidenze

- Suite standard pnpm run test:e2e --workers=2 --update-snapshots=none sulla versione attuale:
  445 PASS, 245 SKIP, 0 FAIL, 17.1 minuti. La build include il typecheck web.
- Sei SKIP riguardano onboarding Google Drive privo di Client ID sintetico configurato;
  gli altri 239 derivano dalle condizioni viewport/progetto. Il comportamento Drive omesso
  non è attestato.
- Vitest mirato App, modelli, Home, IndexedDB, SQLite e ponte Tauri: 161 PASS in 7 file,
  69.30 secondi.
- Axe Home nei test vuoto/popolato e Light/Dark/System: PASS nel perimetro automatico;
  non dimostra completa conformità WCAG o screen reader.
- Browser: 320, 375, 390, 768, 1024 e 1440 su Home popolata Light. Gerarchia e reflow
  osservati; Dark/System verificati automaticamente, non ispezionati visivamente qui.
- SHA-256 baseline dashboard: E114C996B359AF4AFDC0A441ECA0FDCC4E0140BFA52C6C9EB476C9931E2AD374.
- git diff --check: exit 0 con avvisi Git LF/CRLF.
- Narrator: MANUAL REVIEW REQUIRED; annunci effettivi non acquisibili in questa sessione.
  Tauri nativo: NOT RUN; isolamento dell'app-data reale non dimostrato.

## Undici aree del manifest

| Area | ID | Esito | Evidenza e condizione |
|---|---|---|---|
| Universale | U-01 | FAIL | P1 seed e requisiti Home V2 non realizzati. |
| Mobile | M-01 | FAIL | 320/375/390 Light osservati; navigazione approvata e + diretto assenti. |
| Desktop | D-01 | PASS limitato | 1024/1440 Light osservati; FR-016 usa ancora Panoramica. |
| Tablet | T-01 | PASS limitato | 768 Light osservato; orientamenti fisici non verificati. |
| Visuale | V-01 | PASS limitato | Baseline stabile; Dark/System automatici, non review manuale completa. |
| Ricerca | R-01 | PASS limitato | Regressioni ricerca E2E; non review globale del prodotto. |
| Form | F-01 | NOT RUN | Selettore periodo Home non implementato. |
| Feedback | FB-01 | FAIL | Rischio P1 seed e permanenza unknown dopo errore. |
| Accessibilità | A-01 | MANUAL REVIEW REQUIRED | Axe e focus automatici; Narrator reale non verificato. |
| Finanza | FN-01 | FAIL | Q02 e test positivi; rischio mescolamento demo e dati esistenti. |
| Performance | P-01 | PASS limitato | 100000 record sintetici OPFS e IndexedDB; nessuna prova dispositivi reali. |

## Decisione

P0 aperti: Nessuno rilevato nel perimetro esaminato
P1/P2 aperti: rischio P1 seed e incompletezza Home; P2 recupero unknown; proprietari da assegnare.
Esito: BLOCKED — HOME V2 NON ACCETTABILE

Il validatore scripts/validate-ui-ux-review.mjs ammette solo PASS/N/A e PASS/PASS_CON_P1:
non rappresenta fedelmente FAIL, MANUAL REVIEW REQUIRED o BLOCKED. Nessun valore positivo
è stato inventato per soddisfarlo. La review non certifica la Home V2 completa né chiude
Gate C o CP1/CP2/CP5. Nessuna modifica al codice, staging, commit o push nella review.

## Aggiornamento del 26 novembre 2026 — completamento funzionale

Le evidenze storiche precedenti restano valide per la versione allora esaminata. La Home ora include selettore del periodo, grafico Barre/Torta con tabella accessibile e Top 3 + Altre, navigazione mobile Home/Movimenti/+/Analisi/Menu e apertura diretta del nuovo movimento; le altre azioni restano nel Menu. Q02 e D302 sono conservati nel perimetro verificato.

Il seed viene rifiutato se i dati finanziari o le altre raccolte controllate sono presenti o non verificabili. IndexedDB controlla e scrive in un'unica transazione sulle raccolte; SQLite usa una transazione di scrittura, rifiutando gli adapter privi di garanzie atomiche. Verificati casi sintetici di raccolte occupate, rollback, chiamate concorrenti e scrittura successiva alla verifica preliminare. La mutazione fallita tenta una nuova lettura e propaga l'errore; in caso di lettura non riuscita resta unknown.

Evidenze: suite Playwright completa 451 PASS, 245 SKIP, 0 FAIL; Vitest completo 771 PASS, 4 SKIP, con successivi test mirati database 123 PASS e Home 12 PASS; typecheck e build PASS; axe e controlli responsive automatizzati nei sei viewport previsti. git diff --check PASS con avvisi LF/CRLF. Lint globale FAIL per 272 errori nei file .agents/skills preesistenti; lint circoscritto ai sorgenti modificati PASS. La baseline desktop Home esaminata è stata aggiornata dal SHA-256 E114C996B359AF4AFDC0A441ECA0FDCC4E0140BFA52C6C9EB476C9931E2AD374 a 40110BB1E4530C60010922592DC5995137DA7807B241CF1349337F1969C5DCDE.

Limiti: Narrator e Tauri nativo non verificati in questa sessione; HOME-007 e HOME-013 mantengono le riserve tecniche previste. Su SQLite/OPFS il ripristino ricrea categorie di sistema, perciò la protezione conservativa può lasciare disabilitata la demo dopo il ripristino. La suite E2E non attesta gli scenari saltati, tra cui il consenso Drive senza configurazione sintetica. Nessuna accettazione formale è implicita e CP1, CP2, CP5 e Gate C non sono dichiarati superati.

## Verifica conclusiva di consegna — 26 novembre 2026

Questa verifica è stata eseguita dallo stesso agente che ha realizzato la slice e non è
quindi indipendente. Il browser web è stato controllato con il solo dataset dimostrativo
locale già disponibile; nessun dato finanziario reale è stato usato.

- **Browser, Home popolata — PASS limitato:** la route `overview` carica la Home con dati
  sintetici; il periodo è stato portato da novembre/ottobre a luglio 2026 e i valori osservati
  sono Entrate `2.400,00 €`, Uscite `896,40 €`, Risparmi `1.503,60 €` e tasso `62,7%`.
- **Periodo e grafici — PASS limitato:** il selettore aggiorna il periodo e i KPI; il controllo
  Barre/Torta commuta realmente il rendering. In entrambe le modalità resta disponibile la
  tabella accessibile con totale `896,40 €` e categorie Top 3 (Casa 87%, Spesa quotidiana
  9,4%, Tempo libero 3,6%), senza introdurre nuove categorie cromatiche.
- **Moduli Home — PASS limitato:** sono esposti Budget, Prossime uscite, Debiti,
  Investimenti, Movimenti recenti e Conti; la tabella mostra anche il trasferimento interno
  separato dalle entrate/uscite e il movimento annullato escluso dai KPI.
- **Ledger vuoto/unknown — PASS limitato:** lo stato vuoto è coperto dalle evidenze browser
  e E2E già registrate; il percorso `unknown` resta conservativo dopo errore di lettura. Non è
  stata forzata una nuova mutazione distruttiva durante questa review.
- **Navigazione, temi e responsive — PASS limitato:** la suite automatizzata copre Home,
  Movimenti, `+`, Analisi, Menu, Light/Dark/System e i viewport previsti. In questa sessione
  è stata osservata manualmente la superficie desktop Light; Dark/System, mobile e focus
  restano supportati dalle prove automatizzate, non da una nuova ispezione visiva completa.

### Sicurezza e persistenza

Le evidenze di test già registrate confermano il seed transazionale su IndexedDB e SQLite:
controllo delle raccolte pertinenti e scrittura nello stesso perimetro atomico, rifiuto degli
adapter senza garanzia, rollback, concorrenza e protezione contro ledger occupato o non
verificabile. La mutazione fallita rilegge il ledger quando possibile e propaga l'errore;
se anche la rilettura fallisce, lo stato resta `unknown` in modo conservativo. D302 e Q02
non risultano alterati.

### Verifiche manuali residue e governance

- **Narrator — MANUAL REVIEW REQUIRED:** gli annunci effettivi non sono verificabili in
  questa sessione. Procedura utente: avviare Narrator, passare con `Tab`/`Shift+Tab` su titolo,
  link, KPI, selettore, pulsanti Barre/Torta, tabella Movimenti e grafico; verificare che nome,
  ruolo, valore e stato siano annunciati senza duplicazioni.
- **Tauri nativo — NOT RUN:** non è stata dimostrata un'app-data temporanea isolata; l'app
  desktop non è stata avviata per evitare qualsiasi accesso a dati dell'utente.
- **HOME-007/HOME-013:** restano `TECHNICAL MAPPING — PENDING VERIFICATION`.
  Non sono state chiuse riserve, CP1/CP2/CP5 o Home Gate C.

### Decisione proposta

`ACCEPT WITH RESERVATIONS` per la consegna web della slice implementata, non come
accettazione formale: non emergono nuovi difetti P0/P1 nel perimetro verificato e le suite
automatizzate restano verdi, ma rimangono obbligatorie la review reale con Narrator, una
prova Tauri con isolamento dimostrabile e il completamento dei mapping tecnici HOME-007 e
HOME-013. Il lint globale continua a essere limitato da errori preesistenti sotto
`.agents/skills`; il lint circoscritto ai sorgenti modificati, typecheck, build, Vitest,
Playwright, axe e responsive automatizzati sono quelli già riportati sopra.

## Aggiornamento isolamento Tauri — 27 novembre 2026

La verifica nativa è stata eseguita dallo stesso agente e resta quindi non indipendente.
Il profilo temporaneo ha usato un identificatore `com.rgpictures.nexora.test.<uuid>` e il
database relativo `sqlite:nexora.db` sotto `%APPDATA%\\com.rgpictures.nexora.test.<uuid>\\`.
Il database personale di produzione non è stato aperto né modificato; il processo isolato ha
monitorato dimensione e timestamp del percorso produttivo durante l’esecuzione.

- Avvio Tauri reale: PASS limitato; ledger vuoto, D302, seed demo e Home caricati.
- Movimento sintetico: PASS limitato; inserimento di `1,23 €`, aggiornamento dei KPI e del saldo.
- Periodo e grafici: PASS limitato; cambio periodo, Barre/Torta e tabella accessibile osservati.
- Riavvio: PASS limitato; movimento e KPI sono stati ricaricati dal database temporaneo.
- Protezione identità: PASS; identificatore di produzione e configurazioni non valide sono rifiutati
  prima dell’apertura SQLite, senza fallback silenziosi.
- Test: isolamento Node 3/3, Rust 6/6, typecheck, ESLint, Prettier, `cargo fmt --check` e
  `git diff --check` PASS. I percorsi SQLite di errore non sono stati iniettati nel processo nativo.

Le riserve restano: Windows Narrator `MANUAL REVIEW REQUIRED`, HOME-007/HOME-013
`TECHNICAL MAPPING — PENDING VERIFICATION`, CP1/CP2/CP5, Gate C, R1–R6 e scenari E2E
non eseguiti. Questa evidenza non modifica retroattivamente l’accettazione della Home web.

## Consolidamento Financial Precision — 27 novembre 2026

- Il mapping FR-014 è circoscritto a `#overview` e al fondo del contenitore principale quando ospita la Home. La palette root, la shell e i componenti condivisi conservano i valori esistenti.
- Evidenza della slice: Chromium a 320, 375, 390, 768, 1024 e 1440 px in Light, Dark, System chiaro e System scuro. Verificati quattro gruppi di spesa, axe, tastiera, zoom 200%, reflow di importi lunghi e riapertura PWA offline su OPFS e IndexedDB. Smoke di perimetro su otto schermate. Typecheck web, build e 35 test Vitest superati.
- Consolidamento: due test Chromium superati a 1440 px, per colori, stati e quattro serie in Barre/Torta e per il confronto con la baseline Windows. SHA-256 baseline Windows: 890184E9E0141A50CE0380135C6D9BF4110D77BB403E52335EA7BA2711DEA4CD.
- La baseline Linux resta da acquisire su Linux. Il master della variante C resta da identificare. Il marchio condiviso resta fuori da questa accettazione.


## Consolidamento Financial Precision globale — 27 novembre 2026

- Palette CSS condivisa applicata a shell, navigazione, componenti e superfici web campionate. System segue il tema di sistema. Compatibilità di nexoraTokens, route e identificatori tecnici conservata.
- Evidenze dell’estensione: smoke su 20 route e sei viewport, axe sulle nove superfici principali campionate, focus e tastiera, zoom 200%, flussi Conti e Prestiti–Investimenti–Home–Analisi, riapertura offline OPFS e IndexedDB e 54 test Vitest superati. Il flusso a 768 px è passato nella ripetizione isolata dopo il timeout in parallelo.
- Conferma del consolidamento: build e typecheck web superati. Tre test Chromium a 1440 px superati per le baseline Windows di Home e Conti e i colori, gli stati dei controlli e le quattro serie in Barre/Torta.
- L’accettazione resta circoscritta a Home V2 web con le riserve registrate. Le baseline Linux richiedono acquisizione su Linux. Master della variante C, verifiche native residue e prova Narrator restano aperti.

## Stato corrente per validatore

Acceptance scope: Home V2 web
Decisione corrente: ACCEPT WITH RESERVATIONS
P0 correnti: Nessuno
P1 correnti: Nessuno
Difetti storici: i rilievi storici sono risolti o sostituiti dalle riserve correnti documentate.
Prove mancanti: Narrator reale, percorsi SQLite di errore nativi, mapping tecnici HOME-007 e HOME-013, baseline visuale Linux e master variante C
Scope paths: apps/web/index.html, apps/web/vite.config.ts, apps/web/public/brand, apps/web/src-tauri/icons, apps/web/src-tauri/tauri.conf.json, apps/web/src, apps/web/src-tauri/src, packages/database/src, packages/database-tauri/src, packages/domain/src/repositories, packages/ui/src, test/e2e, docs/ux/bilriva-v2, specs/001-bilriva-home-v2, scripts/validate-ui-ux-review, scripts/tauri-isolation, scripts/run-tauri-isolated, .codex/state, .codex/reviews/ui-ux, CHANGELOG.md

Riserve aperte:
- Narrator reale non verificato.
- Baseline visuale Linux da acquisire sul sistema pertinente.
- I percorsi SQLite di errore non sono stati iniettati nativamente; la prova di isolamento e il riavvio del profilo temporaneo sono PASS limitato.
- HOME-007 e HOME-013 restano `TECHNICAL MAPPING — PENDING VERIFICATION`.
- CP1, CP2, CP5 e R1–R6 restano aperti; Home Gate C resta `Closed — Documentation Baseline Approved (with Reservations)`.
- Gli scenari E2E saltati e il lint globale preesistente restano esplicitamente non risolti.

| Area | ID | Esito corrente | Evidenza corrente |
|---|---|---|---|
| Universale | U-01 | PASS_LIMITATO | Home web, seed e isolamento Tauri verificati nel perimetro autorizzato. |
| Mobile | M-01 | PASS_LIMITATO | Navigazione e responsive coperti dai test automatizzati. |
| Desktop | D-01 | PASS_LIMITATO | Home desktop verificata con smoke browser, avvio Tauri isolato e riavvio persistente. |
| Tablet | T-01 | PASS_LIMITATO | Viewport tablet coperto dai controlli automatizzati. |
| Visuale | V-01 | PASS_LIMITATO | Light e System scuro osservati, quattro combinazioni tema testate e baseline Windows verificata. Baseline Linux aperta. |
| Ricerca | R-01 | PASS_LIMITATO | Regressioni di shell e ricerca coperte dagli E2E. |
| Form | F-01 | PASS_LIMITATO | Selettore periodo e grafico commutabile verificati. |
| Feedback | FB-01 | PASS_LIMITATO | Seed fallito e recovery `unknown` coperti dai test. |
| Accessibilità | A-01 | MANUAL_REVIEW_REQUIRED | Axe e focus automatici; Narrator reale ancora mancante. |
| Finanza | FN-01 | PASS_LIMITATO | D302, Q02 e protezione seed verificati con dati sintetici. |
| Performance | P-01 | PASS_LIMITATO | Prove sintetiche esistenti; dispositivi reali non attestati. |

## Marchio Bilriva derivato dalla tavola

La sola fonte disponibile è la tavola PNG fornita dall'utente. La variante C
«Più decisa» è stata adottata per sidebar, favicon, manifest, avvio e icone
Tauri. Gli asset sono derived from provided brand board e pending official
vector master verification. Un master vettoriale indipendente non è disponibile.
Il rendering a piccole dimensioni dipende dalla risoluzione della tavola.
Le riserve e i checkpoint precedenti restano aperti.

Verifica successiva: PWA offline OPFS e IndexedDB, 2 test Chromium superati. Avvio e packaging Tauri nativi e resa delle icone nei launcher rimangono da verificare.

## Verifica asset Bilriva — 27 novembre 2026

La tavola PNG originale è accessibile e resta l'unica fonte; variante C adottata.
Gli asset rimangono derived from provided brand board — pending official vector
master verification. Corretti gli angoli del contenitore delle icone e il fondo
della versione compatta. Superati build e typecheck web, 12 test componenti,
quattro combinazioni Chromium Light/Dark/System con axe, e due test PWA offline
OPFS/IndexedDB. Installazione PWA effettiva e Windows Narrator restano NOT RUN.
La conferma del branding nativo e del packaging dipende dalla prova isolata.

La prova Tauri isolata ha usato un identificatore temporaneo distinto dalla
produzione, ma il runner è terminato con
TAURI_ISOLATION_FAILURE=test_database_not_observed. Avvio nativo, branding
della finestra, persistenza SQLite e packaging restano non attestati.

Ripetizione successiva: Tauri isolato ha compilato e osservato il database
temporaneo. Dopo un iniziale stato di recupero, Riprova ha aperto la Home;
seed sintetico e rilettura dopo reload sono riusciti. Finestra e nome
accessibile risultavano BILRIVA. Runner: TAURI_ISOLATION_RESULT=verified.
Il server sulla porta 5173 era già attivo. Packaging, icona effettiva di
finestra/eseguibile e installazione PWA restano NOT RUN. Workbox esclude
la vecchia icon.svg e una cache nuova contiene le icone Bilriva.
