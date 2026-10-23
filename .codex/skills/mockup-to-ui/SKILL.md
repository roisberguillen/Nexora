# Skill: Mockup to Nexora UI

Usare quando una modifica deriva dal mockup ufficiale in `design/mockup/stitch/`.

## Procedura

1. Leggere `docs/ux/MOCKUP_INTEGRATION.md`.
2. Estrarre intenzione visiva, non copiare markup in modo acritico.
3. Mappare colori, spaziature, tipografia e raggi su token semantici.
4. Separare shell, navigazione, componenti finanziari e contenuti pagina.
5. Implementare mobile e tastiera insieme al desktop.
6. Aggiungere test per stati e accessibilità.
7. Documentare divergenze deliberate.

## Divieti

- Nessun dato reale nei mock.
- Nessun HTML del prototipo incluso direttamente nella build.
- Nessun colore duplicato se esiste un token.
- Nessun componente finanziario privo di formattazione `it-IT`.

## Bilriva v2 — Workflow UI/UX

Per i task UI/UX relativi a Bilriva v2, leggere
`.codex/orchestration/bilriva-ui-ux-workflow.md`
prima di pianificare o implementare modifiche.

Leggere anche i documenti di integrazione Bilriva
richiamati dal workflow.

Preservare il router NEXORA, il mockup ufficiale,
i vincoli finanziari, l'accessibilità e i quality gate.

Il workflow Bilriva è approvato dal 2026-10-23
esclusivamente per attività documentali. Specifiche, brief,
proposte e audit sono consentiti; l'implementazione applicativa,
il rilascio, il push e il merge restano non autorizzati senza
un'approvazione esplicita separata.

La lettura o l'uso del workflow non autorizza modifiche al codice
applicativo.
