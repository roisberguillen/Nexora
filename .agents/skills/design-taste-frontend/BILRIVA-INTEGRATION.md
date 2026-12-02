# Taste Skill — Bilriva v2 Integration

## Authority

Taste Skill v2.1.4 is an advisory visual-design tool.

Priority:

1. Bilriva Constitution v0.3.0
2. Approved Bilriva Design System
3. Existing application architecture and UX decisions
4. NEXORA UI/UX agents and quality gates
5. Taste Skill recommendations

## Brand constraints

- Preserve Bilriva logo, approved variant C.
- Preserve approved color families: petroleum blue, emerald green, coral.
- Do not invent finalized HEX values.
- Do not replace fonts or design tokens without approval.
- Always use `--keep palette,type` when generating directions.

## Product constraints

- Preserve offline-first behavior and financial data integrity.
- Home: income and expenses side by side in the first row.
- Savings receive prominent visual treatment.
- Do not introduce a net-worth KPI above income and expenses.
- Mobile navigation: Home, Movimenti, +, Analisi, Menu.
- Preserve approved transaction and account workflows.

## Workflow

- Use Taste Skill for art direction, layout critique, spacing,
  visual hierarchy and responsive review.
- Use UI UX Pro Max for design guidance and accessibility research.
- Keep nexora-ui and mockup-to-ui responsible for implementation.
- Keep ui-reviewer and ux-reviewer as independent review gates.
- Do not automatically execute asset downloads, token generators,
  browser inspectors or application modifications.
- Use synthetic financial data for prototypes.
- Prefer project-specific decisions over Taste Skill house rules.

## Change control

- Require an approved Spec Kit specification before implementation.
- Do not edit application code unless explicitly authorized.
- Record UI/UX review evidence before committing changes.
- Do not push or merge into main without explicit approval.
