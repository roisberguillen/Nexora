# PASSO 9.2.7-A — HOME-013 — Neutral Ledger Contract Implementation

**Mandate ID:** `PASSO-9.2.7-A-HOME013-LEDGER-CONTRACTS-IMPLEMENTATION-2026-12-01`

## Esito

**PASS WITH RESERVATIONS**

Il package neutro è implementato, compilato e pubblicato. Le riserve residue riguardano esclusivamente verifiche runtime dei backend, integrazione dei consumer e ampliamento della matrice contrattuale LC01–LC30; nessun backend è stato attivato.

## Baseline e routing

- Baseline iniziale: `main` a `062fc6e2a9f725c038c772e847d35ac3c367611a`
- Working tree iniziale: sola modifica Cargo preesistente
- Router: `localized_bug`, profilo `STANDARD`, rischio dati `low`
- Limite iniziale: 12 file; package isolato entro il perimetro
- Condizioni di escalation: attraversamento package, nondeterminismo, rischio d’integrità

## File implementati

- `packages/ledger-contracts/package.json`
- `packages/ledger-contracts/tsconfig.json`
- `packages/ledger-contracts/src/TransactionalReadPort.ts`
- `packages/ledger-contracts/src/index.ts`
- `packages/ledger-contracts/src/TransactionalReadPort.test.ts`
- `pnpm-lock.yaml` — solo importer workspace del nuovo package

Documentazione pubblicata separatamente in questo handoff e in `LATEST.md`. Cargo non è stato modificato né staged.

## Contratto implementato

`@nexora/ledger-contracts` dipende soltanto da `@nexora/domain` e implementa/esporta:

- `LEDGER_COLLECTIONS`;
- `LedgerCollectionMap` e `LedgerCollection`;
- `NonEmptyCollections`;
- `TransactionalReadRequest`;
- `BatchFor<C>` mapped type;
- `TransactionalProvenance` senza `applicationRevision` o `requestKey`;
- `TransactionalReadErrorCode` senza `request-obsolete`;
- `TransactionalReadResult` con `coherent`, `unsupported`, `invalidated`, `failed`;
- `NeutralTransactionalReadPort` senza callback esterna;
- `validateTransactionalReadRequest` come helper puro, senza accesso a dati o database.

I rami non coerenti escludono `batch` e `provenance` tramite proprietà opzionali `never`. La mappa tipizzata deriva il batch dalle chiavi richieste; tuple non vuote e scope senza duplicati sono richiesti staticamente e verificati runtime dal helper. Gli array allargati non possono soddisfare la tuple non vuota senza una validazione esplicita.

## Riserve C01–C06

| Riserva | Evidenza | Esito | Limite |
|---|---|---|---|
| C01 provenance applicativa | `applicationRevision`/`requestKey` esclusi | RISOLTA | HOME-013 invariato |
| C02 risultati discriminati | quattro rami + `never` + test negativi | RISOLTA | copertura strutturale non esaustiva |
| C03 inferenza | `LedgerCollectionMap`, `BatchFor`, tuple non vuote | RISOLTA | union/widened cases da ampliare |
| C04 errori | codici backend separati; obsolete applicativo | RISOLTA | mapping producer futuro |
| C05 identità/lifecycle | metadata opachi e lifecycle documentati | RISOLTA A LIVELLO CONTRATTUALE | runtime pending |
| C06 quality gate | typecheck, test, build package, lint, format, orchestrator | RISOLTA | pnpm registry richiede accesso rete già concesso; runtime non pertinente |

## Test LC01–LC30

Eseguito un test contrattuale Vitest con **6/6 PASS**: nove collezioni, scope valido/invalido, batch derivato, porta read-only, ramo coherent e divieti sui rami non coerenti. I casi LC01–LC07, LC08–LC10, LC14, LC20–LC25, LC26–LC28 e LC30 sono coperti direttamente o dal typecheck. LC11–LC13 e LC18–LC19 hanno copertura runtime/helper parziale; LC15–LC17 e LC29 sono verificati staticamente o per assenza di import produttivi. Non sono state eseguite prove database.

## Compatibilità e limiti

- Application, Domain, Database, Database-Tauri, Dashboard e API legacy non importano il nuovo package.
- Nessun producer SQLite/OPFS, IndexedDB, Tauri o InMemory è stato creato.
- Nessuna modifica a `HomeFinancialSnapshot.ts`, schema, migrazioni, Money/BigInt o comportamento applicativo.
- Provenance e isolamento transazionale restano `RUNTIME VERIFICATION PENDING`.

## Quality gate

| Comando | Risultato |
|---|---|
| `corepack pnpm install --lockfile-only --ignore-scripts` | PASS, pnpm 11.9.0, lockfile coerente |
| `corepack pnpm --filter @nexora/ledger-contracts typecheck` | PASS |
| `corepack pnpm --filter @nexora/ledger-contracts build` | PASS |
| `corepack pnpm --filter @nexora/ledger-contracts test` | PASS, 6/6 |
| `corepack pnpm typecheck` | PASS, workspace |
| `corepack pnpm lint` | PASS |
| `corepack pnpm format:check` | PASS |
| `corepack pnpm codex:validate` | PASS |
| `node scripts/context-sync.mjs` | PASS |
| `git diff --check` | PASS |

Il primo tentativo sandbox di pnpm era bloccato dal registry; il gate è stato poi eseguito con Corepack e rete autorizzata. Nessun aggiornamento di dipendenze esterne.

## Rollback e prossimi mandati

Rollback: rimuovere il package e il solo importer lockfile, senza toccare dati o API legacy. Il prossimo mandato potrà implementare il producer SQLite/OPFS (Passo 9.2.7-B) e, separatamente, l’adapter applicativo (9.2.7-C).

Restano aperti HOME-013 complessivo, CP1, CP4, T033, SQLite/OPFS runtime, IndexedDB, Tauri, InMemory parity, Dashboard, indicatore offline e HOME-007 runtime. Local Hub resta sospeso.

`PASSO 9.2.7-A — NEUTRAL LEDGER CONTRACT — IMPLEMENTED, VERIFIED AND PUBLISHED FOR USER REVIEW`
