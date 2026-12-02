# Design Motion Principles — Bilriva v2 Integration

## Source

Repository: kylezantos/design-motion-principles
Version: v2.1.1
Commit: 57e6fe2416d5f417ab731d247b6ab606eb408c9a

## Authority

Design Motion Principles is an advisory motion-design skill.

Priority:

1. Bilriva Constitution v0.3.0
2. Approved Bilriva Design System
3. Approved UX flows and mockups
4. Existing NEXORA UI/UX agents and quality gates
5. Design Motion Principles recommendations

## Operating mode

- Default to Audit mode only.
- Request terminal/inline reporting (--terminal or --no-html).
- Do not create HTML reports in the application repository.
- Do not execute Create mode without explicit authorization.
- Do not modify application files during an audit.
- Do not add dependencies or generate components automatically.
- Require confirmation before proceeding from reconnaissance
  to a full motion audit.

## Bilriva motion principles

- Motion must communicate a meaningful change of state.
- Prefer restrained, fast and functional transitions.
- Respect prefers-reduced-motion.
- Avoid unnecessary animations on frequent interactions.
- Avoid decorative loops, excessive spring effects,
  hover scaling and repetitive stagger animations.
- Prefer transform and opacity where appropriate.
- Do not sacrifice accessibility or performance.

## Financial integrity

- Do not animate balances, amounts, transaction values,
  transfers or ledger operations without approval.
- Never make an incomplete financial operation appear complete.
- Preserve clear loading, success, error and offline states.
- Motion must not delay or obscure financial feedback.

## Brand and UX constraints

- Preserve Bilriva logo variant C.
- Preserve approved petroleum blue, emerald green and coral.
- Do not invent final HEX values or replace fonts.
- Preserve the approved Home layout.
- Preserve mobile navigation:
  Home, Movimenti, +, Analisi, Menu.
- Do not replace existing design tokens or UX workflows.

## Collaboration

- UI UX Pro Max: general UI/UX and accessibility guidance.
- Taste Skill: art direction and visual refinement.
- Design Motion Principles: motion-specific analysis.
- nexora-ui and mockup-to-ui: implementation authority.
- ui-reviewer and ux-reviewer: independent review gates.

## Change control

- No application-code changes without explicit approval.
- Implementation requires an approved Spec Kit specification.
- Record review evidence before committing changes.
- No push or merge into main without explicit approval.

This document is a project-specific integration guide.
It must be explicitly referenced in Codex workflows to
ensure its rules are applied.
