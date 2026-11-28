# BILRIVA — Provenienza degli asset

La tavola PNG fornita dall'utente è l'unica fonte grafica disponibile. La variante C «Più decisa» è stata estratta dalla tavola e usata per simbolo, marchi e icone.

Gli asset in apps/web/public/brand e le icone native generate sono **derived from provided brand board** e **pending official vector master verification**. Non è disponibile un master vettoriale ufficiale indipendente. La risoluzione e l'antialiasing del PNG originale limitano la precisione dei contorni e la resa alle piccole dimensioni.

La sidebar e la schermata di errore iniziale usano il simbolo estratto. Il titolo browser, il manifest, il nome visibile Tauri e le icone web e native usano BILRIVA. Package ID, identificatore Tauri, database e chiavi di storage conservano i valori esistenti. Le icone native sono state generate dal derivato positivo tramite Tauri CLI. La sidebar usa anche il wordmark estratto dalla tavola. I file horizontal.png e compact.png contengono derivazioni raster del marchio.

## Validazione della tavola e dei derivati

La fonte verificata è la tavola PNG originale fornita dall'utente, 1536 × 1024 px. La variante C rimane il riferimento. Il simbolo e il wordmark sono ritagliati e convertiti in raster con trasparenza, mantenendo la geometria della fonte. La versione compatta è stata ricomposta usando il wordmark trasparente, eliminando il rettangolo chiaro residuo. Le icone positive e negative hanno ora contenitori con angoli arrotondati e angoli trasparenti, distinti dalle forme interne. Le dimensioni 16, 32, 48, 180, 192 e 512 px sono state rigenerate con System.Drawing e le icone native tramite Tauri CLI.

La tavola raster limita la precisione dei contorni e non attesta fedeltà vettoriale. Le verifiche Chromium hanno coperto sidebar desktop Light/Dark e menu mobile System chiaro/scuro, manifest e risorse, axe e apertura PWA offline su OPFS e IndexedDB. L'installazione effettiva PWA e la prova dei launcher non sono state eseguite. La verifica assistiva Windows Narrator e le riserve precedenti restano aperte.

La prova Tauri isolata ha creato un piano con identificatore temporaneo
com.rgpictures.nexora.test.<uuid>, distinto da produzione. Il processo ha
avviato la compilazione ma il runner è terminato con
TAURI_ISOLATION_FAILURE=test_database_not_observed. L'avvio nativo, la
persistenza SQLite e il branding della finestra non sono attestati da questa
prova. Packaging e icona dell'eseguibile rimangono NOT RUN.

Nella ripetizione successiva, con tempo esteso, la compilazione Tauri è terminata e il runner ha osservato il database nel profilo temporaneo com.rgpictures.nexora.test.<uuid>. La prima schermata richiedeva recupero; dopo Riprova la Home si è aperta, il seed sintetico è stato salvato e i dati sono rimasti visibili dopo il ricaricamento. Titolo finestra e nome accessibile del marchio risultavano BILRIVA. Il runner ha restituito TAURI_ISOLATION_RESULT=verified. La prova ha usato il server di sviluppo già attivo su 127.0.0.1:5173. Icona della finestra/eseguibile e packaging non sono stati verificati visivamente.

La prima ispezione della cache PWA ha rilevato la vecchia /icon.svg. La configurazione Workbox ora la esclude. In una nuova cache isolata sono presenti 11 asset brand e /icon.svg è assente. Chromium ha interpretato il manifest senza errori, ma installazione e avvio dell'app installata non sono stati eseguiti.
