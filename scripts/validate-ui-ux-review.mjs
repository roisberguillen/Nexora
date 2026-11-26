import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const REQUIRED_AREAS = [
  "Universale",
  "Mobile",
  "Desktop",
  "Tablet",
  "Visuale",
  "Ricerca",
  "Form",
  "Feedback",
  "Accessibilità",
  "Finanza",
  "Performance",
];

const PLACEHOLDER =
  /(?:YYYY-MM-DD|descrivere la |inserire |\/percorso-o-non-applicabile|TODO|TBD)/i;

const CURRENT_REVIEW_HEADING = "## Stato corrente per validatore";

function validateCommonFields(normalized) {
  const errors = [];

  if (!/^Manifest:\s*nexora-ui-ux-mobile-desktop\/v1\s*$/m.test(normalized)) {
    errors.push("Manifest non valido o mancante.");
  }

  for (const field of [
    "Data",
    "Schermata",
    "Route",
    "Flusso principale",
    "Reviewer/fase",
    "Modifiche",
  ]) {
    const match = normalized.match(new RegExp(`^${field}:\\s*(.+)$`, "mi"));
    if (!match || PLACEHOLDER.test(match[1])) {
      errors.push(`Campo obbligatorio incompleto: ${field}.`);
    }
  }

  return errors;
}

function currentReviewSection(normalized) {
  const start = normalized.indexOf(CURRENT_REVIEW_HEADING);
  if (start < 0) return undefined;
  const body = normalized.slice(start + CURRENT_REVIEW_HEADING.length);
  const nextHeading = body.search(/^##\s+/m);
  return body.slice(0, nextHeading < 0 ? body.length : nextHeading);
}

function validateCurrentAcceptance(section, stagedPaths) {
  const errors = [];
  const decision = section.match(/^Decisione corrente:\s*(.+)$/im)?.[1]?.trim();

  if (decision !== "ACCEPT WITH RESERVATIONS") {
    errors.push("Decisione corrente mancante o non ammessa.");
  }
  if (!/^Acceptance scope:\s*Home V2 web\s*$/im.test(section)) {
    errors.push("Perimetro di accettazione corrente mancante o non valido.");
  }
  if (!/^P0 correnti:\s*Nessuno\s*$/im.test(section)) {
    errors.push("Sono presenti P0 correnti: il commit è bloccato.");
  }
  if (!/^P1 correnti:\s*Nessuno\s*$/im.test(section)) {
    errors.push("Sono presenti P1 correnti: l'accettazione con riserve è bloccata.");
  }

  const reservationsStart = section.search(/^Riserve aperte:\s*$/im);
  if (reservationsStart < 0 || !/^[-*]\s+\S.+$/m.test(section.slice(reservationsStart))) {
    errors.push("Riserve aperte non documentate.");
  }

  const missingEvidence = section.match(/^Prove mancanti:\s*(.+)$/im)?.[1]?.trim();
  if (!missingEvidence || PLACEHOLDER.test(missingEvidence)) {
    errors.push("Prove mancanti non documentate.");
  }

  const historicalFindings = section.match(/^Difetti storici:\s*(.+)$/im)?.[1]?.trim();
  if (!historicalFindings || PLACEHOLDER.test(historicalFindings)) {
    errors.push("Stato dei difetti storici non documentato.");
  }

  const scopeLine = section.match(/^Scope paths:\s*(.+)$/im)?.[1]?.trim();
  if (!scopeLine || PLACEHOLDER.test(scopeLine)) {
    errors.push("Scope paths mancante: la review non è collegabile al commit.");
  } else if (stagedPaths.length > 0) {
    const prefixes = scopeLine
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    const unrelated = stagedPaths.filter(
      (filePath) => !prefixes.some((prefix) => filePath.startsWith(prefix)),
    );
    if (unrelated.length > 0) {
      errors.push(`Review non pertinente ai file staged: ${unrelated.join(", ")}.`);
    }
  }

  for (const area of REQUIRED_AREAS) {
    const match = section.match(
      new RegExp(
        `^\\|\\s*${area}\\s*\\|[^\\n]*\\|\\s*(PASS|PASS_LIMITATO|N\\/A|MANUAL_REVIEW_REQUIRED|NOT_RUN|FAIL)\\s*\\|\\s*([^|\\n]+)\\|\\s*$`,
        "mi",
      ),
    );
    if (!match) {
      errors.push(`Verifica corrente mancante o non valida: ${area}.`);
    } else if (match[1] === "FAIL") {
      errors.push(`FAIL corrente non ammesso nell'accettazione: ${area}.`);
    } else if (match[2].trim().length < 4 || PLACEHOLDER.test(match[2])) {
      errors.push(`Evidenza corrente insufficiente: ${area}.`);
    }
  }

  return errors;
}

export function requiresReview(stagedPaths) {
  return stagedPaths.length > 0;
}

export function validateReviewContent(content, { stagedPaths = [] } = {}) {
  const normalized = content.replace(/\r\n/g, "\n");
  const errors = validateCommonFields(normalized);
  const currentSection = currentReviewSection(normalized);

  if (currentSection !== undefined) {
    return [...errors, ...validateCurrentAcceptance(currentSection, stagedPaths)];
  }

  for (const area of REQUIRED_AREAS) {
    const match = normalized.match(
      new RegExp(
        `^\\|\\s*${area}\\s*\\|[^\\n]*\\|\\s*(PASS|N\\/A)\\s*\\|\\s*([^|\\n]+)\\|\\s*$`,
        "mi",
      ),
    );
    if (!match) {
      errors.push(`Verifica mancante o con esito non valido: ${area}.`);
    } else if (match[2].trim().length < 4 || PLACEHOLDER.test(match[2])) {
      errors.push(`Evidenza o motivazione N/A insufficiente: ${area}.`);
    }
  }

  if (!/^P0 aperti:\s*Nessuno\s*$/im.test(normalized)) {
    errors.push("Sono presenti P0 aperti: il commit è bloccato.");
  }
  if (!/^Esito:\s*(PASS|PASS_CON_P1)\s*$/im.test(normalized)) {
    errors.push("Esito finale mancante o non valido.");
  }

  return errors;
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8" }).trim();
}

function stagedReviewPaths(stagedPaths) {
  return stagedPaths.filter(
    (filePath) => filePath.startsWith(".codex/reviews/ui-ux/") && filePath.endsWith(".md"),
  );
}

export function main(argv = process.argv.slice(2)) {
  const explicitPath = argv[0];
  const paths = git(["diff", "--cached", "--name-only"]).split("\n").filter(Boolean);

  if (explicitPath) {
    const errors = validateReviewContent(readFileSync(resolve(explicitPath), "utf8"), {
      stagedPaths: paths,
    });
    if (errors.length > 0) {
      console.error(errors.map((error) => `- ${error}`).join("\n"));
      return 1;
    }
    console.log("Checklist UI/UX valida.");
    return 0;
  }

  if (!requiresReview(paths)) {
    console.log("Nessuna modifica nello stage: checklist non richiesta.");
    return 0;
  }

  const reviewPaths = stagedReviewPaths(paths);
  if (reviewPaths.length === 0) {
    console.error("Modifica rilevata: aggiungere una review in .codex/reviews/ui-ux/.");
    return 1;
  }

  const errors = reviewPaths.flatMap((reviewPath) =>
    validateReviewContent(git(["show", `:${reviewPath}`]), { stagedPaths: paths }).map(
      (error) => `${reviewPath}: ${error}`,
    ),
  );
  if (errors.length > 0) {
    console.error(errors.map((error) => `- ${error}`).join("\n"));
    return 1;
  }

  console.log("Checklist UI/UX valida.");
  return 0;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  process.exitCode = main();
}
