# PASSO-8.1-OFFLINE-PWA-COMPLETION-2026-12-01

- Baseline: `main` `3706c0ddefbd30500fd2bb51602526dca174c3d9`
- Routing: `localized_bug`, `STANDARD`, data risk `low` (Node equivalent)
- Scope: diagnostic/handoff only; no application, manifest, dependency or storage changes
- Cargo pre-existing preserved: `apps/web/src-tauri/Cargo.toml`

## A — HOME-013

Static sources confirm startup phases and ledger readiness are authoritative; browser `online/offline` events describe connectivity only and do not prove ledger integrity. Empty ledger and no-movement period are represented separately from startup/read errors. Unknown/partial/stale/conflict mappings have no approved Home source and remain technical mapping pending. No new indicator or synchronization signal was implemented.

The existing offline smoke verifies local data remains consultable; no automatic online reconciliation claim is made. Result: **TECHNICAL MAPPING — PENDING USER APPROVAL**.

## B — Performance

Chrome system (`C:/Program Files/Google/Chrome/Application/chrome.exe`), Playwright 1.62.0, isolated 1440 profile, current production build, synthetic ledger. Five Home navigation samples (ms): **1817, 510, 525, 510, 407**; median **510 ms**, min **407**, max **1817**. The first sample includes cold startup/fixture effects; subsequent samples are warm. Navigation Timing on the final sample: duration 62.34 ms, DOMContentLoaded 61.97 ms, cache-storage delivery, 13 resources. This is local diagnostic evidence, not a release threshold. Detailed ledger-open/write latency and CLS remain Passo 9 reservations.

## C — Manifest and identity colors

Manifest source and generated manifest use `theme_color #0e3ec7` and `background_color #f8f9ff`, while Financial Precision primary light is `#123b46` in `packages/ui/src/styles.css`. `index.html` also declares `theme-color #0e3ec7`. Provenance is legacy/platform configuration; no approved exception was located. This is a documented **HOME-PWA-001 / HOME-BRAND-001 reservation**, not changed in this audit. No new HEX value is proposed as approved.

## D — PWA/cache/fonts

Production build generated manifest and service worker with 52 precached entries (~3.44 MiB), including shell, brand assets, Inter/JetBrains Mono fonts, WASM and workers. Offline reload/persistence tests remain green from Passo 8. A second compatible build/update cycle, first-install offline, and prompt activation were not available: **NOT TESTED**. Font files are precached and prior runtime font evidence remains valid.

## E — Installability/launcher

Manifest validity and declared 192/512 icons verified statically. Real install, launcher icon observation, Android/iOS and OS-persistent installation were not performed: **NOT TESTED/PENDING APPROVAL**.

## F — Cross-tab persistence

Official `dashboard.spec.ts` cross-tab test executed on isolated Chrome 1440: **1 passed, 0 failed, exit 0, 3.5 s**. IndexedDB write/read and reload consistency passed without real data.

## G — Native SQLite

Tauri config and native adapter were inspected statically; no isolated native ledger path was authorized/available for runtime execution. Native smoke/install/package/signing: **NOT TESTED**. Cargo was not touched.

## Compatibility and reservations

Money/BigInt, storage keys, `com.rgpictures.nexora`, `.nexora` backup format, routes and legacy API identifiers were not changed. Local Hub and Google Drive were not accessed. HOME-007/HOME-013, CP1–CP8, R1–R6, official browser environment, installability, manifest color reconciliation, native launcher and Passo 9 performance/CLS remain open.

Overall Passo 8.1: **PASS WITH RESERVATIONS**. Passo 9 not started.
