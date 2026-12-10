# preserve-routing-when-porting-agent-tools

**Rule:** When porting agent tools or plugins into another harness, keep when the parent calls each tool, what it passes, the child's permissions and the controls the harness's users have (such as a model picker), and check the instructions the live model actually receives.

**Why:** Routing guidance shortened during a migration left the tools available but never chosen by the live model.

**Check:** On the first relevant turn, the instructions the model receives carry the original routing guidance, and a live model chooses the tool unprompted.

**Limits:** A model-picker test does not test routing, and a test that scripts the tool call does not prove a live model will choose it.

**When:** Porting or rewriting agent tools, subagents or plugins between harnesses.

**Triggers:** porting subagent, review or critic tools into a new harness; rewriting tool descriptions or system prompts during a migration; a scripted tool-call test passes after a port; replacing a working plugin convention with a native implementation; a ported tool is available but the model never calls it

**Related:** [preserve-behaviour-when-bringing-over-or-extracting](../reuse-and-dependencies/preserve-behaviour-when-bringing-over-or-extracting.md)

**Theme:** [Delegation and subagents](../../index/delegation.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- During a migration of subagent and critic tools into a new harness, the routing guidance was shortened, and a live model never called the tools.
