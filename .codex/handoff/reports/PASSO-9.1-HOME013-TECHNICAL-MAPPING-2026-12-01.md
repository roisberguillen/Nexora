# PASSO-9.1-HOME013-TECHNICAL-MAPPING-2026-12-01

## Stato e perimetro

Dossier tecnico autonomo, senza modifica del codice HOME-013. Il mapping è una proposta verificabile: T033 e CP4 restano non approvati. Nessun master di sincronizzazione o fonte remota viene assunto senza evidenza.

## Owner matrix

| Dimensione | Fonte/simboli attuali | Consumatore | Owner proposto | Invalidation |
|---|---|---|---|---|
| Disponibilità applicazione | React lifecycle, `App.tsx` | Shell/Home | application session | unmount, fatal error |
| Ledger disponibile/integrità | `FinancialLedgerStatus` (`empty\|non-empty\|unknown`), repository load | dashboard view-model | ledger repository | reload, read error, incoherent read |
| Valori finanziari | `Money` minor units, `buildDashboardViewModel` | KPI/charts/table | view-model snapshot | period/currency change, write |
| Connettività browser | `OfflineBanner` `online/offline` events | shell banner | browser connectivity observer | browser event |
| Sync/conflitti | nessuna fonte Home dimostrata; Local Hub differito | nessun consumer autorizzato | sync coordinator (futuro) | conflict/recovery |

## Tipi

Attuale (preservato):

```ts
type FinancialLedgerStatus = "empty" | "non-empty" | "unknown";
type BrowserConnectivity = "online" | "offline";
```

Proposta non implementata:

```ts
type OperationalSignal =
  | { kind: "application"; state: "loading" | "ready" | "error" }
  | { kind: "ledger"; state: FinancialLedgerStatus | "partial"; updatedAt?: string }
  | { kind: "values"; state: "available" | "partial" | "unavailable"; sourceRevision?: string }
  | { kind: "browser"; state: BrowserConnectivity }
  | { kind: "sync"; state: "not-configured" | "pending" | "conflict" | "healthy" };
```

## Reliability matrix

| Output | Source/dependencies | Trust | Invalidation/unavailable | Safe action |
|---|---|---|---|---|
| Entrate | ledger snapshot, period | high if ready | read error/period | show unavailable |
| Uscite | ledger snapshot, period | high if ready | read error/period | show unavailable |
| Risparmi | income-expense | derived | source invalid | suppress value |
| KPI percentuali | integer minor units | high if denominator valid | zero/invalid denominator | show N/A |
| Totale spese | expense aggregation | high if ready | partial ledger | mark partial |
| Importi categoria | category aggregation | high if ready | split/read error | mark partial |
| Percentuali categoria | rounded BigInt ratio | high if total positive | zero total | 0/N/A per decisione |
| Barre | category dataset | inherits table | dataset invalid | suppress chart |
| Torta | same category dataset | inherits table | dataset invalid | suppress chart |
| Legenda | same ordered entries | inherits chart | mismatch | suppress legend |
| Tabella accessibile | same ordered entries | inherits chart | mismatch | retain text error |

## Transizioni

| Da → a | Trigger | Required behavior |
|---|---|---|
| startup → ready | successful read | render trusted snapshot |
| startup → error | read failure | error state, no stale claim |
| ready → reload | period/write | invalidate derived outputs |
| ready → read error | repository failure | mark unavailable |
| ready → offline | browser event | informational banner only |
| offline → online | browser event | revalidate before trust |
| period change | selector | rebuild snapshot |
| local write | committed mutation | invalidate/reload |
| cross-tab write | storage event | revalidate snapshot |
| incoherent read | invariant failure | quarantine values |
| trust loss | source/validation failure | suppress derived outputs |
| trust recovery | successful reload | restore outputs |
| partial → complete | missing rows arrive | replace snapshot atomically |
| partial → unknown | source disappears | show unavailable |

## Combinations and acceptance tests

Loading+offline, error+offline, ready+offline, empty+offline, partial+offline, unknown+online, empty period+nonempty ledger, and write-in-progress+previous data must each preserve truthful status and avoid fabricated totals. Acceptance coverage is required for T036 (operational signals), T049 (offline/cache), T051 (PWA/offline), and T053 (final evidence); tests must use synthetic isolated data.

## Residual decisions

1. Approve/reject T024 owner mapping.
2. Approve/reject CP4 after runtime evidence.
3. Decide whether this mapping is Home-only or shared-shell scope.
4. Separately authorize T033 implementation; it is not implemented here.

