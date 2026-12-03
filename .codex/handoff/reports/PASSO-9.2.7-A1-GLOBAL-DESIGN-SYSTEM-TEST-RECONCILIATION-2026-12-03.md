# PASSO 9.2.7-A1 — Global Design System Test Reconciliation

## Transactions

`packages/ui/src/styles.css` defines the global body surface as `--color-surface`: light `#f7fafa` (`rgb(247, 250, 250)`) and dark `#0b1e24` (`rgb(11, 30, 36)`). `body` consumes that token directly. The Design Token Decision Register requires shared surfaces and themes to follow the approved semantic tokens. The test now asserts these explicit approved values after selecting the theme and after reload; it does not read values from the DOM or remove persistence/accessibility checks.

## Conti visual baseline

The official verify job failed only the legacy Conti screenshot and the Transactions theme assertions. The Conti snapshot was not changed. The required expected/actual/diff images are not present in the published artifact list for run `47090385577`; therefore no pixel/hash comparison can be claimed here and no new baseline is proposed for acceptance. A separate CI artifact is required before requesting user approval.

## Validation

| Check | Result |
|---|---|
| Transactions expectation mapping | Corrected to approved tokens |
| Transactions targeted runtime test | BLOCKED locally — Playwright webServer requires pnpm/Corepack unavailable in this runtime |
| Conti expected/actual/diff | BLOCKED — verify artifact not published |
| Snapshot replacement | NOT PERFORMED |
| Application code/design tokens | Unchanged |
| HOME-013 / lockfile / dependencies | Preserved |

## Outcome

`PASS WITH RESERVATIONS`. The Transactions test correction is scoped and token-backed. The Conti baseline remains pending explicit visual artifact comparison and separate user approval. No merge is authorized by this mandate; Passo 9.2.7-B remains blocked.
