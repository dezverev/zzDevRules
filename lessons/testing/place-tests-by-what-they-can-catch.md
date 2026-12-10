# place-tests-by-what-they-can-catch

**Rule:** Put tight assertions meant to catch a broken mechanism in deterministic unit tests, use end-to-end runs under realistic conditions for integration, and add a witness that the mechanism actually engaged instead of inferring it from good outcomes.

**Why:** Under mild conditions a broken mechanism and a working one look nearly the same end to end, and heavy noise blurs the difference, so tight end-to-end gates cannot tell them apart.

**Check:** Each mechanism has a deterministic unit test that fails when it is broken; the end-to-end run asserts that the mechanism's own path ran (for example, that a rewind path ran under lag) rather than only that outcomes look right.

**Triggers:** writing a gate for a compensation, retry, fallback or cache mechanism; an end-to-end test cannot tell a broken mechanism from a working one; inferring that a mechanism worked from its outcomes; deciding where a tight threshold assertion belongs; testing behaviour under simulated latency or load

**Related:** [prove-each-new-test-can-fail](../testing/prove-each-new-test-can-fail.md)

**Theme:** [Tests and automation](../../index/testing.md) · **Kind:** craft · **Strength:** advice
