# PASSO 9.2.7 — HOME-013 — SQLite/OPFS Transactional Snapshot Producer

## Esito

**BLOCKED**

Il produttore transazionale non è stato implementato perché il package `@nexora/database` non può esporre in modo conforme il contratto `HomeFinancialSnapshotCapability` senza introdurre una dipendenza architetturale o duplicare il contratto pubblico. Il mandato vieta entrambe le soluzioni senza una revisione aggiuntiva.

## Baseline

- Repository: `roisberguillen/Nexora`
- Branch: `main`
- HEAD locale e remoto: `72c112f600f9ff55be9796b2be90e96e0bb5fe98`
- Working tree: modifica preesistente soltanto in `apps/web/src-tauri/Cargo.toml`
- File non tracciati: nessuno
- Operazioni Git pendenti: nessuna
- Cargo preservato e non incluso nello staging

## Routing e governance

- Router: categoria `localized_bug`
- Profilo: `ADVANCED`
- Rischio dati: `medium`
- Test mirati: regression test e typecheck del package
- Skill applicate: `nexora-router`, `nexora-context-sync`, `nexora-database`, `nexora-testing`, `quality-gates`, `commit-and-push`

## Evidenze

- OPFS usa una coda serializzata nel worker e una singola connessione SQLite.
- Il repository SQLite dispone di `operationTail` e di transazioni tramite `runInTransaction` oppure `BEGIN IMMEDIATE` / `COMMIT` / `ROLLBACK`.
- Le nove collezioni Home sono presenti nello schema e nelle letture legacy.
- Il contratto HOME-013 è definito in `@nexora/application`.
- `@nexora/database` dipende da `@nexora/domain` e SQLite WASM, non da `@nexora/application`.
- L’identità del ledger e della lettura non è esposta dal contratto SQLite in forma sufficiente a certificare la provenance richiesta.

## Matrice S01–S20

| ID | Stato |
|---|---|
| S01–S04 | NOT IMPLEMENTED — bloccati dalla dipendenza del contratto |
| S05–S06 | NOT VERIFIED — identità backend non esposta |
| S07–S12 | STATICALLY PLAUSIBLE — schema e letture esistenti, nessun produttore HOME-013 |
| S13–S18 | NOT VERIFIED — manca il produttore transazionale |
| S19 | NOT VERIFIED — nessuna modifica applicata |
| S20 | STATICALLY VERIFIED — nessun altro backend modificato o attivato |

## Quality gate

Non eseguiti: test SQLite, test transazionali, test HOME-013, typecheck, lint, build, runtime OPFS e performance. Il blocco è stato rilevato prima dell’implementazione e non sono stati nascosti fallimenti.

## Modifiche e pubblicazione

Nessun file applicativo o test modificato. Nessun contratto, schema, migrazione o backend alterato. Questo rapporto e il puntatore `LATEST.md` sono gli unici file autorizzati alla pubblicazione.

## Decisione necessaria

Autorizzare una revisione architetturale per:

1. estrarre il contratto in un package neutro comune; oppure
2. definire un adapter autorizzato tra application e database senza duplicazione.

Restano aperti HOME-013 complessivo, CP1 globale, CP4, T033, integrazione Dashboard, indicatore offline e Passo 9.3.

## Stato finale

`PASSO 9.2.7 — SQLITE/OPFS — BLOCKED — HANDOFF PUBLISHED FOR USER REVIEW`
