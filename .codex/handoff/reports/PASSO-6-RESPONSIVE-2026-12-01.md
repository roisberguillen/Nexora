# PASSO-6-RESPONSIVE-2026-12-01

- Mandato: BILRIVA Home V2 — verifica responsive approfondita
- Baseline iniziale: `main`, `faae789bd9e491de84078c1cf4d32a76106a2457`
- Routing: `localized_bug`, profilo `STANDARD`, data risk `low` (router Node equivalente; pnpm bloccato dal DNS registry)
- Scope: audit statico/runtime, nessuna modifica applicativa, nessun test permanente modificato
- Cargo preesistente: `apps/web/src-tauri/Cargo.toml` preservato e non staged

## Fonti e skill

Consultati AGENTS.md, CURRENT_SOURCES.md, stato Codex, LATEST Passo 5.4, specifica/piano/task Home,
workflow UI, registri Home/Design System. Applicate routing, context-sync, nexora-ui,
nexora-testing, design-system, UI/UX audit, quality-gates e commit-and-push.

## Build e ambiente

- TypeScript `apps/web/tsconfig.json` e `tsconfig.node.json`: PASS.
- Vite production build da `apps/web`: PASS; PWA manifest/service worker generati.
- Runner Playwright ufficiale con Chromium gestito: BLOCKED, eseguibile Playwright assente.
- Chrome di sistema usato esclusivamente dalla diagnostica temporanea (`C:/Program Files/Google/Chrome/Application/chrome.exe`).
- Dati sintetici e storage isolato; nessun dato finanziario reale.

## Matrice responsive

Diagnostica Playwright temporanea eseguita in Light e Dark su tutti i sei viewport; 6/6 test PASS.
Le evidenze JSON/PNG sono in `screenshots/pass6/`.

| Viewport | Light/Dark | clientWidth=scrollWidth | KPI | Esito |
|---|---|---|---|---|
| 320×800 | PASS/PASS | 320/320 | verticale, importi 34–38 px | PASS WITH RESERVATION |
| 375×812 | PASS/PASS | 375/375 | verticale, importi 34–38 px | PASS WITH RESERVATION |
| 390×844 | PASS/PASS | 390/390 | verticale, importi 34–38 px | PASS WITH RESERVATION |
| 768×1024 | PASS/PASS | 768/768 | Entrate/Uscite affiancati, Risparmi sotto | PASS |
| 1024×900 | PASS/PASS | 1024/1024 | KPI reflow coerente | PASS |
| 1440×1000 | PASS/PASS | 1440/1440 | Entrate/Uscite affiancati, Risparmi autonomo | PASS |

## Evidenze osservate

- Ordine KPI Entrate → Uscite → Risparmi preservato.
- Reflow verticale a 320/375/390 e affiancamento a 768/1440 osservati.
- Importi sintetici completi nei bounding box KPI; nessuna sovrapposizione rilevata.
- Overflow globale non rilevato (`scrollWidth == clientWidth` in tutti gli scenari).
- A 320/375/390 le intestazioni `TH` della tabella accessibile risultano geometricamente oltre il bordo destro
  (320: x 319.42–471.39; 375: x 319.42–471.39; 390: x 383.47–471.39). È un’anomalia locale di clipping/visibilità,
  non un overflow globale: richiede correzione autorizzata separata.
- La diagnostica non ha eseguito zoom browser 200% effettivo, testo grande, popover durante resize, CLS strumentato
  prima della navigazione o specialistica assistive technology: tali verifiche restano PENDING/Passo 7.

## Dossier anomalie

### HOME-RSP-001 — intestazioni tabella accessibile fuori viewport mobile

- Gravità: P1 UX/accessibilità da confermare.
- Viewport: 320, 375, 390; Light e Dark.
- Riproduzione: aprire Home con Chrome, eseguire la diagnostica responsive, ispezionare `#overview` e gli elementi `TH`.
- Atteso: tabella/alternativa accessibile interamente raggiungibile senza clipping.
- Osservato: `TH` con right 383–471 px su viewport 320–390; il documento mantiene `scrollWidth == clientWidth`.
- Rischio: perdita di leggibilità/operabilità della tabella accessibile su schermi stretti; nessun rischio finanziario dimostrato.
- File/simboli: superficie Home/chart table; non modificati in questo passo.
- Proposta: audit CSS/layout della tabella e test mirato mobile; richiede autorizzazione applicativa separata.

## Tema, zoom e tipografia

Light/Dark sono stati eseguiti. System, zoom 200%, testo grande, popover resize, CLS e tecnologie assistive non
sono dichiarati verificati. Le evidenze font del Passo 5.4 restano pertinenti: Inter Variable per UI e JetBrains Mono
Variable/tabular-nums per importi.

La discrepanza `dark-chromium-390.json` (`theme: dark`, `resolvedScheme: light`) resta diagnostica/documentale e non
è stata classificata come difetto senza una verifica separata della preferenza di sistema.

## Stato e riserve

- Passo 6: `PASS WITH RESERVATIONS`.
- HOME-007 e HOME-013: non approvati.
- CP1–CP8 e R1–R6: non chiusi.
- Passo 7: non avviato.
- Nessun CSS, token, breakpoint, test permanente, font, asset, formula o configurazione applicativa modificato.

