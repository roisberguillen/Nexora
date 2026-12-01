# PASSO-9.1-HOME007-HOME013-2026-12-01

## Baseline e routing

- Baseline iniziale: `main` / `c4cedde902a1f4b0b646853d1de2bb2bba5c351a`; pre-existing `apps/web/src-tauri/Cargo.toml` preservato.
- Router: `localized_bug`, profilo `STANDARD`, rischio dati `low`, Node equivalent.
- Skill applicate: `nexora-router`, `nexora-context-sync`, `nexora-ui`, `nexora-testing`, `commit-and-push`.

## HOME-007 — risultato

Correzione limitata a `buildDashboardViewModel.ts`: percentuali categorie e `Altre` ora usano arrotondamento BigInt half-up a due decimali. Formatter globale, formule, ledger, split, trasferimenti e altre schermate invariati. Test aggiunti in `buildDashboardViewModel.test.ts`; review UI/UX aggiornata per l'hook.

Commit applicativo: `9aea853` (`fix(home): round expense category percentages`), push su `origin/main` riuscito.

## Verifiche

- Vitest mirato: 2 file, 28 test, **28 passed / 0 failed**.
- TypeScript web (`tsc -p apps/web/tsconfig.json` e node config): **PASS**.
- Vite production build/PWA: **PASS**, warning solo sui chunk >500 kB.
- `git diff --check`: PASS.
- Nessun dato reale usato; nessun test E2E aggiunto o avviato.

HOME-007 è tecnicamente corretto nel codice ma resta **IMPLEMENTED — APPROVAL PENDING**; CP3 non viene approvato automaticamente.

## HOME-013 — risultato

Dossier autonomo completo: [`PASSO-9.1-HOME013-TECHNICAL-MAPPING-2026-12-01.md`](PASSO-9.1-HOME013-TECHNICAL-MAPPING-2026-12-01.md). Include owner, tipi preservati/proposti, lifecycle, invalidation, reliability matrix, transizioni, combinazioni e acceptance tests. Nessuna implementazione T033; CP4 resta pending.

## Riserve e prossimo passo

Restano aperte R1–R6, CP3/CP4/CP8 e verifiche runtime residue (Chromium gestito, screen reader, native SQLite, PWA install/update). Sono richieste le quattro decisioni del dossier HOME-013. Passo 9.2 non avviato.

## Controllo deliverable

La modifica Cargo preesistente non è stata staged. Il push documentale e l'aggiornamento LATEST devono essere eseguiti separatamente dopo la verifica finale di contesto.

