# PASSO 9.2.7-A1 — HOME-013 Contract Hardening & Acceptance Tests

## Esito

**PASS WITH RESERVATIONS** — il contratto neutro è stato irrigidito e i gate del perimetro modificato sono verdi. Restano le riserve del repository: lint/format globale hanno errori preesistenti fuori scope, il backend producer/adapter non è implementato e la verifica runtime SQLite/OPFS resta da eseguire nel passo successivo.

## Baseline e governance

- Branch: `main`
- Baseline locale/remota: `6d823ccd8770c1c6940fe4c29157440044212d7a`
- `apps/web/src-tauri/Cargo.toml`: modifica preesistente preservata e non inclusa.
- Router: `localized_bug`, profilo `STANDARD`, rischio dati `low`, limite iniziale 12 file.
- Skill applicate: `nexora-router`, `nexora-context-sync`, `nexora-testing`, `nexora-database`, `nexora-docs`, `commit-and-push`.
- Fonti: `.codex/state/current-task.md`, `roadmap-progress.md`, `repository-map.md`, `docs/CURRENT_SOURCES.md`, contratto HOME-013 e handoff precedente.

## Modifiche

`TransactionalReadRequest` ora richiede un tipo di collezioni non vuoto e preciso; tuple con elemento union, tuple union e scope allargati sono rifiutati conservativamente (Strategy A). `BatchFor` non può più produrre mappe parziali o falsamente complete da scope imprecisi. Sono stati aggiunti test runtime fail-closed per input malformati e test TypeScript per i casi positivi/negativi. Nessun producer, adapter, persistenza o consumer applicativo è stato modificato.

## Gate eseguiti

| Gate | Risultato |
|---|---|
| Package typecheck | PASS |
| Package test | PASS — 9 test |
| Package build | PASS |
| Package ESLint | PASS |
| Package Prettier | PASS |
| Monorepo typecheck | PASS |
| Monorepo build | PASS |
| Regressioni mirate HomeFinancialSnapshot/LedgerSnapshot + contract | PASS — 20 test |
| `codex:validate` | PASS — 17 route |
| context-sync | PASS |
| `git diff --check` | PASS |
| Monorepo lint | FAIL su errori preesistenti fuori scope; nessun errore residuo nel package |
| Monorepo format:check | FAIL su 388 file preesistenti fuori scope; package pulito |

La rete del registry non era disponibile durante il secondo tentativo Corepack (`ENOTFOUND registry.npmjs.org`); i gate sono stati completati con gli eseguibili già presenti in `node_modules`, senza installare o aggiornare dipendenze.

## Matrice LC01–LC30

| ID | Evidenza | Stato | Limitazione |
|---|---|---|---|
| LC01 | typecheck request base | VERIFIED | static |
| LC02 | typecheck scope non vuoto | VERIFIED | static |
| LC03 | typecheck tuple esatta | VERIFIED | static |
| LC04 | typecheck full HOME tuple | VERIFIED | static |
| LC05 | test union member rifiutato | VERIFIED | compile-time |
| LC06 | test union tuple rifiutato | VERIFIED | compile-time |
| LC07 | test scope widened rifiutato | VERIFIED | compile-time |
| LC08 | runtime null/undefined | VERIFIED | unit |
| LC09 | runtime forma non-array | VERIFIED | unit |
| LC10 | runtime flag storico falso | VERIFIED | unit |
| LC11 | runtime elemento non stringa | VERIFIED | unit |
| LC12 | runtime scope incompleto | VERIFIED | unit |
| LC13 | runtime full scope | VERIFIED | unit |
| LC14 | BatchFor mappe Account/Category | VERIFIED | type assertion |
| LC15 | BatchFor tuple parziale | VERIFIED | static |
| LC16 | BatchFor tuple completa | VERIFIED | static |
| LC17 | BatchFor union member | VERIFIED | static |
| LC18 | BatchFor union tuple | VERIFIED | static |
| LC19 | request readonly | VERIFIED | static |
| LC20 | result coherent branch | VERIFIED | unit/type |
| LC21 | result non-coherent branch | VERIFIED | unit/type |
| LC22 | provenance vietata su branch non coerente | VERIFIED | unit/type |
| LC23 | batch vietato su branch non coerente | VERIFIED | unit/type |
| LC24 | port read-only dichiarativa | VERIFIED | type assertion |
| LC25 | full HOME collections preservate | VERIFIED | type assertion |
| LC26 | import ledger domain types | VERIFIED | build |
| LC27 | strict TypeScript | VERIFIED | package typecheck |
| LC28 | no runtime dependency aggiunta | VERIFIED | package build |
| LC29 | adapter/backend invariati | VERIFIED | diff review |
| LC30 | contratti finanziari invariati | VERIFIED | diff review |

## Matrice CH01–CH20

| ID | Verifica | Stato |
|---|---|---|
| CH01 | input null | VERIFIED |
| CH02 | input undefined | VERIFIED |
| CH03 | input primitivo | VERIFIED |
| CH04 | proprietà collections assente | VERIFIED |
| CH05 | collections stringa | VERIFIED |
| CH06 | collections non-array | VERIFIED |
| CH07 | historicalDataRequired false | VERIFIED |
| CH08 | elemento non stringa | VERIFIED |
| CH09 | scope incompleto | VERIFIED |
| CH10 | full scope accettato | VERIFIED |
| CH11 | tuple accounts/transactions | VERIFIED |
| CH12 | tuple con categorie esclusa | VERIFIED |
| CH13 | elemento union escluso | VERIFIED |
| CH14 | tuple union non allargata | VERIFIED |
| CH15 | tuple readonly larga esclusa | VERIFIED |
| CH16 | full tuple type preserved | VERIFIED |
| CH17 | coherent result | VERIFIED |
| CH18 | non-coherent result | VERIFIED |
| CH19 | port declarative/read-only | VERIFIED |
| CH20 | regression snapshots Home/Ledger | VERIFIED |

## Criteri C01–C06

| Criterio | Stato | Evidenza |
|---|---|---|
| C01 type safety | PASS | typecheck + negative cases |
| C02 runtime validation | PASS | 9 package tests |
| C03 precision/invarianti | PASS static | nessuna formula o storage toccata |
| C04 regressioni | PASS | 20 test mirati |
| C05 quality gate globale | PASS WITH RESERVATIONS | lint/format globali preesistenti |
| C06 handoff/documentazione | PASS | questo rapporto + LATEST |

## Riserve e rollback

HOME-013 non è approvato integralmente: la fonte dati reale SQLite/OPFS e l'adapter producer restano da integrare e verificare. Il rollback consiste nel revert del commit di questa fase; nessuna migrazione o dato utente è stato toccato.

Prossima autorizzazione minima: Passo 9.2.7-B per l'integrazione/verifica dell'adapter, con runtime isolato e gate database dedicati.
