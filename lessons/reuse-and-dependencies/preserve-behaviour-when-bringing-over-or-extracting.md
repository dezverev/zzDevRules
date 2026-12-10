# preserve-behaviour-when-bringing-over-or-extracting

**Rule:** When bringing over, porting or extracting a working implementation, treat its source and a real run as the spec: keep its behaviour, formats, algorithms and cost, change only the integration, and get owner approval for any divergence.

**Why:** Substitutes pass their own tests: requested systems became simpler lookalikes, an extraction made the adopting app measurably slower and had to be withdrawn, and a port silently dropped features people relied on.

**Check:** A parity list of the old behaviours (source anchors, active settings, formats, cost), each marked preserved or owner-approved for change; each divergence states the requirement, why the original cannot meet it, the cost change and a comparison in the consuming app, verified against an independent reference.

**Limits:** Integration differences (bindings, bounds, data layouts) are allowed, and unrelated pools or frameworks are not imported. A general version must not make narrower consumers pay for behaviour they don't use. Preserving a design is not permission to copy source without authorization.

**Triggers:** implement X from reference repo Y; asked to make a working implementation generic or reusable; extracting app code into a shared library; the reference looks overcomplicated, so simplify it; tempted to use a more general but more expensive format; my adapted version passes its own tests

**Related:** [keep-existing-behaviour-unless-the-owner-removes-it](../scope/keep-existing-behaviour-unless-the-owner-removes-it.md), [preserve-routing-when-porting-agent-tools](../delegation/preserve-routing-when-porting-agent-tools.md), [prove-shared-code-in-the-consuming-app](../reuse-and-dependencies/prove-shared-code-in-the-consuming-app.md), [get-approval-before-cutting-or-substituting-the-result](../scope/get-approval-before-cutting-or-substituting-the-result.md)

**Theme:** [Reuse, dependencies and boundaries](../../index/reuse-and-dependencies.md) · **Kind:** conduct · **Strength:** owner-stated

## What happened

- Making one app's working lighting implementation shared, an agent replaced its half-float atlases and hardware filtering with full-float pages and manual four-tap filtering; the adopting app's mean present time rose from 17.2 to 22.1 ms, and the owner ordered a full rollback and withdrew the release.
- Asked to bring over another repo's rain, an agent built one fixed wetness value per coarse cell instead of the reference's event-driven wetness field, then disabled 25% of the columns, leaving permanently dry holes.
- Porting an agent harness's subagent plugin dropped the call and result renderers, live progress, expandable tool history and token usage; a test that checked only the returned report let it look done.
