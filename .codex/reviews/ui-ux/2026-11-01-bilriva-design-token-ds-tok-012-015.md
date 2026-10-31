# UI/UX change review — DS-TOK-012–015

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-11-01
Schermata: Bilriva v2 Design System — Decision Register DS-TOK-012–015; nessuna schermata applicativa modificata.
Route: N/A — nessuna route aggiunta o modificata.
Flusso principale: Aggiornamento documentale e tracciabilità delle quattro approvazioni concettuali.
Reviewer/fase: Codex — Review documentale Passo 249.
Modifiche: Il diff del Passo 248 aggiunge fonte Passo 247, quattro righe sintetiche e sezioni DS-TOK-012–015, riepilogo 15/15, dipendenze e governance; aggiorna i rinvii alle approvazioni e rimuove le quattro proposte dall'elenco delle non approvate. Nessuna implementazione.

## Perimetro e baseline

Oggetto: `docs/ux/bilriva-v2/design-token-decision-register.md` e relativo diff rispetto a HEAD.
Branch verificato: `chore/bilriva-speckit`.
HEAD: `cb4a74d247f6e160912630dcbf33aafc23a4b360`.
Index iniziale pulito; registro unico file tracciato modificato, non staged; nessun file non
tracciato, merge o rebase in corso. Directory delle review presente e percorso di questa review
assente prima della creazione. `git diff --check` senza errori; Git segnala soltanto LF→CRLF.
Data verificata: 2026-10-31 23:19:15 UTC, ossia 2026-11-01 00:19:15 Europe/Rome (UTC+01:00).

Fonti consultate nella sessione: `AGENTS.md`, `docs/CURRENT_SOURCES.md`,
`.specify/memory/constitution.md`, `.codex/orchestration/bilriva-ui-ux-workflow.md`,
`.codex/skills/nexora-ui/SKILL.md`, `.codex/skills/quality-gates/SKILL.md`,
`.githooks/pre-commit`, `scripts/validate-ui-ux-review.mjs`, registro corrente e diff completo,
review `2026-10-31-bilriva-design-token-ds-tok-009-011.md`,
`2026-10-31-bilriva-design-token-ds-tok-006-008.md`,
`2026-10-24-bilriva-design-token-decision-register.md`, specifica e checklist Home,
review `2026-10-24-bilriva-home-v2-gate-c.md`.
Il Decision Brief del Passo 246, la conferma diretta dell'approvazione Passo 247 e il rapporto
del Passo 248 sono disponibili nella conversazione. Le review precedenti rimangono storiche:
i loro conteggi descrivono la situazione dei rispettivi passi, non quella attuale.

## Integrità e fonti

| Decisioni | Stato | Fonte |
|---|---|---|
| DS-TOK-001–005 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 227 |
| DS-TOK-006–008 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 235 |
| DS-TOK-009–011 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 241 |
| DS-TOK-012–015 | APPROVED — CONCEPTUAL ARCHITECTURE | Explicit user approval — Passo 247 |

Totale: 15/15 approvazioni concettuali. La fonte è l'utente, non questa review.
Le righe sintetiche e i contratti DS-TOK-001–011 sono preservati. In chiusura di DS-TOK-011
il rinvio è aggiornato per riconoscere le approvazioni separate del Passo 247, senza ampliare
la sua autorità. Le relazioni precedenti della matrice restano presenti; sono aggiunte le
dipendenze delle quattro nuove sezioni. Il riferimento storico a politiche future viene
precisato dal paragrafo seguente: implementazione e validazione restano successive.
Non emergono cancellazioni di contratti approvati o modifiche estranee al mandato.
Approvazione architetturale, persistenza documentale, commit Git, disponibilità tecnica,
migrazione e validazione runtime sono esplicitamente distinti.

## DS-TOK-012 — Versionamento e deprecazione

Il lifecycle è `PROPOSED → APPROVED → ACTIVE → DEPRECATED → RETIRED`:
APPROVED non implica ACTIVE; lo stato di migrazione dei consumer è distinto dallo stato del token.
La deprecazione conserva compatibilità e non determina una rimozione immediata.
Revisione del Design System, versione package e release applicativa restano separate.
Nome, export, struttura e contratti di `nexoraTokens` sono protetti; nessuna sostituzione
automatica HEX/var() viene presunta compatibile.

Alias temporanei richiedono equivalenza semantica. Inventario dei consumer, sostituto,
motivazione, condizioni di uscita, evidenze, comunicazione e rollback precedono un ritiro
autorizzato. Sono contemplati consumer esterni, PWA, client offline e risorse in cache.
Non sono autorizzati rinomina immediata, rimozione legacy, version bump, scadenze fisse o
migrazioni automatiche. Compatibilità e rollback sono verifiche future, non risultati acquisiti.

## DS-TOK-013 — Anti-drift

La tassonomia comprende VALUE DRIFT, SEMANTIC DRIFT, ALIAS DRIFT, THEME DRIFT,
COMPONENT DRIFT e DOCUMENTATION DRIFT, ciascuna con criterio documentale.
Una differenza numerica non prova automaticamente un errore semantico.
CSS mantiene ownership dei valori runtime; adapter TypeScript necessari richiedono mapping
documentato. Inventario di ruoli, consumer, alias, owner e lifecycle, hardcoded, fallback,
specializzazioni e Light/Dark/System sono esaminati progressivamente per superficie.
Le divergenze vengono classificate prima della correzione; eccezioni e riesame sono motivati.
Evidenze statiche e runtime restano distinte.

Nessun generatore, script, lint rule, CI, soglia quantitativa o controllo bloccante è introdotto.
L'automazione richiede autorizzazione distinta; le divergenze CSS/TypeScript non sono dichiarate risolte.

## DS-TOK-014 — Accessibilità

Il contratto riguarda consumer reali e WCAG 2.2 A/AA applicabili, non la sola presenza dei token.
Sono registrati testo ordinario 4,5:1, testo grande 3:1 e non testuale 3:1 dove richiesto,
con applicabilità ed eccezioni; foreground/background reali, alpha, compositing, backdrop,
shadow, immagini, overlay e superfici traslucide devono essere verificati.
Focus visibile e non completamente oscurato, tastiera senza trappole, semantica dei form,
dialog, navigazione, grafici con alternative testuali/tabellari e stati operativi sono contemplati.
Il colore non è l'unico segnale. Sono richiesti zoom, testo al 200%, reflow a 320 CSS px
con eccezioni pertinenti, tecnologie assistive, movimento ridotto e parità Light/Dark/System.

Target AA: 24×24 CSS px o eccezione verificata; il requisito progettuale 44×44 px resta ove previsto.
Focus Appearance 2.4.13 è AAA, non AA. Contrasto misurato, browser, screen reader e reflow
restano verifiche future NON ESEGUITE. Nessuna conformità WCAG o correzione automatica Home è attestata.

## DS-TOK-015 — Semantiche finanziarie

Sono distinti i domini concettuali Financial (income, expense, saving, balance, neutral,
positive/negative display, transfer, budget), Application (success, error, warning, info,
selected, disabled), Operational (offline, sync pending/conflict, Local Hub, backup) e Chart
(serie, categorie, other, confronto, focus/highlight). Non sono nuovi token concreti approvati.

Income ≠ success; expense ≠ error; tone visuale ≠ segno numerico; offline ≠ Local Hub disconnesso;
sync conflict ≠ assenza di rete; Chart color ≠ categoria contabile.
Restano protetti BigInt, minor units, precisione, saldi, segni, ledger, formule, split,
trasferimenti, formatter, view model, backup, sincronizzazione, offline-first e Local Hub.
Testo, etichette, segni e alternative non cromatiche devono preservare il significato.
Nessun mapping concreto, cambiamento di dati o algoritmo, né test finanziario superato è dichiarato.

## Matrice delle undici aree

| Area | ID | Esito | Evidenza / motivazione |
|---|---|---|---|
| Universale | U-249-1 | PASS | Matrice, sezioni e governance riportano 15/15 approvazioni concettuali e fonte Passo 247 per 012–015; fonti precedenti preservate. |
| Mobile | M-249-1 | N/A | Nessuna interfaccia mobile modificata; nessun viewport applicativo provato. |
| Desktop | D-249-1 | N/A | Nessun layout desktop modificato o rendering applicativo verificato. |
| Tablet | T-249-1 | N/A | Nessun layout tablet modificato; orientamento e reflow non provati. |
| Visuale | V-249-1 | PASS | 012 protegge compatibilità e lifecycle; 013 classifica sei drift e mantiene CSS owner; temi e consumer richiedono validazione futura. |
| Ricerca | R-249-1 | N/A | Nessuna modifica a ricerca applicativa, risultati o flussi correlati. |
| Form | F-249-1 | N/A | Nessun form modificato; i requisiti di 014 non sono verifiche dei campi implementati. |
| Feedback | FB-249-1 | PASS | 015 distingue stati Application e Operational, offline da Hub disconnesso e conflitto sync da assenza rete; nessun messaggio runtime testato. |
| Accessibilità | A-249-1 | PASS | 014 documenta soglie, eccezioni, focus, tastiera, target AA/progetto e AAA distinto; tutte le prove sui consumer restano future. |
| Finanza | FN-249-1 | PASS | 015 separa quattro domini e protegge importi, precisione, segni e contratti finanziari; nessun mapping concreto o algoritmo approvato. |
| Performance | P-249-1 | N/A | Nessun runtime, CSS o asset modificato; nessuna misura di prestazioni, CLS o caricamento eseguita. |

Cinque PASS documentali e sei N/A motivati dal perimetro corrente; nessun esito è un test dell'applicazione.

## Home e limiti

Home Gate C resta `Closed — Documentation Baseline Approved (with Reservations)`.
Sono preservati 42 chiarimenti, FR-001–FR-017, checklist 14/16 e riserve R1–R6:
testabilità/accettazione, accessibilità, responsive, dominio/periodi estremi,
stati operativi/dati parziali, identità/rendering/font/PWA/grafici.
Palette Home limitata al proprio perimetro, tipografia e contratti Home rimangono invariati;
adozione progressiva Home first. Le riserve non sono risolte da questa review.
Il diff non tocca documenti Home, codice, preferenze, database o infrastruttura finanziaria.

## Controllo statico ed esito

Il validatore corrente è stato letto, senza importarlo o eseguirlo: manifest esatto,
sei metadati non vuoti, undici aree con ID, PASS/N/A ed evidenze concrete, nessun segnaposto
riconosciuto, dichiarazione P0 ed esito ammesso sono presenti. Il confronto è statico.
L'hook richiama il validatore; nessuno dei due è stato eseguito, neppure in modalità percorso esplicito.

STATIC FORMAT CHECK — COMPLETE

Nessun P0 rilevato nel perimetro documentale. Riserve Home e verifiche runtime rimangono aperte.

P0 aperti: Nessuno
Esito: PASS

PASS limitato alla registrazione documentale: nessuna certificazione WCAG o validazione del prodotto.
Questa review è l'unico file creato nel Passo 249; il Decision Register e le review precedenti
non sono modificati. Nessuno staging, commit, push, planning, task, implementazione, comando
Spec Kit, test, build, lint, validatore, hook, browser, server o richiesta di rete.
Nessun avanzamento automatico al Passo 250.
