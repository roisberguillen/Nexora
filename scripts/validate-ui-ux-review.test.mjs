import assert from "node:assert/strict";
import test from "node:test";

import { requiresReview, validateReviewContent } from "./validate-ui-ux-review.mjs";

const validReview = `# UI/UX change review

Manifest: nexora-ui-ux-mobile-desktop/v1
Data: 2026-08-22
Schermata: Dashboard dei conti
Route: /dashboard
Flusso principale: Consultazione saldo e movimenti
Reviewer/fase: Codex — quality system
Modifiche: Verifica del sistema di qualità UI.

| Area | ID | Esito | Evidenza / N.A. |
| --- | --- | --- | --- |
| Universale | U-01 | PASS | Gerarchia e feedback verificati. |
| Mobile | M-01 | PASS | Viewport e touch verificati. |
| Desktop | D-01 | PASS | Griglia e tastiera verificate. |
| Tablet | T-01 | PASS | Orientamenti verificati. |
| Visuale | V-01 | PASS | Stati e contrasto verificati. |
| Ricerca | R-01 | N/A | La schermata non offre ricerca. |
| Form | F-01 | N/A | La schermata non contiene form. |
| Feedback | FB-01 | PASS | Errori e loading verificati. |
| Accessibilità | A-01 | PASS | Focus e semantica verificati. |
| Finanza | FN-01 | PASS | Saldi e locale verificati. |
| Performance | P-01 | PASS | Rendering e offline verificati. |

P0 aperti: Nessuno
P1/P2 aperti: Nessuno
Esito: PASS
`;

const currentAcceptanceSection = `
## Stato corrente per validatore

Acceptance scope: Home V2 web
Decisione corrente: ACCEPT WITH RESERVATIONS
P0 correnti: Nessuno
P1 correnti: Nessuno
Difetti storici: i rilievi storici sono risolti nella matrice corrente.
Prove mancanti: Narrator reale e Tauri nativo isolato
Scope paths: apps/web/src, packages/ui/src

Riserve aperte:
- Narrator reale non verificato.
- Tauri nativo non eseguito.

| Area | ID | Esito corrente | Evidenza corrente |
|---|---|---|---|
| Universale | U-01 | PASS_LIMITATO | Smoke verificato. |
| Mobile | M-01 | PASS_LIMITATO | Viewport verificati. |
| Desktop | D-01 | PASS_LIMITATO | Layout verificato. |
| Tablet | T-01 | PASS_LIMITATO | Reflow verificato. |
| Visuale | V-01 | PASS_LIMITATO | Temi documentati. |
| Ricerca | R-01 | PASS_LIMITATO | Ricerca verificata. |
| Form | F-01 | PASS_LIMITATO | Form verificato. |
| Feedback | FB-01 | PASS_LIMITATO | Errori verificati. |
| Accessibilità | A-01 | MANUAL_REVIEW_REQUIRED | Narrator ancora da verificare. |
| Finanza | FN-01 | PASS_LIMITATO | Contratti verificati. |
| Performance | P-01 | PASS_LIMITATO | Prove sintetiche disponibili. |
`;

const reservedReview = `${validReview}${currentAcceptanceSection}`;

test("accetta una review completa", () => {
  assert.deepEqual(validateReviewContent(validReview), []);
});

test("mantiene compatibilità con PASS_CON_P1", () => {
  const passWithP1 = validReview.replace("Esito: PASS", "Esito: PASS_CON_P1");
  assert.deepEqual(validateReviewContent(passWithP1), []);
});

test("rileva campi e verifiche mancanti", () => {
  const invalidReview = validReview
    .replace("Route: /dashboard\n", "")
    .replace("| Mobile | M-01 | PASS | Viewport e touch verificati. |\n", "");
  assert.match(validateReviewContent(invalidReview).join("\n"), /Route/);
  assert.match(validateReviewContent(invalidReview).join("\n"), /Mobile/);
});

test("rileva P0 aperti", () => {
  const invalidReview = validReview.replace(
    "P0 aperti: Nessuno",
    "P0 aperti: Contrasto insufficiente",
  );
  assert.match(validateReviewContent(invalidReview).join("\n"), /P0 aperti/);
});

test("accetta ACCEPT WITH RESERVATIONS con riserve esplicite e nessun P0/P1 corrente", () => {
  assert.deepEqual(
    validateReviewContent(reservedReview, {
      stagedPaths: ["apps/web/src/App.tsx", "packages/ui/src/AppShell.tsx"],
    }),
    [],
  );
});

test("ignora un FAIL storico quando la matrice corrente documenta la risoluzione", () => {
  const historicalFailure = reservedReview.replace(
    "| Universale | U-01 | PASS | Gerarchia e feedback verificati. |",
    "| Universale | U-01 | FAIL | Problema storico risolto nella versione corrente. |",
  );
  assert.deepEqual(validateReviewContent(historicalFailure), []);
});

test("rifiuta un FAIL corrente anche senza P0", () => {
  const currentFailure = currentAcceptanceSection.replace(
    "| Feedback | FB-01 | PASS_LIMITATO | Errori verificati. |",
    "| Feedback | FB-01 | FAIL | Errore corrente non risolto. |",
  );
  assert.match(
    validateReviewContent(`${validReview}${currentFailure}`).join("\n"),
    /FAIL corrente/,
  );
});

test("rifiuta P1 correnti nell'accettazione con riserve", () => {
  const currentP1 = currentAcceptanceSection.replace(
    "P1 correnti: Nessuno",
    "P1 correnti: Contrasto",
  );
  assert.match(validateReviewContent(`${validReview}${currentP1}`).join("\n"), /P1 correnti/);
});

test("rifiuta P0 correnti nell'accettazione con riserve", () => {
  const currentP0 = currentAcceptanceSection.replace(
    "P0 correnti: Nessuno",
    "P0 correnti: Dati persi",
  );
  assert.match(validateReviewContent(`${validReview}${currentP0}`).join("\n"), /P0 correnti/);
});

test("rifiuta una review corrente BLOCKED", () => {
  const blocked = currentAcceptanceSection.replace(
    "Decisione corrente: ACCEPT WITH RESERVATIONS",
    "Decisione corrente: BLOCKED",
  );
  assert.match(validateReviewContent(`${validReview}${blocked}`).join("\n"), /Decisione corrente/);
});

test("mantiene documentabile una verifica NOT_RUN dentro le riserve", () => {
  const notRun = currentAcceptanceSection.replace(
    "| Accessibilità | A-01 | MANUAL_REVIEW_REQUIRED | Narrator ancora da verificare. |",
    "| Accessibilità | A-01 | NOT_RUN | Verifica manuale non eseguita. |",
  );
  assert.deepEqual(validateReviewContent(`${validReview}${notRun}`), []);
});

test("rifiuta una review corrente non pertinente ai file staged", () => {
  assert.match(
    validateReviewContent(reservedReview, {
      stagedPaths: ["packages/database/src/SqliteLedgerRepository.ts"],
    }).join("\n"),
    /non pertinente/,
  );
});

test("richiede prove mancanti, riserve e tutte le aree nella review corrente", () => {
  const incomplete = currentAcceptanceSection
    .replace("Prove mancanti: Narrator reale e Tauri nativo isolato\n", "")
    .replace("| Tablet | T-01 | PASS_LIMITATO | Reflow verificato. |\n", "");
  const errors = validateReviewContent(`${validReview}${incomplete}`).join("\n");
  assert.match(errors, /Prove mancanti/);
  assert.match(errors, /Tablet/);
});

test("richiede una review per ogni modifica nello stage", () => {
  assert.equal(requiresReview(["apps/web/src/routes/dashboard.tsx"]), true);
  assert.equal(requiresReview(["docs/ux/guide.md"]), true);
  assert.equal(requiresReview([]), false);
});
