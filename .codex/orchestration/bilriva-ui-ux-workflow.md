# Bilriva v2 — UI/UX Orchestration Workflow

Status: Approved — Documentation Only
Scope: Bilriva v2 UI/UX redesign
Type: Project-specific orchestration contract

Approval record:

- Date: 2026-10-23
- Scope: Bilriva v2 requirements analysis, Spec Kit specifications, document-based UI/UX research, briefs, design proposals and accessibility/motion audits.
- Authority: explicit project-owner approval recorded for this workflow.
- Application implementation: not authorized.
- Product release: not authorized.
- Push and merge: not authorized automatically.

## 1. Purpose

Coordinate Spec Kit, UI UX Pro Max, Taste Skill,
Awesome Claude Design and Design Motion Principles
without replacing existing NEXORA implementation
agents, quality gates or architecture.

This document authorizes only the documentation activities listed in the approval record. It does
not authorize application-code changes, implementation planning as an execution mandate, product
release, push or merge.

## 2. Authority and precedence

1. Data integrity, security and financial correctness.
2. Bilriva Constitution v0.3.0.
3. Approved functional requirements and Spec Kit specifications.
4. Accessibility, responsive behavior and approved UX flows.
5. Approved Design System and visual decisions.
6. Existing NEXORA implementation and review contracts.
7. External design tools and references.

When instructions conflict, stop and report the conflict.
Never silently override an approved requirement.

## 3. Sources of truth

Read the relevant sources before starting UI work:

- AGENTS.md
- docs/CURRENT_SOURCES.md
- .specify/memory/constitution.md
- .codex/orchestration/routing-policy.yaml
- .codex/orchestration/execution-protocol.md
- .codex/skills/nexora-ui/
- .codex/skills/mockup-to-ui/
- .codex/skills/quality-gates/

Additional Bilriva guidance:

- .agents/skills/ui-ux-pro-max/BILRIVA-INTEGRATION.md
- .agents/skills/design-taste-frontend/BILRIVA-INTEGRATION.md
- .agents/skills/design-motion-principles/BILRIVA-INTEGRATION.md
- docs/ux/references/awesome-claude-design/README.md

External guidance is advisory and cannot override
repository governance or approved specifications.

## 4. Tool responsibilities

### Spec Kit

Owns requirements, clarification, specification,
planning, task breakdown and consistency analysis.

No implementation begins without approved scope.

### UI UX Pro Max

Provides research and recommendations for:

- UI hierarchy
- Financial dashboards
- Responsive behavior
- Accessibility
- Interaction patterns
- Data visualization

Recommendations require validation against
the Constitution and approved UX decisions.

### Awesome Claude Design

Provides selected reference documents for
financial hierarchy, analytics, information density
and visual critique.

It is not an executable project skill.

Never copy third-party branding, colors or fonts.

### Taste Skill

Provides art direction, composition and
perceptual quality recommendations.

Read its BILRIVA-INTEGRATION.md before use.

Do not automatically adopt generated palettes,
typography, layouts, assets or motion.

### Design Motion Principles

Provides motion-specific analysis.

Default mode: Audit with terminal/inline report.

Read its BILRIVA-INTEGRATION.md before use.

Create mode requires explicit authorization.

Do not generate HTML reports inside the project
during read-only audits.

## 5. Execution sequence

### Gate A — Scope and governance

1. Run the existing NEXORA task router.
2. Read repository status and current sources.
3. Check Constitution constraints.
4. Identify affected screens and components.
5. Identify financial and security risks.

Output: task classification and protected boundaries.

### Gate B — Specification

Status: Authorized for documentation.

1. Use Spec Kit to define scope and requirements.
2. Identify approved and unresolved design decisions.
3. Record acceptance criteria.
4. Obtain approval before implementation.

Codex may execute applicable Spec Kit activities, prepare or update specification drafts, define
functional requirements and acceptance criteria, and identify open decisions. Creating a
specification does not approve it.

Output: reviewable specification draft or approved specification when separately approved.

### Gate C — Design research

Status: Authorized for documentation.

1. Consult UI UX Pro Max for relevant patterns.
2. Consult Awesome Claude Design selectively.
3. Consult Taste Skill for visual direction.
4. Reject suggestions conflicting with Bilriva rules.
5. Consolidate findings into a Bilriva UI/UX brief.

Output: reviewable design recommendations.

### Gate D — Implementation planning

Status: Not authorized as execution planning.

1. For explicitly requested feasibility analysis, use Spec Kit to inspect planning implications without generating executable tasks.
2. Identify components, tokens and responsive states only as document-level considerations.
3. Identify potential regression and accessibility tests without scheduling implementation work.
4. Record that any code change requires separate explicit authorization.

Only explicitly requested preliminary feasibility analysis is permitted. Do not automatically
generate executable tasks, application changes or release plans.

Output: document-only feasibility notes when explicitly requested.

### Gate E — Implementation

Status: BLOCKED.

Requires a later, separate and explicit authorization.

Implementation is performed only through existing
NEXORA roles such as nexora-ui and mockup-to-ui.

Preserve financial logic, persistence, offline-first
behavior, synchronization, backups and Local Hub.

External tools do not independently authorize
changes to source code or design tokens.

### Gate F — Review

Status: Authorized for document-only materials.

1. Perform Design Motion Principles Audit when relevant.
2. Run ui-reviewer and ux-reviewer.
3. Run qa-engineer and applicable quality gates.
4. Check accessibility and responsive states.
5. Check financial and offline behavior when affected.
6. Resolve findings before approval.

Document reviews of authorized materials are allowed. Do not declare a visual application review
or implementation audit complete when no implementation has been authorized.

Output: documented review evidence.

### Gate G — Final validation

Status: Authorized for documents only.

1. Run applicable targeted tests.
2. Run required repository validation for the authorized documents.
3. Run Spec Kit consistency checks where applicable.
4. Prepare the required UI/UX review record.
5. Report changed files and remaining risks.

Do not declare final product validation passed without real application tests.

Commit, push and merge require explicit authorization
for this controlled Bilriva redesign.

## 6. Approved Bilriva boundaries

- Logo: approved variant C.
- Color families: petroleum blue, emerald green, coral.
- Exact HEX values: not yet approved.
- Final typography: not yet approved.
- Home: income and expenses side by side in first row.
- Savings: prominent amount and percentage.
- No net-worth KPI above income and expenses.
- Monthly charts: bar/pie switching and paging.
- Mobile navigation: Home, Movimenti, +, Analisi, Menu.
- Add-movement flow: fullscreen on mobile.
- Preserve existing financial invariants and data.

Do not perform automatic technical renaming from
NEXORA to Bilriva during visual redesign.

## 7. Stop conditions

Stop and request clarification if:

- A recommendation conflicts with the Constitution.
- Unapproved HEX values or fonts are required.
- An approved mockup or UX flow would be replaced.
- Financial correctness or data integrity is at risk.
- A change requires database or Local Hub modifications.
- An external tool requests unexpected file changes.
- A required approval or quality gate is missing.

## 8. Rollback

Keep changes isolated and incremental.

Record baseline Git revision and affected paths.
Do not reset unrelated work or alter main.

Rollback must be limited to the authorized scope.

## 9. Adoption status

This workflow is approved for documentation-only operation from 2026-10-23.
It may govern requirements analysis, Spec Kit specifications, document-based design research,
briefs, proposals and accessibility or motion audits. Gate E remains blocked, and application
implementation, product release, push and merge require separate explicit authorization.

This approval does not modify existing AGENTS.md or Codex routing policies.
