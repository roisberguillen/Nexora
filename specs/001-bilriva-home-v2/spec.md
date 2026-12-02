# Feature Specification: Bilriva Home v2

**Feature Branch**: `chore/bilriva-speckit`

**Created**: 2026-10-23

**Status**: Closed — Documentation Baseline Approved (with Reservations)

> **Gate C — Documentation Only**: questa chiusura riguarda esclusivamente la baseline
> documentale della Home Bilriva v2. I 42 chiarimenti e i requisiti FR-001–FR-017 sono
> consolidati e la matrice requisiti/scenari è presente. La checklist resta a 14/16 con
> due riserve esplicite. Non sono state eseguite validazioni runtime e questo stato non
> autorizza planning, prototipi, implementazione o rilascio. Qualsiasi Gate successivo
> richiede un'approvazione separata.

### Gate C — Riserve della baseline documentale

- **R1 — Checklist 14/16**: restano aperti i criteri relativi a requisiti completamente
  testabili/non ambigui e criteri di accettazione completi per tutti i requisiti funzionali.
- **R2 — Accessibilità**: non sono stati eseguiti test reali con browser, screen reader,
  tastiera sul componente, zoom 200%, testo grande o viewport responsive; `aria-pressed` e
  alternative ARIA concrete restano da verificare, così come l'eventuale fallback ARIA Grid.
- **R3 — Responsive**: breakpoint, misure, colonne dei moduli secondari, reflow, collision
  detection, posizionamento del popover, importi lunghi, clipping e target di tocco restano
  verifiche tecniche future.
- **R4 — Dominio finanziario**: periodi estremi, anni 0001–0099, `9999-12`, coerenza di
  `LocalDate`, `shiftMonth`, bounds e `Intl`, oltre alle regressioni finanziarie, non sono
  stati validati in questa chiusura.
- **R5 — Stati operativi**: segnale offline, disponibilità attendibile del ledger locale,
  rilevazione dei dati parziali e distinzione tra Internet, Local Hub e sincronizzazione
  restano dipendenze tecniche; non sono dichiarati implementati.
- **R6 — Identità e rendering**: master vettoriale del logo, rendering Light/Dark, contrasto
  sui componenti reali, fallback e caricamento offline dei font, CLS, caching PWA e
  accessibilità dei grafici restano da verificare.

**Input**: User description: "Crea una bozza di specifica funzionale e UX della nuova Home Bilriva v2 tramite Spec Kit, mantenendo invariati dati, formule finanziarie, offline-first e vincoli visivi approvati."

## Clarifications

### Session 2026-10-23

- Q: Confermi che tutti i KPI e i grafici della Home debbano riutilizzare esclusivamente le proiezioni e le regole finanziarie già presenti nel dominio, senza introdurre aggregazioni o formule specifiche della UI? → A: Sì, usare esclusivamente le proiezioni e le regole esistenti del dominio per KPI e grafici.
- Q: Quali dati devono rappresentare lo stesso grafico commutabile tra Barre e Torta? → A: Entrambe le modalità mostrano la composizione delle spese per categoria nel periodo selezionato.
- Q: Come deve comportarsi la navigazione quando l’utente raggiunge un periodo futuro o privo di dati? → A: Consentire la navigazione e mostrare uno stato vuoto o non disponibile, senza valori finanziari inventati.
- Q: La preferenza Barre/Torta e il periodo selezionato devono essere ricordati anche dopo la chiusura e riapertura dell’app? → A: No, restano nella sessione corrente e tornano ai valori predefiniti alla riapertura.
- Q: Quale nomenclatura deve essere mostrata all’utente nella Home, mantenendo invariati route e identificatori tecnici? → A: Usare Home su desktop e mobile, mantenendo internamente route e identificatori esistenti come overview.
- Q: Come devono essere rappresentate le categorie di spesa nei grafici Barre e Torta? → A: Mostrare le 3 categorie con spesa maggiore in ordine decrescente e una voce Altre per tutte le restanti categorie, quando presenti, usando lo stesso dataset e mantenendo invariato il totale delle spese.
- Q: Come deve comportarsi la Home quando il periodo selezionato non contiene movimenti rilevanti inclusi secondo FR-004? → A: Solo un dataset attendibile senza movimenti pertinenti inclusi dalla matrice FR-004 è un mese vuoto: mostrare Entrate, Uscite e Risparmi a 0,00 €, indicare la percentuale come Non disponibile, sostituire il grafico con lo stato contestuale “Nessun movimento in questo mese” e mantenere navigazione e azioni autorizzate senza generare dati. I movimenti `expected` pertinenti sono inclusi e non rendono vuoto un periodo; dati assenti o non verificabili non equivalgono a zero.
- Q: Come deve comunicare la Home uno stato offline verificato quando sono disponibili dati locali? → A: Mostrare l’indicatore discreto “Offline · Dati locali” senza bloccare la consultazione, mantenere KPI e grafici sui dati locali, distinguere Internet da Local Hub e sincronizzazione e rimuovere l’indicatore al ritorno verificato online.
- Q: Come deve comportarsi la Home quando alcuni dati necessari risultano incompleti o non verificabili? → A: Mostrare soltanto i valori verificabili, indicare KPI, percentuali e grafici non attendibili come Non disponibile, mostrare un avviso contestuale non bloccante e non ricostruire o sostituire automaticamente i dati mancanti.
- Q: Quale direzione visiva deve governare la progettazione documentale della Home Bilriva v2? → A: A — Financial Precision, con identità sobria, precisa e affidabile, gerarchia basata su tipografia, allineamento e spaziatura, uso controllato delle famiglie cromatiche approvate e coerenza tra Light e Dark.
- Q: Quale base cromatica Light/Dark deve essere registrata per la progettazione documentale Financial Precision? → A: Approvare Background, Surface, Text primary, Text secondary, Primary petrolio, Income / savings, Expense / coral funzionale e Focus con i valori HEX indicati nella sezione Palette cromatica approvata; mantenere aperti warning, error, bordi, stati interattivi, colori dei grafici, `Altre`, font e master vettoriale del logo.
- Q: Quali colori e superfici devono essere registrati per gli stati applicativi della Home Bilriva v2? → A: Approvare Error, Warning, Success, Info e Offline con i valori Light/Dark e le superfici dedicate indicati nella sezione Palette cromatica approvata, mantenendo separati gli stati applicativi dai significati finanziari e lasciando aperti bordi, stati interattivi, colori dei grafici, pattern percettivi, componenti reali, font, logo e dipendenze tecniche offline e dati parziali.
- Q: Quali bordi e stati interattivi devono essere registrati per la progettazione documentale Financial Precision? → A: Approvare Border subtle, Border strong, Hover surface, Pressed surface, Selected surface, Disabled text e Disabled surface con i valori Light/Dark indicati nella sezione Palette cromatica approvata, mantenere invariato Focus e lasciare aperte le verifiche sui componenti reali, i grafici, la tipografia, il logo e le dipendenze tecniche offline e dati parziali.
- Q: Quali colori e condizioni devono essere approvati per i grafici Top 3 + Altre? → A: Approvare Chart 1 `#123B46`/`#8CB8BE`, Chart 2 `#0F6B55`/`#6FD0A9`, Chart 3 `#A94438`/`#F09A8D` e Chart Other/Altre `#5A6B70`/`#C9D5D6` come ruoli associati all'ordine decrescente delle categorie, con lo stesso dataset in Barre e Torta, legenda permanente, tabella accessibile e separatori visibili; mantenere aperte la validazione percettiva reale e l'eventuale uso di pattern o texture.
- Q: Quale strategia tipografica deve governare la progettazione documentale Financial Precision della Home Bilriva v2? → A: Strategia B — Inter Variable per titoli, navigazione, pulsanti, testi, etichette, messaggi e percentuali; JetBrains Mono Variable esclusivamente per importi finanziari e colonne numeriche che richiedono allineamento; cifre tabulari per le percentuali; nessuna terza famiglia approvata. La formattazione del dominio, l'accessibilità, Light/Dark, responsive e offline-first restano invariati; scala, pesi, rendering, fallback, CLS e caching restano da validare.
- Q: Quale scala tipografica deve essere il riferimento documentale per Financial Precision? → A: B — Balanced: microtesto 12/16, 12/16, 13/18; etichetta 13/18, 13/18, 14/20; corpo 16/24 a tutte le dimensioni; testo enfatizzato 18/26 a tutte le dimensioni; titolo sezione 20/26, 22/28, 24/30; titolo pagina 28/34, 32/38, 40/44; KPI finanziario 28/34, 32/38, 40/44; percentuale finanziaria 14/20, 15/22, 16/24, nell'ordine mobile/tablet/desktop, con i pesi documentati. I valori sono un riferimento documentale e restano subordinati alla validazione reale dei componenti.
- Q: Come devono adattarsi Entrate e Uscite quando lo spazio non consente di mostrare integralmente importi e informazioni accessibili? → A: Affiancate nella prima riga quando lo spazio è sufficiente; disposte verticalmente nell'ordine Entrate, Uscite soltanto quando necessario per garantire visualizzazione completa, accessibilità e assenza di overflow, anche a 320 px, con testo grande e zoom 200%. La strategia tecnica e le soglie restano da validare.
- Q: Quale direzione di layout e scala delle spaziature deve essere il riferimento documentale per Bilriva v2? → A: B — Balanced Layout, con Entrate e Uscite come primi due KPI, affiancamento quando lo spazio effettivo è sufficiente, reflow verticale condizionale nell'ordine Entrate, Uscite, Risparmi prominente e gutter, gap e padding negli intervalli documentati. I valori restano riferimenti documentali, non token CSS o breakpoint approvati, e la validazione reale rimane aperta.
- Q: Dove deve essere collocato il selettore del periodo mensile nella Home Bilriva v2? → A: Nell'intestazione della Home, prima del blocco KPI Entrate, Uscite e Risparmi, come riferimento documentale. Il controllo deve aggiornare coerentemente i dati dipendenti dal periodo, restare accessibile e adattarsi a mobile, tablet e desktop; tipo di controllo, formato esatto, posizione puntuale nell'intestazione, rendering e implementazione tecnica restano da definire.
- Q: Quale composizione informativa deve adottare la Home Bilriva v2, mantenendo tutte le funzionalità esistenti? → A: B — Home Bilanciata, con KPI Entrate/Uscite e Risparmi, selettore del periodo e grafico Barre/Torta come sezioni primarie; Budget, Prossime uscite, Debiti, Investimenti, Movimenti recenti e Conti devono restare presenti e visibili come sezioni secondarie. Nessuna funzionalità è eliminata, nessun pannello espandibile è approvato e posizione esatta, compattezza e regole responsive dei moduli restano da definire.
- Q: Quale modalità di navigazione deve offrire il selettore mensile della Home Bilriva v2? → A: C — Frecce per il mese precedente e successivo più selezione diretta di mese e anno, collocato nell'intestazione Home prima dei KPI come riferimento documentale. Restano aperti formato del periodo, tipo di controllo diretto, comportamento di menu e focus, posizionamento puntuale, verifiche responsive e accessibilità; non è autorizzato alcun codice.
- Q: Quale formato deve mostrare la Home per il periodo finanziario? → A: A — Per il mese finanziario che inizia il giorno 1, mostrare come etichetta primaria soltanto mese e anno. Per un mese finanziario che inizia in un giorno diverso da 1, mostrare mese e anno come etichetta primaria e, come informazione secondaria, l'intervallo finanziario effettivo completo di data iniziale e finale. L'intervallo MUST provenire dalla semantica e dalla logica del dominio esistente, senza nuove formule UI; entrambe le etichette MUST restare coerenti con lo stesso periodo finanziario e accessibili. Restano aperti abbreviazioni, tipografia, controllo diretto, menu/focus, posizione puntuale, dimensioni e verifiche responsive.
- Q: Quale componente deve offrire la selezione diretta di mese e anno nella Home Bilriva v2? → A: B — Un popover dedicato nell'intestazione Home, mantenendo le frecce per il mese precedente e successivo. Il popover consente di raggiungere mese e anno distanti senza selezionare un giorno e senza sostituire automaticamente il controllo con un input nativo o un dialog. Restano aperti apertura e chiusura, Escape, clic esterno, gestione e ripristino del focus, selezione dell'anno, disposizione interna, dimensioni, ancoraggio, comportamento su viewport stretti, fallback tecnico e verifiche responsive/accessibilità; il comportamento di applicazione è stato chiarito nel chiarimento successivo e non è autorizzato alcun codice.
- Q: Quale comportamento deve avere la selezione temporanea nel popover mese/anno? → A: B — Mese e anno vengono scelti temporaneamente; `Applica` rende attivo il periodo selezionato e aggiorna i contenuti dipendenti, mentre `Annulla` scarta la selezione e conserva il periodo precedente. Le frecce precedente/successivo restano immediate e spostano il periodo di un mese senza richiedere `Applica`. La chiusura sicura e la gestione generale del focus sono state chiarite nel chiarimento successivo; non è autorizzato alcun codice.
- Q: Come deve chiudersi in sicurezza il popover mese/anno? → A: A — `Escape` e clic/tocco esterno chiudono annullando la selezione temporanea; `Applica` conferma e chiude; `Annulla` scarta e chiude. Il focus iniziale entra nel controllo e, dopo una chiusura da tastiera, torna al trigger; dopo clic/tocco esterno segue la destinazione effettivamente scelta. La sola perdita del focus non applica, annulla o chiude automaticamente. Restano aperti l'elemento interno preciso del focus, l'implementazione tecnica del focus management, l'apertura, la struttura HTML/ARIA, il layout, le dimensioni e il posizionamento puntuale entro l'ancoraggio adattivo e il fallback responsive successivamente chiariti; non è autorizzato alcun codice.
- Q: Quale struttura interna deve offrire il popover per scegliere mese e anno? → A: C — L'anno deve essere selezionabile direttamente e il popover deve mostrare tutti i dodici mesi dell'anno selezionato in una griglia visibile. Mese e anno restano una selezione temporanea fino ad `Applica`; `Annulla` conserva il periodo attivo precedente. Non è richiesta la selezione di un giorno. Restano aperti modalità tecnica del campo anno, numero di colonne, focus preciso, HTML/ARIA, layout, dimensioni, posizionamento puntuale, responsive e validazione reale; il nome accessibile completo e stabile e l'adattamento visivo delle etichette sono stati chiariti successivamente; non è autorizzato alcun codice.
- Q: Quale controllo deve offrire il popover per la selezione diretta dell'anno? → A: B — Un campo numerico per l'anno, insieme alla griglia visibile dei dodici mesi. La digitazione modifica soltanto l'anno della selezione temporanea e non cambia il periodo attivo prima di `Applica`; il valore deve essere validato secondo i periodi supportati dalle regole del dominio esistente. Non sono approvati range, correzioni o comportamenti arbitrari; restano aperti la validazione dettagliata, il comportamento del valore parziale o non valido, il feedback accessibile, il focus, la struttura HTML/ARIA, il layout e le verifiche responsive; non è autorizzato alcun codice.
- Q: Come deve essere validato progressivamente il campo numerico dell'anno nel popover? → A: La digitazione può lasciare temporaneamente il campo vuoto o incompleto senza errore definitivo prematuro e senza modificare il periodo attivo. Prima di `Applica`, la coppia mese/anno MUST essere verificata con i contratti effettivi del dominio; un periodo non valido o non supportato non può essere applicato e MUST produrre un messaggio contestuale, comprensibile e accessibile. Non sono autorizzate correzioni automatiche, completamenti, arrotondamenti o normalizzazioni. Restano aperti tipo HTML, dettagli del feedback, focus, comportamento mobile, anni estremi e verifiche reali; non è autorizzato alcun codice.
- Q: Cosa deve accadere quando l'utente attiva `Applica` con una selezione mese/anno non valida o non supportata? → A: `Applica` resta disponibile per tentare la conferma e valida completamente la coppia secondo i contratti effettivi del dominio. Se il valore è vuoto, incompleto, non valido o non supportato, il popover resta aperto, mostra un messaggio contestuale accessibile e conserva periodo attivo, KPI, grafico e altri contenuti; l'utente può correggere e ritentare senza riaprire il popover. Un valore valido e supportato attiva il periodo e chiude il popover. Non sono autorizzate correzioni automatiche. Restano aperti il testo definitivo del messaggio, il focus dopo l'errore, il tipo HTML, l'input mobile, il comportamento di Invio, i limiti estremi, ARIA e le verifiche reali; non è autorizzato alcun codice.
- Q: Come deve comportarsi il focus dopo un tentativo non valido di `Applica`? → A: Dopo un valore non valido o non supportato, il focus deve spostarsi sul primo controllo effettivamente responsabile dell'errore, normalmente il campo numerico dell'anno quando l'errore riguarda l'anno. Il messaggio contestuale deve essere semanticamente associato al controllo e annunciabile con tecnologie assistive; il popover resta aperto, la selezione temporanea, il periodo attivo e i dati finanziari restano invariati e la correzione e il nuovo tentativo sono possibili senza riaprire il popover. Se l'errore riguarda un altro controllo, il focus non deve essere spostato indiscriminatamente sull'anno. Restano aperti il focus iniziale all'apertura, l'implementazione tecnica del focus management, la struttura HTML/ARIA, i testi definitivi, il comportamento di Invio, l'input mobile, la griglia, il layout, gli estremi del dominio e le verifiche reali; non è autorizzato alcun codice.
- Q: Dove deve portare il focus iniziale all'apertura del popover mese/anno? → A: Il focus deve entrare nella griglia dei dodici mesi e raggiungere il mese corrispondente al periodo attivo in quel momento; il campo numerico dell'anno deve restare raggiungibile tramite tastiera e tocco. L'apertura non modifica periodo attivo, KPI, grafici o altri dati, non confonde focus e selezione del mese e non richiede automaticamente la digitazione dell'anno. Restano aperti struttura HTML/ARIA, tabulazione e frecce da tastiera, movimento del focus tra anno e mesi, eventuale selezione automatica al cambio focus, tipo HTML, Invio, griglia, layout, responsive, fallback, CSS, animazioni, breakpoint e validazione degli anni estremi; non è autorizzato alcun codice.
- Q: Come devono comportarsi le frecce della tastiera e i tasti Invio o Spazio nella griglia dei dodici mesi? → A: Le frecce spostano soltanto il focus; Invio o Spazio sul mese focalizzato lo selezionano come mese temporaneo. Né il focus né la selezione temporanea modificano il periodo attivo, KPI o grafici; soltanto `Applica` valido conferma il periodo dal popover. Focus, selezione temporanea e periodo attivo restano distinti. Restano aperti HTML/ARIA, mappatura esatta delle frecce, comportamento ai bordi, Home/End, tabulazione, colonne, movimento tra anno e mesi, Invio fuori dalla griglia, layout, responsive, CSS, animazioni, breakpoint e verifiche reali; non è autorizzato alcun codice.
- Q: Quale disposizione deve usare la griglia dei dodici mesi quando cambia lo spazio disponibile? → A: Usare quattro colonne e tre righe quando lo spazio consente leggibilità e accessibilità; passare a tre colonne e quattro righe quando quattro colonne comprimerebbero eccessivamente i contenuti. Tutti i dodici mesi restano sempre visibili, senza overflow orizzontale, e il reflow non modifica focus logico, selezione temporanea, periodo attivo o dati. Restano aperti breakpoint, misure, etichette, mappatura delle frecce, HTML/ARIA e verifiche reali; non è autorizzato alcun codice.
- Q: Come devono muoversi le frecce della tastiera nella griglia dei mesi e cosa deve accadere ai bordi? → A: La freccia destra o sinistra sposta il focus soltanto sulla cella adiacente della stessa riga, se presente; alla prima o ultima colonna il focus resta fermo. La freccia su o giù sposta il focus soltanto sulla cella corrispondente della riga adiacente, se presente; alla prima o ultima riga il focus resta fermo. Non è consentito alcun avvolgimento né passaggio automatico a una riga diversa tramite destra o sinistra. Invio o Spazio selezionano il mese temporaneo e soltanto `Applica` valido aggiorna il periodo attivo. La mappatura segue la disposizione effettivamente visualizzata a quattro o tre colonne; restano aperti HTML/ARIA, Tab e Home/End, senza codice autorizzato.
- Q: Quanti punti di ingresso deve avere la griglia dei dodici mesi nella sequenza di tabulazione? → A: La griglia deve avere un solo punto Tab: un solo mese è raggiungibile dalla sequenza di tabulazione in un dato momento; Tab esce verso il controllo successivo e Shift+Tab torna al controllo precedente senza attraversare tutti i mesi. Le frecce muovono soltanto il focus interno, mentre Invio o Spazio selezionano temporaneamente e soltanto `Applica` valido aggiorna il periodo attivo. Restano aperti il mese di rientro nella griglia, HTML/ARIA, Home/End e le verifiche reali; non è autorizzato alcun codice.
- Q: Dove deve tornare il focus quando l'utente rientra nella griglia durante la stessa apertura del popover? → A: A — Il focus torna all'ultimo mese focalizzato durante quella stessa apertura, senza modificare la selezione temporanea, il periodo attivo, KPI o grafici. Alla chiusura e a una nuova apertura, il focus riparte dal mese del periodo attivo in quel momento; non esiste persistenza tra aperture. Restano aperti HTML/ARIA, Home/End, algoritmo tecnico e verifiche reali; non è autorizzato alcun codice.
- Q: Come devono comportarsi i tasti Home ed End nella griglia dei dodici mesi? → A: A — Home sposta soltanto il focus su Gennaio ed End soltanto su Dicembre dell'anno temporaneamente visualizzato, sia nella disposizione 4×3 sia nella 3×4. Non modificano selezione temporanea, anno o periodo attivo e non attivano `Applica` né chiudono il popover. Restano aperti HTML/ARIA, algoritmo tecnico e verifiche reali; non è autorizzato alcun codice.
- Q: Quale pattern progettuale deve guidare la griglia dei dodici mesi? → A: A — Dodici pulsanti HTML nativi con un solo punto Tab e gestione interna del focus, mantenendo distinti focus, selezione temporanea e periodo attivo. Lo stato selezionato deve essere comunicato con semantica accessibile appropriata, senza assumere automaticamente `aria-selected` su button; ARIA Grid resta un'alternativa subordinata a verifiche reali. La scelta non autorizza codice, prototipi o nuove dipendenze.
- Q: Come deve essere comunicato accessibilmente il mese temporaneamente selezionato nei pulsanti della griglia? → A: A — Ogni pulsante mantiene un nome accessibile stabile per il mese e comunica la selezione temporanea tramite una semantica accessibile appropriata al ruolo nativo del pulsante; `aria-pressed` è un candidato da valutare nella verifica tecnica, ma nessun attributo ARIA concreto è ancora approvato. Focus, selezione temporanea e periodo attivo restano distinti; `aria-selected`, `aria-current`, `aria-checked`, ruoli alternativi e messaggi live non devono essere scelti automaticamente. Non sono autorizzati codice, prototipi o nuove dipendenze.
- Q: Come devono adattarsi visivamente le etichette dei dodici mesi preservando l'accessibilità? → A: C — Mostrare preferibilmente il nome visivo completo quando lo spazio lo consente e usare abbreviazioni visive comprensibili soltanto quando necessarie per leggibilità e reflow; il nome accessibile resta sempre completo e stabile in italiano. Tutti i dodici mesi restano visibili, senza troncamenti ambigui, clipping o sovrapposizioni. Abbreviazioni letterali, soglie e misure restano da definire tecnicamente; non sono autorizzati codice o nuovi token.
- Q: Come deve adattarsi il popover mese/anno quando lo spazio disponibile è insufficiente? → A: B — Usare un ancoraggio adattivo riconoscibile rispetto al selettore, con fallback responsive su viewport strette, senza overflow orizzontale o clipping e preservando raggiungibilità, focus, errori e comandi. Lato, dimensioni, soglie, collision detection e tecnologia di posizionamento restano dettagli tecnici da definire; non è approvato automaticamente un fallback full-screen, full-width, dialog o focus trap.
- Q: Come devono essere disposti i sei moduli secondari nella Home Bilanciata? → A: B — Usare una griglia responsive su desktop e una colonna verticale ordinata su mobile, mantenendo Budget, Prossime uscite, Debiti, Investimenti, Movimenti recenti e Conti presenti, visibili ed espansi nel flusso della Home. Numero di colonne, breakpoint, ordine puntuale, altezze, densità e spaziature restano da definire senza eliminare funzionalità o sostituire moduli con soli collegamenti.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Comprendere la situazione del mese (Priority: P1)

Come persona che gestisce le proprie finanze, voglio capire rapidamente entrate, uscite e
risparmio del periodo corrente dalla Home, così da sapere come sta procedendo il mese senza
interpretare dati ambigui.

**Why this priority**: È il valore principale della Home e deve rendere leggibile il contesto
finanziario prima dei dettagli secondari.

**Independent Test**: Con un ledger sintetico contenente entrate, uscite e trasferimenti, aprire
la Home e verificare ordine, importi, segni, periodo e percentuale del risparmio senza modificare
alcun dato persistito.

**Acceptance Scenarios**:

1. **Given** un periodo con entrate e uscite rilevanti, incluse quelle `expected`, **When** l'utente apre la Home,
   **Then** Entrate e Uscite sono presentate nella prima riga secondo lo spazio disponibile:
   affiancate quando i valori sono integralmente leggibili e disposte verticalmente nell'ordine
   Entrate, Uscite quando l'affiancamento comprometterebbe leggibilità o accessibilità, senza
   alterare gli importi del periodo selezionato.
2. **Given** un periodo con entrate, **When** l'utente visualizza il riepilogo del risparmio,
   **Then** la Home mostra importo e percentuale del risparmio con una spiegazione comprensibile.
3. **Given** un periodo senza entrate sufficienti per calcolare una percentuale,
   **When** l'utente apre la Home, **Then** la percentuale è indicata come non disponibile e non
   viene sostituita da un valore inventato.
4. **Given** trasferimenti interni o movimenti annullati, **When** il riepilogo viene mostrato,
   **Then** non sono riclassificati come entrate o uscite.

---

### User Story 2 - Esplorare l'andamento mensile (Priority: P1)

Come persona che confronta i propri mesi, voglio cambiare periodo e scegliere una visualizzazione
a barre o a torta, così da leggere l'andamento con il livello di dettaglio più adatto.

**Why this priority**: Il confronto temporale è necessario per trasformare il riepilogo in una
decisione utile senza introdurre nuove formule finanziarie.

**Independent Test**: Con dati sintetici distribuiti su almeno due periodi, cambiare periodo,
alternare barre e torta e verificare che valori, etichette, descrizioni accessibili e periodo
visualizzato restino coerenti.

**Acceptance Scenarios**:

1. **Given** dati disponibili per il periodo selezionato, **When** l'utente apre la sezione
   dell'andamento mensile, **Then** il grafico mostra le 3 categorie con spesa maggiore in ordine
   decrescente, la voce `Altre` se esistono ulteriori categorie, il periodo corrente e i relativi
   valori con un titolo e una descrizione testuale.
2. **Given** il grafico mensile visibile, **When** l'utente seleziona Barre o Torta,
   **Then** lo stesso dataset composto dalle prime 3 categorie e da `Altre`, quando presente, viene
   rappresentato nel tipo scelto senza cambiare importi, percentuali o totale delle spese.
3. **Given** più periodi disponibili, **When** l'utente attiva il comando per il mese precedente
   o successivo, **Then** il periodo cambia esattamente di un mese, il periodo attivo resta
   riconoscibile e i KPI e i grafici della Home si aggiornano coerentemente.
4. **Given** un periodo distante disponibile, **When** l'utente attiva la selezione diretta nella
   Home, **Then** un popover dedicato consente di scegliere direttamente anche un anno distante e
   mostra tutti i dodici mesi dell'anno selezionato senza richiedere la selezione di un giorno; il periodo selezionato resta
   riconoscibile e la modifica temporanea non aggiorna KPI, grafico o altri contenuti dipendenti.
   Quando l'utente attiva `Applica`, il periodo diventa attivo e i contenuti dipendenti si aggiornano;
   quando attiva `Annulla`, la selezione temporanea viene scartata e il periodo e i dati precedenti
   restano attivi. Nessuna delle due azioni modifica ledger, formule o persistenza.
5. **Given** una selezione temporanea nel popover, **When** l'utente preme `Escape`, **Then** il
   popover si chiude, la selezione viene annullata, il periodo attivo e i valori finanziari restano
   invariati e, nella chiusura da tastiera, il focus torna al trigger.
6. **Given** una selezione temporanea nel popover, **When** l'utente esegue un clic o tocco esterno,
   **Then** il popover si chiude annullando la selezione, il periodo attivo e i valori finanziari
   restano invariati e il focus segue la destinazione effettivamente scelta senza essere forzato
   sul trigger.
7. **Given** il popover è aperto, **When** l'utente attiva `Applica` o `Annulla`, **Then** il primo
   conferma la selezione, aggiorna periodo e contenuti dipendenti e chiude, mentre il secondo scarta
   la selezione, conserva periodo e contenuti precedenti e chiude; nessuna azione modifica ledger,
   formule o persistenza.
8. **Given** il popover è aperto, **When** il focus si sposta senza un clic o tocco esterno,
   **Then** la sola perdita del focus non applica, annulla o chiude; le frecce fuori dal popover
   continuano invece ad aggiornare immediatamente il periodo attivo di un mese.
9. **Given** un periodo finanziario con inizio il giorno 1 o con un giorno di inizio personalizzato,
   **When** l'utente consulta l'etichetta del periodo e cambia anno o mese, **Then** per l'inizio al
   giorno 1 viene mostrato soltanto mese e anno, mentre per un inizio diverso dal giorno 1 vengono
   mostrati mese e anno come etichetta primaria e l'intervallo finanziario effettivo completo come
   informazione secondaria. Le due informazioni MUST riferirsi allo stesso periodo, includere
   correttamente i confini tra anni e i mesi di durata variabile, restare leggibili e accessibili e
   non alterare dati, importi o calcoli.
10. **Given** una selezione diretta o sequenziale valida, **When** il periodo cambia, **Then** Entrate,
    Uscite, Risparmi, percentuale, grafico e ogni altro contenuto realmente dipendente dal periodo
    usano coerentemente il nuovo periodo senza modificare saldi, ledger o formule.
11. **Given** un periodo futuro o senza movimenti rilevanti verificati, **When** l'utente lo seleziona con una delle due
    modalità, **Then** la Home consente la navigazione e mostra uno stato vuoto soltanto se il dataset
    è attendibilmente privo di movimenti pertinenti inclusi da FR-004; dati assenti o non verificabili
    mostrano lo stato non disponibile senza fabbricare importi o percentuali. La presenza di movimenti
    `expected` pertinenti non costituisce assenza di dati.
12. **Given** il periodo selezionato non contiene movimenti pertinenti inclusi da FR-004 e il dataset
    è attendibile, **When** l'utente
    apre la Home, **Then** Entrate e Uscite sono presentate secondo FR-001, entrambe a `0,00 €`,
    Risparmi mostra `0,00 €`, la percentuale mostra `Non disponibile` e il grafico è sostituito dal
    messaggio contestuale "Nessun movimento in questo mese".
13. **Given** il periodo selezionato non contiene movimenti pertinenti inclusi da FR-004 e il dataset
    è attendibile, **When** l'utente
    cambia periodo o usa un'azione autorizzata, **Then** la navigazione e l'azione restano disponibili
    senza creare automaticamente movimenti o dati dimostrativi.
14. **Given** l'utente cambia tipo di grafico o periodo, **When** chiude e riapre l'applicazione,
    **Then** la Home ripristina i valori predefiniti senza introdurre una nuova persistenza.
15. **Given** il periodo contiene al massimo 3 categorie di spesa, **When** l'utente visualizza il
    grafico, **Then** la Home mostra soltanto le categorie presenti e non crea una voce `Altre` vuota
    o artificiale.
16. **Given** l'applicazione rileva realmente uno stato offline e il ledger locale selezionato è
    disponibile, **When** l'utente consulta la Home, **Then** mostra l'indicatore accessibile
    "Offline · Dati locali", mantiene consultabili KPI e grafici sui dati locali e non blocca la
    navigazione o le azioni autorizzate.
17. **Given** l'applicazione riceve un ritorno verificato allo stato online, **When** la Home viene
    aggiornata, **Then** l'indicatore offline non è più visibile.
18. **Given** Local Hub o la sincronizzazione sono indisponibili ma la connettività Internet non
    risulta offline, **When** l'utente consulta la Home, **Then** la Home non presenta l'indicatore
    offline come sostituto dello stato di Local Hub o sincronizzazione.
19. **Given** l'applicazione dispone di un'indicazione attendibile che alcuni dati necessari sono
    incompleti, **When** l'utente consulta la Home, **Then** mostra soltanto KPI e valori verificabili,
    indica come `Non disponibile` quelli non attendibili e presenta un avviso contestuale accessibile
    e non bloccante.
20. **Given** un dato necessario non è verificabile, **When** la Home costruisce il riepilogo,
    **Then** non sostituisce il dato con zero, con un valore precedente o con una ricostruzione
    automatica e non lo presenta come dato corrente.
21. **Given** la Home contiene dati parziali e un'azione già autorizzata è sicura rispetto ai dati
    verificabili, **When** l'utente la usa, **Then** l'azione resta disponibile senza cambiare ledger,
    backend, archivio selezionato o formule finanziarie.
22. **Given** la Home è consultata in Light o Dark, **When** l’utente legge importi, percentuali,
    stati e controlli, **Then** la gerarchia visiva resta guidata da tipografia, allineamento e
    spaziatura, le superfici restano essenziali, le tre famiglie cromatiche sono usate in modo
    controllato e nessuna informazione dipende soltanto dal colore.
23. **Given** il popover è aperto, **When** l'utente inserisce un anno nel campo numerico, **Then**
    può raggiungere direttamente l'anno scelto senza attraversare sequenzialmente gli anni intermedi
    e vede tutti i dodici mesi disponibili per quell'anno.
24. **Given** un mese e un anno sono selezionati nel popover, **When** l'utente modifica la scelta,
    **Then** mese e anno temporaneamente selezionati sono distinguibili dal periodo attivo, nessun KPI
    o grafico cambia prima di `Applica`, e `Applica` o `Annulla` mantengono rispettivamente i
    comportamenti approvati.
25. **Given** il popover è aperto, **When** l'utente digita un anno diverso nel campo numerico,
    **Then** cambia soltanto l'anno della selezione temporanea, senza aggiornare il periodo attivo,
    i KPI, il grafico o altri contenuti della Home prima di `Applica`.
26. **Given** un anno è presente nella selezione temporanea, **When** l'utente sceglie un mese dalla
    griglia con Invio o Spazio, **Then** il mese focalizzato diventa il mese della selezione
    temporanea, tutti i dodici mesi restano disponibili e non è richiesta la scelta di un giorno.
27. **Given** il campo contiene un valore vuoto, parziale, non numerico o non supportato,
    **When** l'utente tenta di confermare la selezione, **Then** `Applica` resta disponibile, il
    popover resta aperto, il periodo attivo e i relativi dati restano invariati, il focus raggiunge il
    primo controllo responsabile e il messaggio contestuale è associato a quel controllo e annunciabile;
    la selezione non viene applicata e non sono introdotte correzioni o range arbitrari.
28. **Given** campo anno e mese contengono una combinazione valida secondo il dominio,
    **When** l'utente attiva `Applica`, **Then** il periodo selezionato diventa attivo e i contenuti
    dipendenti si aggiornano coerentemente e il popover si chiude, senza modificare ledger, formule o
    persistenza.
29. **Given** l'utente ha modificato temporaneamente mese o anno, **When** non attiva `Applica`,
    **Then** il periodo attivo, i KPI, il grafico e gli altri dati restano quelli precedenti fino a
    `Annulla`, `Escape`, clic/tocco esterno o conferma esplicita.
30. **Given** il valore è valido e identifica un periodo futuro o privo di dati, **When** l'utente
    attiva `Applica`, **Then** la Home consente la navigazione e mostra lo stato vuoto o non
    disponibile previsto, senza fabbricare importi, percentuali o movimenti.
31. **Given** l'utente sta digitando un anno, **When** il valore è ancora parziale, **Then** la
    digitazione può proseguire senza un errore definitivo prematuro e il periodo attivo, i KPI e il
    grafico restano invariati.
32. **Given** il campo anno è vuoto prima della conferma, **When** l'utente non ha ancora completato
    la selezione, **Then** il campo resta correggibile, la selezione rimane temporanea e nessun dato
    della Home cambia.
33. **Given** il campo riceve caratteri non numerici o una rappresentazione non interpretabile,
    **When** l'utente tenta di completare o applicare la selezione, **Then** il periodo non viene
    applicato, il popover resta aperto, viene mostrato un messaggio contestuale accessibile, non viene
    corretto automaticamente e il periodo precedente resta attivo.
34. **Given** l'anno e il mese formano una chiave sintatticamente plausibile ma non supportata dai
    contratti del dominio, **When** l'utente attiva `Applica`, **Then** la selezione viene rifiutata
    con un messaggio contestuale accessibile, il popover resta aperto e i dati precedenti restano
    visibili.
35. **Given** la coppia mese/anno non è valida o supportata, **When** l'utente tenta `Applica`,
    **Then** il popover resta aperto e nessun KPI, grafico, etichetta del periodo attivo o dato
    persistito cambia; l'utente può correggere il valore e ritentare senza riaprire il popover.
36. **Given** una validazione fallisce, **When** l'utente corregge il valore secondo i contratti del
    dominio e completa una selezione valida, **Then** il focus resta utilizzabile per la correzione,
    `Applica` può confermare il periodo, il popover si chiude e i contenuti dipendenti si aggiornano
    coerentemente senza modificare ledger o formule.
37. **Given** il campo contiene un valore incompleto o non valido, **When** l'utente continua a
    digitare o lo corregge, **Then** il controllo non sostituisce, arrotonda, completa o normalizza
    automaticamente il valore inserito.
38. **Given** un errore di validazione è mostrato, **When** l'utente usa tastiera o tecnologia
    assistiva, **Then** il messaggio è associato al campo, comprensibile senza il solo colore e la
    selezione resta correggibile senza perdere il periodo attivo.
39. **Given** l'errore riguarda un controllo correggibile diverso dall'anno, **When** l'utente attiva
    `Applica`, **Then** il focus raggiunge il primo controllo responsabile secondo l'ordine logico di
    lettura e non viene spostato indiscriminatamente sul campo anno; il popover resta aperto e il
    periodo attivo e i dati finanziari restano invariati.
40. **Given** la Home ha un periodo attivo e il popover mese/anno è chiuso, **When** l'utente lo apre,
    **Then** il focus entra nella griglia dei dodici mesi e raggiunge il mese del periodo attivo;
    il campo anno resta raggiungibile con tastiera e tocco, mentre periodo attivo, KPI, grafico e altri
    dati restano invariati e il mese focalizzato non viene selezionato automaticamente soltanto per il
    fatto di ricevere il focus.
41. **Given** il focus è su un mese della griglia, **When** l'utente usa una freccia della tastiera,
    **Then** cambia soltanto il mese focalizzato, senza modificare la selezione temporanea, il periodo
    attivo, KPI o grafico; **When** usa Invio o Spazio, **Then** il mese focalizzato diventa la selezione
    temporanea senza modificare il periodo attivo, che cambia soltanto dopo `Applica` valido.
42. **Given** lo spazio disponibile consente una griglia leggibile, **When** l'utente apre il popover,
    **Then** vede tutti i dodici mesi in quattro colonne e tre righe; **When** quattro colonne non
    garantiscono leggibilità, **Then** la griglia passa a tre colonne e quattro righe senza nascondere
    mesi, introdurre overflow orizzontale o modificare focus, selezione temporanea, periodo attivo o dati.
43. **Given** il focus è su una cella non all'estremità di una riga, **When** l'utente preme Destra o
    Sinistra, **Then** il focus passa soltanto alla cella adiacente della stessa riga; alla prima o
    ultima colonna resta sulla cella corrente e non passa automaticamente a un'altra riga.
44. **Given** il focus è su una cella con una riga adiacente corrispondente, **When** l'utente preme
    Su o Giù, **Then** il focus passa soltanto alla cella corrispondente della riga adiacente; alla
    prima o ultima riga resta sulla cella corrente e non effettua avvolgimento.
45. **Given** la griglia è visualizzata a quattro o tre colonne, **When** l'utente usa una freccia,
    **Then** la navigazione segue le righe e colonne della disposizione corrente, senza cambiare
    selezione temporanea, periodo attivo, KPI o grafico.
46. **Given** l'utente ha spostato il focus con le frecce, **When** preme Invio o Spazio e poi `Applica`,
    **Then** il mese focalizzato diventa temporaneamente selezionato e soltanto `Applica` valido
    aggiorna il periodo attivo; il movimento del focus da solo non seleziona né aggiorna la Home.
47. **Given** il popover è aperto e il focus entra nella griglia dei dodici mesi, **When** l'utente
    usa Tab o Shift+Tab, **Then** un solo mese è raggiungibile dalla sequenza di tabulazione in quel
    momento, Tab esce verso il controllo logico successivo e Shift+Tab torna al controllo precedente
    senza attraversare gli altri mesi.
48. **Given** la griglia è visualizzata nel layout quattro colonne per tre righe oppure tre colonne
    per quattro righe, **When** l'utente naviga con la sola tastiera, **Then** il focus resta visibile
    e identificabile, le frecce muovono il focus internamente, Invio/Spazio selezionano temporaneamente,
    il campo anno e `Applica`/`Annulla` restano raggiungibili e la sequenza Tab non intrappola il focus;
    non è richiesto attraversare tutti i dodici mesi.
49. **Given** il popover resta aperto e l'utente ha spostato il focus dalla griglia a un altro controllo
    con Tab o Shift+Tab, **When** rientra nella griglia, **Then** il focus torna sull'ultimo mese
    focalizzato nella stessa apertura; la selezione temporanea, il periodo attivo, KPI e grafici restano
    invariati, anche se il mese focalizzato è diverso da quello temporaneamente selezionato.
50. **Given** il popover è stato chiuso senza conferma, **When** l'utente lo riapre, **Then** il focus
    riparte dal mese del periodo attivo in quel momento e non dall'ultimo mese focalizzato nella precedente
    apertura; il comportamento è identico nelle disposizioni 4×3 e 3×4 e non usa persistenza esterna.
51. **Given** il focus è su un mese intermedio della griglia, **When** l'utente preme Home o End,
    **Then** Home porta il focus soltanto su Gennaio ed End soltanto su Dicembre dell'anno temporaneo,
    senza modificare selezione temporanea, anno, periodo attivo, KPI o grafico.
52. **Given** il focus è già su Gennaio o Dicembre, **When** l'utente preme rispettivamente Home o End,
    **Then** il focus resta sullo stesso mese senza effetti aggiuntivi; il comportamento è identico nelle
    griglie 4×3 e 3×4 e, dopo Tab/Shift+Tab, il rientro torna sull'ultimo mese focalizzato.
53. **Given** Home o End ha spostato il focus, **When** l'utente preme Invio o Spazio,
    **Then** soltanto il mese focalizzato diventa la selezione temporanea; il periodo attivo, KPI e grafico
    restano invariati fino ad `Applica` valido.
54. **Given** il popover mostra la griglia dei mesi, **When** l'utente la esplora con tecnologia
    assistiva, **Then** incontra dodici pulsanti nativi con nomi accessibili dei mesi, un solo punto Tab
    e uno stato temporaneamente selezionato distinguibile dal focus senza dipendere dal solo colore.
55. **Given** un mese riceve il focus, **When** l'utente preme Invio o Spazio, **Then** il comportamento
    nativo del pulsante seleziona soltanto il mese temporaneo; il periodo attivo, KPI e grafici non cambiano
    prima di `Applica` valido.
56. **Given** la griglia passa da 4×3 a 3×4 o viceversa, **When** l'utente conserva il focus o rientra
    nella griglia, **Then** restano invariati mese focalizzato, mese temporaneo, anno temporaneo e periodo
    attivo, senza clipping o overflow orizzontale.
57. **Given** un mese è focalizzato o temporaneamente selezionato, **When** l'utente usa una tecnologia
    assistiva, **Then** il pulsante conserva un nome accessibile stabile che identifica il mese e lo
    stato temporaneamente selezionato è comunicato separatamente dal focus e dal periodo attivo.
58. **Given** la griglia è usata con pulsanti nativi, **When** l'utente seleziona un mese con Invio o
    Spazio, **Then** la comunicazione dello stato resta compatibile con il ruolo del pulsante e non
    richiede `aria-selected` o un attributo ARIA definitivo scelto in anticipo; la Home, i KPI e i
    grafici restano invariati fino ad `Applica` valido.
59. **Given** lo spazio disponibile cambia tra viewport approvate, **When** le etichette dei mesi
    vengono adattate, **Then** il nome accessibile completo e stabile in italiano resta invariato,
    l'etichetta visiva usa il nome completo quando possibile oppure un'abbreviazione comprensibile,
    tutti i dodici mesi restano visibili e focus, selezione temporanea e periodo attivo mantengono
    il loro significato senza clipping o sovrapposizioni.
60. **Given** il popover è aperto vicino al selettore della Home, **When** lo spazio non consente una
    presentazione leggibile, **Then** la posizione o la presentazione si adatta mantenendo riconoscibile
    il rapporto con il selettore, senza overflow orizzontale o clipping e mantenendo raggiungibili
    griglia, campo anno, messaggi di errore, `Applica` e `Annulla`.

---

### User Story 3 - Passare rapidamente alle azioni principali da mobile (Priority: P1)

Come persona che usa Bilriva su uno schermo mobile, voglio raggiungere Home, Movimenti, inserimento
movimento, Analisi e Menu dalla navigazione primaria, così da completare le azioni frequenti con
una sola mano.

**Why this priority**: La navigazione e l'inserimento movimento sono il percorso operativo più
frequente su mobile e devono restare distinti dalla consultazione della Home.

**Independent Test**: Su un viewport mobile, usare ciascuna voce della navigazione primaria e
verificare che il pulsante `+` apra direttamente l'inserimento movimento fullscreen senza perdere
il contesto o i dati già presenti.

**Acceptance Scenarios**:

1. **Given** l'utente visualizza la Home su mobile, **When** apre la navigazione primaria,
   **Then** vede nell'ordine Home, Movimenti, `+`, Analisi e Menu.
2. **Given** la navigazione primaria visibile, **When** l'utente seleziona `+`, **Then** viene
   aperto direttamente l'inserimento movimento in modalità fullscreen.
3. **Given** l'utente si trova nella Home, **When** seleziona Movimenti, Analisi o Menu,
   **Then** la destinazione è annunciata, raggiungibile da tastiera e non dipende dal solo colore,
   hover o movimento.

---

### User Story 4 - Usare la Home in modo accessibile e responsivo (Priority: P2)

Come persona che usa Bilriva su mobile, tablet o desktop e con impostazioni di accessibilità
diverse, voglio mantenere la stessa capacità funzionale e leggibilità, così da poter consultare i
dati senza ostacoli di viewport, contrasto o movimento.

**Why this priority**: La Home tratta dati finanziari e deve rimanere affidabile in tutte le
modalità approvate, anche quando la rete non è disponibile.

**Independent Test**: Verificare la Home a 320 px, 768 px, 1024 px e 1440 px, con tastiera,
zoom 200%, modalità Light/Dark e `prefers-reduced-motion`, controllando overflow, focus, contrasto
e alternative testuali ai grafici.

**Acceptance Scenarios**:

1. **Given** un viewport fra 320 px e desktop, **When** l'utente consulta la Home,
   **Then** non compare overflow orizzontale e i contenuti prioritari restano raggiungibili.
2. **Given** l'utente naviga con tastiera o tecnologia assistiva, **When** attraversa KPI, grafici
   e controlli periodo, **Then** ordine di lettura, nomi, focus e stati sono comprensibili.
3. **Given** Light, Dark o modalità automatica, **When** l'utente apre la Home,
   **Then** la capacità funzionale resta equivalente e il colore non è l'unico mezzo informativo.
4. **Given** `prefers-reduced-motion` attivo o rete assente, **When** la Home carica o aggiorna
   dati, **Then** non usa movimento decorativo obbligatorio e comunica chiaramente stato offline,
   caricamento, vuoto o errore.
5. **Given** la Home è visualizzata in Light o Dark, **When** sono applicati i ruoli cromatici
   approvati per Financial Precision, **Then** Background, Surface, Text primary, Text secondary,
   Primary petrolio, Income / savings, Expense / coral funzionale e Focus usano i valori documentati,
   Error, Warning, Success, Info, Offline, bordi e stati interattivi usano i ruoli documentati,
   mentre i ruoli Chart usano i valori documentati soltanto per le serie associate all'ordine delle
   categorie e non per significati finanziari o applicativi.
6. **Given** la Home comunica Error, Warning, Success, Info o Offline, **When** l'utente consulta
   lo stato in Light o Dark, **Then** il messaggio usa il ruolo e la superficie documentati, mantiene
   il testo con i colori approvati, distingue lo stato applicativo dai significati finanziari e rende
   l'informazione percepibile anche tramite testo o alternativa accessibile, non soltanto tramite
   colore.
7. **Given** un controllo o una superficie interattiva della Home è in stato hover, pressed,
   selected o disabled, **When** l'utente la consulta con mouse, tastiera, touch o tecnologia
   assistiva, **Then** il bordo o la superficie usa il ruolo documentato, Focus resta quello
   approvato, Border subtle non è l'unico confine funzionale, Disabled non è interattivo e lo stato
   è percepibile anche senza colore, senza alterare o nascondere importi finanziari.
8. **Given** il grafico contiene da una a quattro categorie di spesa, **When** l'utente lo consulta
   in modalità Barre o Torta, **Then** la visualizzazione usa lo stesso dataset Top 3 + `Altre` quando
   presente, mostra il nome categoria, importo e percentuale in una legenda permanente, espone una
   tabella equivalente accessibile e, per la Torta, separa visibilmente i segmenti adiacenti senza
   affidare la distinzione al solo colore o alla sola posizione.
9. **Given** la Home mostra importi, percentuali o colonne numeriche, **When** l'utente la consulta
   in Light, Dark, a 320 px o con zoom 200%, **Then** Inter Variable è usato per UI, testi, etichette,
   messaggi e percentuali, JetBrains Mono Variable soltanto per importi e colonne che richiedono
   allineamento, le percentuali usano cifre tabulari e segno, separatori, valuta e formattazione
   `it-IT` restano quelli del dominio; Entrate e Uscite sono affiancate quando lo spazio è
   sufficiente e passano verticalmente nell'ordine Entrate, Uscite quando necessario, senza
   overflow o troncamento.
10. **Given** la scala tipografica Balanced è applicata come riferimento documentale, **When** la
    Home viene verificata a 320, 375, 390, 768, 1024 e 1440 px, con zoom 200%, testo grande,
    Light/Dark/automatico e importi o percentuali di lunghezza variabile, **Then** la gerarchia
    resta leggibile, Entrate e Uscite sono affiancate quando lo spazio lo consente e passano
    verticalmente nell'ordine Entrate, Uscite quando necessario, Risparmi resta prominente, nessun
    importo è troncato o occultato e non compare overflow orizzontale.
11. **Given** la Home è visualizzata su mobile, tablet o desktop, **When** vengono applicati gli
    intervalli di gutter, gap e padding del riferimento Balanced Layout, **Then** la gerarchia
    Entrate, Uscite e Risparmi resta leggibile e accessibile, le superfici mantengono una densità
    sobria, il reflow segue FR-001 e nessun importo viene troncato, occultato o alterato. La
    verifica deve includere Light, Dark, testo grande, zoom 200%, tastiera e tecnologia assistiva.
    La verifica deve includere tastiera, focus, tecnologia assistiva, font caricati, fallback,
    `font-display`, CLS, caching PWA e prima apertura offline, senza considerare tali esiti già
    superati.
12. **Given** la Home è visualizzata su mobile, tablet o desktop, **When** il layout applica il
    reflow o lo scorrimento verticale, **Then** restano presenti e visibili Budget, Prossime uscite,
    Debiti, Investimenti, Movimenti recenti e Conti, oltre alle sezioni primarie, senza che un
    modulo secondario scompaia, venga sostituito da un solo collegamento o venga collocato in un
    pannello espandibile non approvato. La verifica deve distinguere presenza documentale,
    raggiungibilità, ordine di lettura e leggibilità a 320 px, tablet e desktop; non implica che
    tali test siano già stati eseguiti.
13. **Given** la Home è visualizzata su mobile, tablet o desktop, **When** l'utente raggiunge
    l'intestazione della pagina, **Then** trova il selettore del periodo prima dei KPI, identifica
    chiaramente il mese selezionato, raggiunge le frecce con nomi accessibili e focus visibile,
    raggiunge il popover di selezione diretta da tastiera e comprende quale controllo è attivo.
    Il focus iniziale entra nel controllo, la chiusura da tastiera torna al trigger e il clic esterno
    non forza il focus sul trigger. Quando modifica mese o anno, distingue accessibilmente il periodo
    attivo dalla selezione temporanea e comprende i comandi `Applica` e `Annulla`; questo scenario verifica collocazione
    e accessibilità del controllo combinato, mentre il cambio periodo resta verificato separatamente
    nella User Story 2. I dodici mesi devono essere raggiungibili con tastiera e tecnologia
    assistiva, senza clipping o overflow nei viewport approvati. All'apertura, il focus deve entrare
    nella griglia e raggiungere il mese del periodo attivo, mentre il campo anno deve restare
    raggiungibile con tastiera e tocco. Il campo anno deve avere un nome accessibile e un feedback di
    validità percepibile senza imporre uno specifico pattern ARIA; le frecce devono muovere il solo
    focus e Invio o Spazio devono rendere riconoscibile la selezione temporanea senza dipendere dal
    solo colore. Le frecce devono seguire la disposizione corrente, fermarsi ai bordi senza
    avvolgimento e non intrappolare il focus. La griglia deve esporre un solo punto Tab e, dopo
    un'uscita temporanea, deve rendere prevedibile il rientro sull'ultimo mese focalizzato;
    Tab/Shift+Tab devono consentire uscita e ingresso nella sequenza prevista, mentre il campo anno
    e `Applica`/`Annulla` restano raggiungibili. I dodici mesi devono essere esposti come pulsanti
    nativi con nomi accessibili stabili; la semantica dello stato temporaneamente selezionato deve
    essere comunicata separatamente dal focus e verificata con tecnologia assistiva, senza assumere
    un attributo ARIA definitivo. Home ed End devono avere nomi accessibili e spostare soltanto il focus,
    senza dipendere dal solo colore. La griglia deve restare leggibile e completa sia a
    quattro colonne sia a tre colonne, senza clipping o overflow orizzontale; la
    verifica include tastiera, zoom 200%, testo grande e viewport da 320 px a desktop.
14. **Given** l'anno è vuoto, parziale, non interpretabile o non supportato, **When** l'utente prova
    a confermare con tastiera o tecnologia assistiva, **Then** `Applica` resta disponibile per il
    tentativo, il feedback contestuale è associato al campo, non dipende dal solo colore, il popover
    resta aperto, il focus raggiunge il controllo responsabile, il messaggio è annunciabile e il
    periodo attivo non cambia; la verifica include focus visibile, tastiera, zoom 200%, testo grande
    e viewport da 320 px a desktop, senza presupporre uno specifico tipo HTML o pattern ARIA.
15. **Given** la Home Bilanciata è visualizzata su desktop o mobile, **When** l'utente percorre il
    contenuto con vista, tastiera o tecnologia assistiva, **Then** Budget, Prossime uscite, Debiti,
    Investimenti, Movimenti recenti e Conti restano presenti, visibili ed espansi nel flusso; i moduli
    usano una griglia responsive su desktop e una colonna verticale ordinata su mobile, senza essere
    sostituiti da soli collegamenti o nascosti dietro pannelli non approvati.

## Edge Cases

- Ledger vuoto: mostrare uno stato iniziale esplicito e consentire soltanto azioni già autorizzate;
  non creare dati reali o demo senza azione esplicita dell'utente.
- Entrate assenti o pari a zero: non calcolare una percentuale di risparmio non definibile.
- Risparmio negativo: mostrare il segno e il significato in modo non ambiguo, senza alterare il
  valore contabile.
- Valute diverse: non sommare o convertire implicitamente valori incompatibili; mantenere la
  convenzione del dominio esistente.
- Trasferimenti interni: mantenerli neutrali rispetto a entrate, uscite e risparmio.
- Movimenti annullati: escluderli dai riepiloghi secondo le regole correnti del dominio.
- Periodo senza dati o periodo futuro: consentire la navigazione e mostrare uno stato vuoto o non
  disponibile senza valori inventati.
- Loading ed errore di apertura del ledger sono attualmente gestiti dalla shell applicativa; la
  Home non deve sostituire il ledger scelto con un archivio alternativo.
- Ledger completamente vuoto: la Home mostra lo stato iniziale già previsto e consente soltanto
  azioni autorizzate, senza creare dati reali o demo automaticamente.
- Periodo selezionato attendibilmente privo di movimenti pertinenti inclusi da FR-004: presentare Entrate e Uscite secondo
  FR-001, entrambe a `0,00 €`, Risparmi a `0,00 €`, mostrare la percentuale come `Non disponibile`
  e sostituire il grafico con "Nessun movimento in questo mese" soltanto quando il dataset è
  attendibile e privo di movimenti pertinenti inclusi da FR-004. I movimenti `expected` pertinenti
  sono inclusi; dati assenti o non verificabili non equivalgono a zero. La navigazione e le azioni
  autorizzate restano disponibili senza generare movimenti o dati dimostrativi.
- Categorie di spesa: i grafici mostrano le 3 categorie con spesa maggiore in ordine decrescente e
  aggregano tutte le restanti nella voce `Altre`, senza creare `Altre` quando sono presenti al
  massimo 3 categorie e senza alterare il totale delle spese.
- Offline con dati locali disponibili: la consultazione deve usare il ledger locale già selezionato
  e non bloccare la lettura. Quando uno stato offline è verificato da un segnale attendibile già
  disponibile, mostrare l'indicatore discreto "Offline · Dati locali"; connettività Internet, Local
  Hub e sincronizzazione restano condizioni distinte.
- Dati incompleti o parziali: il codice attuale non espone uno stato `partial` per la Home; il
  comportamento UX approvato prevede di mostrare soltanto dati verificabili, usare `Non disponibile`
  per KPI, percentuali e grafici non attendibili e mostrare un avviso contestuale non bloccante.
  Non devono essere inventati dati, mostrati valori precedenti come attuali o sostituito il backend
  scelto. La rilevazione dell'incompletezza e l'affidabilità dei dati restano dipendenze tecniche
  future; questa condizione non equivale a periodo senza movimenti, ledger vuoto, offline o errore.
- Validazione progressiva dell'anno: il campo può essere vuoto o incompleto durante la digitazione;
  la verifica completa avviene prima di `Applica` usando i contratti del dominio. Valori non validi o
  non supportati non devono cambiare periodo attivo, KPI o grafici e non devono essere corretti
  automaticamente.
- Grafico a torta con zero categorie: fornire un'alternativa testuale e non mostrare una torta
  priva di significato.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: La Home MUST mostrare Entrate e Uscite come i primi due KPI del riepilogo principale,
  con ordine semantico e di lettura sempre Entrate, poi Uscite. L'affiancamento nella prima riga è
  la disposizione primaria quando lo spazio disponibile consente di mostrare integralmente valori,
  etichette e informazioni accessibili. Quando l'affiancamento comprometterebbe la leggibilità,
  l'accessibilità o produrrebbe overflow, la Home MUST applicare un reflow verticale condizionale
  nell'ordine Entrate sopra Uscite. Nessun importo MUST essere troncato, nascosto, abbreviato o
  alterato: segno, separatori, decimali, valuta e precisione MUST restare invariati. Il reflow MUST
  evitare overflow orizzontale della pagina, non modificare i valori finanziari e non cambiare
  l'ordine di lettura assistivo. Le soglie e la strategia tecnica di reflow restano da validare.
- **FR-002**: La Home MUST mostrare Risparmi come indicatore visivamente principale in una card
  autonoma più grande, nella seconda riga del layout ordinario dopo Entrate e Uscite affiancate,
  includendo importo e percentuale quando definibile dai dati esistenti. La tipografia dell'importo
  MUST essere adattiva, senza rapporto dimensionale rigido; importi, segni, decimali e valute MUST
  restare completi e leggibili. Il reflow accessibile di FR-001 MUST prevalere su una disposizione
  rigidamente a due righe, preservando l'ordine logico Entrate → Uscite → Risparmi e il periodo Home.
- **FR-003**: La Home MUST NOT mostrare un KPI di patrimonio netto sopra Entrate e Uscite.
- **FR-004**: La Home MUST mantenere le regole contabili e le proiezioni finanziarie già verificate
  per entrate, uscite, risparmio, trasferimenti, annullamenti, valute e periodi. Le aggregazioni
  applicative già presenti possono essere riutilizzate soltanto dopo una verifica della loro
  semantica. Questa specifica non introduce nuove formule finanziarie né modifica il dominio; ogni
  trasformazione per la visualizzazione MUST essere esclusivamente rappresentativa. Per i movimenti
  pertinenti dopo i filtri di tipo, periodo, valuta e categoria già previsti, la Home include
  `expected`, `booked` e `reconciled` nei KPI; le categorie Home includono i relativi movimenti
  pertinenti secondo la stessa semantica. `cancelled` è escluso da KPI e categorie. Il filtro
  Budget resta distinto: `expected` è escluso, `booked` e `reconciled` sono inclusi e `cancelled`
  è escluso. La matrice non cambia saldi, formule, split, trasferimenti, rettifiche, precisione o
  semantica di altri modelli.

  | Stato        | KPI Home | Categorie Home | Budget  |
  | ------------ | -------- | -------------- | ------- |
  | `expected`   | Incluso  | Incluso        | Escluso |
  | `booked`     | Incluso  | Incluso        | Incluso |
  | `reconciled` | Incluso  | Incluso        | Incluso |
  | `cancelled`  | Escluso  | Escluso        | Escluso |

- **FR-005**: La Home MUST offrire un grafico mensile commutabile tra barre e torta che rappresenti
  gli stessi valori di spesa per categoria del periodo selezionato in entrambe le modalità. Le
  spese pertinenti MUST rispettare la matrice degli stati FR-004, inclusi i movimenti `expected`.
  Il dataset MUST contenere le 3 categorie con spesa maggiore, ordinate in modo decrescente, e una
  voce `Altre` che somma tutte le restanti categorie quando presenti. Se sono presenti al massimo 3
  categorie, `Altre` MUST essere omessa. Importi, percentuali, etichette e totale delle spese MUST
  restare invariati tra Barre e Torta. Entrambe le modalità MUST presentare una legenda permanente
  con nome categoria, importo e percentuale; la Torta MUST usare separatori visibili fra segmenti
  adiacenti. Le aggregazioni contabili, le formule finanziarie, la gestione delle valute e degli
  split MUST restare quelle esistenti; la voce `Altre` e ogni trasformazione grafica sono
  esclusivamente rappresentative.
  - **FR-006**: La Home MUST offrire nella propria intestazione una navigazione esplicita tra periodi
    mensili supportati, inclusi periodi futuri o privi di dati, collocando il selettore prima del
    blocco KPI Entrate, Uscite e Risparmi nell'ordine visivo e di lettura. Il controllo MUST offrire
    sia comandi sequenziali per il mese precedente e successivo, con variazione di un mese per
    attivazione, sia un popover dedicato per la selezione diretta di mese e anno, così da raggiungere
    periodi distanti senza attraversare tutti i mesi intermedi e senza richiedere la selezione di un
    giorno. Il popover MUST offrire un campo numerico per la selezione diretta dell'anno e MUST mostrare
    tutti i dodici mesi dell'anno selezionato in una griglia visibile; mese e anno MUST restare temporanei fino ad
    `Applica`. All'apertura del popover il focus MUST entrare nella griglia e raggiungere il mese
    corrispondente al periodo attivo in quel momento; il campo numerico dell'anno MUST restare raggiungibile
    tramite tastiera e tocco. L'apertura MUST NOT modificare il periodo attivo, KPI, grafico o altri dati,
    MUST mantenere distinta la selezione temporanea e MUST non richiedere la digitazione automatica dell'anno.
    Le frecce della tastiera MUST spostare soltanto il focus nella griglia; Invio o Spazio sul mese
    focalizzato MUST selezionarlo soltanto nella selezione temporanea. Né il focus né la selezione
    temporanea MUST modificare il periodo attivo, KPI o grafico; soltanto `Applica` valido MUST confermare
    il periodo dal popover. Le frecce esterne della Home restano immediate e distinte.
    La griglia MUST usare quattro colonne e tre righe quando lo spazio disponibile consente leggibilità e
    accessibilità e MUST passare a tre colonne e quattro righe quando quattro colonne non le garantiscono.
    Tutti i dodici mesi MUST restare presenti e visibili, senza overflow orizzontale della pagina; il
    passaggio tra le disposizioni MUST preservare focus logico, selezione temporanea, periodo attivo e dati.
    Le frecce destra e sinistra MUST muovere il focus soltanto nella stessa riga tra celle adiacenti;
    alla prima o ultima colonna il focus MUST restare fermo, senza passare automaticamente a un'altra riga.
    Le frecce su e giù MUST muovere il focus soltanto verso la cella corrispondente della riga adiacente,
    se presente; alla prima o ultima riga il focus MUST restare fermo, senza avvolgimento circolare. La
    mappatura MUST seguire la disposizione effettivamente visualizzata a quattro o tre colonne.
    La griglia MUST costituire un singolo punto di ingresso/uscita nella sequenza Tab: un solo mese
    MUST essere raggiungibile con Tab in un dato momento; Tab MUST uscire verso il controllo successivo
    e Shift+Tab MUST tornare al precedente senza attraversare tutti i dodici mesi. La griglia MUST non
    intrappolare il focus e il campo anno, `Applica` e `Annulla` MUST restare raggiungibili. Il mese di
    rientro dopo aver lasciato la griglia MUST essere l'ultimo mese focalizzato durante la stessa apertura,
    indipendentemente dalla selezione temporanea. La chiusura e una nuova apertura MUST ripristinare il
    focus sul mese del periodo attivo allora corrente, senza persistenza tra aperture. Breakpoint, misure,
    etichette e HTML/ARIA restano da definire. Home MUST spostare soltanto il focus su Gennaio ed End
    MUST spostare soltanto il focus su Dicembre dell'anno temporaneamente visualizzato, in entrambe le
    disposizioni 4×3 e 3×4; nessuno dei due tasti MUST modificare selezione temporanea, anno, periodo
    attivo, KPI o grafici, né attivare `Applica` o chiudere il popover.
    Un reflow durante la stessa apertura MUST conservare il mese logicamente focalizzato, la selezione
    temporanea, l'anno temporaneo e il periodo attivo.
    La griglia MUST essere composta progettualmente da dodici pulsanti HTML nativi, ciascuno con nome
    accessibile del mese, e MUST mantenere un solo punto nella sequenza Tab. Le frecce MUST gestire il
    focus interno; Invio e Spazio MUST conservare l'attivazione del pulsante per la selezione temporanea.
    Lo stato selezionato MUST essere comunicato accessibilmente e distinguibile dal focus senza dipendere
    dal solo colore; `aria-selected` NON DEVE essere applicato automaticamente a button nativi. La
    semantica concreta dello stato, l'algoritmo di gestione del focus e l'eventuale riesame tramite ARIA
    Grid restano subordinati a verifiche tecniche e assistive reali. Il nome accessibile di ogni mese
    MUST restare completo e stabile in italiano; l'etichetta visiva MUST usare il nome completo quando
    lo spazio lo consente e abbreviazioni comprensibili soltanto quando necessarie per leggibilità e
    reflow. Il popover MUST mantenere un ancoraggio riconoscibile al selettore e MUST adattare posizione
    e presentazione su viewport strette senza overflow orizzontale o clipping; il campo anno, gli errori,
    `Applica` e `Annulla` MUST restare raggiungibili.
    Durante la digitazione il campo può restare vuoto o incompleto senza errore definitivo
    prematuro e senza modificare il periodo attivo. Prima di `Applica`, la coppia mese/anno MUST essere
    validata secondo i contratti effettivi del dominio; un periodo non valido o non supportato MUST non
    essere applicabile e MUST produrre un messaggio contestuale, comprensibile e accessibile. `Applica` MUST
    restare disponibile per il tentativo di conferma; in caso di valore vuoto, incompleto, non valido o non
    supportato il popover MUST restare aperto, il periodo attivo e i contenuti già visualizzati MUST restare
    invariati e la correzione e il nuovo tentativo MUST essere possibili senza riaprire il popover. Per una
    coppia valida e supportata, `Applica` MUST attivare il periodo e chiudere il popover. Il campo
    MUST non correggere, arrotondare, sostituire, completare o normalizzare automaticamente il valore.
    Per un periodo con giorno di inizio finanziario pari a 1,
    l'etichetta primaria MUST mostrare mese e anno senza un intervallo secondario; per un periodo con
    giorno di inizio diverso da 1, l'etichetta primaria MUST mostrare mese e anno e MUST essere
    accompagnata dall'intervallo finanziario effettivo completo, con data iniziale e finale. Entrambe
    le rappresentazioni MUST derivare dalla semantica del dominio esistente e riferirsi allo stesso
    periodo, senza nuove formule UI. Il periodo selezionato MUST essere chiaramente riconoscibile e il
    controllo MUST essere accessibile, con nomi comprensibili, focus visibile, lettura del periodo
    corrente e informazione secondaria non troncata, su mobile, tablet e desktop. Il cambio periodo
    MUST aggiornare coerentemente KPI, grafico e contenuti dipendenti dal periodo selezionato. Quando
    il periodo non contiene
    movimenti pertinenti inclusi secondo la matrice FR-004, con dataset attendibile e realmente vuoto,
    Entrate e Uscite MUST restare
    visibili secondo FR-001, entrambe a `0,00 €`, Risparmi MUST mostrare `0,00 €`, la percentuale MUST
    risultare `Non disponibile` e il grafico MUST essere sostituito dallo stato contestuale "Nessun
    movimento in questo mese". La navigazione verso altri periodi e le azioni già autorizzate MUST
    restare disponibili senza generare dati. La preferenza del periodo MUST restare limitata alla
    sessione corrente; l'ancoraggio adattivo e il fallback responsive sono approvati come comportamento
    documentale. Restano da definire la struttura tecnica del popover, la posizione puntuale
    nell'intestazione, le abbreviazioni letterali, il trattamento tipografico, dimensioni, breakpoint,
    comportamento CSS, collision detection, tecnologia di posizionamento, dettaglio del fallback tecnico
    e animazioni. `Escape` e clic/tocco esterno MUST annullare la selezione
    temporanea e chiudere; `Applica` MUST confermare e chiudere; `Annulla` MUST scartare e chiudere.
    Il focus iniziale MUST entrare nel controllo, la chiusura da tastiera MUST restituire il focus al
    trigger e la sola perdita del focus MUST non produrre effetti; il focus dopo clic/tocco esterno MUST
    seguire la destinazione effettivamente scelta.
- **FR-007**: Ogni grafico MUST avere titolo, periodo, descrizione testuale dei dati, legenda
  permanente con nome categoria, importo e percentuale e una rappresentazione tabellare accessibile
  equivalente. La Torta MUST avere separatori visibili fra segmenti adiacenti; nessuna informazione
  MUST dipendere soltanto dal colore o dalla posizione.
- **FR-008**: Su mobile la navigazione primaria MUST essere `Home`, `Movimenti`, `+`, `Analisi`,
  `Menu`, nell'ordine indicato.
- **FR-009**: Il comando mobile `+` MUST aprire direttamente l'inserimento movimento fullscreen.
- **FR-010**: Il layout MUST essere utilizzabile a 320 px, 768 px, 1024 px e 1440 px senza
  overflow orizzontale e con contenuti prioritari accessibili.
- **FR-011**: La Home MUST mantenere capacità funzionale equivalente in Light, Dark e modalità
  automatica, con contrasto, focus visibile, tastiera, target touch e stati annunciabili conformi
  ai requisiti di accessibilità del progetto.
- **FR-012**: La Home MUST rispettare `prefers-reduced-motion` e MUST evitare animazioni decorative
  ripetitive o non necessarie sui saldi, sugli importi e sulle operazioni finanziarie.
- **FR-013**: La Home MUST continuare a funzionare offline-first e MUST distinguere loading, errore,
  ledger iniziale vuoto, periodo senza movimenti, offline e dati parziali senza cambiare backend,
  ledger o dati persistiti. Il periodo senza movimenti MUST usare lo stato contestuale previsto da
  FR-006 e non MUST essere classificato come archivio iniziale vuoto. Quando un segnale attendibile
  già disponibile nell'applicazione verifica lo stato offline e il ledger locale selezionato è
  disponibile, la Home MUST mostrare l'indicatore discreto "Offline · Dati locali", mantenere
  consultabili i KPI e i grafici sui dati locali e non bloccare la consultazione. L'indicatore MUST
  essere accessibile anche senza colore, compatibile con Light/Dark e rimosso al ritorno verificato
  online. L'indisponibilità di Internet, Local Hub e sincronizzazione MUST restare distinta e non
  MUST essere dedotta l'una dall'altra. Quando un'indicazione attendibile segnala dati incompleti o
  non verificabili, la Home MUST mostrare soltanto valori verificabili, rappresentare KPI, percentuali
  e grafici non attendibili come `Non disponibile` e mostrare un avviso contestuale accessibile e non
  bloccante. La Home MUST NOT sostituire dati mancanti con zero, valori precedenti o ricostruzioni
  automatiche, né confondere dati parziali con periodo senza movimenti, ledger vuoto, offline o
  errore di apertura. Il codice attuale non espone uno stato `partial` dedicato alla Home.
- **FR-014**: La Home MUST usare il logo Bilriva variante C e le famiglie cromatiche approvate
  blu petrolio, verde smeraldo e corallo. Per la progettazione documentale Financial Precision,
  Background, Surface, Text primary, Text secondary, Primary petrolio, Income / savings,
  Expense / coral funzionale e Focus MUST usare i valori Light/Dark documentati nella sezione
  `Palette cromatica approvata per la progettazione documentale`. Error, Warning, Success, Info
  e Offline MUST usare i valori e le superfici Light/Dark documentati nella stessa sezione, con
  semantica distinta dai significati finanziari. Border subtle, Border strong, Hover surface,
  Pressed surface, Selected surface, Disabled text e Disabled surface MUST usare i valori
  Light/Dark documentati nella stessa sezione; Focus MUST mantenere i valori già approvati. Border
  subtle non può essere l'unico confine funzionale e gli stati interattivi MUST essere percepibili
  anche senza colore. La tipografia MUST usare Inter Variable per titoli, navigazione, pulsanti,
  testi, etichette, messaggi e percentuali; JetBrains Mono Variable MUST essere limitato agli
  importi finanziari e alle colonne numeriche che richiedono allineamento. Le percentuali MUST
  usare cifre tabulari. Importi e percentuali MUST preservare segno, separatori, valuta e
  formattazione del dominio esistente. Nessuna terza famiglia tipografica è approvata. Il rendering
  reale, i fallback, font-display, CLS, caching PWA e la prima apertura offline restano da validare;
  la scala Balanced e i relativi font-size, pesi e line-height sono il riferimento documentale
  approvato. La direzione visiva MUST restare sobria,
  precisa, moderna e affidabile, con
  gerarchia verificabile tramite tipografia, allineamento e spaziatura, priorità alla leggibilità
  di importi e percentuali, superfici essenziali, decorazioni ridotte, coerenza tra Light e Dark,
  accessibilità, responsive e assenza di dipendenza dal solo colore. I valori approvati non
  equivalgono all'approvazione del design system completo, del rendering, dei fallback o del master
  vettoriale del logo. La scala Balanced e i relativi font-size, line-height e pesi sono il
  riferimento documentale approvato, non CSS pronto all'applicazione. La gerarchia e le
  spaziature MUST inoltre rispettare il riferimento `Layout e spaziature Financial Precision
approvati`, che registra Balanced Layout e intervalli documentali senza approvare token CSS,
  breakpoint o valori definitivi per viewport.
  Chart 1, Chart 2, Chart 3 e Chart Other/`Altre` MUST usare i valori Light/Dark documentati
  nella sezione cromatica dedicata, associandoli all'ordine delle categorie e non a significati di
  errore, entrata, uscita o successo. Pattern e texture non sono richiesti in assenza di ambiguità
  nei test reali e restano subordinati alla validazione percettiva dei componenti.
- **FR-015**: La specifica MUST preservare database, backup, Local Hub, identificatori, package
  name, storage key, formato di backup e contratti esistenti; nessun rebranding tecnico automatico
  è incluso.
- **FR-016**: La Home MUST usare `Home` come nomenclatura visibile su desktop e mobile, mantenendo
  invariati route e identificatori tecnici esistenti, incluso `overview` ove applicabile.
- **FR-017**: La Home MUST adottare la composizione informativa **B — Home Bilanciata**. La sua
  intestazione MUST contenere il controllo di navigazione del periodo prima del blocco KPI. Le sezioni
  primarie MUST comprendere KPI Entrate e Uscite come primi due KPI, affiancati nella prima riga
  del layout ordinario, e Risparmi nella seconda riga in card autonoma più grande e visivamente
  principale, con importo e percentuale quando definibile. La tipografia è adattiva senza rapporto
  dimensionale rigido; il reflow accessibile di FR-001 prevale sulla disposizione a due righe,
  preservando ordine logico e importi completi. Le sezioni primarie comprendono inoltre il grafico
  delle spese commutabile tra Barre e Torta secondo FR-005 e FR-007. Le sezioni secondarie MUST
  comprendere Budget, Prossime uscite, Debiti, Investimenti, Movimenti recenti e Conti; tutti i
  sei moduli MUST restare presenti e visibili nella Home su mobile, tablet e desktop. I moduli
  secondari MUST NOT essere sostituiti automaticamente da soli collegamenti, nascosti dietro
  pannelli espandibili non approvati o eliminati, e la loro presenza non autorizza nuove
  funzionalità, KPI, formule o aggregazioni finanziarie. La presentazione MUST usare una griglia
  responsive su desktop e una colonna verticale ordinata su mobile; numero di colonne, breakpoint,
  ordine puntuale, compattezza, altezze, densità e spaziature restano da definire. La composizione MUST preservare comportamenti, fonti dati,
  calcoli, stati e destinazioni esistenti, senza modificare il dominio finanziario, il ledger,
  l'offline-first, il backup, il Local Hub o gli identificatori tecnici.

## FR-to-Scenario Traceability

La matrice seguente collega ogni requisito funzionale a scenari di accettazione effettivamente
presenti nella specifica. I riferimenti `USn-Sx` indicano la User Story n e lo scenario x al suo
interno; la presenza di uno scenario non implica che il test applicativo sia già stato eseguito.

| FR     | Sintesi                                                                              | Scenari o vincoli esistenti              | Testabilità documentale | Lacuna o verifica futura                                            |
| ------ | ------------------------------------------------------------------------------------ | ---------------------------------------- | ----------------------- | ------------------------------------------------------------------- |
| FR-001 | Entrate e Uscite sono i primi due KPI                                                | US1-S1, US1-S4, US4-S12                  | Completa                | Verifica reale del reflow                                           |
| FR-002 | Risparmi prominente con importo e percentuale                                        | US1-S2, US1-S3                           | Completa                | Percentuale non definibile da verificare                            |
| FR-003 | Nessun KPI patrimonio netto sopra i KPI principali                                   | US1-S1                                   | Completa                | Controllo visuale futuro                                            |
| FR-004 | Proiezioni esistenti; `expected` incluso in KPI Home, Budget distinto                | US1-S1, US1-S4                           | Completa                | Verificare matrice stati, split, valute e precisione                |
| FR-005 | Grafico Barre/Torta Top 3 + Altre sulle spese pertinenti, inclusi gli `expected`     | US2-S1, US2-S2, US2-S15, US4-S8          | Completa                | Verificare dataset completo, residuo esatto e accessibilità         |
| FR-006 | Navigazione mese/anno e popover accessibile                                          | US2-S3–S14, US2-S23–S60, US4-S13–S14     | Parziale                | Browser, screen reader, date estreme e responsive                   |
| FR-007 | Legenda, descrizione, tabella e separatori grafici                                   | US2-S1, US2-S2, US2-S15, US4-S8          | Completa                | Test reale di grafici e contrasto                                   |
| FR-008 | Navigazione mobile Home/Movimenti/+ /Analisi/Menu                                    | US3-S1, US3-S3                           | Completa                | Verifica su viewport reale                                          |
| FR-009 | Inserimento movimento fullscreen dal comando +                                       | US3-S2                                   | Completa                | Test applicativo futuro                                             |
| FR-010 | Uso da 320 px a desktop senza overflow                                               | US4-S1, US4-S11, US4-S12, US4-S14        | Parziale                | Misure e reflow sui componenti reali                                |
| FR-011 | Equivalenza Light/Dark/automatico                                                    | US4-S3, US4-S5, US4-S6                   | Parziale                | Contrasto e rendering reali                                         |
| FR-012 | Reduced motion e assenza di animazioni decorative                                    | US4-S4, US4-S7                           | Completa                | Verifica runtime futura                                             |
| FR-013 | Offline, loading, errore, ledger vuoto e dati parziali                               | US2-S11–S14, US2-S16–S21, US4-S4, US4-S6 | Parziale                | Segnali offline/partial non ancora verificati                       |
| FR-014 | Brand, palette, tipografia e ruoli cromatici approvati                               | US4-S5–S11                               | Parziale                | Rendering, font fallback, logo master e contrasto                   |
| FR-015 | Preservazione di dati, identificatori e infrastruttura                               | US1-S4, US2-S7, US2-S35                  | Completa                | Migrazioni e regressioni future                                     |
| FR-016 | Requisito diretto: nome visibile `Home`, identificativo tecnico `overview` invariato | US4-S3/S13 (contesto indiretto)          | Completa                | T016/T043 verificano nome su desktop/mobile e route/hash preservato |
| FR-017 | Home Bilanciata con sei moduli secondari presenti                                    | US4-S12, US4-S15                         | Parziale                | Colonne, breakpoint, densità e ordine puntuale                      |

Le verifiche indicate come future richiedono componenti o dati sintetici reali e non sono dichiarate
come già eseguite.

### Palette cromatica approvata per la progettazione documentale

La seguente base cromatica Light/Dark è approvata per la progettazione documentale della direzione
Financial Precision. I valori sono ruoli approvati per questa specifica e non costituiscono ancora
un design system completo né autorizzano modifiche a CSS o design token.

| Ruolo                      | Light     | Dark      |
| -------------------------- | --------- | --------- |
| Background                 | `#F7FAFA` | `#0B1E24` |
| Surface                    | `#FFFFFF` | `#122C33` |
| Text primary               | `#102A30` | `#E4F0F0` |
| Text secondary             | `#40565A` | `#B3C9C9` |
| Primary petrolio           | `#123B46` | `#8CB8BE` |
| Income / savings           | `#0F6B55` | `#6FD0A9` |
| Expense / coral funzionale | `#A94438` | `#F09A8D` |
| Focus                      | `#0B5D6B` | `#A9E4E7` |

**Ruoli Chart approvati per la progettazione documentale:**

| Serie                 | Light     | Dark      | Semantica                                       |
| --------------------- | --------- | --------- | ----------------------------------------------- |
| Chart 1               | `#123B46` | `#8CB8BE` | Prima categoria nell'ordine decrescente         |
| Chart 2               | `#0F6B55` | `#6FD0A9` | Seconda categoria nell'ordine decrescente       |
| Chart 3               | `#A94438` | `#F09A8D` | Terza categoria nell'ordine decrescente         |
| Chart Other / `Altre` | `#5A6B70` | `#C9D5D6` | Somma delle categorie restanti, quando presenti |

I ruoli Chart sono associati all'ordine delle categorie e non rappresentano errore, entrata,
uscita, risparmio o successo. Devono essere usati con legenda, etichette, separatori nella Torta
e tabella accessibile; il colore non può essere l'unico mezzo di riconoscimento. La validazione
percettiva su componenti reali, Light/Dark, scala di grigi, viewport 320 px, zoom 200%, tastiera e
tecnologie assistive resta obbligatoria. Pattern o texture non sono approvati automaticamente e
devono essere valutati soltanto se etichette, legenda e separatori non risolvono ambiguità reali.

**Stati applicativi approvati:**

| Ruolo   | Light     | Dark      | Surface Light | Surface Dark |
| ------- | --------- | --------- | ------------- | ------------ |
| Error   | `#B42318` | `#FFB4AB` | `#FDECEA`     | `#3A2223`    |
| Warning | `#8A4B00` | `#F4C47A` | `#FFF4DB`     | `#3A301F`    |
| Success | `#0B5D4D` | `#79D2B7` | `#E7F5EF`     | `#17352F`    |
| Info    | `#075985` | `#8CC9E8` | `#E7F3F7`     | `#18333D`    |
| Offline | `#2C5F68` | `#9BC7CF` | `#E7F1F2`     | `#19343A`    |

`Error` indica un errore applicativo reale e non una spesa o un saldo negativo. `Warning` indica
attenzione senza implicare necessariamente un errore. `Success` è distinto da `Income / savings`.
`Info` è neutro. `Offline` richiede una rilevazione attendibile e non equivale a indisponibilità
di Local Hub o sincronizzazione. Il testo sulle superfici mantiene `Text primary` già approvato,
salvo futura decisione documentata e verifica dei contrasti. La validazione su componenti reali,
trasparenze, overlay, focus, zoom, responsive e modalità automatica resta obbligatoria.

**Bordi e stati interattivi approvati:**

| Ruolo            | Light     | Dark      |
| ---------------- | --------- | --------- |
| Border subtle    | `#A5BBBE` | `#49666B` |
| Border strong    | `#55777D` | `#8AAEB3` |
| Hover surface    | `#E8F0F1` | `#1B3A42` |
| Pressed surface  | `#D9E6E8` | `#244A52` |
| Selected surface | `#DDECEE` | `#1F4650` |
| Disabled text    | `#5B7074` | `#859DA1` |
| Disabled surface | `#E7EFF0` | `#20383D` |

`Focus` mantiene `#0B5D6B` in Light e `#A9E4E7` in Dark. Border subtle è esclusivamente
decorativo e non può rappresentare da solo il confine di un controllo interattivo. Border strong
è destinato ai confini funzionali percepibili, con verifica sul componente reale. Hover, pressed,
selected e disabled devono essere comunicati anche tramite stato, testo, icona o attributi
accessibili. Disabled deve corrispondere a un controllo realmente non interattivo quando previsto.
La validazione futura deve includere Light, Dark, zoom 200%, mobile, focus, overlay e trasparenze.

### Tipografia Financial Precision approvata

La strategia tipografica approvata è **B — Inter Variable + JetBrains Mono Variable**. Inter Variable
è il carattere di interfaccia per titoli, navigazione, pulsanti, testi, etichette e messaggi. JetBrains
Mono Variable è riservato agli importi finanziari e alle colonne numeriche per cui l'allineamento è
realmente utile. Le percentuali usano Inter con cifre tabulari tramite `font-variant-numeric:
tabular-nums` o un'equivalente funzionalità OpenType verificata. Nessuna terza famiglia è approvata.

La strategia non modifica le regole del dominio: importi e percentuali mantengono segno, separatori,
valuta, precisione e formattazione locale già esistenti, inclusa `it-IT` quando applicabile. Non si
usa il font monospaziato per microcopy, etichette, messaggi o testo generale. La verifica documentale
ha rilevato le dipendenze e gli import presenti in `apps/web/package.json`, `apps/web/src/main.tsx`,
`packages/ui/src/styles.css` e `packages/ui/src/FinancialAmount.tsx`; la disponibilità degli asset
fisici, il rendering reale e il comportamento di caricamento non sono considerati verificati.

#### Scala Balanced approvata come riferimento documentale

| Ruolo                      | Mobile | Tablet | Desktop |    Peso | Famiglia                            |
| -------------------------- | -----: | -----: | ------: | ------: | ----------------------------------- |
| Microtesto non prioritario |  12/16 |  12/16 |   13/18 |     500 | Inter Variable                      |
| Etichetta                  |  13/18 |  13/18 |   14/20 | 550–600 | Inter Variable                      |
| Corpo                      |  16/24 |  16/24 |   16/24 |     400 | Inter Variable                      |
| Testo enfatizzato          |  18/26 |  18/26 |   18/26 |     600 | Inter Variable                      |
| Titolo sezione             |  20/26 |  22/28 |   24/30 |     700 | Inter Variable                      |
| Titolo pagina              |  28/34 |  32/38 |   40/44 |     700 | Inter Variable                      |
| KPI finanziario            |  28/34 |  32/38 |   40/44 | 700–750 | JetBrains Mono Variable per importi |
| Percentuale finanziaria    |  14/20 |  15/22 |   16/24 |     600 | Inter Variable, cifre tabulari      |

I valori sono approvati come riferimento documentale per Financial Precision e non costituiscono
CSS pronto all'applicazione, token o breakpoint approvati. Il layout deve essere riorganizzato
prima di ridurre indiscriminatamente gli importi; segno, decimali, valuta e separatori devono
restare leggibili e nessun valore può essere troncato o occultato. Le etichette finanziarie
essenziali non devono essere trattate come microtesto decorativo. `clamp()`, breakpoint e la
strategia CSS concreta restano da verificare.

Restano da validare sui componenti reali scala e comportamento responsive a 320, 375, 390, 768,
1024 e 1440 px, zoom 200%, preferenza testo grande, Light/Dark/automatico, importi lunghi o
negativi, valute, percentuali, `Non disponibile`, focus, tastiera, tecnologie assistive, rendering
effettivo delle famiglie, fallback, font-display, CLS, caching PWA e prima apertura offline. La
strategia approvata non autorizza modifiche a CSS, font, dipendenze o codice.

### Layout e spaziature Financial Precision approvati

La direzione documentale approvata è **B — Balanced Layout**. La Home deve mantenere la gerarchia
Financial Precision con Entrate e Uscite come primi due KPI, affiancate quando lo spazio effettivo
consente una lettura completa e accessibile, e con reflow verticale condizionale nell'ordine
Entrate, Uscite quando necessario. Nel layout ordinario Entrate e Uscite occupano la prima riga;
Risparmi segue nella seconda in card autonoma più grande e visivamente principale, con importo e
percentuale quando definibile. La tipografia è adattiva senza rapporto dimensionale rigido e il
reflow accessibile prevale sulla disposizione a due righe, preservando l'ordine Entrate → Uscite →
Risparmi e importi, segni, decimali e valute completi. Nessun KPI di patrimonio netto è collocato
sopra Entrate e Uscite. Non sono introdotti misure, breakpoint, token o colori ulteriori.

Le spaziature seguenti sono riferimenti documentali approvati:

| Ruolo                | Valore   |
| -------------------- | -------- |
| Gutter mobile        | 16–24 px |
| Gutter tablet        | 24 px    |
| Gutter desktop       | 32 px    |
| Gap tra card         | 16 px    |
| Gap tra sezioni      | 24 px    |
| Padding interno card | 20–24 px |

Gli intervalli non determinano automaticamente un valore per ogni viewport e non costituiscono
token CSS, breakpoint o strategia tecnica di reflow. La leggibilità degli importi, l'accessibilità,
l'ordine assistivo e l'assenza di overflow prevalgono sulla conservazione rigida del padding. La
validazione dipende dai componenti reali, dal rendering Light/Dark/automatico, dal testo grande,
dal zoom 200%, dai font effettivi e dai test con tastiera e tecnologie assistive.

### Out of Scope

- Modifica delle formule finanziarie, dei saldi, del ledger, delle entità o delle invarianti.
- Modifica del database persistente, dei backup, del Local Hub, della sincronizzazione o delle
  migrazioni.
- Scelta di ulteriori codici HEX e token semantici non ancora approvati, strategia CSS concreta,
  breakpoint, rendering/fallback o master vettoriale.
- Rinomina tecnica da NEXORA a Bilriva.
- Nuove funzionalità di Analisi, Budget, Conti, Investimenti o gestione categorie non necessarie
  per la Home.
- Implementazione applicativa, piano esecutivo, rilascio e modifica di codice in questa bozza.

### Key Entities

- **Riepilogo del periodo**: rappresenta entrate, uscite, risparmio e percentuale del periodo
  selezionato, con regole di segno e disponibilità definite dal dominio esistente.
- **Periodo finanziario**: identifica il mese o intervallo visualizzato e consente il passaggio tra
  periodi supportati senza modificare il ledger.
- **Andamento mensile**: rappresenta la composizione delle spese per categoria del periodo
  selezionato in forma a barre o a torta, con descrizione accessibile e stato vuoto quando non ci
  sono dati.
- **Navigazione primaria**: rappresenta le destinazioni Home, Movimenti, inserimento movimento,
  Analisi e Menu nella modalità mobile approvata.
- **Stato della Home**: distingue loading ed errore della shell, ledger vuoto, periodo senza
  movimenti, dati locali disponibili offline e dati parziali, preservando il backend e il contesto
  finanziario scelti; la presentazione dei casi non ancora implementati resta da definire.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In tutti gli scenari con dati validi, il 100% dei KPI mostrati dalla Home coincide
  con le proiezioni finanziarie esistenti e nessun saldo o movimento viene modificato dalla
  consultazione.
- **SC-002**: In una verifica della Home a 320 px, 768 px, 1024 px e 1440 px, lo scroll orizzontale
  aggiuntivo è pari a zero e tutti i contenuti prioritari sono raggiungibili.
- **SC-003**: In una verifica con tastiera e tecnologia assistiva, il 100% dei controlli di periodo,
  tipo di grafico e navigazione mobile ha nome accessibile, focus visibile e stato percepibile.
- **SC-004**: Il passaggio Barre/Torta e il cambio periodo mantengono invariati tutti i valori
  finanziari in almeno due periodi sintetici, con esito verificabile senza confronti manuali
  ambigui.
- **SC-005**: In modalità offline, Light, Dark e `prefers-reduced-motion`, la Home conserva il
  100% delle funzioni documentate per consultazione, comunicando ogni stato non disponibile.
- **SC-006**: Il percorso mobile Home → `+` apre l'inserimento movimento fullscreen con un solo
  comando e senza introdurre un menu intermedio.
- **SC-007**: Una revisione documentale conferma che nessun requisito introduce HEX, font, formula,
  rinomina tecnica o modifica a database, backup, Local Hub o ledger non approvata.

## Assumptions

- Le formule, i segni, la gestione dei trasferimenti, gli annullamenti, le valute e la definizione
  del periodo restano quelli del dominio e delle proiezioni esistenti.
- La valuta predefinita resta EUR e la formattazione utente resta `it-IT`, salvo contratti già
  applicabili a valute diverse.
- La Home riusa dati reali o dati sintetici esplicitamente autorizzati; non usa dati fittizi per
  mascherare errori di persistenza.
- La navigazione tra periodi riguarda soltanto periodi supportati dal prodotto e non implica
  modifica o generazione di dati; un periodo futuro o privo di dati mostra uno stato vuoto o non
  disponibile.
- L'approvazione del workflow Bilriva autorizza questa specifica documentale, non l'implementazione.

## Approved Decisions

- Logo: Bilriva variante C.
- Famiglie cromatiche: blu petrolio, verde smeraldo e corallo.
- Home: Entrate e Uscite sono i primi due KPI; sono affiancate nella prima riga quando lo spazio è
  sufficiente e passano verticalmente nell'ordine Entrate, Uscite quando necessario per leggibilità,
  accessibilità e assenza di overflow; nel layout ordinario Risparmi segue nella seconda riga in
  card autonoma più grande e visivamente principale. Tipografia adattiva senza rapporto dimensionale
  rigido e reflow accessibile preservano importi completi e ordine Entrate → Uscite → Risparmi;
  nessun KPI patrimonio netto è posto sopra i KPI principali.
- Grafici: commutazione barre/torta e navigazione tra periodi; entrambe le modalità usano lo stesso
  dataset Top 3 + `Altre` quando presenti, con ordinamento decrescente e totale delle spese invariato.
- Mobile: Home, Movimenti, `+`, Analisi, Menu; inserimento movimento fullscreen.
- Riconciliazione HOME-012-B: approvazione esplicita del Passo 265 confermata nel mandato 266,
  completata nel Passo 267. Menu è una pagina dedicata; il `+` apre direttamente Nuovo movimento
  fullscreen, senza QuickActionSheet intermedio, long press, gesti nascosti o menu multipli.
  Le cinque funzioni restano raggiungibili nelle rispettive sezioni attraverso Menu, senza una
  nuova sezione Azioni rapide: Conti/Nuovo conto usa `#accounts?create` e conserva l'apertura diretta
  dell'editor; Budget usa `#budgets` e conserva sezione e comando di creazione; Diario finanziario
  usa `#journal` e conserva le azioni senza registrazione automatica; Prestiti usa `#loans` con
  gestione di creazione/modifica; Investimenti usa `#investments` con gestione delle posizioni.
  L'accesso alla sezione non equivale alla creazione diretta; nessuna destinazione o funzione è
  eliminata e nessuna route o callback nuova è approvata. FR-008, FR-009, US3-S2 e SC-006 restano
  invariati; realizzazione tecnica cross-surface e compatibilità runtime richiedono autorizzazione
  e verifiche separate. Questa precisazione non introduce requisiti o scenari aggiuntivi.
- Responsive: mobile, tablet e desktop.
- Nomenclatura visibile: `Home` su desktop e mobile; route e identificatori tecnici invariati.
- Periodo attendibilmente privo di movimenti pertinenti inclusi dalla matrice FR-004: Entrate,
  Uscite e Risparmi a zero; percentuale `Non disponibile`; stato contestuale "Nessun movimento in
  questo mese" al posto del grafico, con navigazione e azioni autorizzate disponibili e senza
  generazione automatica di dati. I soli movimenti `expected` pertinenti sono inclusi e impediscono
  di classificare il periodo come vuoto; dati assenti o non verificabili non equivalgono a zero.
- Offline: indicatore discreto "Offline · Dati locali" soltanto con rilevazione attendibile, dati
  locali consultabili, nessun blocco e distinzione esplicita da Local Hub e sincronizzazione.
- Dati parziali: mostrare soltanto valori verificabili, usare `Non disponibile` per dati non
  attendibili e presentare un avviso contestuale non bloccante, senza ricostruzione automatica o
  sostituzione del backend. La rilevazione e la verifica dell'affidabilità restano da definire.
- La presentazione dei dati parziali è approvata; la disponibilità di un segnale affidabile per
  rilevarli e verificarli resta una dipendenza tecnica aperta.
- Direzione visiva: **A — Financial Precision**, con identità sobria, precisa, moderna e affidabile;
  gerarchia basata su tipografia, allineamento e spaziatura; priorità alla leggibilità finanziaria;
  superfici essenziali; decorazioni ridotte; uso controllato di blu petrolio, verde smeraldo e
  corallo; coerenza Light/Dark; accessibilità e responsive. La direzione non approva ulteriori HEX
  o token, la strategia CSS concreta, i breakpoint, il rendering/fallback o il master vettoriale
  del logo; la scala Balanced è approvata come riferimento documentale separato.
- Strategia tipografica: **B — Inter Variable + JetBrains Mono Variable**. Inter Variable è
  riservato a titoli, navigazione, pulsanti, testi, etichette, messaggi e percentuali; JetBrains
  Mono Variable è limitato a importi finanziari e colonne numeriche che richiedono allineamento;
  le percentuali usano cifre tabulari. Nessuna terza famiglia tipografica è approvata; scala,
  pesi, rendering, fallback, CLS, caching PWA e prima apertura offline restano da validare.
- Scala tipografica documentale: **B — Balanced**, con font-size, line-height e pesi per ruolo
  documentati nella sezione `Scala Balanced approvata come riferimento documentale`. I valori sono
  approvati come riferimento progettuale, non come CSS pronto all'applicazione; la validazione
  reale responsive, tipografica, di reflow e di caricamento resta obbligatoria.
- Layout e spaziature documentali: **B — Balanced Layout**, con gutter mobile 16–24 px, gutter
  tablet 24 px, gutter desktop 32 px, gap tra card 16 px, gap tra sezioni 24 px e padding interno
  card 20–24 px. Gli intervalli sono riferimenti documentali; valori definitivi, token CSS,
  breakpoint e strategia tecnica di reflow restano da validare.
- Palette documentale Light/Dark: sono approvati Background, Surface, Text primary, Text secondary,
  Primary petrolio, Income / savings, Expense / coral funzionale e Focus con i valori HEX riportati
  nella sezione dedicata.
- Stati applicativi Light/Dark: sono approvati Error, Warning, Success, Info e Offline con le
  superfici dedicate e i valori HEX riportati nella sezione dedicata. Gli stati restano distinti
  dai significati finanziari e devono essere comprensibili anche senza colore.
- Bordi e stati interattivi Light/Dark: sono approvati Border subtle, Border strong, Hover surface,
  Pressed surface, Selected surface, Disabled text e Disabled surface con i valori riportati nella
  sezione dedicata. Focus mantiene i valori già approvati; Border subtle resta decorativo e la
  validazione sui componenti reali è ancora necessaria.
- Ruoli Chart Light/Dark: sono approvati Chart 1, Chart 2, Chart 3 e Chart Other/`Altre` con i
  valori riportati nella sezione cromatica dedicata. Sono associati all'ordine delle categorie e
  non a significati finanziari o applicativi; legenda, tabella accessibile e separatori nella Torta
  sono obbligatori per la futura validazione.
- Reflow adattivo KPI: l'affiancamento di Entrate e Uscite è preferenziale quando accessibile; il
  reflow verticale nell'ordine Entrate, Uscite è il fallback condizionale quando necessario per
  contenere integralmente gli importi, mantenere accessibilità e prevenire overflow. Il principio è
  approvato, mentre componente React, soglie, misurazioni e strategia tecnica restano da validare.
- Composizione Home: è approvata **B — Home Bilanciata**. KPI Entrate/Uscite e Risparmi
  rispettano HOME-004-C riconciliata al Passo 265 e confermata nel mandato 266: prima riga ordinaria
  Entrate/Uscite affiancate, seconda riga Risparmi in card autonoma più grande e visivamente principale,
  tipografia adattiva senza rapporto rigido, importi completi e reflow di FR-001 prevalente.
  KPI, selettore del periodo nell'intestazione prima del blocco KPI e grafico Barre/Torta
  costituiscono le sezioni primarie; Budget, Prossime uscite,
  Debiti, Investimenti, Movimenti recenti e Conti restano presenti e visibili come sezioni
  secondarie. Nessuna funzionalità è eliminata e nessun pannello espandibile è approvato. Sono inoltre
  approvati il selettore prima del blocco KPI, il formato adattivo delle etichette del periodo,
  l'ancoraggio adattivo con fallback responsive e la griglia desktop con colonna verticale mobile;
  restano da definire posizione puntuale, abbreviazioni letterali, dimensioni, breakpoint, ordine
  puntuale, compattezza, densità, spaziature e dettagli tecnici del reflow.
  - Selettore del periodo: è approvato il modello **C — Frecce precedente/successivo più selezione
    diretta mese/anno tramite popover dedicato**, collocato nell'intestazione Home prima del blocco
    KPI. Le frecce cambiano il periodo di un mese per attivazione e il popover consente di raggiungere
    periodi distanti senza selezionare un giorno. La struttura interna approvata è **C**: un campo
    numerico consente di selezionare direttamente l'anno e una griglia visibile contiene tutti i dodici
    mesi dell'anno selezionato;
    mese e anno restano temporanei fino ad `Applica`, mentre `Annulla` conserva il periodo attivo.
    Il formato approvato è **A**: mese e anno come
    etichetta primaria; per i periodi con giorno di inizio diverso da 1, anche l'intervallo finanziario
    effettivo completo come informazione secondaria. L'intervallo proviene dalla semantica del dominio
    esistente e non introduce formule UI. Nel popover mese/anno la selezione è temporanea: `Applica`
    rende attivo il periodo e aggiorna i contenuti dipendenti, mentre `Annulla` conserva il periodo
    attivo precedente. Le frecce restano immediate e spostano il periodo di un mese senza richiedere
    `Applica`; nessuna azione modifica ledger, formule o persistenza. `Escape` e clic/tocco esterno
    annullano e chiudono; `Applica` conferma e chiude; `Annulla` scarta e chiude. Il focus iniziale
    entra nel controllo, la chiusura da tastiera torna al trigger e la sola perdita del focus non
    produce effetti. Il valore del campo anno deve essere validato secondo i periodi supportati dal
    dominio esistente e non deve cambiare il periodo attivo prima di `Applica`; l'elemento interno
    preciso del focus, l'implementazione tecnica, la struttura
    HTML/ARIA, l'apertura, il posizionamento, le dimensioni e le verifiche responsive/accessibilità
    restano da definire.
  - Focus iniziale del popover: all'apertura il focus entra nella griglia dei dodici mesi e raggiunge
    il mese corrispondente al periodo attivo in quel momento. Il campo anno resta raggiungibile con
    tastiera e tocco; l'apertura non modifica periodo attivo, KPI, grafico o altri dati e il focus non
    equivale automaticamente alla selezione del mese. La struttura tecnica e la navigazione interna
    restano da definire.
  - Navigazione da tastiera nella griglia: le frecce spostano soltanto il focus; Invio o Spazio sul
    mese focalizzato modificano soltanto la selezione temporanea. Il periodo attivo, KPI e grafico
    cambiano esclusivamente dopo `Applica` valido; focus, selezione temporanea e periodo attivo restano
    distinti e le frecce esterne della Home mantengono il loro comportamento immediato.
  - Griglia adattiva dei mesi: la disposizione approvata è **C**. Usare quattro colonne e tre righe
    quando lo spazio consente leggibilità e accessibilità; passare a tre colonne e quattro righe quando
    quattro colonne non le garantiscono. Tutti i dodici mesi restano presenti e visibili, senza overflow
    orizzontale, preservando focus logico, selezione temporanea, periodo attivo e dati. Breakpoint,
    misure ed etichette restano da definire; la mappatura direzionale segue la disposizione effettiva.
  - Navigazione direzionale della griglia: Destra e Sinistra muovono il focus soltanto tra celle adiacenti
    della stessa riga e si arrestano alla prima o ultima colonna; Su e Giù muovono il focus soltanto verso
    la cella corrispondente della riga adiacente e si arrestano alla prima o ultima riga. Non è consentito
    avvolgimento o passaggio automatico di riga tramite Destra/Sinistra. La mappatura segue la disposizione
    effettiva a quattro o tre colonne; le frecce modificano solo il focus, mentre Invio/Spazio selezionano
    temporaneamente e `Applica` conferma.
  - Navigazione Tab nella griglia: è approvata la modalità **A**, con un solo punto Tab nella griglia
    dei dodici mesi. Un solo mese è raggiungibile dalla sequenza di tabulazione in un dato momento;
    Tab esce verso il controllo successivo e Shift+Tab torna al controllo precedente senza attraversare
    tutti i mesi. La griglia non deve intrappolare il focus; le frecce gestiscono il movimento interno,
    Invio/Spazio la selezione temporanea e soltanto `Applica` valido aggiorna il periodo attivo.
  - Rientro del focus nella griglia: durante la stessa apertura del popover, il focus torna all'ultimo
    mese focalizzato dopo un'uscita con Tab o Shift+Tab, senza modificare selezione temporanea, periodo
    attivo, KPI o grafici. Una nuova apertura riparte dal mese del periodo attivo allora corrente e non
    riutilizza la posizione precedente; non è prevista persistenza tra aperture.
  - Navigazione Home/End nella griglia: è approvata la modalità **A**. Home sposta soltanto il focus su
    Gennaio ed End soltanto su Dicembre dell'anno temporaneamente visualizzato, sia nella griglia 4×3
    sia nella 3×4. I tasti non modificano selezione temporanea, anno, periodo attivo, KPI o grafici,
    non attivano `Applica` e non chiudono il popover.
  - Pattern progettuale della griglia: è approvata la soluzione **A** con dodici pulsanti HTML nativi e
    un solo punto Tab. Focus, selezione temporanea e periodo attivo restano distinti; la semantica
    concreta dello stato selezionato, l'algoritmo tecnico del focus e l'eventuale riesame tramite ARIA
    Grid restano subordinati a verifiche reali. Non sono approvati codice, prototipi o nuove dipendenze.
  - Comunicazione accessibile della selezione temporanea: ogni pulsante mantiene un nome accessibile
    stabile per il mese e deve comunicare la selezione temporanea con semantica appropriata al ruolo
    nativo, senza dipendere dal solo colore. `aria-pressed` è soltanto un candidato da valutare; non
    sono approvati attributi ARIA definitivi, ruoli alternativi o messaggi live automatici.
  - Etichette dei mesi: è approvata la modalità **C**. Il nome accessibile resta sempre completo e
    stabile in italiano; il testo visivo usa preferibilmente il nome completo e ricorre ad abbreviazioni
    comprensibili soltanto quando necessarie per leggibilità e reflow. Tutti i dodici mesi restano
    visibili; abbreviazioni letterali, soglie e misure restano dettagli tecnici da definire.
  - Popover adattivo: è approvata la modalità **B**. Il popover mantiene un rapporto riconoscibile con
    il selettore, preferisce l'ancoraggio quando lo spazio lo consente e adatta posizione o presentazione
    su viewport strette senza overflow o clipping, preservando focus, errori e comandi. Non sono approvati
    automaticamente fallback full-screen/full-width, dialog, focus trap, librerie o collision strategy.
  - Moduli secondari della Home Bilanciata: è approvata la modalità **B**. Budget, Prossime uscite,
    Debiti, Investimenti, Movimenti recenti e Conti restano presenti, visibili ed espansi; la presentazione
    usa una griglia responsive su desktop e una colonna verticale ordinata su mobile. Numero di colonne,
    breakpoint, ordine puntuale, densità, altezze e spaziature restano da definire senza ridurre funzionalità.
- Validazione progressiva dell'anno: la digitazione temporaneamente incompleta è consentita senza
  errore definitivo prematuro; `Applica` resta disponibile per il tentativo e la validazione completa
  precede la conferma, usando i contratti del dominio inclusi i casi estremi. Periodi non validi o non
  supportati vengono rifiutati mantenendo aperto il popover, mostrando un messaggio contestuale
  accessibile e conservando il periodo attivo e i contenuti precedenti; la correzione e il nuovo
  tentativo sono possibili senza riaprire il popover. Nessuna correzione automatica è approvata.
- Focus dopo `Applica` non valido: il popover resta aperto, la selezione temporanea, il periodo attivo
  e i dati finanziari restano invariati; il focus raggiunge il primo controllo effettivamente
  responsabile dell'errore, normalmente il campo anno quando l'errore riguarda l'anno. Il messaggio è
  semanticamente associato al controllo e annunciabile con tecnologie assistive. La correzione e il
  nuovo tentativo sono possibili senza riaprire il popover; errori su altri controlli non spostano il
  focus indiscriminatamente sul campo anno.

## Open Decisions Requiring Clarification

- Validare la distinguibilità percettiva dei ruoli Chart sui componenti reali, incluse scala di
  grigi, deficit di percezione del colore, segmenti piccoli, Light/Dark, viewport 320 px, zoom,
  tastiera e tecnologie assistive.
- Decidere se e quali pattern o texture siano necessari dopo i test reali; non sono approvati come
  requisito predefinito.
- Validare i ruoli applicativi e cromatici sui componenti reali, incluse trasparenze, overlay,
  focus, zoom, responsive e modalità Light/Dark automatica.
- Verificare rendering reale, fallback, font-display, CLS, caching PWA, prima apertura offline,
  valori lunghi, 320, 375, 390, 768, 1024 e 1440 px, zoom 200%, testo grande e Light/Dark per
  la strategia tipografica e la scala Balanced approvate; verificare inoltre il componente React
  reale, le misurazioni delle card con CSS definitivo, soglie e strategia tecnica di reflow,
  reflow effettivo, focus, tastiera e tecnologie assistive.
- Validare il rendering responsive del Balanced Layout e scegliere i valori specifici negli
  intervalli di gutter e padding documentati, senza introdurre breakpoint o token CSS non approvati.
- Definire abbreviazioni e trattamento tipografico delle date nell'etichetta primaria e
  nell'intervallo secondario, senza modificare il formato A approvato.
- Definire l'implementazione tecnica del focus management, mantenendo il ritorno al trigger dopo le
  chiusure da tastiera.
- Definire la modalità esatta di apertura, la struttura HTML/ARIA e il reflow del contenuto interno,
  senza riaprire la semantica approvata di chiusura e applicazione.
- Definire il testo definitivo dei messaggi, il trattamento tecnico dei valori non numerici, il tipo
  HTML e la modalità mobile del campo, il
  comportamento di Invio, i limiti effettivi agli estremi del dominio, la struttura ARIA e le verifiche
  reali; la validazione completa avviene su `Applica` e un errore mantiene aperto il popover senza
  modificare il periodo attivo.
- Definire breakpoint, misure e disposizione tecnica della griglia dei dodici mesi, mantenendo la scelta
  adattiva già approvata tra quattro colonne/tre righe e tre colonne/quattro righe, senza introdurre una
  selezione obbligatoria del giorno.
  - Definire la semantica concreta dello stato selezionato e la navigazione interna tra campo anno e
    griglia, mantenendo approvati i nomi accessibili completi e stabili, le abbreviazioni visive
    adattive, i dodici pulsanti HTML nativi come riferimento progettuale, il singolo punto Tab, il
    rientro sull'ultimo mese focalizzato nella stessa apertura, Home su Gennaio, End su Dicembre, la
    mappatura direzionale, l'arresto ai bordi, il focus separato, la selezione con Invio/Spazio e la
    conferma tramite `Applica`. Restano aperti l'attributo o la semantica ARIA concreta, inclusa la
    valutazione di `aria-pressed`, e la validazione reale; `aria-selected`, `aria-current`,
    `aria-checked`, ruoli alternativi e messaggi live non sono approvati automaticamente. ARIA Grid
    resta soltanto un'alternativa da riesaminare se le verifiche reali evidenziano insufficienze.
- Definire la posizione puntuale del controllo combinato rispetto al titolo Home, oltre alla posizione
  già approvata prima dei KPI.
- Definire dimensioni e disposizione responsive delle frecce e della selezione diretta, senza
  introdurre nuovi breakpoint o token non approvati.
- Definire dimensioni, soglie, collision detection, tecnologia di posizionamento e comportamento
  tecnico del fallback responsive del popover su viewport stretti, inclusi zoom 200% e testo grande,
  mantenendo l'ancoraggio adattivo approvato e senza introdurre automaticamente un focus trap.
- Definire numero di colonne, breakpoint, ordine puntuale, compattezza, altezze, densità e spaziature
  dei sei moduli secondari, mantenendo approvate la griglia responsive desktop, la colonna verticale
  mobile, la loro presenza visibile ed espansa e l'assenza di sostituzione con soli collegamenti.
- Validare il reflow e la presenza visibile dei moduli secondari sui componenti reali a 320 px,
  tablet e desktop, con zoom 200%, testo grande, tastiera e tecnologie assistive.
- Identificare il master vettoriale definitivo del logo Bilriva variante C.
- Validare che il segnale di connettività disponibile sia sufficiente per l'indicatore Bilriva e
  definire il collegamento documentale con la disponibilità del ledger locale.
- Validare la rilevazione e l'affidabilità dei dati parziali senza introdurre automaticamente uno
  stato applicativo non esposto dal codice attuale.

Le fonti applicative già verificate per FR-004 e FR-005 sono `packages/domain/src/services/ledgerReports.ts`,
`apps/web/src/dashboard/buildDashboardViewModel.ts` e `apps/web/src/analytics/buildAnalyticsViewModel.ts`.

## Constraints and Governance

- Questa specifica è documentale e non autorizza implementazione, pianificazione esecutiva,
  rilascio, commit, push o merge.
- Ogni implementazione futura dovrà rispettare Constitution Bilriva v0.3.0, il workflow
  `Approved — Documentation Only` e una successiva autorizzazione separata del Gate E.
- Eventuali modifiche a persistenza, ledger, backup, Local Hub, sincronizzazione o identificatori
  richiedono una specifica dedicata, migrazioni compatibili e test di rollback.
