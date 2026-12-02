# PASSO 9.2.7-A1 — TypeScript Contract Verification

## Esito

**TYPESCRIPT CONTRACT VERIFIED — PASS**

The verification used the official package `tsconfig.json` and a temporary fixture removed after compilation. No production contract, permanent test, manifest, dependency or lockfile was changed.

## Baseline and commands

- Branch: `codex/home013-a1-contract-hardening`
- Main: `5cf7c6e0452d40dd571150578dc748cff65a6e16`
- Current candidate: `3e69ac903d9a7b5bef616302cd0f1ad516cfce44`
- Contract checkpoint: `90e7f9d83d5cba220adccf44bf61dd31a69b3e3d`
- Command: `tsc -p packages/ledger-contracts/tsconfig.json --pretty false`
- TypeScript configuration: package config extending `tsconfig.base.json`; strict options inherited and fixture included by `src/**/*.ts`.

## Independent fixture

The temporary fixture imported public exports and contained:

```ts
type Assert<T extends true> = T;
type IsNever<T> = [T] extends [never] ? true : false;
type AlternativeScopes = readonly ["accounts"] | readonly ["categories"];
type RejectAlternativeScopes = Assert<IsNever<BatchFor<AlternativeScopes>>>;
type OpenRest = readonly ["accounts", ...LedgerCollection[]];
type RejectOpenRest = Assert<IsNever<BatchFor<OpenRest>>>;
type RejectBroad = Assert<IsNever<BatchFor<NonEmptyCollections>>>;
const alternativeBatch: BatchFor<AlternativeScopes> = { accounts: [] };
```

The compiler produced exactly the expected assignment diagnostic for `alternativeBatch` (TS2322: object not assignable to `never`), exit code 1. The independent `Assert<IsNever<...>>` aliases produced no diagnostic, proving that union, open-rest and broad scopes evaluate to `never`. After removing the intentionally failing assignment fixture, the official package typecheck exited 0. Existing permanent `@ts-expect-error` directives produced no TS2578 under the official config.

## Results

| Criterion | Fixture/control | Expected | Result |
|---|---|---|---|
| Union tuple `BatchFor` | `IsNever<AlternativeScopes>` | `never` | PASS |
| Concrete union assignment | `alternativeBatch` | TS2322 rejection | PASS |
| Open rest | `IsNever<OpenRest>` | `never` | PASS |
| Broad scope | `IsNever<NonEmptyCollections>` | `never` | PASS |
| Precise single/multiple tuple | `preciseBatch`, request | infer exact keys | PASS |
| Provenance scope | `TransactionalProvenance<["accounts"]>` | exact scope | PASS |
| Coherent result | `TransactionalReadResult` | batch/provenance aligned | PASS |
| `read` inference | `NeutralTransactionalReadPort.read` | precise request accepted | PASS |
| Package official typecheck | after fixture removal | exit 0 | PASS |
| TS2578 | package config | none | PASS / not reproduced |

Baseline RED evidence from the earlier diagnostic artifact was not recompiled in this working tree because the mandate forbids altering the candidate and no authenticated artifact download was available locally. The current falsifiable compiler evidence is complete for the candidate; no contract defect was found.

Main remains unchanged, the Cargo modification remains unstaged, and no merge or Passo 9.2.7-B was initiated.
