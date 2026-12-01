# PASSO-6.1-RESPONSIVE-RECONCILIATION-2026-12-01

- Baseline: `main` `a9645b87cff50b86228a3cb7706fc9c7777ff27c`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node router equivalente; pnpm registry DNS ancora bloccato)
- Scope: diagnosi e handoff soltanto; nessuna modifica applicativa o test permanente
- Cargo preesistente preservato: `apps/web/src-tauri/Cargo.toml`

## A — Ambiente ufficiale

- Node.js: 24.15.0.
- Corepack tenta pnpm 11.9.0, ma il registry `registry.npmjs.org` non è raggiungibile (`ENOTFOUND`); pnpm ufficiale non disponibile.
- Playwright 1.62.0 presente; browser gestito assente.
- Chrome di sistema disponibile e usato solo come evidenza alternativa.
- Build Vite/TypeScript precedente del Passo 6: PASS.
- Doctor/router/context-sync: router Node PASS; `node scripts/context-sync.mjs` PASS; test ufficiali bloccati dal browser gestito mancante.
- Esito A: **BLOCKED** per ambiente ufficiale non ripristinato.

## B — HOME-RSP-001

Analisi di `apps/web/src/dashboard/ExpenseChart.tsx` e `apps/web/src/page.css`:

- tabella semantica con caption, `th` di colonna/riga, FinancialAmount e percentuali;
- `.home-expense-chart` usa `overflow-x: auto` intenzionale;
- tabella con `max-width: calc(100% - 3rem)` e celle con `overflow-wrap:anywhere; white-space:normal`;
- nessun `min-width` o `white-space:nowrap` imposto alla tabella Home;
- il contenitore è il candidato allo scorrimento locale previsto, non un clipping globale.

La diagnostica temporanea Chrome ha tentato i viewport 320/375/390 Light/Dark, ma il fixture isolato non ha esposto una tabella nel callback diagnostico; non viene usata come prova negativa. Le evidenze Passo 6 avevano mostrato geometria estesa dei `TH` con `scrollWidth == clientWidth` e nessun overflow globale.

Classificazione: **HOME-RSP-001 non confermato come difetto**; riclassificato `PENDING REPRODUCTION`. Non è dimostrata perdita informativa, rischio finanziario o clipping effettivo. La riserva resta aperta fino a fixture affidabile con categorie/importi rappresentativi e verifica di scroll locale raggiungibile.

Proposta non implementata: ripetere con fixture Home ufficiale e misurare `scrollLeft`, `scrollWidth`, bounding box, focus e raggiungibilità del contenitore; solo in caso di perdita reale valutare correzione locale della tabella, senza nuovi token/breakpoint.

## C — Verifiche responsive residue

- Sei viewport Light/Dark: riutilizzate le evidenze equivalenti del Passo 6; nessuna nuova certificazione ufficiale.
- Zoom browser 200%, testo grande, popover durante resize, System Light/Dark con mapping completo, CLS pre-navigazione, font-display e AT: **NOT TESTED/PENDING**.
- Nessuna modifica a CSS, token, breakpoint, test, font, asset o configurazione.

## Esiti indipendenti e riserve

- A Ambiente: **BLOCKED**.
- B HOME-RSP-001: **PASS WITH RESERVATIONS — non confermato**.
- C Responsive residue: **PASS WITH RESERVATIONS** sulle evidenze già equivalenti, verifiche specialistiche pendenti.
- Esito complessivo Passo 6.1: **PASS WITH RESERVATIONS**.
- HOME-007/HOME-013, CP1–CP8, R1–R6 e Passo 7 restano non approvati/non avviati.
