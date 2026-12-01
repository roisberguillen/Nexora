# PASSO 9.2.7-R2 — HOME-013 — Transactional Contract Finalization

**Mandate ID:** `PASSO-9.2.7-R2-HOME013-CONTRACT-FINALIZATION-2026-12-01`

## Esito

**PASS — CONTRACT READY FOR IMPLEMENTATION APPROVAL**

Le sei riserve R1-01–R1-06 sono risolte a livello di specifica. La direzione E resta **APPROVED — EXPLICIT USER APPROVAL**; la forma seguente è **PROPOSED — PENDING USER APPROVAL**. Nessuna implementazione è stata eseguita.

## Baseline e routing

- Branch: `main`
- HEAD locale/remoto: `130f00e451de13e902d19e9782fda264fa378426`
- Working tree: soltanto `apps/web/src-tauri/Cargo.toml`, preesistente ed escluso
- File non tracciati: nessuno
- Router: `documentation`, profilo `ECONOMY`, rischio `low`
- Gate pertinenti: context-sync, validatori documentali, format check, `git diff --check`

Skill applicate: `nexora-router`, `nexora-context-sync`, `nexora-docs`, `nexora-database`, `nexora-testing`, `quality-gates`, `commit-and-push`.

## Fonti e fatti verificati

Consultati `AGENTS.md`, `CURRENT_SOURCES.md`, architettura, modello dati, stato Codex, routing policy, dossier R1/9.2.5/9.2.6/9.2.7, `HomeFinancialSnapshot.ts`, `LedgerRepository`, `SqliteDatabase`, repository SQLite, worker OPFS, IndexedDB, bridge Tauri e InMemory.

SOURCE VERIFIED: `@nexora/application` possiede il contratto Home; `@nexora/database` non dipende da application; SQLite/OPFS possiede `operationTail`, transazione e worker serializzato; IndexedDB possiede transazioni multi-store; Tauri possiede bridge transaction-bound; nessun produttore HOME-013 è implementato.

## R1-01 — Ownership definitiva

Raccomandazione concreta: nuovo package **`@nexora/ledger-contracts`**, percorso **`packages/ledger-contracts/`**, soltanto dopo mandato implementativo separato. Responsabilità: tipi neutri di collezione, richiesta, batch, metadata e risultati infrastrutturali. Dipende soltanto da `@nexora/domain`; non dipende da React, Home, SQLite WASM, IndexedDB, Tauri o application.

Export pubblico candidato: `@nexora/ledger-contracts`. `@nexora/application` re-esporta soltanto i tipi applicativi già pubblici o adapter compatibili. `@nexora/database` e `@nexora/database-tauri` importano i contratti neutri; nessun Database→Application. Composition root: `apps/web` seleziona il ledger e compone l’adapter Home.

Stato package/workspace/tsconfig: **PROPOSED**, non creato né verificato compilando. Il grafo futuro è aciclico per costruzione, ma l’assenza di cicli sarà verificata solo dopo l’introduzione.

## R1-02/R1-03/R1-04 — Contratto completo e type safety

Blocco TypeScript candidato, documentale e non compilato:

```ts
import type {
  Account, Budget, Category, InvestmentPosition, Loan,
  RecurringRule, Transaction, TransactionSplit, Transfer,
} from "@nexora/domain";

export interface LedgerCollectionMap {
  readonly accounts: readonly Account[];
  readonly transactions: readonly Transaction[];
  readonly transfers: readonly Transfer[];
  readonly transactionSplits: readonly TransactionSplit[];
  readonly categories: readonly Category[];
  readonly investmentPositions: readonly InvestmentPosition[];
  readonly budgets: readonly Budget[];
  readonly loans: readonly Loan[];
  readonly recurringRules: readonly RecurringRule[];
}
export type LedgerCollection = keyof LedgerCollectionMap;
export type NonEmptyCollections = readonly [LedgerCollection, ...LedgerCollection[]];
export interface TransactionalReadRequest<C extends NonEmptyCollections = NonEmptyCollections> {
  readonly collections: C;
  readonly historicalDataRequired: true;
}
export type BatchFor<C extends readonly LedgerCollection[]> = {
  readonly [K in C[number]]: LedgerCollectionMap[K];
};
export interface TransactionalProvenance<C extends readonly LedgerCollection[]> {
  readonly backend: "opfs-sqlite-wasm" | "indexeddb" | "tauri-sqlite" | "in-memory";
  readonly ledgerIdentity: string;
  readonly readIdentity: string;
  readonly scopeEvidence: C;
  readonly historicalDataProvided: true;
  readonly transactionalEvidence: "backend-transaction-complete";
  readonly applicationRevision?: number;
}
export type TransactionalReadErrorCode =
  | "capability-missing" | "scope-incomplete" | "transaction-failed"
  | "read-failed" | "write-during-read" | "ledger-changed"
  | "connection-closed" | "request-obsolete";
export type TransactionalReadResult<C extends readonly LedgerCollection[]> =
  | { readonly status: "coherent"; readonly batch: BatchFor<C>; readonly provenance: TransactionalProvenance<C> }
  | { readonly status: "unsupported"; readonly reason: "capability-missing" | "scope-incomplete" }
  | { readonly status: "invalidated"; readonly reason: "write-during-read" | "ledger-changed" | "connection-closed" | "request-obsolete" }
  | { readonly status: "failed"; readonly code: "transaction-failed" | "read-failed" };
export interface NeutralTransactionalReadPort {
  readonly read<C extends NonEmptyCollections>(
    request: TransactionalReadRequest<C>,
  ): Promise<TransactionalReadResult<C>>;
}
```

Il tipo mapped impedisce l’omissione statica delle chiavi richieste nel risultato `coherent`; la validazione runtime deve rifiutare tuple vuote, duplicati, collezioni sconosciute, scope incompleto e array allargati non verificabili. I rami non coerenti non contengono `batch` né provenance positiva. La porta è dichiarativa, senza callback esterna, SQL, reader o scritture.

## R1-05 — Provenance e lifecycle

| Scenario | ledgerIdentity | readIdentity | Risultato |
|---|---|---|---|
| prima apertura | nuova sessione opaca | nuova | coherent se transazione completa |
| lettura successiva | invariata nella sessione | nuova | coherent/invalidated |
| chiusura | invalida | invalida | invalidated connection-closed |
| riapertura stesso archivio | nuova generazione di sessione | nuova | non si riusa la precedente provenance |
| cambio archivio/backend | nuova | nuova | invalidated ledger-changed |
| restore riuscito | nuova generazione | nuova | le provenance precedenti sono obsolete |
| restore fallito | invariata se rollback riuscito | nuova solo per lettura successiva | failed transaction-failed |
| scrittura concorrente | invariata | quella lettura resta valida sul proprio snapshot | coherent, poi eventuale obsolescenza applicativa |
| errore intermedio/timeout | invariata o invalidata dal backend | non pubblicata | failed/invalidated |
| richiesta annullata/obsoleta | invariata | non pubblicata | request-obsolete solo se rilevabile |

`requestKey` resta application-only; `applicationRevision` non prova isolamento. Nessun path o dato personale diventa identità.

## R1-06 — Scope storico e mapping Home

`historicalDataRequired: true` significa lettura completa delle nove collezioni senza filtro temporale implicito. Array vuoto è valido solo per una collezione letta realmente; non letta, non supportata, errore e archivio vuoto restano distinguibili.

L’adapter application conserva `HomeFinancialSnapshot.ts`, traduce periodo/valuta/giorno iniziale in contesto applicativo, richiede le nove chiavi, verifica `scopeEvidence` e traduce: coherent→coherent; capability/scope→unsupported; invalidazioni→invalidated; errori→failed. `request-obsolete` resta applicativo se non rilevabile dal backend.

## Compatibilità backend

| Backend | Percorso futuro | Limiti |
|---|---|---|
| SQLite/OPFS | producer su `runInTransaction`/worker/`operationTail` | runtime OPFS e provenance da provare |
| IndexedDB | readonly multi-store con auto-close/abort | lifetime e concorrenza da provare |
| Tauri | producer tramite `transactionId` e bridge dedicato | IPC commit/rollback da provare |
| InMemory | fixture atomica deterministica | non certifica produzione |

API legacy, schema, migrazioni, Money/BigInt, backup, startup e consumer restano invariati e la capability è opzionale.

## Matrice R2-01–R2-20

| ID | Stato | Evidenza / verifica futura |
|---|---|---|
| R2-01 | SPECIFIED | package/path candidati |
| R2-02 | SPECIFIED | ownership e dipendenze |
| R2-03 | PROPOSED | export/re-export da verificare |
| R2-04 | SPECIFIED | blocco TypeScript completo, non compilato |
| R2-05 | SPECIFIED | quattro risultati discriminati |
| R2-06 | SPECIFIED | batch assente nei rami non coerenti |
| R2-07 | SPECIFIED | collection map |
| R2-08 | SPECIFIED | mapped `BatchFor<C>` |
| R2-09 | SPECIFIED | non-empty, duplicati e scope runtime |
| R2-10 | SPECIFIED | nessuna callback esterna |
| R2-11 | PROPOSED | backend controlla transazione |
| R2-12 | SPECIFIED | niente SQL/scritture esposte |
| R2-13 | SPECIFIED | ledgerIdentity sessionale |
| R2-14 | SPECIFIED | readIdentity per lettura |
| R2-15 | SPECIFIED | close/reopen/restore |
| R2-16 | SPECIFIED | provenance dopo complete |
| R2-17 | SPECIFIED | mapping Home completo |
| R2-18 | STATIC VERIFIED | capability additiva |
| R2-19 | SPECIFIED | piano e rollback |
| R2-20 | STATIC VERIFIED | gate documentali eseguiti |

NT01–NT24 del dossier R1 sono riconciliati: ownership, type map, risultati e mapping sono `SPECIFIED`; isolamento, provenance runtime, lifetime reader e compatibilità backend restano `RUNTIME VERIFICATION PENDING`.

## Relazione S01–S20

S01–S12 coprono completezza, storico, relazioni e precisione; S13–S18 coprono concorrenza, errori, rollback e deadlock; S19–S20 coprono legacy e mancata attivazione degli altri backend. Restano test futuri, non eseguiti.

## Piano implementativo futuro

- **Slice A — contratto neutro:** creare package solo con mandato separato; export, boundary check, typecheck e contract tests; rollback rimozione package/import.
- **Slice B — SQLite/OPFS:** implementare producer nel repository SQLite usando la transazione esistente, provenance backend e test S01–S20 pertinenti; rollback rimozione adapter senza dati persistenti.
- **Slice C — adapter Home:** tradurre scope e risultati in `HomeFinancialSnapshotResult`, test negativi e legacy; Dashboard esclusa.

Ogni slice richiede autorizzazione autonoma, file candidati espliciti e gate propri. Nessuna slice è stata avviata.

## Quality gate documentali

- Router ufficiale: exit 0, `documentation / ECONOMY`.
- `node scripts/context-sync.mjs`: da eseguire prima della pubblicazione finale.
- Validatore review UI/UX R1: disponibile e già verificato nel precedente handoff; nuova review R2 sarà validata direttamente.
- `git diff --check`: da eseguire prima e dopo lo staging.
- Test applicativi, build, typecheck e runtime: NOT RUN per vincolo documentation-only.

## Stato e decisioni richieste

La direzione E è approvata. Restano da approvare la collocazione concreta `@nexora/ledger-contracts`, il blocco TypeScript candidato e il mandato implementativo successivo. HOME-013, CP1, CP4, T033, Dashboard, indicatore offline, HOME-007 runtime e Passo 9.3 restano aperti; Local Hub sospeso.

`PASSO 9.2.7-R2 — CONTRACT FINALIZATION — HANDOFF PUBLISHED FOR IMPLEMENTATION APPROVAL`
