# PASSO 9.2.7-R1 — HOME-013 — Neutral Transactional Port Specification

**Mandate ID:** `PASSO-9.2.7-R1-HOME013-TRANSACTIONAL-PORT-SPEC-2026-12-01`

## Esito

**PASS — TRANSACTIONAL PORT SPEC READY FOR USER REVIEW**

L’alternativa E è approvata come direzione architetturale. La forma concreta descritta di seguito è **PROPOSED — PENDING USER APPROVAL**. Nessuna interfaccia è stata implementata.

## 1. Baseline

- Branch: `main`
- HEAD locale/remoto: `561ed369fbffa635a9950cb8cbe8bb29ebd96f94`
- Working tree: soltanto `apps/web/src-tauri/Cargo.toml`, preesistente ed escluso
- File non tracciati: nessuno
- Operazioni Git pendenti: nessuna
- Nessun codice, package, schema, migration o contratto esistente modificato

## 2. Approvazione e routing

- Alternativa E: **APPROVED — EXPLICIT USER APPROVAL**
- Router: `localized_bug`, profilo `STANDARD`, rischio dati `low` per la sola specifica
- Limite iniziale: 12 file; test mirati previsti dal router, non applicabili a una specifica non implementativa
- Escalation: attraversamento package, rischio d’integrità o comportamento nondeterministico

Skill applicate: `nexora-router`, `nexora-context-sync`, `nexora-docs`, `nexora-database`, `nexora-testing`, `quality-gates`, `commit-and-push`.

## 3. Ownership raccomandata

La porta neutra deve appartenere a un contratto infrastrutturale condiviso e minimale, non a `@nexora/application` né a `@nexora/domain`. La collocazione concreta resta da approvare; questa specifica non crea un package.

Responsabilità:

| Responsabilità | Proprietario |
|---|---|
| Contratto neutro | package infrastrutturale condiviso da definire |
| Implementazione OPFS | `@nexora/database` |
| Implementazione IndexedDB | `@nexora/database` |
| Implementazione Tauri | `@nexora/database-tauri` tramite porta SQLite |
| Fixture InMemory | `@nexora/database` / test adapter |
| Metadata backend e ledger | backend che possiede la connessione |
| Adapter HOME-013 | `@nexora/application` |
| Composizione | `apps/web` / apertura del ledger |
| Consumer finale | Dashboard soltanto con mandato successivo |

## 4. Grafo AS-IS e TO-BE

```text
AS-IS
apps/web → application → domain
apps/web → database → domain
apps/web → database-tauri → database → domain
HomeFinancialSnapshotCapability è solo in application.

TO-BE proposto
apps/web → application(Home adapter) → neutral transactional port
                                      ↘ database SQLite/OPFS
                                      ↘ database IndexedDB (futuro)
                                      ↘ database-tauri (futuro)
                                      ↘ InMemory fixture (futuro)
```

Il grafo degli import resta aciclico; il flusso runtime passa dal ledger già aperto e non dalla conoscenza della Home nel database.

## 5. Forma candidata della porta

La forma preferita è una lettura batch tipizzata e circoscritta, con callback interna al backend e nessun reader esportabile:

```ts
type NeutralCollection =
  | "accounts" | "transactions" | "transfers" | "transactionSplits"
  | "categories" | "investmentPositions" | "budgets" | "loans" | "recurringRules";

interface TransactionalReadRequest {
  readonly collections: readonly NeutralCollection[];
  readonly historicalDataRequired: true;
}

interface TransactionalReadMetadata {
  readonly backend: "opfs-sqlite-wasm" | "indexeddb" | "tauri-sqlite" | "in-memory";
  readonly ledgerIdentity: string;
  readonly readIdentity: string;
  readonly scope: readonly NeutralCollection[];
  readonly transactionalEvidence: "backend-transaction-complete";
}

interface TransactionalReadResult<Batch> {
  readonly status: "coherent";
  readonly batch: Batch;
  readonly metadata: TransactionalReadMetadata;
}

interface TransactionalReadPort<Batch> {
  readonly read<RequestedBatch extends Batch>(
    request: TransactionalReadRequest,
    consume: (batch: RequestedBatch) => Promise<void>,
  ): Promise<TransactionalReadResult<RequestedBatch>>;
}
```

Questa è una dichiarazione concettuale, non compilata. La forma callback impedisce di restituire un reader legato alla connessione; il backend completa e rilascia la transazione prima di produrre il risultato. La versione implementativa dovrà sostituire `Batch` con una mappa tipizzata senza `any` o cast non verificati.

Alternative considerate:

- callback con reader vincolato: buona sicurezza di lifetime, ma rischio di deadlock se il callback riacquisisce la coda;
- richiesta dichiarativa di collezioni: buona neutralità, ma richiede una mappa tipizzata complessa;
- batch tipizzato circoscritto: preferita, perché separa scope, dati e metadata e non espone SQL.

## 6. Scope e completezza

La porta neutra conosce soltanto collezioni infrastrutturali. Una collezione vuota è un risultato valido; una collezione non letta, non supportata o fallita non può essere rappresentata come array vuoto. `historicalDataRequired: true` obbliga il backend a leggere lo storico necessario senza filtrare per periodo.

L’adapter application traduce le nove collezioni Home e verifica che lo scope effettivo coincida con quello richiesto. Periodo, valuta e giorno iniziale restano nel contratto Home e non entrano nella porta neutra.

## 7. Provenance e lifecycle

| Metadata | Proprietario | Generazione | Invalidazione |
|---|---|---|---|
| backend | backend aperto | apertura ledger | cambio backend |
| ledgerIdentity | backend/ledger owner | apertura archivio/sessione | chiusura, restore, cambio archivio |
| readIdentity | backend | per lettura completata | mai riutilizzata |
| scopeEvidence | backend | dopo lettura effettiva | scope incompleto |
| transactionalEvidence | backend | dopo commit/complete | errore, abort, close |
| applicationRevision | application | composizione snapshot | modifica del modello |
| requestKey | application | ricezione richiesta | obsolescenza richiesta |

Identità richiesta e identità lettura non sono equivalenti. Path, dati personali e importi non possono essere identificatori esposti. Nessun identificatore persistente nuovo è autorizzato.

Lifecycle: richiesta → verifica capability → selezione ledger → apertura transazione → lettura completa → completamento/commit → metadata backend → rilascio risorse → adapter application → risultato. Una lettura può essere coerente rispetto al proprio snapshot e non essere più attuale alla pubblicazione UI.

## 8. Errori e mapping HOME-013

| Porta neutra | HOME-013 |
|---|---|
| capability missing / scope unsupported | `unsupported` con `capability-missing` o `scope-incomplete` |
| backend invalidated: write, ledger change, close, obsolete | `invalidated` con il reason già approvato |
| transaction/read failure | `failed` con `transaction-failed` o `read-failed` |
| batch completo + provenance valida | `coherent` |

Nessun errore o risultato parziale contiene uno snapshot certificato. Timeout e cancellazione diventano `invalidated` soltanto se rilevabili dal backend; altrimenti restano `failed` senza inventare nuovi codici.

## 9. Analisi per backend

| Backend | Evidenza | Riutilizzo futuro | Limiti e test |
|---|---|---|---|
| SQLite/OPFS | `runInTransaction`/BEGIN, `operationTail`, worker serializzato | producer sulla connessione OPFS | test S01–S20, worker close/restore, nessuna garanzia cross-tab ancora provata |
| IndexedDB | object store e transazioni atomiche con queue | adapter batch con auto-close | test abort, complete, concurrent context e lifetime transaction |
| Tauri | bridge transaction-bound e `transactionId` in `database-tauri` | porta delegata al bridge dedicato | test commit/rollback IPC e condivisione repository |
| InMemory | fixture e atomic helpers | implementazione di test deterministici | non prova isolamento di produzione |

Nessuna capacità è stata attivata o certificata.

## 10. Compatibilità legacy

La porta è opzionale e additiva. `LedgerRepository`, `readLedgerSnapshot`, startup, consumer esistenti, offline-first, Money/BigInt, schema, migrazioni, backup/restore, identificatori e sincronizzazione restano invariati. In assenza della capability il comportamento legacy continua senza fallback silenzioso o array vuoti certificati.

## 11. Matrice NT01–NT24

| ID | Stato | Verifica futura |
|---|---|---|
| NT01 | SPECIFIED | ownership approvata |
| NT02 | STATIC VERIFIED | dependency-boundary check |
| NT03 | STATIC VERIFIED | workspace graph |
| NT04 | SPECIFIED | nessun Database→Home |
| NT05 | SPECIFIED | contract compile test |
| NT06 | SPECIFIED | legacy regression |
| NT07 | SPECIFIED | optional capability test |
| NT08 | SPECIFIED | typed scope test |
| NT09 | PARTIALLY SPECIFIED | incomplete-scope test |
| NT10 | PROPOSED | runtime transaction proof |
| NT11 | SPECIFIED | type/API negative test |
| NT12 | PROPOSED | reader lifetime test |
| NT13 | PROPOSED | provenance producer test |
| NT14 | PARTIALLY SPECIFIED | identity lifecycle test |
| NT15 | SPECIFIED | unique read identity test |
| NT16 | SPECIFIED | revision/provenance separation test |
| NT17 | SPECIFIED | no-partial-result test |
| NT18 | SPECIFIED | error mapping test |
| NT19 | PROPOSED | lifecycle/invalidations |
| NT20 | PROPOSED | queue/deadlock tests |
| NT21 | RUNTIME VERIFICATION PENDING | OPFS isolated fixture |
| NT22 | RUNTIME VERIFICATION PENDING | IndexedDB transaction fixture |
| NT23 | RUNTIME VERIFICATION PENDING | Tauri/InMemory adapter tests |
| NT24 | SPECIFIED | additive rollback review |

Questa matrice non è un risultato di test.

## 12. Relazione con S01–S20

S01–S12 dipendono dalla completezza dello scope e dalla parità con `LedgerSnapshot`; S13–S18 dipendono da transazione, invalidazione, rollback e assenza di deadlock; S19–S20 dipendono da compatibilità legacy e mancata attivazione degli altri backend. Tutti restano futuri e non verificati runtime.

## 13. Piano implementativo futuro

1. Approvare la forma della porta e la collocazione del contratto neutro; package infrastrutturale candidato, rischio architetturale, rollback solo import/export.
2. Aggiungere export e boundary check; test graph e typecheck.
3. Implementare SQLite/OPFS; rischio transazionale medio, test S01–S20 pertinenti, rollback rimozione adapter.
4. Produrre provenance backend; test lifecycle e invalidation.
5. Integrare adapter application HOME-013; test mapping e legacy.
6. Valutare IndexedDB, poi Tauri e InMemory separatamente.
7. Solo dopo eseguire parità cross-backend e integrazione Home.

Ogni fase richiede mandato separato; nessuna numerazione nuova è approvata da questo dossier.

## 14. Quality gate documentali

- router ufficiale: exit 0, `STANDARD`;
- `node scripts/context-sync.mjs`: exit 0;
- verifica percorsi e fonti: completata;
- `git diff --check`: da eseguire prima dello staging finale;
- test, build, lint e runtime: NOT RUN per vincolo documentation-only.

## 15. Decisioni e riserve

Alternativa E: **APPROVED**. Forma concreta della porta: **PROPOSED — PENDING USER APPROVAL**. Restano aperti HOME-013, Passo 9.2.7 implementativo, CP1 globale, CP4, T033, Dashboard, indicatore offline, riserva runtime HOME-007 e Passo 9.3. Local Hub resta sospeso.

## 16. Stato finale

`PASSO 9.2.7-R1 — TRANSACTIONAL PORT SPEC — HANDOFF PUBLISHED FOR USER DECISION`
