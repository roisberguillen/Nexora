# PASSO 9.2.7-R — HOME-013 — Architectural Contract Boundary Review

**Mandate ID:** `PASSO-9.2.7-R-HOME013-ARCHITECTURAL-REVIEW-2026-12-01`

## Esito

**PASS — ARCHITECTURAL DECISION READY FOR USER REVIEW**

Il dossier è pronto per la valutazione dell’utente. La raccomandazione seguente è `PROPOSED — PENDING USER APPROVAL` e non autorizza implementazioni.

## 1. Baseline e perimetro

- Repository: `roisberguillen/Nexora`
- Branch: `main`
- HEAD locale/remoto: `00ef00f2219333f9301fa2eb3e2f265f7bbbf8f7`
- Commit di riferimento: `docs(hand-off): publish Passo 9.2.7 blocked review`
- Working tree: soltanto la modifica estranea preesistente `apps/web/src-tauri/Cargo.toml`
- File non tracciati: nessuno
- Operazioni Git pendenti: nessuna
- Nessun codice, test, configurazione, schema o registro decisionale modificato

La modifica Cargo è stata preservata e resta fuori dal perimetro.

## 2. Routing e skill

Router ufficiale:

- Categoria: `localized_bug`
- Profilo: `STANDARD`
- Rischio dati: `low` per la sola revisione documentale
- Limite iniziale: 12 file
- Test pertinenti: regression test e typecheck; non applicabili a questa modalità documentation-only
- Escalation: attraversamento package, nondeterminismo o rischio d’integrità dati

Skill consultate: `nexora-router`, `nexora-context-sync`, `nexora-database`, `nexora-docs`, `nexora-testing`, `quality-gates`, `commit-and-push`.

## 3. Fonti utilizzate

SOURCE VERIFIED:

- `AGENTS.md`
- `docs/CURRENT_SOURCES.md`
- `docs/ARCHITECTURE.md`
- `docs/DATA_MODEL.md`
- `docs/DECISIONS_LOG.md`
- `.codex/state/current-task.md`
- `.codex/state/roadmap-progress.md`
- `.codex/state/repository-map.md`
- `.codex/state/test-evidence.md`
- `.codex/orchestration/routing-policy.yaml`
- `.codex/handoff/LATEST.md`
- dossier 9.2.5, 9.2.6, 9.2.7 e review UI/UX 9.2.7
- manifest e `tsconfig.json` dei package coinvolti
- `packages/application/src/HomeFinancialSnapshot.ts`
- `packages/application/src/LedgerSnapshot.ts`
- `packages/domain/src/repositories/LedgerRepository.ts`
- `packages/database/src/sqlite/SqliteDatabase.ts`
- `packages/database/src/sqlite/SqliteLedgerRepository.ts`
- `packages/database/src/opfs/OpfsSqliteDatabase.ts` e `opfs.worker.ts`
- `packages/database/src/browser/openBrowserLedger.ts`
- `packages/database-tauri/src/openTauriLedger.ts`

## 4. Grafo AS-IS

```text
apps/web
 ├─> @nexora/application ─> @nexora/domain
 ├─> @nexora/database ─> @nexora/domain + sqlite-wasm
 └─> @nexora/database-tauri ─> @nexora/database + @nexora/domain

@nexora/application ─> LedgerRepository (domain)
@nexora/database ─> implementa LedgerRepository (domain)
@nexora/database-tauri ─> implementa SqliteDatabase (database)
OPFS worker ─> una connessione SQLite e requestQueue serializzata
Tauri ─> bridge transaction-bound separato, stesso repository condiviso
```

STATIC VERIFIED:

- non risultano cicli dichiarati nei manifest osservati;
- gli import applicativi sono type/runtime coerenti con i layer descritti in `ARCHITECTURE.md`;
- `HomeFinancialSnapshotCapability` è attualmente posseduta da `@nexora/application`;
- `@nexora/database` non dichiara dipendenza verso `@nexora/application`;
- `openBrowserLedger` è il composition point browser e seleziona OPFS oppure IndexedDB;
- `openTauriLedger` è il composition point nativo e riusa `SqliteLedgerRepository`.

## 5. Rivalutazione del blocco 9.2.7

| Evidenza | Stato | Motivazione |
|---|---|---|
| Contratto HOME-013 in application | SOURCE VERIFIED | Definito in `HomeFinancialSnapshot.ts`. |
| Database senza dipendenza application | SOURCE VERIFIED | Manifest package verificato. |
| Ciclo già dimostrato | NOT VERIFIED | L’assenza della dipendenza non prova da sola un ciclo. |
| Produttore SQLite/OPFS assente | SOURCE VERIFIED | Nessun metodo `readHomeFinancialSnapshot` implementato. |
| Transazioni riutilizzabili | STATIC VERIFIED | `operationTail`, `runInTransaction`/BEGIN-COMMIT e worker serializzato esistono. |
| Provenance completa già disponibile | NOT VERIFIED | Backend kind esiste in alcuni wrapper, identità ledger/read non è una porta condivisa. |

Conclusione: il blocco precedente era tecnicamente prudente, ma la causa precisa è un confine contrattuale non ancora deciso, non un ciclo dimostrato.

## 6. Ownership del contratto HOME-013

| Simbolo | Ownership attuale | Valutazione proposta |
|---|---|---|
| `HomeFinancialSnapshotRequest` | application | Resta application: periodo e contesto Home sono applicativi. |
| `HOME_FINANCIAL_COLLECTIONS` | application | Resta application come scope funzionale esplicito. |
| `HomeFinancialSnapshotScope` | application | Resta application; descrive la proiezione richiesta. |
| `HomeFinancialSnapshot` | application | Resta application; non è un’entità di dominio persistita. |
| `HomeFinancialBackend` | application | Può restare tipo applicativo, alimentato da metadata backend. |
| `HomeFinancialSnapshotProvenance` | application | Resta application con prove ricevute dalla porta infrastrutturale. |
| `HomeFinancialSnapshotErrorCode` | application | Resta application per la discriminazione Home. |
| `HomeFinancialSnapshotResult` | application | Resta application e non deve essere duplicato nei database. |
| `HomeFinancialSnapshotCapability` | application | Resta porta applicativa implementata da un adapter composition-level. |

La proposta evita di spostare il contratto nel dominio: provenance, request key e scope Home non sono invarianti del ledger.

## 7. Alternative architetturali

### A — Package neutro condiviso

PROPOSED. Sposta i tipi condivisi in un package contratti dedicato e lascia application come re-export compatibile. Vantaggi: ownership neutra, nessuna dipendenza inversa, test contrattuali condivisi. Svantaggi: nuovo package e rischio di contenitore generico; richiede workspace/export e migrazione degli import.

### B — Adapter e dependency inversion

PROPOSED. Mantiene il contratto in application e colloca un adapter nel composition root o in un package application-infrastructure autorizzato. Vantaggi: ownership applicativa chiara e nessuna duplicazione. Svantaggi: il database non implementa direttamente la capability; la porta transazionale deve essere esposta in modo sufficiente.

### C — Dipendenza diretta database → application

NOT RECOMMENDED. Tecnicamente possibile senza ciclo evidente nell’AS-IS, ma accoppia infrastruttura a una schermata/use case e rende più fragile IndexedDB/Tauri.

### D — Contratto nel domain

NOT RECOMMENDED. Il dominio possiede entità e invarianti, non provenance backend, request key o stati operativi Home.

### E — Porta transazionale generica + contratto Home applicativo

RECOMMENDED PROPOSAL. Espone una capability infrastrutturale generica per leggere uno scope coerente e metadata di backend/ledger/read; application compone e valida `HomeFinancialSnapshotResult`. Evita che database conosca Home e mantiene un’unica definizione applicativa.

## 8. Matrice comparativa AR01–AR20

Legenda: `SAT` = SATISFIED, `PAR` = PARTIALLY SATISFIED, `NO` = NOT SATISFIED, `NV` = NOT VERIFIED.

| Criterio | A | B | C | D | E |
|---|---|---|---|---|---|
| AR01 Conformità architettura | PAR | SAT | PAR | NO | SAT |
| AR02 Direzione dipendenze | SAT | SAT | PAR | SAT | SAT |
| AR03 Assenza cicli | SAT | SAT | NV | SAT | SAT |
| AR04 Ownership chiara | SAT | SAT | PAR | NO | SAT |
| AR05 Nessuna duplicazione | SAT | SAT | PAR | SAT | SAT |
| AR06 API legacy | PAR | SAT | PAR | PAR | SAT |
| AR07 Riutilizzo SQLite/OPFS | SAT | SAT | SAT | PAR | SAT |
| AR08 IndexedDB futura | SAT | SAT | PAR | PAR | SAT |
| AR09 Tauri futura | SAT | SAT | PAR | PAR | SAT |
| AR10 InMemory/fixture | SAT | SAT | PAR | PAR | SAT |
| AR11 Isolamento transazionale | SAT | SAT | SAT | PAR | SAT |
| AR12 Provenance verificabile | SAT | PAR | PAR | NO | SAT |
| AR13 Separazione Home/database | SAT | PAR | NO | PAR | SAT |
| AR14 Testabilità | SAT | SAT | PAR | PAR | SAT |
| AR15 Manutenibilità | PAR | SAT | NO | PAR | SAT |
| AR16 Impatto package | PAR | PAR | NO | PAR | PAR |
| AR17 Workspace/build | PAR | SAT | PAR | PAR | PAR |
| AR18 Rischio finanziario | PAR | PAR | PAR | PAR | PAR |
| AR19 Reversibilità | PAR | SAT | PAR | PAR | SAT |
| AR20 Estensibilità | SAT | SAT | PAR | NO | SAT |

Le valutazioni `PAR` e `NV` indicano lavoro futuro o prova mancante; non sono gate superati.

## 9. Provenance e identità

La porta futura deve distinguere:

- `backend`: capacità effettivamente aperta, non dichiarata dal chiamante;
- `ledgerIdentity`: identità logica generata dal proprietario del backend e stabile per la sessione del ledger;
- `readIdentity`: identità nuova per ogni lettura completata;
- `scope`: scope richiesto e verificato;
- `transactionalEvidence`: attestazione emessa solo dopo commit/chiusura positiva;
- `applicationRevision`: metadata opzionale, mai prova di isolamento.

NOT VERIFIED: persistenza di un’identità logica OPFS attraverso riaperture, restore e cambio ledger. Non devono essere usati path, dati finanziari o identificatori personali.

## 10. Confine transazionale TO-BE concettuale

```text
request
  → composition root seleziona il ledger già aperto
  → porta infrastrutturale apre una transazione sulla connessione proprietaria
  → lettura completa delle nove collezioni senza Promise.all indipendenti
  → commit/chiusura transazione
  → adapter application valida scope e provenance
  → risultato coherent | unsupported | invalidated | failed
```

Capacità rilevate: SQLite `runInTransaction`/`operationTail`, IndexedDB `withTransaction`/queue, Tauri transaction bridge, InMemory atomic helpers. La prova runtime cross-tab/cross-process resta da eseguire in una fase implementativa separata.

## 11. Raccomandazione

**E — Porta transazionale generica e contratto Home applicativo**

Stato: **PROPOSED — PENDING USER APPROVAL**.

È preferibile perché mantiene la separazione descritta in `ARCHITECTURE.md`, evita che il database dipenda da una schermata, preserva l’export `@nexora/application` e consente adapter distinti per OPFS, IndexedDB e Tauri. A risolvere il blocco sarà una porta infrastrutturale condivisa con metadata verificabili, non una duplicazione del contratto.

## 12. Grafo TO-BE proposto

```text
apps/web
 └─> application Home capability
      └─> neutral transactional port (shared infrastructure contract)
           ├─> database SQLite/OPFS producer
           ├─> database IndexedDB producer (fase futura)
           └─> database-tauri producer (fase futura)
```

Gli import pubblici di `@nexora/application` possono rimanere compatibili tramite re-export. Nessun package o file viene creato da questo mandato.

## 13. Piano futuro proposto

1. Approvare o respingere E.
2. Definire ownership e forma della porta neutra.
3. Verificare export, confini e dipendenze workspace.
4. Implementare il produttore SQLite/OPFS.
5. Eseguire prove transazionali S01–S20 pertinenti.
6. Dimostrare parità con `LedgerSnapshot` e API legacy.
7. Valutare estensioni IndexedDB e Tauri separatamente.
8. Eseguire verifiche cross-backend.
9. Solo dopo, valutare l’integrazione Home.

Questo è un piano proposto, non una numerazione operativa approvata.

## 14. Rischi e rollback

Rischi: ownership ambigua, provenance non dimostrata, deadlock da riacquisizione queue, snapshot misti, accoppiamento improprio e divergenza tra adapter.

Rollback futuro: rimuovere soltanto l’adapter e il wiring della porta, mantenendo intatti `LedgerRepository`, `readLedgerSnapshot`, schema, migrazioni e dati. Nessuna migrazione o identificatore persistente è richiesto dalla proposta.

## 15. Quality gate documentali

- `node scripts/codex-orchestrator.mjs route ...` — exit 0, `STANDARD`.
- `node scripts/context-sync.mjs` — exit 0, required sources verified.
- `node scripts/validate-ui-ux-review.mjs .codex/reviews/ui-ux/2026-12-01-passo-9-2-7-blocked.md` — exit 0.
- `git diff --check` — exit 0; warning CRLF soltanto sulla modifica Cargo preesistente.
- Test applicativi, build, lint e runtime — NOT RUN per vincolo documentation-only.

## 16. Decisioni richieste

- Approvare o respingere l’alternativa E.
- Approvare ownership e forma della porta transazionale neutra.
- Autorizzare un successivo mandato implementativo separato.

Restano aperti HOME-013, Passo 9.2.7 implementativo, CP1 globale, CP4, T033, integrazione Dashboard, indicatore offline, riserva runtime HOME-007 e Passo 9.3. Local Hub resta sospeso.

## 17. Stato finale

`PASSO 9.2.7-R — ARCHITECTURAL REVIEW — READY FOR USER DECISION`
