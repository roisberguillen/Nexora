# Optional O2 — HOME-007 Runtime Check

The existing `test/e2e/dashboard.spec.ts` test is the dedicated runtime contract for HOME-007. It
uses a fixed synthetic date, loads the demo ledger, compares the accessible table before and after
switching Bar/Pie, verifies a fourth category as `Altre`, period navigation, Light/Dark/System
tokens, tabular numerals and axe violations.

CI run `47905249087` completed the full Playwright suite successfully, so O2 is verified from the
published candidate without adding duplicate tests or changing financial behavior.

Status: `O2 VERIFIED — HOME-007 RUNTIME CONTRACT PASS`.
