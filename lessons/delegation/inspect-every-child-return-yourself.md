# inspect-every-child-return-yourself

**Rule:** After every child returns, inspect its report, ledger, diff and the test targets that actually ran; a completion report or confidence score is not proof, and a missing or malformed report means blocked.

**Why:** An implementation agent can turn confusion into confident-looking code, and test name filters can report success while running zero tests.

**Check:** The parent states what it inspected in the diff, which test targets actually ran, that any contract is unchanged and that the ledger was updated; a below-threshold or malformed return is treated as blocked and, after clarification, a fresh child takes the piece.

**Limits:** Self-reported confidence is a control signal, not a correctness score; a blocked or malformed handoff is not permission to advance. Where a confidence gate is in use and the harness does not enforce it, the parent checks it by hand.

**Triggers:** a child returned 'completed'; a child's status or confidence report is missing or malformed; a child stopped below its confidence threshold with questions; a child refactored or consolidated tests; the test count dropped after a delegated change; about to assign the next piece

**Related:** [count-only-checks-that-ran-and-passed](../verification/count-only-checks-that-ran-and-passed.md), [evidence-proves-only-what-it-exercised](../verification/evidence-proves-only-what-it-exercised.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A child's sharing edit replaced an existing test fixture instead of extending it; the integrated gate's required coverage markers caught it, and parent review restored the fixture.
- In one project the parent spot-checked each child's ledger numbers against state dumps, and they matched every time.
