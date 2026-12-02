# PASSO 9.2.7-A1 — HOME-013 Frozen Lockfile Recovery

## Esito

**BLOCKED — local frozen/offline verification unavailable; CI evidence remains authoritative.**

## Baseline and environment

- Working branch: `codex/home013-a1-contract-hardening`
- Local HEAD: `741450056b6e69a152112f831ac1a4060268dcd2`
- Main baseline: `5cf7c6e0452d40dd571150578dc748cff65a6e16`
- Node: `v24.15.0`
- Corepack: `0.34.6`
- Required pnpm: `11.9.0`
- Cargo and all local code changes were preserved and excluded from staging.

## Frozen/offline gate

Command executed:

```text
corepack pnpm install --frozen-lockfile --offline --ignore-scripts
```

Result: exit code `1`. Corepack attempted to download pnpm 11.9.0 and failed with `getaddrinfo ENOTFOUND registry.npmjs.org`. `corepack pnpm --version` failed with the same error. No pnpm 11.9.0 executable or usable Corepack/store cache was available in the runtime.

Lockfile SHA-256 before and after: `419AB10BD85396AB2A96C581E4EF4C52A5BEF8E7300F2D2B5418694EE535D16B` (unchanged). Static importer inspection remains consistent with `@nexora/domain: workspace:*`, but it is not a substitute for the frozen gate.

## Integrity and prior evidence

The HOME-013 correction remains identifiable and unchanged:

- `TransactionalReadPort.ts`: `786346DAEA176D8A54151EBBBF1DDA380F944FC97A2F3EA1320186BD98DDAFBA`
- `TransactionalReadPort.test.ts`: `FAFDA9AB246FD8AA0E0BAB46A48B2A112AAE740B6C8AFCC00A537E29EE62DAC2`

Prior GitHub Actions evidence recorded a successful frozen install in run `46930048056`; this report records the local failure and does not replace or reinterpret that CI evidence. HOME-013, CP1, CP4 and T033 remain open. Passo 9.2.7-B is not authorized.

## Governance and final state

Context-sync validation passed previously; no code, lockfile, dependency, Cargo, application or configuration file was modified. Only this report and the handoff pointer are intended for publication. The next required action is an authorized rerun in an environment with pnpm 11.9.0 available or registry access restored.
