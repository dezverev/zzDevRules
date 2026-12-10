# Where the lessons came from

zzDevRules was adapted from zzRules, a library of lessons learned from mistakes AI agents made while building games,
a game engine and 3D assets. Each zzRules lesson was adapted into a lesson here, merged into one that teaches the
same thing, or dropped because it only makes sense in its domain. Generated from `src/coverage.json`.

zzRules lessons: 895 — adapted 561, merged into another lesson 52, dropped 282.

## By zzDevRules lesson

| Lesson | Adapted from (zzRules ids) |
| --- | --- |
| [a-failed-measurement-is-a-stop](../lessons/diagnosis/a-failed-measurement-is-a-stop.md) | a-failed-measurement-is-a-stop |
| [a-rebuild-replaces-the-old-system-once-exercised](../lessons/reuse-and-dependencies/a-rebuild-replaces-the-old-system-once-exercised.md) | a-rebuild-replaces-the-old-system-once-exercised |
| [a-reproduced-failure-is-the-start-of-the-fix](../lessons/scope/a-reproduced-failure-is-the-start-of-the-fix.md) | a-reproduced-failure-is-the-start-of-the-fix |
| [a-review-covers-only-the-revision-it-read](../lessons/review/a-review-covers-only-the-revision-it-read.md) | a-vet-covers-only-the-revision-it-read |
| [a-stop-commit-or-document-instruction-is-not-new-work](../lessons/scope/a-stop-commit-or-document-instruction-is-not-new-work.md) | a-stop-commit-or-document-instruction-is-not-new-work |
| [a-stopped-call-stays-stopped](../lessons/decisions/a-stopped-call-stays-stopped.md) | a-stopped-call-stays-stopped |
| [a-visual-change-must-be-visible-at-a-glance](../lessons/iteration/a-visual-change-must-be-visible-at-a-glance.md) | a-visual-change-must-be-visible-at-a-glance |
| [ablation-locates-cost-it-is-not-a-shipping-saving](../lessons/performance/ablation-locates-cost-it-is-not-a-shipping-saving.md) | ablation-locates-cost-it-is-not-a-shipping-saving |
| [after-a-rejection-find-the-cause-and-keep-working](../lessons/iteration/after-a-rejection-find-the-cause-and-keep-working.md) | a-rejection-is-a-work-order-not-a-stop, after-a-rejection-stop-the-rejected-line-and-find-the-cause |
| [always-on-logs-record-transitions-not-every-tick](../lessons/observability/always-on-logs-record-transitions-not-every-tick.md) | always-on-bot-telemetry-records-spans-not-ticks, separate-always-on-observability-from-full-state-recording |
| [an-owner-requested-correction-is-on-by-default](../lessons/delivery/an-owner-requested-correction-is-on-by-default.md) | an-owner-requested-correction-is-on-by-default |
| [an-undisclosed-key-decision-is-a-review-blocker](../lessons/review/an-undisclosed-key-decision-is-a-review-blocker.md) | an-undisclosed-key-decision-is-a-review-blocker |
| [anchor-the-reviewers-scale-and-ask-for-the-verdict-first](../lessons/review/anchor-the-reviewers-scale-and-ask-for-the-verdict-first.md) | anchor-the-critic-scale-and-give-it-good-and-floor-examples, frame-the-critic-as-a-harsh-judge-who-gives-the-verdict-first |
| [announce-long-runs-before-starting-them](../lessons/decisions/announce-long-runs-before-starting-them.md) | announce-long-runs-before-starting-them |
| [answer-a-yes-or-no-question-with-yes-or-no-first](../lessons/decisions/answer-a-yes-or-no-question-with-yes-or-no-first.md) | answer-a-yes-or-no-question-with-yes-or-no-first |
| [answer-an-owner-verdict-in-proportion](../lessons/iteration/answer-an-owner-verdict-in-proportion.md) | answer-an-owner-verdict-in-proportion |
| [answer-from-code-read-now](../lessons/grounding/answer-from-code-read-now.md) | answer-from-code-read-now |
| [answer-from-existing-evidence-before-new-tooling](../lessons/diagnosis/answer-from-existing-evidence-before-new-tooling.md) | answer-from-existing-evidence-before-new-tooling |
| [answer-it-from-the-goal-rules-or-a-test-before-asking](../lessons/decisions/answer-it-from-the-goal-rules-or-a-test-before-asking.md) | answer-it-from-the-goal-rules-or-a-test-before-asking |
| [apply-feedback-to-exactly-what-it-names](../lessons/iteration/apply-feedback-to-exactly-what-it-names.md) | apply-feedback-to-exactly-what-it-names, smallest-bounded-change-to-an-accepted-asset, answer-a-fidelity-complaint-by-improving-what-is-seen |
| [approved-parts-are-read-only](../lessons/preserving-work/approved-parts-are-read-only.md) | approved-parts-are-read-only, move-the-attachment-not-the-approved-model |
| [ask-before-any-material-scope-expansion](../lessons/scope/ask-before-any-material-scope-expansion.md) | ask-before-any-material-scope-expansion |
| [ask-one-question-when-the-request-has-several-readings](../lessons/decisions/ask-one-question-when-the-request-has-several-readings.md) | ask-one-focused-question-when-the-request-has-several-readings |
| [assert-events-and-state-not-incidental-values](../lessons/testing/assert-events-and-state-not-incidental-values.md) | assert-events-state-and-extrema-not-incidental-positions, wait-for-presenting-frames-before-automation-input |
| [assert-scripted-edit-targets-match-once](../lessons/tooling/assert-scripted-edit-targets-match-once.md) | assert-scripted-edit-targets-match-once |
| [assert-source-data-format-assumptions](../lessons/data-pipelines/assert-source-data-format-assumptions.md) | assert-source-data-format-assumptions, resize-rgba-data-textures-per-band |
| [assert-the-real-completion-state-not-an-app-flag](../lessons/testing/assert-the-real-completion-state-not-an-app-flag.md) | assert-the-engines-gpu-completion-state-not-an-app-flag |
| [at-a-plateau-stop-revert-and-name-the-ceiling](../lessons/iteration/at-a-plateau-stop-revert-and-name-the-ceiling.md) | at-a-plateau-stop-revert-and-name-the-ceiling |
| [audit-each-source-before-writing-a-converter](../lessons/data-pipelines/audit-each-source-before-writing-a-converter.md) | audit-pack-sources-before-converter, choose-source-format-per-pack |
| [audit-raw-invariants-not-self-reported-counters](../lessons/observability/audit-raw-invariants-not-self-reported-counters.md) | audit-raw-invariants-not-self-reported-summary-counters |
| [audit-the-base-system-before-tuning](../lessons/diagnosis/audit-the-base-system-before-tuning.md) | audit-the-base-system-before-tuning, check-parity-before-balance |
| [automation-leaves-a-live-session-as-found](../lessons/preserving-work/automation-leaves-a-live-session-as-found.md) | restore-blender-state-from-authoritative-channels, guard-automated-renders-leave-workshop-untouched, verify-review-helpers-and-restore-owner-view |
| [back-up-and-carry-owner-state-forward](../lessons/preserving-work/back-up-and-carry-owner-state-forward.md) | back-up-and-carry-owner-state-forward |
| [baseline-then-keep-review-inputs-fixed](../lessons/review/baseline-then-keep-review-inputs-fixed.md) | run-a-baseline-critic-round-before-changing-anything, keep-critic-shots-and-brief-fixed-across-rounds |
| [benchmark-the-heaviest-real-workload-and-worst-cases](../lessons/performance/benchmark-the-heaviest-real-workload-and-worst-cases.md) | benchmark-the-heaviest-real-moving-workload-and-worst-views, networked-performance-evidence-through-the-real-path |
| [bots-and-scripts-use-the-real-command-path](../lessons/testing/bots-and-scripts-use-the-real-command-path.md) | ai-pilots-the-same-machine-as-the-player, bot-is-an-input-source-on-the-shared-command-path |
| [bound-review-to-one-round-told-the-bar](../lessons/review/bound-review-to-one-round-told-the-bar.md) | bound-review-to-one-round-told-the-bar |
| [bounded-pools-never-drop-authoritative-state](../lessons/state-and-protocols/bounded-pools-never-drop-authoritative-state.md) | bounded-pools-never-drop-authoritative-state |
| [bounded-previews-for-image-reading](../lessons/tooling/bounded-previews-for-image-reading.md) | bounded-jpeg-previews-for-image-reading |
| [branch-before-the-first-edit](../lessons/git-and-machine/branch-before-the-first-edit.md) | branch-before-the-first-edit |
| [brief-a-fresh-blind-reviewer-with-evidence-and-owner-words](../lessons/review/brief-a-fresh-blind-reviewer-with-evidence-and-owner-words.md) | brief-a-fresh-blind-critic-with-only-evidence-and-owner-words |
| [brief-search-agents-with-verbatim-source-rules](../lessons/delegation/brief-search-agents-with-verbatim-source-rules.md) | brief-reference-search-agents-with-verbatim-source-rules |
| [brief-subagents-with-paths-scope-and-measurements](../lessons/delegation/brief-subagents-with-paths-scope-and-measurements.md) | brief-subagents-with-paths-scope-and-measurements, retry-enametoolong-launch-with-shorter-handoff |
| [budget-cost-driving-choices-before-integrating-them](../lessons/performance/budget-cost-driving-choices-before-integrating-them.md) | budget-cost-driving-choices-before-integrating-them, movement-work-follows-kernel-then-playable-slice-order |
| [budget-new-work-on-a-critical-path-before-building-it](../lessons/performance/budget-new-work-on-a-critical-path-before-building-it.md) | budget-the-simulation-step-before-adding-work, budget-a-layer-or-effect-within-the-frame-before-building-it |
| [build-candidates-beside-promote-on-approval](../lessons/preserving-work/build-candidates-beside-promote-on-approval.md) | build-candidates-beside-promote-on-approval, new-content-gets-its-own-identity, get-explicit-approval-for-material-changes-before-installing |
| [build-infrastructure-only-when-the-running-thing-needs-it](../lessons/delivery/build-infrastructure-only-when-the-running-thing-needs-it.md) | build-infrastructure-only-when-the-running-thing-needs-it, first-opponent-fightable-before-ai-infrastructure, one-real-behaviour-on-screen-before-a-renderer-framework, no-networking-until-the-owner-selects-multiplayer, choose-actual-scale-before-large-world-machinery |
| [build-on-references-and-accepted-work](../lessons/grounding/build-on-references-and-accepted-work.md) | build-on-owner-references-and-accepted-work |
| [build-scripts-fail-loudly](../lessons/tooling/build-scripts-fail-loudly.md) | blender-scripts-fail-loudly, run-blender-headless-with-exit-code-flag |
| [build-ui-from-the-users-questions](../lessons/ui-and-ux/build-ui-from-the-users-questions.md) | build-game-ui-from-the-players-questions |
| [cache-cleanup-is-authorized-listed-and-narrow](../lessons/git-and-machine/cache-cleanup-is-authorized-listed-and-narrow.md) | cache-cleanup-is-authorized-listed-and-narrow, clean-caches-by-exact-path-protect-evidence |
| [cache-needs-owner-invalidation-paths-and-old-path-oracle](../lessons/state-and-protocols/cache-needs-owner-invalidation-paths-and-old-path-oracle.md) | cache-needs-owner-invalidation-paths-and-old-path-oracle, invalidate-derived-render-data-on-change-or-scene-swap |
| [calibrate-a-scoring-reviewer-against-the-owners-ratings](../lessons/review/calibrate-a-scoring-reviewer-against-the-owners-ratings.md) | calibrate-a-critic-brief-against-owner-ratings-before-trusting-it, the-owners-score-beats-the-critics |
| [call-the-one-implementation-and-extend-it-in-place](../lessons/reuse-and-dependencies/call-the-one-implementation-and-extend-it-in-place.md) | call-the-one-implementation-and-extend-it-in-place, use-the-renderer-shells-one-host |
| [cap-scores-for-fatal-defects-and-clear-them-first](../lessons/review/cap-scores-for-fatal-defects-and-clear-them-first.md) | cap-critic-scores-for-fatal-defects, clear-every-fatal-defect-before-polishing |
| [capability-claims-from-pinned-source](../lessons/grounding/capability-claims-from-pinned-source.md) | capability-claims-from-pinned-source |
| [capped-rates-hide-headroom](../lessons/performance/capped-rates-hide-headroom.md) | vsync-capped-numbers-hide-headroom |
| [capture-pixels-only-after-a-fresh-frame](../lessons/testing/capture-pixels-only-after-a-fresh-frame.md) | require-a-fresh-presented-frame-before-a-pixel-capture |
| [capture-the-whole-lifetime-not-the-ending](../lessons/observability/capture-the-whole-lifetime-not-the-ending.md) | capture-the-whole-lifetime-not-the-ending |
| [cargo-one-warm-target-and-lean-profiles](../lessons/tooling/cargo-one-warm-target-and-lean-profiles.md) | keep-cargo-builds-normal-and-lean, build-in-warm-profile-and-single-target |
| [change-a-shared-library-in-its-repo-and-pin-the-release](../lessons/reuse-and-dependencies/change-a-shared-library-in-its-repo-and-pin-the-release.md) | make-an-authorized-engine-change-in-zzrs3d-with-a-witness, never-complete-on-local-mode-or-a-pending-engine-release |
| [cheap-automated-checks-before-expensive-rounds](../lessons/testing/cheap-automated-checks-before-expensive-rounds.md) | cheap-automated-checks-before-expensive-rounds |
| [check-handed-off-tables-numerically](../lessons/verification/check-handed-off-tables-numerically.md) | check-handed-off-keyframes-numerically |
| [check-served-files-readable-not-just-health](../lessons/tooling/check-served-files-readable-not-just-health.md) | check-served-assets-readable-not-just-health |
| [check-the-owner-decisions-behind-work-you-build-on](../lessons/decisions/check-the-owner-decisions-behind-work-you-build-on.md) | check-the-owner-decisions-behind-work-you-build-on |
| [check-the-representation-can-express-the-request](../lessons/grounding/check-the-representation-can-express-the-request.md) | check-the-representation-can-express-the-request |
| [check-the-shared-library-before-writing-your-own](../lessons/reuse-and-dependencies/check-the-shared-library-before-writing-your-own.md) | table-scene-needs-against-the-engine-before-code, run-the-nearest-engine-feature-and-extend-partial-fits |
| [check-the-views-before-blaming-the-work](../lessons/review/check-the-views-before-blaming-the-work.md) | check-the-views-before-blaming-the-model |
| [check-the-witness-is-valid-for-this-build-and-mode](../lessons/verification/check-the-witness-is-valid-for-this-build-and-mode.md) | check-the-witness-is-valid-for-this-build-and-mode, real-paced-local-multiclient-runs |
| [checkpoint-drift-check](../lessons/delivery/checkpoint-drift-check.md) | checkpoint-drift-check |
| [checks-never-depend-on-focus-or-os-grants](../lessons/testing/checks-never-depend-on-focus-or-os-grants.md) | checks-never-depend-on-focus-or-pointer-lock |
| [choose-the-cheapest-sufficient-fix](../lessons/scope/choose-the-cheapest-sufficient-fix.md) | choose-the-cheapest-sufficient-game-ready-fix |
| [cite-only-sources-actually-read](../lessons/grounding/cite-only-sources-actually-read.md) | cite-only-sources-actually-read |
| [claim-saved-only-from-the-reopened-file](../lessons/claims-and-status/claim-saved-only-from-the-reopened-file.md) | claim-saved-only-from-the-reopened-file, save-blend-then-check-dirty |
| [classify-a-known-defect-now](../lessons/diagnosis/classify-a-known-defect-now.md) | classify-a-known-defect-now |
| [classify-every-failed-check](../lessons/verification/classify-every-failed-check.md) | classify-every-failed-check |
| [close-only-what-you-launched](../lessons/git-and-machine/close-only-what-you-launched.md) | close-only-what-you-launched, clean-up-orphaned-and-launched-processes |
| [close-out-remove-temporary-observers-check-the-final-tree](../lessons/git-and-machine/close-out-remove-temporary-observers-check-the-final-tree.md) | close-out-remove-temporary-observers-check-the-final-tree |
| [cluttered-means-disorganised-fix-it-with-order](../lessons/ui-and-ux/cluttered-means-disorganised-fix-it-with-order.md) | cluttered-means-disorganised-fix-it-with-order, one-number-one-home-no-what-ifs-no-legends |
| [cluttered-or-empty-outranks-the-mean](../lessons/ui-and-ux/cluttered-or-empty-outranks-the-mean.md) | cluttered-or-empty-outranks-the-mean |
| [collect-only-evidence-that-answers-a-named-question](../lessons/diagnosis/collect-only-evidence-that-answers-a-named-question.md) | collect-only-evidence-that-answers-a-named-question |
| [commit-only-accepted-work-within-the-request](../lessons/git-and-machine/commit-only-accepted-work-within-the-request.md) | commit-only-accepted-work-within-the-request |
| [commit-pinned-releases-not-sibling-checkouts](../lessons/reuse-and-dependencies/commit-pinned-releases-not-sibling-checkouts.md) | pin-one-coherent-engine-and-wgpu-snapshot |
| [commit-the-check-that-caught-the-defect](../lessons/testing/commit-the-check-that-caught-the-defect.md) | commit-the-checks-that-caught-the-defect |
| [commit-the-source-behind-every-committed-file](../lessons/git-and-machine/commit-the-source-behind-every-committed-file.md) | commit-the-source-behind-every-committed-file |
| [compare-a-conversion-with-the-source-as-a-whole](../lessons/data-pipelines/compare-a-conversion-with-the-source-as-a-whole.md) | render-converted-scenes-at-the-authored-camera |
| [compare-a-new-variant-with-a-proven-sibling](../lessons/diagnosis/compare-a-new-variant-with-a-proven-sibling.md) | compare-a-new-asset-with-a-proven-sibling |
| [compare-identifiers-with-their-own-case-rules](../lessons/data-pipelines/compare-identifiers-with-their-own-case-rules.md) | exact-case-blender-name-lookups |
| [compare-only-compatible-platform-metadata-fields](../lessons/tooling/compare-only-compatible-platform-metadata-fields.md) | compare-only-compatible-platform-metadata-fields |
| [compare-performance-only-on-matched-workloads](../lessons/performance/compare-performance-only-on-matched-workloads.md) | compare-performance-only-on-matched-workloads |
| [compare-stochastic-settings-with-large-swapped-samples](../lessons/testing/compare-stochastic-settings-with-large-swapped-samples.md) | compare-balance-settings-with-large-side-swapped-probes |
| [compare-with-the-approved-version-and-references-first](../lessons/delivery/compare-with-the-approved-version-and-references-first.md) | compare-side-by-side-with-the-approved-version-and-references-before-showing |
| [consumers-read-the-producers-own-values](../lessons/state-and-protocols/consumers-read-the-producers-own-values.md) | consumers-read-the-solvers-own-values, actor-and-wheel-visuals-share-force-geometry |
| [content-tasks-do-not-change-shared-runtime-code](../lessons/scope/content-tasks-do-not-change-shared-runtime-code.md) | content-tasks-have-zero-shared-gameplay-budget |
| [conversation-acceptance-outranks-stale-flags](../lessons/preserving-work/conversation-acceptance-outranks-stale-flags.md) | conversation-acceptance-outranks-stale-flags |
| [convert-only-what-the-next-checkpoint-uses](../lessons/data-pipelines/convert-only-what-the-next-checkpoint-uses.md) | convert-only-the-assets-the-next-checkpoint-shows, finish-one-slice-end-to-end-before-the-next |
| [copy-the-smallest-piece-in-with-provenance](../lessons/reuse-and-dependencies/copy-the-smallest-piece-in-with-provenance.md) | copy-the-smallest-piece-in-with-provenance |
| [count-only-checks-that-ran-and-passed](../lessons/verification/count-only-checks-that-ran-and-passed.md) | count-only-checks-that-ran-and-passed |
| [cut-content-not-correctness](../lessons/scope/cut-content-not-correctness.md) | cut-content-not-correctness, cut-generality-not-required-behaviour, simplified-visuals-keep-gameplay-cues |
| [cut-filler-and-unrequested-caveats](../lessons/decisions/cut-filler-and-unrequested-caveats.md) | cut-filler-and-unrequested-caveats |
| [debug-the-smallest-failing-unit-before-the-full-run](../lessons/data-pipelines/debug-the-smallest-failing-unit-before-the-full-run.md) | debug-the-smallest-failing-unit-before-the-full-run |
| [decide-scope-from-purpose-not-effort](../lessons/scope/decide-scope-from-purpose-not-effort.md) | decide-scope-from-purpose-not-effort, compare-variants-by-observable-cases |
| [decision-info-on-the-resting-screen-not-behind-hover](../lessons/ui-and-ux/decision-info-on-the-resting-screen-not-behind-hover.md) | decision-info-on-the-resting-screen-not-behind-hover |
| [declare-and-check-the-delta-of-a-live-edit](../lessons/preserving-work/declare-and-check-the-delta-of-a-live-edit.md) | declare-and-check-the-delta-of-a-live-scene-edit |
| [declare-borrowed-parts-in-the-first-line](../lessons/claims-and-status/declare-borrowed-parts-in-the-first-line.md) | declare-borrowed-parts-in-the-first-line, variety-means-different-designs |
| [define-claimed-words-by-observables](../lessons/claims-and-status/define-claimed-words-by-observables.md) | define-claimed-words-by-observables, define-the-detail-claim-before-comparing |
| [define-lifecycle-semantics-first](../lessons/state-and-protocols/define-lifecycle-semantics-first.md) | define-network-lifecycle-semantics-first |
| [delegate-one-bounded-buildable-piece-at-a-time](../lessons/delegation/delegate-one-bounded-buildable-piece-at-a-time.md) | delegate-one-bounded-buildable-piece-at-a-time |
| [delivered-means-the-real-entry-point-selects-it](../lessons/delivery/delivered-means-the-real-entry-point-selects-it.md) | delivered-means-the-real-app-selects-it |
| [dependencies-are-read-only](../lessons/reuse-and-dependencies/dependencies-are-read-only.md) | dependencies-engine-and-siblings-are-read-only |
| [deployment-capacity-includes-rollback](../lessons/delivery/deployment-capacity-includes-rollback.md) | deployment-capacity-includes-rollback |
| [describe-results-plainly-never-relabel-a-miss](../lessons/claims-and-status/describe-results-plainly-never-relabel-a-miss.md) | describe-results-plainly-never-relabel-a-miss |
| [design-for-known-growth-not-a-singleton](../lessons/scope/design-for-known-growth-not-a-singleton.md) | design-for-known-growth-not-a-singleton |
| [design-shared-features-without-the-consumers-words](../lessons/reuse-and-dependencies/design-shared-features-without-the-consumers-words.md) | design-engine-features-general-with-the-consumer-as-witness, classify-content-versus-technique-and-let-the-owner-place-it |
| [device-claims-need-the-physical-device](../lessons/verification/device-claims-need-the-physical-device.md) | device-claims-need-the-physical-device |
| [diagnostics-ship-with-the-component](../lessons/observability/diagnostics-ship-with-the-component.md) | solver-diagnostics-ship-with-the-solver, debug-views-per-shading-term |
| [distinct-identities-and-bounded-wire-protocol](../lessons/state-and-protocols/distinct-identities-and-bounded-wire-protocol.md) | distinct-identities-and-bounded-wire-protocol |
| [do-authorised-work-without-permission-pauses](../lessons/decisions/do-authorised-work-without-permission-pauses.md) | do-authorised-work-without-permission-pauses |
| [do-not-hide-overload-with-bigger-queues](../lessons/state-and-protocols/do-not-hide-overload-with-bigger-queues.md) | do-not-hide-authority-overload-with-bigger-queues |
| [do-the-task-as-asked-without-reframing](../lessons/scope/do-the-task-as-asked-without-reframing.md) | do-the-task-as-asked-without-reframing |
| [doc-and-ui-claims-trace-to-what-ran](../lessons/claims-and-status/doc-and-ui-claims-trace-to-what-ran.md) | doc-and-ui-claims-trace-to-what-ran |
| [docs-studies-and-recipes-are-not-work-orders](../lessons/scope/docs-studies-and-recipes-are-not-work-orders.md) | docs-studies-and-recipes-are-not-work-orders |
| [dont-hand-the-owner-the-checking](../lessons/delivery/dont-hand-the-owner-the-checking.md) | dont-hand-the-owner-the-checking |
| [dress-rehearsal-before-real-build](../lessons/tooling/dress-rehearsal-before-real-build.md) | dress-rehearsal-before-real-build |
| [drive-automation-through-the-canonical-input-path](../lessons/testing/drive-automation-through-the-canonical-input-path.md) | drive-automation-through-the-canonical-input-path, debug-witness-reports-game-state |
| [each-authorisation-covers-only-the-step-it-names](../lessons/scope/each-authorisation-covers-only-the-step-it-names.md) | each-authorisation-covers-only-the-step-it-names |
| [enforce-a-bound-after-the-last-step-that-moves-it](../lessons/data-pipelines/enforce-a-bound-after-the-last-step-that-moves-it.md) | clamp-direction-component-after-normalizing |
| [estimate-the-impact-ceiling-and-stop-small-wins-early](../lessons/performance/estimate-the-impact-ceiling-and-stop-small-wins-early.md) | estimate-the-impact-ceiling-and-stop-small-wins-early |
| [estimates-are-planning-bands-not-schedules](../lessons/decisions/estimates-are-planning-bands-not-schedules.md) | estimates-are-planning-bands-not-schedules |
| [evidence-belongs-to-the-build-it-ran-on](../lessons/verification/evidence-belongs-to-the-build-it-ran-on.md) | evidence-belongs-to-the-build-it-ran-on |
| [evidence-proves-only-what-it-exercised](../lessons/verification/evidence-proves-only-what-it-exercised.md) | evidence-proves-only-what-it-exercised, scripted-pilots-prove-controllability-only |
| [exactly-once-outcomes-with-stable-event-ids](../lessons/state-and-protocols/exactly-once-outcomes-with-stable-event-ids.md) | exactly-once-gameplay-outcomes, dedupe-one-shot-events-on-reconciliation |
| [exclusive-time-from-interval-union-and-missing-is-not-zero](../lessons/observability/exclusive-time-from-interval-union-and-missing-is-not-zero.md) | exclusive-time-from-interval-union-and-missing-is-not-zero |
| [exercise-each-exposed-value-before-handing-over](../lessons/verification/exercise-each-exposed-value-before-handing-over.md) | exercise-each-exposed-value-before-the-owner-tries-it |
| [exhaust-lossless-work-removal-before-quality-cuts](../lessons/performance/exhaust-lossless-work-removal-before-quality-cuts.md) | exhaust-lossless-gpu-work-removal-before-quality-cuts |
| [exit-code-parity-and-log-cleanliness-are-separate-checks](../lessons/testing/exit-code-parity-and-log-cleanliness-are-separate-checks.md) | exit-code-parity-validation-and-known-noise-are-separate-checks |
| [explain-unexplained-trace-discrepancies](../lessons/diagnosis/explain-unexplained-trace-discrepancies.md) | explain-unexplained-trace-discrepancies |
| [exposed-controls-work-or-fail-visibly](../lessons/claims-and-status/exposed-controls-work-or-fail-visibly.md) | exposed-controls-work-or-fail-visibly, leave-unimplemented-verbs-unbound, wire-menu-controls-for-pointer-and-pad |
| [extend-existing-ui-in-its-style-not-an-overlay](../lessons/ui-and-ux/extend-existing-ui-in-its-style-not-an-overlay.md) | extend-the-existing-cockpit-instrument-not-an-overlay, reuse-owner-liked-ui-patterns |
| [extend-the-repos-existing-helpers](../lessons/reuse-and-dependencies/extend-the-repos-existing-helpers.md) | extend-the-repos-existing-portable-helpers |
| [fetch-external-data-reproducibly-and-test-provenance](../lessons/data-pipelines/fetch-external-data-reproducibly-and-test-provenance.md) | deterministic-data-fetch-with-manifest, record-and-test-asset-provenance |
| [fidelity-work-needs-its-own-owner-request](../lessons/scope/fidelity-work-needs-its-own-owner-request.md) | realism-needs-its-own-explicit-owner-request |
| [find-the-first-diverging-boundary-before-correcting](../lessons/diagnosis/find-the-first-diverging-boundary-before-correcting.md) | find-the-first-diverging-boundary-before-correcting |
| [find-the-runtime-reader-before-precomputing](../lessons/performance/find-the-runtime-reader-before-precomputing.md) | find-the-runtime-reader-before-precomputing |
| [first-checkpoint-is-the-requested-thing-running](../lessons/delivery/first-checkpoint-is-the-requested-thing-running.md) | first-checkpoint-is-the-requested-thing-running |
| [five-second-test-and-use-a-screen-before-showing-it](../lessons/ui-and-ux/five-second-test-and-use-a-screen-before-showing-it.md) | five-second-test-and-play-a-screen-before-showing-it |
| [fix-data-at-the-first-wrong-stage](../lessons/data-pipelines/fix-data-at-the-first-wrong-stage.md) | fix-asset-at-first-wrong-pipeline-stage, state-asset-conventions-at-import-boundary, fix-material-translation-before-judging-import |
| [fix-presentation-in-the-presentation-layer](../lessons/ui-and-ux/fix-presentation-in-the-presentation-layer.md) | fix-gallery-framing-in-the-presentation-not-the-source-assets |
| [fix-the-cause-not-mask-the-symptom](../lessons/diagnosis/fix-the-cause-not-mask-the-symptom.md) | fix-the-cause-not-mask-the-symptom, never-fake-correctness-for-a-still-frame, fix-shared-shader-and-library-issues-before-per-asset-iteration, runtime-code-stays-content-agnostic, fix-the-model-not-the-test-tolerance, bots-follow-detour-corners-and-failures-fix-the-bake, fix-a-new-wrist-kink-at-its-cause, fix-the-owner-not-the-calibration, name-the-force-before-calling-it-fixed |
| [fix-the-conversion-not-the-approved-source](../lessons/data-pipelines/fix-the-conversion-not-the-approved-source.md) | export-approved-content-fix-the-conversion |
| [flag-a-dependency-gap-at-once](../lessons/reuse-and-dependencies/flag-a-dependency-gap-at-once.md) | flag-an-engine-or-dependency-gap-at-once, review-app-side-work-for-the-engine-before-calling-it-complete, a-repo-local-shared-crate-is-not-the-engine, report-engine-use-before-pictures |
| [flag-what-references-do-not-show](../lessons/grounding/flag-what-references-do-not-show.md) | flag-what-references-do-not-show |
| [format-only-edited-first-party-files](../lessons/tooling/format-only-edited-first-party-files.md) | format-only-edited-first-party-files |
| [freeze-everything-but-the-change-in-comparisons](../lessons/verification/freeze-everything-but-the-change-in-comparisons.md) | freeze-everything-but-the-change-in-before-after-comparisons |
| [get-approval-before-cutting-or-substituting-the-result](../lessons/scope/get-approval-before-cutting-or-substituting-the-result.md) | get-explicit-approval-before-cutting-or-substituting-the-requested-result, do-not-switch-xr-paths-or-claim-parity |
| [get-the-reference-before-designing-a-look](../lessons/grounding/get-the-reference-before-designing-a-look.md) | get-the-reference-before-designing-a-look, every-shape-comes-from-a-reference |
| [give-the-owner-the-ordinary-launch-not-your-harness](../lessons/delivery/give-the-owner-the-ordinary-launch-not-your-harness.md) | give-the-owner-the-ordinary-launch-not-your-harness |
| [grant-the-file-boundary-the-delegated-fix-needs](../lessons/delegation/grant-the-file-boundary-the-delegated-fix-needs.md) | grant-the-file-boundary-the-delegated-fix-needs |
| [ground-each-consequential-change-in-measured-evidence](../lessons/diagnosis/ground-each-consequential-change-in-measured-evidence.md) | ground-each-consequential-change-in-measured-evidence |
| [ground-models-in-primary-sources](../lessons/grounding/ground-models-in-primary-sources.md) | ground-models-in-primary-sources, look-up-published-method-definitions |
| [guard-rm-rf-variables](../lessons/tooling/guard-rm-rf-variables.md) | guard-rm-rf-variables |
| [hand-off-with-a-reproducible-record](../lessons/delivery/hand-off-with-a-reproducible-record.md) | hand-off-with-a-reproducible-record |
| [hand-over-files-and-features-with-full-path-and-how-to-use](../lessons/delivery/hand-over-files-and-features-with-full-path-and-how-to-use.md) | hand-over-files-and-features-with-full-path-and-how-to-use |
| [handle-an-approval-and-a-defect-in-the-same-message](../lessons/decisions/handle-an-approval-and-a-defect-in-the-same-message.md) | handle-an-approval-and-a-defect-in-the-same-message |
| [harvest-verified-wins-then-purge-rejected-clutter](../lessons/preserving-work/harvest-verified-wins-then-purge-rejected-clutter.md) | harvest-verified-wins-then-purge-rejected-clutter |
| [have-the-reviewer-use-the-real-product](../lessons/review/have-the-reviewer-use-the-real-product.md) | have-a-game-critic-play-the-real-app |
| [hold-the-fixed-inputs-change-the-system](../lessons/verification/hold-the-fixed-inputs-change-the-system.md) | hold-the-fixed-inputs-change-the-system, choose-a-representation-that-can-express-the-brief |
| [input-survives-modals-and-mode-switches](../lessons/ui-and-ux/input-survives-modals-and-mode-switches.md) | input-survives-modals-and-mode-toggles |
| [inspect-every-child-return-yourself](../lessons/delegation/inspect-every-child-return-yourself.md) | inspect-every-child-return-yourself |
| [inspect-state-before-retrying-a-mutating-call](../lessons/diagnosis/inspect-state-before-retrying-a-mutating-call.md) | inspect-state-before-retrying-a-mutating-call, bound-blender-bridge-calls-inspect-after-timeout |
| [integrate-and-measure-one-change-at-a-time-for-performance](../lessons/performance/integrate-and-measure-one-change-at-a-time-for-performance.md) | integrate-and-measure-one-change-at-a-time-for-performance |
| [inventory-existing-implementations-before-building](../lessons/reuse-and-dependencies/inventory-existing-implementations-before-building.md) | inventory-existing-implementations-before-building, mouse-look-uses-the-engines-pointer-capture |
| [judge-an-optimization-against-the-original-complaint](../lessons/performance/judge-an-optimization-against-the-original-complaint.md) | judge-an-optimization-against-the-original-complaint |
| [judge-output-where-it-is-consumed](../lessons/data-pipelines/judge-output-where-it-is-consumed.md) | judge-assets-in-the-consuming-apps-own-captures |
| [justify-and-size-every-binary-before-committing](../lessons/git-and-machine/justify-and-size-every-binary-before-committing.md) | justify-and-size-every-binary-before-committing, record-bundle-sizes-and-follow-lfs-trigger |
| [justify-new-workflow-machinery](../lessons/delegation/justify-new-workflow-machinery.md) | justify-new-workflow-machinery |
| [keep-a-direction-record-and-mark-rejections-everywhere](../lessons/iteration/keep-a-direction-record-and-mark-rejections-everywhere.md) | keep-a-direction-record-and-mark-rejections-everywhere |
| [keep-a-real-path-test-beside-debug-fixtures](../lessons/testing/keep-a-real-path-test-beside-debug-fixtures.md) | debug-fixtures-plus-a-real-path-witness |
| [keep-captures-and-logs-private-and-minimal](../lessons/observability/keep-captures-and-logs-private-and-minimal.md) | keep-captures-and-logs-private-and-minimal |
| [keep-evidence-apart-from-build-caches](../lessons/preserving-work/keep-evidence-apart-from-build-caches.md) | keep-evidence-apart-from-compiler-caches |
| [keep-existing-behaviour-unless-the-owner-removes-it](../lessons/scope/keep-existing-behaviour-unless-the-owner-removes-it.md) | keep-existing-behaviour-unless-the-owner-removes-it, keep-input-semantics-when-reusing-a-mover |
| [keep-fixed-rate-schedules-phase-locked](../lessons/state-and-protocols/keep-fixed-rate-schedules-phase-locked.md) | phase-locked-network-send-deadline, bounded-server-catch-up-preserves-tick-phase |
| [keep-open-research-questions-open](../lessons/claims-and-status/keep-open-research-questions-open.md) | keep-open-research-questions-open |
| [keep-oracles-independent-but-at-the-same-boundary](../lessons/testing/keep-oracles-independent-but-at-the-same-boundary.md) | keep-oracles-independent-but-at-the-same-boundary, test-later-gates-and-cleanup-paths |
| [keep-owner-wording-and-names-verbatim](../lessons/decisions/keep-owner-wording-and-names-verbatim.md) | keep-owner-wording-and-names-verbatim |
| [keep-references-with-the-work](../lessons/git-and-machine/keep-references-with-the-work.md) | keep-model-references-with-the-model |
| [keep-saved-work-by-default-park-dont-purge](../lessons/preserving-work/keep-saved-work-by-default-park-dont-purge.md) | keep-saved-work-by-default-park-dont-purge |
| [keep-session-state-outside-disposable-resources](../lessons/state-and-protocols/keep-session-state-outside-disposable-resources.md) | keep-session-and-camera-state-outside-gpu-resources |
| [keep-shared-code-free-of-instance-specific-cases](../lessons/reuse-and-dependencies/keep-shared-code-free-of-instance-specific-cases.md) | keep-engine-and-solver-code-level-agnostic |
| [keep-the-core-step-pure-and-replayable](../lessons/state-and-protocols/keep-the-core-step-pure-and-replayable.md) | keep-the-gameplay-step-pure, seeded-simulation-with-replay-flags, pure-ai-and-locomotion-modules-take-many-players |
| [keep-the-failure-sentence-and-separate-cause-lists](../lessons/diagnosis/keep-the-failure-sentence-and-separate-cause-lists.md) | keep-the-failure-sentence-and-separate-cause-lists |
| [keep-the-first-correction-small-with-one-owner](../lessons/diagnosis/keep-the-first-correction-small-with-one-owner.md) | keep-the-first-correction-small-with-one-owner, replace-a-broken-netcode-policy-in-place |
| [keep-the-tree-compiling-between-edits](../lessons/git-and-machine/keep-the-tree-compiling-between-edits.md) | keep-the-tree-compiling-between-edits |
| [know-what-the-observer-enables-before-timing](../lessons/performance/know-what-the-observer-enables-before-timing.md) | know-what-the-observer-enables-before-timing |
| [known-defects-and-approved-changes-lead-the-report](../lessons/claims-and-status/known-defects-and-approved-changes-lead-the-report.md) | known-defects-and-approved-changes-lead-the-report |
| [label-disposable-evidence](../lessons/preserving-work/label-disposable-evidence.md) | label-disposable-evidence |
| [label-each-claim-read-measured-estimated-or-unchecked](../lessons/claims-and-status/label-each-claim-read-measured-estimated-or-unchecked.md) | label-each-claim-read-measured-estimated-or-unchecked |
| [label-placeholders-proxies-and-fixtures](../lessons/claims-and-status/label-placeholders-proxies-and-fixtures.md) | label-placeholders-proxies-and-fixtures |
| [label-the-origin-of-every-number](../lessons/claims-and-status/label-the-origin-of-every-number.md) | label-the-origin-of-every-number |
| [label-what-each-measurement-is-and-do-not-over-attribute](../lessons/performance/label-what-each-measurement-is-and-do-not-over-attribute.md) | label-what-each-measurement-is-and-do-not-over-attribute, label-on-screen-performance-diagnostics |
| [later-is-a-boundary-and-placeholders-are-done](../lessons/delivery/later-is-a-boundary-and-placeholders-are-done.md) | later-is-a-boundary-and-placeholders-are-done, work-in-the-phase-the-owner-sets |
| [latest-owner-direction-outranks-stale-plans](../lessons/decisions/latest-owner-direction-outranks-stale-plans.md) | latest-owner-direction-outranks-stale-plans, do-not-reopen-settled-decisions-from-stale-handoffs |
| [less-paging-means-more-related-controls-visible](../lessons/ui-and-ux/less-paging-means-more-related-controls-visible.md) | less-paging-means-more-related-controls-visible |
| [load-only-what-the-current-view-needs](../lessons/performance/load-only-what-the-current-view-needs.md) | load-only-the-active-scene-on-demand |
| [localise-cost-by-measurement-before-prescribing-a-fix](../lessons/performance/localise-cost-by-measurement-before-prescribing-a-fix.md) | localise-cost-by-measurement-before-prescribing-a-fix, measure-wall-clock-fps-alongside-gpu-timers |
| [look-accepted-before-building-on-it](../lessons/delivery/look-accepted-before-building-on-it.md) | look-accepted-before-building-on-it, author-the-place-before-the-test-route, bare-base-before-gear-and-poses |
| [look-at-every-output-yourself-before-anyone-else](../lessons/delivery/look-at-every-output-yourself-before-anyone-else.md) | look-at-every-output-yourself-before-a-critic-or-the-owner, check-every-capture-camera-frames-its-subject |
| [look-for-a-missing-part-in-the-output-before-rebuilding](../lessons/diagnosis/look-for-a-missing-part-in-the-output-before-rebuilding.md) | check-what-the-camera-sees-before-remodelling-a-missing-part |
| [make-batch-items-atomic-and-resumable](../lessons/data-pipelines/make-batch-items-atomic-and-resumable.md) | batch-items-roll-back-and-commit-last, resume-batch-from-registry-not-resend |
| [make-each-tuning-change-a-predicted-measured-experiment](../lessons/diagnosis/make-each-tuning-change-a-predicted-measured-experiment.md) | make-each-tuning-change-a-predicted-measured-experiment, keep-shading-system-fixed-during-shape-edits, print-the-governing-budget-before-choosing-constants, freeze-an-ordinary-reference-manoeuvre, change-one-coupled-layer-at-a-time |
| [make-hot-paths-allocation-free-with-caller-owned-scratch](../lessons/performance/make-hot-paths-allocation-free-with-caller-owned-scratch.md) | make-hot-paths-cheaper-through-representation-and-consumer-owned-scratch |
| [make-state-transitions-transactions](../lessons/state-and-protocols/make-state-transitions-transactions.md) | level-transitions-are-transactions |
| [map-items-by-exact-key-never-by-similarity](../lessons/data-pipelines/map-items-by-exact-key-never-by-similarity.md) | map-material-slots-by-exact-name-deterministically |
| [match-image-links-to-the-owners-viewer](../lessons/delivery/match-image-links-to-the-owners-viewer.md) | match-image-links-to-owners-viewer |
| [match-keywords-on-token-boundaries](../lessons/data-pipelines/match-keywords-on-token-boundaries.md) | tag-assets-on-token-boundaries |
| [measure-against-independent-references](../lessons/testing/measure-against-independent-references.md) | measure-against-independent-references |
| [measure-and-bound-always-on-output](../lessons/observability/measure-and-bound-always-on-output.md) | size-is-an-acceptance-criterion-for-always-on-output, bound-the-cost-of-always-on-telemetry |
| [measure-before-writing-bounds-and-criteria](../lessons/testing/measure-before-writing-bounds-and-criteria.md) | measure-before-writing-bounds-and-criteria |
| [measure-disk-and-cache-growth-around-builds](../lessons/git-and-machine/measure-disk-and-cache-growth-around-builds.md) | measure-disk-and-cache-growth-around-builds |
| [measure-in-an-optimised-build-and-show-which-binary-ran](../lessons/performance/measure-in-an-optimised-build-and-show-which-binary-ran.md) | measure-in-an-optimised-build-and-show-which-binary-ran |
| [measure-observer-cost-against-a-matched-control](../lessons/performance/measure-observer-cost-against-a-matched-control.md) | measure-observer-cost-against-a-matched-control |
| [measure-on-the-exact-target-configuration-and-runtime](../lessons/performance/measure-on-the-exact-target-configuration-and-runtime.md) | measure-at-the-owners-exact-resolution-and-runtime |
| [measure-performance-on-the-exact-build-before-showing](../lessons/performance/measure-performance-on-the-exact-build-before-showing.md) | measure-frame-time-on-the-exact-build-before-showing |
| [merge-means-merging-the-pr](../lessons/git-and-machine/merge-means-merging-the-pr.md) | merge-means-merging-the-pr-on-github |
| [mine-session-logs-along-the-final-branch](../lessons/decisions/mine-session-logs-along-the-final-branch.md) | mine-session-logs-along-the-final-branch |
| [name-and-track-every-stand-in-until-deleted](../lessons/reuse-and-dependencies/name-and-track-every-stand-in-until-deleted.md) | name-and-track-every-stand-in-or-duplicate, delete-the-private-copy-once-the-engine-has-it |
| [name-diagnostic-readouts-unambiguously](../lessons/observability/name-diagnostic-readouts-unambiguously.md) | name-diagnostic-readouts-unambiguously |
| [name-units-and-apply-each-conversion-once](../lessons/data-pipelines/name-units-and-apply-each-conversion-once.md) | document-view-units-and-apply-each-conversion-once, express-per-tick-limits-in-world-units |
| [named-trade-off-is-not-a-bug](../lessons/scope/named-trade-off-is-not-a-bug.md) | named-trade-off-is-not-a-bug |
| [networked-work-needs-real-clients-on-a-real-server](../lessons/verification/networked-work-needs-real-clients-on-a-real-server.md) | networked-work-needs-real-clients-on-a-real-server |
| [never-buy-performance-by-lowering-quality](../lessons/scope/never-buy-performance-by-lowering-quality.md) | never-buy-frame-time-by-lowering-quality |
| [never-chain-cargo-test-and-clippy](../lessons/tooling/never-chain-cargo-test-and-clippy.md) | never-chain-cargo-test-and-clippy |
| [never-hand-over-an-unrun-command](../lessons/claims-and-status/never-hand-over-an-unrun-command.md) | never-hand-over-an-unrun-command |
| [never-hard-code-the-outcome-under-test](../lessons/verification/never-hard-code-the-outcome-under-test.md) | never-script-the-outcome-and-call-it-physics |
| [never-invent-a-requirement-or-gate](../lessons/scope/never-invent-a-requirement-or-gate.md) | never-invent-a-requirement-or-gate, never-invent-a-renderer-target-or-limit, wgpu-request-the-limits-and-features-the-design-needs |
| [never-offer-a-stand-in-for-the-requested-thing](../lessons/delivery/never-offer-a-stand-in-for-the-requested-thing.md) | never-offer-a-stand-in-for-the-requested-thing |
| [never-poll-background-tasks](../lessons/delegation/never-poll-background-tasks.md) | never-poll-background-tasks |
| [never-show-known-broken-work-as-progress](../lessons/delivery/never-show-known-broken-work-as-progress.md) | never-show-known-broken-work-as-progress |
| [never-take-over-the-owners-desktop](../lessons/git-and-machine/never-take-over-the-owners-desktop.md) | never-take-over-the-owners-desktop |
| [never-weaken-a-check-to-make-it-pass](../lessons/verification/never-weaken-a-check-to-make-it-pass.md) | never-weaken-a-check-to-make-it-pass, never-reroll-or-reframe-for-a-score |
| [no-behaviour-change-rides-in-unrelated-work](../lessons/scope/no-behaviour-change-rides-in-unrelated-work.md) | no-feel-change-rides-in-unrelated-work |
| [no-generic-infrastructure-before-a-second-consumer](../lessons/reuse-and-dependencies/no-generic-infrastructure-before-a-second-consumer.md) | no-generic-infrastructure-before-a-second-consumer |
| [no-measurement-or-qualification-platform-instead-of-the-fix](../lessons/diagnosis/no-measurement-or-qualification-platform-instead-of-the-fix.md) | no-measurement-or-qualification-platform-instead-of-the-fix |
| [no-optimization-campaign-before-it-runs](../lessons/performance/no-optimization-campaign-before-it-runs.md) | no-optimization-campaign-before-it-runs |
| [no-python-o-for-assert-checks](../lessons/tooling/no-python-o-for-assert-checks.md) | no-python-O-for-assert-checks |
| [no-silent-assists-handicaps-or-new-rules](../lessons/scope/no-silent-assists-handicaps-or-new-rules.md) | no-silent-ai-handicaps-assists-or-new-gameplay-rules |
| [no-storage-or-build-management-machinery](../lessons/git-and-machine/no-storage-or-build-management-machinery.md) | no-storage-or-build-management-machinery |
| [no-unapproved-design-in-assertions](../lessons/testing/no-unapproved-design-in-assertions.md) | no-unapproved-design-in-assertions |
| [normalize-catalog-sources-once](../lessons/data-pipelines/normalize-catalog-sources-once.md) | normalize-catalog-sources-once |
| [nothing-runs-take-the-shortest-path-or-restart-small](../lessons/delivery/nothing-runs-take-the-shortest-path-or-restart-small.md) | nothing-runs-take-the-shortest-path-or-restart-small |
| [nudge-nearly-right-results-directly](../lessons/scope/nudge-nearly-right-results-directly.md) | nudge-nearly-right-results-directly |
| [observers-only-read-accepted-state](../lessons/observability/observers-only-read-accepted-state.md) | observers-only-read-accepted-state, presentation-offsets-are-output-only |
| [off-path-runs-the-old-code-bit-for-bit](../lessons/testing/off-path-runs-the-old-code-bit-for-bit.md) | off-path-runs-the-old-code-bit-for-bit, separate-shader-copies-for-a-new-scene-variant |
| [on-a-failing-test-find-whether-product-or-test-is-wrong](../lessons/verification/on-a-failing-test-find-whether-product-or-test-is-wrong.md) | on-a-failing-test-find-whether-product-or-test-is-wrong |
| [one-authoritative-owner-per-piece-of-state](../lessons/state-and-protocols/one-authoritative-owner-per-piece-of-state.md) | one-collision-world-per-scene, one-authoritative-solver-and-clock-per-actor, simulation-tick-owns-gameplay-outcomes, route-all-motion-through-the-mover, one-live-simulation-when-replacing-a-solver |
| [one-bounded-foundation-then-wire-into-the-real-path](../lessons/delivery/one-bounded-foundation-then-wire-into-the-real-path.md) | one-bounded-foundation-then-wire-into-the-real-app |
| [one-canonical-constant-set-no-shadow-tables](../lessons/reuse-and-dependencies/one-canonical-constant-set-no-shadow-tables.md) | one-canonical-constant-set-no-shadow-tables |
| [one-codebase-compiled-for-each-platform](../lessons/reuse-and-dependencies/one-codebase-compiled-for-each-platform.md) | browser-build-is-the-native-code-compiled-to-wasm, one-dsp-voice-for-native-and-browser |
| [one-justified-tool-repair-then-ask-what-it-enables](../lessons/diagnosis/one-justified-tool-repair-then-ask-what-it-enables.md) | one-justified-tool-repair-then-ask-what-it-enables |
| [one-outcome-per-branch-or-pr](../lessons/git-and-machine/one-outcome-per-branch-or-pr.md) | one-outcome-per-branch-or-pr |
| [one-shared-predicate-for-every-consumer-of-a-variant](../lessons/state-and-protocols/one-shared-predicate-for-every-consumer-of-a-variant.md) | one-shared-predicate-for-every-consumer-of-a-variant |
| [one-source-for-data-several-consumers-read](../lessons/data-pipelines/one-source-for-data-several-consumers-read.md) | one-source-for-render-collision-and-nav-geometry, fix-the-walk-surface-source-not-the-visual-offset, exporter-converts-workshop-authors |
| [only-an-explicit-yes-to-the-named-decision-is-approval](../lessons/decisions/only-an-explicit-yes-to-the-named-decision-is-approval.md) | only-an-explicit-yes-to-the-named-decision-is-approval |
| [only-launch-blockers-delay-the-first-owner-checkpoint](../lessons/delivery/only-launch-blockers-delay-the-first-owner-checkpoint.md) | only-launch-blockers-delay-the-first-owner-checkpoint, open-the-window-for-the-owner-when-it-first-runs, put-a-live-build-in-front-of-the-owner-early, do-not-launch-for-the-owner-unasked |
| [only-the-owner-accepts-approves-or-decides](../lessons/claims-and-status/only-the-owner-accepts-approves-or-decides.md) | only-the-owner-accepts-approves-or-decides |
| [open-every-reference-before-using-it](../lessons/grounding/open-every-reference-before-using-it.md) | look-at-every-reference-image |
| [open-the-citation-before-relaying-a-subagent-claim](../lessons/delegation/open-the-citation-before-relaying-a-subagent-claim.md) | open-the-citation-before-relaying-a-subagent-claim |
| [optimisations-must-preserve-semantics](../lessons/performance/optimisations-must-preserve-semantics.md) | optimisations-must-preserve-semantics |
| [own-design-and-routine-choices-show-one-result-not-a-menu](../lessons/decisions/own-design-and-routine-choices-show-one-result-not-a-menu.md) | own-design-and-routine-choices-show-one-result-not-a-menu |
| [own-your-recommendation-after-the-owner-agrees](../lessons/decisions/own-your-recommendation-after-the-owner-agrees.md) | own-your-recommendation-after-the-owner-agrees |
| [owner-ordered-rollback-removes-all-of-it](../lessons/preserving-work/owner-ordered-rollback-removes-all-of-it.md) | owner-ordered-rollback-removes-all-of-it |
| [owner-picks-the-unification-base-keep-approved-behaviour](../lessons/reuse-and-dependencies/owner-picks-the-unification-base-keep-approved-behaviour.md) | owner-picks-the-unification-base-and-approved-behaviour-is-kept |
| [owner-touched-files-need-inspect-report-and-explicit-yes](../lessons/preserving-work/owner-touched-files-need-inspect-report-and-explicit-yes.md) | owner-touched-files-need-inspect-report-and-explicit-yes |
| [owner-tries-feel-changes-before-done](../lessons/claims-and-status/owner-tries-feel-changes-before-done.md) | owner-plays-feel-changes-before-done |
| [parent-keeps-final-responsibility-and-sharp-roles](../lessons/delegation/parent-keeps-final-responsibility-and-sharp-roles.md) | parent-keeps-final-responsibility-and-sharp-roles |
| [parity-test-every-hand-transcribed-copy](../lessons/testing/parity-test-every-hand-transcribed-copy.md) | parity-test-hand-transcribed-cpu-copies-of-gpu-math |
| [pass-the-review-gate-on-the-exact-build-before-showing](../lessons/review/pass-the-review-gate-on-the-exact-build-before-showing.md) | pass-a-blind-critic-before-showing-or-calling-visual-work-done |
| [passing-checks-never-approve-the-look](../lessons/verification/passing-checks-never-approve-the-look.md) | passing-checks-never-approve-the-look, compare-render-against-reference-from-its-angle |
| [pause-the-research-direction-not-the-work](../lessons/delivery/pause-the-research-direction-not-the-work.md) | pause-the-research-direction-not-the-work |
| [per-invocation-outputs-and-preserved-failures](../lessons/preserving-work/per-invocation-outputs-and-preserved-failures.md) | per-invocation-outputs-and-preserved-failures |
| [performance-budgets-are-agreed-not-imported-or-invented](../lessons/performance/performance-budgets-are-agreed-not-imported-or-invented.md) | performance-budgets-are-agreed-not-imported-or-invented |
| [performance-claims-need-matched-measurements](../lessons/performance/performance-claims-need-matched-measurements.md) | performance-claims-need-matched-measurements, scale-claims-cover-only-what-was-measured, report-frame-time-in-absolute-ms-with-quantities-separate |
| [pilot-a-representative-sample-before-bulk-processing](../lessons/data-pipelines/pilot-a-representative-sample-before-bulk-processing.md) | pilot-representative-assets-before-bulk-import |
| [pin-accepted-behaviour-before-changing-it](../lessons/preserving-work/pin-accepted-behaviour-before-changing-it.md) | pin-accepted-behaviour-before-changing-it |
| [pin-cross-component-cap-invariants](../lessons/testing/pin-cross-component-cap-invariants.md) | pin-cross-component-cap-invariants |
| [pin-reverted-decisions-where-the-next-agent-looks](../lessons/decisions/pin-reverted-decisions-where-the-next-agent-looks.md) | pin-reverted-feel-decisions-where-the-next-agent-looks |
| [pixel-assert-a-region-only-the-change-can-satisfy](../lessons/testing/pixel-assert-a-region-only-the-change-can-satisfy.md) | pixel-assert-what-the-eye-checks-in-a-region-only-the-change-can-satisfy |
| [place-tests-by-what-they-can-catch](../lessons/testing/place-tests-by-what-they-can-catch.md) | place-netcode-tests-by-what-they-can-kill |
| [plugin-registration-touches-ui-only](../lessons/preserving-work/plugin-registration-touches-ui-only.md) | workshop-registration-is-ui-only |
| [port-behaviour-not-code-structure](../lessons/reuse-and-dependencies/port-behaviour-not-code-structure.md) | port-behaviour-not-code-structure, rebuild-reference-look-from-owned-vocabulary |
| [portable-scripts-one-platform-boundary](../lessons/tooling/portable-scripts-one-platform-boundary.md) | portable-scripts-one-platform-boundary |
| [powershell-51-chain-with-exit-code-checks](../lessons/tooling/powershell-51-chain-with-exit-code-checks.md) | powershell-51-chain-with-exit-code-checks |
| [precompute-static-data-offline-and-load-it-verified](../lessons/data-pipelines/precompute-static-data-offline-and-load-it-verified.md) | cook-static-map-data-offline-minimally, cook-imported-content-offline-admit-verified |
| [preflight-generated-names-and-read-back-what-was-stored](../lessons/tooling/preflight-generated-names-and-read-back-what-was-stored.md) | preflight-generated-blender-identifiers, drive-rig-custom-properties-and-read-drivers-back |
| [preserve-behaviour-when-bringing-over-or-extracting](../lessons/reuse-and-dependencies/preserve-behaviour-when-bringing-over-or-extracting.md) | preserve-behaviour-when-bringing-over-or-extracting, extraction-keeps-the-consumers-precision-formats-and-cost, trace-the-actual-path-and-record-divergences-before-extracting |
| [preserve-bytes-when-scripts-write-text](../lessons/tooling/preserve-bytes-when-scripts-write-text.md) | preserve-bytes-when-scripts-write-text |
| [preserve-routing-when-porting-agent-tools](../lessons/delegation/preserve-routing-when-porting-agent-tools.md) | preserve-routing-when-porting-agent-tools |
| [probe-and-back-up-a-live-session-before-mutating](../lessons/preserving-work/probe-and-back-up-a-live-session-before-mutating.md) | probe-and-back-up-live-blender-before-mutating, never-rerun-builders-over-owner-edits |
| [probe-capabilities-and-never-fall-back-silently](../lessons/tooling/probe-capabilities-and-never-fall-back-silently.md) | probe-blender-capabilities-never-silent-fallback |
| [producer-completion-is-not-collector-receipt](../lessons/state-and-protocols/producer-completion-is-not-collector-receipt.md) | producer-completion-is-not-collector-receipt |
| [product-identity-is-the-owners-choice](../lessons/decisions/product-identity-is-the-owners-choice.md) | product-identity-is-the-owners-choice, say-so-when-it-is-a-different-game |
| [progress-is-runnable-behaviour-not-artifacts](../lessons/claims-and-status/progress-is-runnable-behaviour-not-artifacts.md) | progress-is-runnable-behaviour-not-artifacts |
| [promote-the-tested-artifact-unchanged](../lessons/delivery/promote-the-tested-artifact-unchanged.md) | audit-at-approval-dont-resave |
| [protect-old-work-with-its-own-tests-only](../lessons/preserving-work/protect-old-work-with-its-own-tests-only.md) | protect-old-work-with-its-own-tests-only |
| [protocol-changes-need-a-live-client-server-run](../lessons/testing/protocol-changes-need-a-live-client-server-run.md) | protocol-changes-need-a-live-client-server-run |
| [prototype-before-perfection](../lessons/delivery/prototype-before-perfection.md) | prototype-before-perfection |
| [prove-each-new-test-can-fail](../lessons/testing/prove-each-new-test-can-fail.md) | prove-each-new-test-can-fail |
| [prove-preservation-by-exact-diff-separately-from-improvement](../lessons/testing/prove-preservation-by-exact-diff-separately-from-improvement.md) | prove-preservation-by-exact-diff-separately-from-improvement, review-whole-figure-after-local-shape-change, compare-a-refit-hold-joint-by-joint |
| [prove-shared-code-in-the-consuming-app](../lessons/reuse-and-dependencies/prove-shared-code-in-the-consuming-app.md) | prove-shared-code-in-the-adopting-app, agree-the-consumer-outcome-before-building-shared-code |
| [prove-the-generator-reproduces-committed-output](../lessons/data-pipelines/prove-the-generator-reproduces-committed-output.md) | prove-exporter-reproduces-committed-assets, write-generated-models-as-background-scripts |
| [proxy-reductions-are-not-a-measured-speedup](../lessons/performance/proxy-reductions-are-not-a-measured-speedup.md) | proxy-reductions-are-not-faster-frames |
| [put-each-change-in-the-repo-it-belongs-to](../lessons/git-and-machine/put-each-change-in-the-repo-it-belongs-to.md) | work-only-in-the-repo-you-were-started-in |
| [put-key-decisions-to-the-owner-first-and-wait](../lessons/decisions/put-key-decisions-to-the-owner-first-and-wait.md) | put-key-decisions-to-the-owner-first-and-wait |
| [put-the-evidence-on-screen-before-asking-the-owner](../lessons/decisions/put-the-evidence-on-screen-before-asking-the-owner.md) | put-the-evidence-on-screen-before-asking-the-owner, offer-an-ab-in-motion-for-look-changes |
| [put-trade-offs-in-terms-the-owner-will-notice](../lessons/decisions/put-trade-offs-in-terms-the-owner-will-notice.md) | put-trade-offs-in-terms-the-owner-will-notice |
| [ratchet-from-the-best-anchor-and-revert-regressions](../lessons/iteration/ratchet-from-the-best-anchor-and-revert-regressions.md) | ratchet-from-the-best-anchor-one-subsystem-at-a-time, batch-root-cause-fixes-across-shots-per-critic-round |
| [re-check-automation-after-changing-controls](../lessons/testing/re-check-automation-after-changing-controls.md) | re-check-automation-after-changing-controls |
| [reach-the-critical-target-path-early](../lessons/delivery/reach-the-critical-target-path-early.md) | reach-the-critical-target-path-early |
| [read-a-tools-side-effects-before-running-it](../lessons/tooling/read-a-tools-side-effects-before-running-it.md) | read-a-tools-side-effects-before-running-it |
| [read-agents-map-code-they-do-not-diagnose](../lessons/delegation/read-agents-map-code-they-do-not-diagnose.md) | orient-through-read-scouts-not-broad-parent-reads, never-send-a-read-scout-to-diagnose |
| [read-authoritative-metadata-not-guess](../lessons/data-pipelines/read-authoritative-metadata-not-guess.md) | read-authoritative-metadata-not-guess, resolve-each-source-files-frame-from-metadata, recorded-source-materials-win-over-previews |
| [read-setting-docs-before-calling-a-library-defect](../lessons/reuse-and-dependencies/read-setting-docs-before-calling-a-library-defect.md) | read-setting-docs-before-calling-an-engine-defect |
| [read-the-first-error](../lessons/diagnosis/read-the-first-error.md) | read-the-first-error |
| [read-the-handoff-and-rule-docs-yourself](../lessons/grounding/read-the-handoff-and-rule-docs-yourself.md) | read-the-handoff-and-rule-docs-yourself |
| [read-the-producing-code-before-tuning-output](../lessons/diagnosis/read-the-producing-code-before-tuning-output.md) | read-the-rendering-code-before-tuning-a-look |
| [rebuild-the-binary-after-editing-embedded-files](../lessons/tooling/rebuild-the-binary-after-editing-embedded-files.md) | rebuild-binary-after-include-str-shader-edit |
| [recheck-unchanged-workloads-after-adding-a-feature](../lessons/performance/recheck-unchanged-workloads-after-adding-a-feature.md) | recheck-unchanged-views-for-cost-after-adding-a-feature |
| [reconcile-registry-once-per-batch](../lessons/performance/reconcile-registry-once-per-batch.md) | reconcile-registry-once-per-batch |
| [record-each-probe-and-update-in-a-small-ledger](../lessons/diagnosis/record-each-probe-and-update-in-a-small-ledger.md) | record-each-probe-and-update-in-a-small-ledger |
| [record-licence-per-asset-never-infer-rights](../lessons/reuse-and-dependencies/record-licence-per-asset-never-infer-rights.md) | record-licence-per-asset-never-infer-rights, third-party-assets-need-an-owner-yes |
| [record-machine-and-build-identity-with-every-finding](../lessons/claims-and-status/record-machine-and-build-identity-with-every-finding.md) | record-machine-and-build-identity-with-every-finding |
| [record-owner-decisions-verbatim-and-dated](../lessons/decisions/record-owner-decisions-verbatim-and-dated.md) | record-owner-decisions-verbatim-and-dated |
| [record-probe-parameters-in-a-file](../lessons/tooling/record-probe-parameters-in-a-file.md) | record-probe-parameters-in-a-file |
| [record-unrelated-failures-do-not-adopt-them](../lessons/verification/record-unrelated-failures-do-not-adopt-them.md) | record-unrelated-failures-do-not-adopt-them |
| [reference-parity-is-the-floor](../lessons/reuse-and-dependencies/reference-parity-is-the-floor.md) | reference-parity-is-the-floor |
| [reference-repo-evidence-is-not-verification-here](../lessons/verification/reference-repo-evidence-is-not-verification-here.md) | reference-repo-evidence-is-not-verification-here |
| [register-new-tests-in-the-gate-with-their-consumers](../lessons/testing/register-new-tests-in-the-gate-with-their-consumers.md) | register-tests-and-witnesses-in-the-gate-with-their-consumers |
| [regress-accepted-work-when-changing-shared-code](../lessons/preserving-work/regress-accepted-work-when-changing-shared-code.md) | regress-approved-assets-when-changing-shared-code, after-a-shared-gameplay-change-rerun-accepted-scenarios-first |
| [rejected-means-gone-for-every-purpose](../lessons/iteration/rejected-means-gone-for-every-purpose.md) | rejected-means-gone-for-every-purpose, check-new-work-against-the-rejected-archive-before-showing |
| [reload-edited-modules-in-long-lived-processes](../lessons/tooling/reload-edited-modules-in-long-lived-processes.md) | reload-modules-in-long-lived-blender |
| [repair-an-overstep-without-another](../lessons/scope/repair-an-overstep-without-another.md) | repair-an-overstep-without-another |
| [repair-one-owner-visible-defect-at-a-time](../lessons/delivery/repair-one-owner-visible-defect-at-a-time.md) | repair-one-owner-visible-defect-at-a-time |
| [report-absolute-ms-tails-and-capture-coverage](../lessons/performance/report-absolute-ms-tails-and-capture-coverage.md) | report-absolute-ms-tails-and-capture-coverage |
| [report-loss-or-mistake-first-and-plainly](../lessons/claims-and-status/report-loss-or-mistake-first-and-plainly.md) | report-loss-or-mistake-first-and-plainly |
| [report-partial-work-by-exact-state](../lessons/claims-and-status/report-partial-work-by-exact-state.md) | report-partial-work-by-exact-state |
| [report-review-status-as-it-is](../lessons/claims-and-status/report-review-status-as-it-is.md) | report-critic-status-as-it-is |
| [reproduce-new-work-anomalies-on-the-known-good-baseline](../lessons/diagnosis/reproduce-new-work-anomalies-on-the-known-good-baseline.md) | reproduce-new-work-anomalies-on-accepted-content, new-content-adapts-to-the-accepted-controller |
| [reproduce-the-reported-symptom-before-fixing](../lessons/diagnosis/reproduce-the-reported-symptom-before-fixing.md) | reproduce-the-reported-symptom-before-fixing |
| [reproduce-the-slowdown-and-rank-costs-before-optimizing](../lessons/performance/reproduce-the-slowdown-and-rank-costs-before-optimizing.md) | reproduce-the-slowdown-and-rank-costs-before-optimizing |
| [reserve-budget-for-latency-sensitive-work](../lessons/performance/reserve-budget-for-latency-sensitive-work.md) | reserve-budget-for-visible-work-in-cellular-sims |
| [reset-shared-state-between-checks](../lessons/testing/reset-shared-state-between-checks.md) | reset-what-a-fresh-launch-resets-between-checks, flush-singleton-state-under-the-test-lock |
| [restart-a-failed-attempt-from-fresh-main](../lessons/preserving-work/restart-a-failed-attempt-from-fresh-main.md) | restart-a-failed-attempt-from-fresh-main |
| [restore-the-exact-checkpoint-the-owner-means](../lessons/preserving-work/restore-the-exact-checkpoint-the-owner-means.md) | restore-the-exact-checkpoint-the-owner-means |
| [resume-the-requested-task-after-a-detour](../lessons/delivery/resume-the-requested-task-after-a-detour.md) | resume-the-requested-task-after-a-detour |
| [retry-only-atomic-replace-on-windows](../lessons/tooling/retry-only-atomic-replace-on-windows.md) | retry-only-atomic-replace-on-windows |
| [return-the-decision-an-operation-made](../lessons/state-and-protocols/return-the-decision-an-operation-made.md) | return-the-decision-an-operation-made |
| [reuse-mechanisms-not-domain-rules-or-constants](../lessons/reuse-and-dependencies/reuse-mechanisms-not-domain-rules-or-constants.md) | reuse-mechanisms-not-domain-rules-or-constants, choose-each-games-tick-and-determinism-contract, reuse-only-the-generic-step-boundary-of-fps-netcode, derive-animation-constants-by-measuring-the-clip |
| [reuse-pooled-resources-only-through-their-owner](../lessons/state-and-protocols/reuse-pooled-resources-only-through-their-owner.md) | reuse-gpu-resources-by-owner-not-size-or-device-equality |
| [review-every-view-and-state](../lessons/verification/review-every-view-and-state.md) | review-every-view-and-state |
| [review-high-value-work-with-independent-lenses](../lessons/review/review-high-value-work-with-independent-lenses.md) | vet-high-value-work-with-independent-lenses-and-verify-findings |
| [review-the-finished-diff-once-before-the-pr](../lessons/review/review-the-finished-diff-once-before-the-pr.md) | vet-the-finished-diff-once-before-the-pr-after-the-owner-checkpoint |
| [route-models-by-operation](../lessons/delegation/route-models-by-operation.md) | route-models-by-operation |
| [rule-out-timer-and-chart-artefacts-before-chasing-spikes](../lessons/performance/rule-out-timer-and-chart-artefacts-before-chasing-spikes.md) | rule-out-timer-and-chart-artefacts-before-chasing-spikes |
| [run-correctness-tests-in-the-optimised-profile](../lessons/testing/run-correctness-tests-in-the-optimised-profile.md) | run-gpu-shader-tests-in-the-optimised-profile-too |
| [run-python-from-powershell-via-here-string](../lessons/tooling/run-python-from-powershell-via-here-string.md) | run-python-from-powershell-via-here-string |
| [run-sibling-python-without-writing-pycache](../lessons/git-and-machine/run-sibling-python-without-writing-pycache.md) | run-sibling-python-without-writing-pycache |
| [run-the-ordinary-action-yourself-before-handing-over](../lessons/delivery/run-the-ordinary-action-yourself-before-handing-over.md) | run-the-ordinary-action-yourself-before-handing-over, walk-real-routes-before-owner-launch |
| [sample-faster-than-half-the-period](../lessons/observability/sample-faster-than-half-the-period.md) | sample-faster-than-half-the-period |
| [save-every-review-round-in-full](../lessons/review/save-every-review-round-in-full.md) | save-every-critic-round-in-full-before-moving-on |
| [save-the-live-state-the-owner-accepted](../lessons/preserving-work/save-the-live-state-the-owner-accepted.md) | save-live-memory-when-adopting-a-scene |
| [scale-agent-process-to-the-task](../lessons/delegation/scale-agent-process-to-the-task.md) | scale-agent-process-to-the-task |
| [scope-a-rejection-to-what-was-rejected](../lessons/preserving-work/scope-a-rejection-to-what-was-rejected.md) | scope-a-rejection-to-what-was-rejected |
| [scope-limits-never-skip-basic-correctness](../lessons/verification/scope-limits-never-skip-basic-correctness.md) | scope-limits-never-skip-basic-correctness |
| [score-the-changed-subject-not-the-whole](../lessons/review/score-the-changed-subject-not-the-whole.md) | score-the-changed-subject-not-the-scene |
| [scrap-a-rejected-design-and-restart-with-a-new-idea](../lessons/iteration/scrap-a-rejected-design-and-restart-with-a-new-idea.md) | scrap-a-rejected-design-and-restart-from-approved-work-or-references, a-restart-must-replace-the-rejected-idea-not-its-details |
| [scrap-means-remove-not-archive](../lessons/preserving-work/scrap-means-remove-not-archive.md) | scrap-means-remove-not-archive |
| [screen-figures-come-from-the-code-that-runs](../lessons/ui-and-ux/screen-figures-come-from-the-code-that-runs.md) | screen-figures-come-from-the-simulation-code |
| [send-only-changes-across-a-costly-boundary](../lessons/performance/send-only-changes-across-a-costly-boundary.md) | eliminate-recurring-uploads-then-measure-the-boundary, decide-cpu-gpu-placement-before-coding-gpu-first-for-data-parallel-work |
| [separate-feature-defects-from-qualification-gaps](../lessons/verification/separate-feature-defects-from-qualification-gaps.md) | separate-feature-defects-from-qualification-gaps |
| [serialize-contending-builds-and-time-runs-alone](../lessons/tooling/serialize-contending-builds-and-time-runs-alone.md) | serial-cargo-and-one-gpu-job, run-cargo-and-gpu-jobs-one-at-a-time |
| [serve-browser-tests-through-the-real-server](../lessons/testing/serve-browser-tests-through-the-real-server.md) | serve-browser-smoke-tests-through-the-real-dev-server |
| [settle-an-unconfirmed-look-with-pictures-and-one-yes-no](../lessons/decisions/settle-an-unconfirmed-look-with-pictures-and-one-yes-no.md) | settle-an-unconfirmed-look-with-pictures-and-one-yes-no |
| [settle-facts-with-direct-probes](../lessons/grounding/settle-facts-with-direct-probes.md) | settle-facts-with-direct-probes, read-real-mesh-bounds-per-rig-before-hardcoding-cutoffs |
| [show-one-finished-candidate-not-a-partial-with-a-question](../lessons/delivery/show-one-finished-candidate-not-a-partial-with-a-question.md) | show-the-owner-one-finished-candidate-never-a-partial-with-a-question |
| [size-the-response-to-the-impact](../lessons/diagnosis/size-the-response-to-the-impact.md) | size-the-response-to-the-impact |
| [size-verification-to-what-the-diff-touches](../lessons/verification/size-verification-to-what-the-diff-touches.md) | size-verification-to-what-the-diff-touches |
| [sort-design-accidents-and-quirks-when-porting](../lessons/reuse-and-dependencies/sort-design-accidents-and-quirks-when-porting.md) | sort-design-accidents-and-quirks-when-porting, the-owner-sets-fidelity-declare-every-omission, constrained-source-limits-are-not-its-design |
| [source-projects-are-read-only-work-on-a-copy](../lessons/preserving-work/source-projects-are-read-only-work-on-a-copy.md) | source-projects-are-read-only-work-on-a-copy |
| [stage-explicit-paths-and-read-the-staged-list](../lessons/git-and-machine/stage-explicit-paths-and-read-the-staged-list.md) | stage-explicit-paths-and-read-the-staged-list, inspect-git-status-before-staging |
| [stage-raw-outputs-and-publish-through-a-validator](../lessons/data-pipelines/stage-raw-outputs-and-publish-through-a-validator.md) | blender-writes-raw-renders-converter-publishes |
| [state-distance-to-first-running-build](../lessons/delivery/state-distance-to-first-running-build.md) | state-distance-to-first-running-build |
| [state-what-a-state-comparison-covers](../lessons/verification/state-what-a-state-comparison-covers.md) | audit-blender-state-semantically-with-coverage |
| [status-first-line-names-what-is-missing](../lessons/claims-and-status/status-first-line-names-what-is-missing.md) | status-first-line-names-what-is-missing |
| [stop-a-review-running-on-text-about-to-change](../lessons/review/stop-a-review-running-on-text-about-to-change.md) | stop-a-vet-running-on-text-about-to-change |
| [stop-and-establish-the-cause-before-the-next-action](../lessons/diagnosis/stop-and-establish-the-cause-before-the-next-action.md) | stop-and-establish-the-cause-before-the-next-action |
| [stop-at-sandbox-boundaries](../lessons/git-and-machine/stop-at-sandbox-boundaries.md) | stop-at-sandbox-boundaries, launch-gui-through-desktop-launcher |
| [stop-at-the-agreed-result](../lessons/scope/stop-at-the-agreed-result.md) | stop-at-the-agreed-result |
| [stop-patching-a-dead-end-and-restart](../lessons/iteration/stop-patching-a-dead-end-and-restart.md) | stop-patching-a-dead-end-and-restart |
| [stop-when-a-key-decision-appears-mid-implementation](../lessons/decisions/stop-when-a-key-decision-appears-mid-implementation.md) | stop-when-a-key-decision-appears-mid-implementation |
| [strict-serde-tagged-enums-use-empty-struct-variants](../lessons/state-and-protocols/strict-serde-tagged-enums-use-empty-struct-variants.md) | strict-serde-tagged-enums-use-empty-struct-variants |
| [surface-conflicts-with-approved-parts-or-given-inputs](../lessons/decisions/surface-conflicts-with-approved-parts-or-given-inputs.md) | surface-conflicts-with-approved-elements-instead-of-working-around, never-scale-a-car-model-to-fit-the-physics |
| [sweep-a-new-parameter-through-its-whole-range](../lessons/testing/sweep-a-new-parameter-through-its-whole-range.md) | sweep-sliders-in-the-real-renderer, check-moving-parts-and-fitted-gear-through-full-travel |
| [sync-and-check-branch-before-auditing-a-repo](../lessons/grounding/sync-and-check-branch-before-auditing-a-repo.md) | sync-and-check-branch-before-auditing-a-repo |
| [tag-content-the-converter-adds](../lessons/data-pipelines/tag-content-the-converter-adds.md) | tag-app-added-content-in-converted-scenes |
| [tell-apart-what-frozen-means-before-rewriting](../lessons/diagnosis/tell-apart-what-frozen-means-before-rewriting.md) | tell-apart-what-frozen-means-before-rewriting |
| [test-a-checkers-candidate-filter-not-only-its-decision](../lessons/testing/test-a-checkers-candidate-filter-not-only-its-decision.md) | uv-overlap-check-uses-2d-broad-phase |
| [test-browser-builds-in-several-engines-with-cold-caches](../lessons/testing/test-browser-builds-in-several-engines-with-cold-caches.md) | test-browser-ports-in-firefox-and-chrome-with-cold-shader-caches |
| [test-stateful-behaviour-from-a-real-start](../lessons/testing/test-stateful-behaviour-from-a-real-start.md) | test-handling-from-rest-through-linked-manoeuvres |
| [test-the-artifact-each-target-consumes](../lessons/testing/test-the-artifact-each-target-consumes.md) | validate-shaders-on-real-backends-and-the-consumed-artifact |
| [test-two-save-reopen-round-trips](../lessons/testing/test-two-save-reopen-round-trips.md) | test-two-save-reopen-round-trips |
| [test-ui-at-small-and-resized-windows](../lessons/ui-and-ux/test-ui-at-small-and-resized-windows.md) | test-ui-at-small-and-resized-windows |
| [the-named-product-is-the-reference](../lessons/grounding/the-named-product-is-the-reference.md) | the-named-product-is-the-reference, find-references-yourself-ask-only-for-true-gaps, reference-the-exact-design-from-real-or-official-images |
| [the-reviewer-checks-your-change-it-does-not-set-scope](../lessons/review/the-reviewer-checks-your-change-it-does-not-set-scope.md) | the-critic-checks-your-change-it-does-not-set-scope |
| [time-benchmarks-alone-on-an-idle-warmed-machine](../lessons/performance/time-benchmarks-alone-on-an-idle-warmed-machine.md) | time-benchmarks-alone-on-an-idle-warmed-machine |
| [tolerance-per-stored-representation](../lessons/testing/tolerance-per-stored-representation.md) | tolerance-per-stored-representation |
| [trace-every-consumer-of-a-changed-value](../lessons/verification/trace-every-consumer-of-a-changed-value.md) | trace-every-consumer-of-a-changed-value, animation-fix-preserves-every-affected-clip, envelope-change-redrives-tuned-consumers |
| [treat-a-timeout-as-a-bug-not-a-wait](../lessons/tooling/treat-a-timeout-as-a-bug-not-a-wait.md) | treat-a-timeout-as-a-bug-not-a-wait |
| [treat-reviewer-asks-as-hints-checked-against-approvals](../lessons/review/treat-reviewer-asks-as-hints-checked-against-approvals.md) | treat-the-critic-as-a-noisy-hint-list, never-undo-approved-or-locked-work-for-a-critic-ask |
| [treat-shared-binary-layouts-as-an-explicit-interface](../lessons/state-and-protocols/treat-shared-binary-layouts-as-an-explicit-interface.md) | treat-cpu-gpu-struct-layouts-as-an-explicit-interface |
| [trust-code-and-manifests-over-docs-and-comments](../lessons/grounding/trust-code-and-manifests-over-docs-and-comments.md) | trust-code-and-manifests-over-docs-and-comments, recorded-scene-data-beats-previews |
| [turn-a-vague-complaint-into-a-measured-cause](../lessons/diagnosis/turn-a-vague-complaint-into-a-measured-cause.md) | turn-a-feel-complaint-into-a-measured-cause |
| [update-records-by-small-edits](../lessons/delivery/update-records-by-small-edits.md) | update-records-by-small-edits |
| [upstream-change-is-a-proposal-until-authorized](../lessons/reuse-and-dependencies/upstream-change-is-a-proposal-until-authorized.md) | engine-change-is-a-proposal-until-the-owner-authorizes, unwind-completely-when-engine-authorization-is-reversed |
| [use-a-fresh-matched-control-for-regressions](../lessons/testing/use-a-fresh-matched-control-for-regressions.md) | use-a-fresh-matched-control-for-regressions |
| [use-the-conventional-solution-before-a-custom-one](../lessons/reuse-and-dependencies/use-the-conventional-solution-before-a-custom-one.md) | use-the-conventional-solution-before-a-custom-kernel |
| [validate-immutable-data-once-at-its-trust-boundary](../lessons/performance/validate-immutable-data-once-at-its-trust-boundary.md) | validate-immutable-data-once-at-its-trust-boundary |
| [validate-output-against-the-consumers-contract](../lessons/data-pipelines/validate-output-against-the-consumers-contract.md) | validate-export-against-target-loader-contract |
| [verified-byte-backups-before-freeing-data](../lessons/preserving-work/verified-byte-backups-before-freeing-data.md) | verified-byte-backups-before-freeing-data |
| [verify-a-fix-under-the-original-reproduction](../lessons/verification/verify-a-fix-under-the-original-reproduction.md) | verify-a-fix-under-the-original-reproduction |
| [verify-a-new-observer-through-the-real-path](../lessons/observability/verify-a-new-observer-through-the-real-path.md) | verify-a-new-observer-through-the-real-path |
| [verify-lfs-publication-from-fresh-cache](../lessons/tooling/verify-lfs-publication-from-fresh-cache.md) | verify-lfs-publication-from-fresh-cache |
| [verify-motion-in-motion](../lessons/verification/verify-motion-in-motion.md) | verify-motion-in-motion |
| [verify-the-produced-file-not-a-preview](../lessons/data-pipelines/verify-the-produced-file-not-a-preview.md) | verify-the-exported-file-not-the-render, fail-export-on-hidden-or-empty-meshes |
| [verify-through-the-real-requested-path](../lessons/verification/verify-through-the-real-requested-path.md) | verify-through-the-real-requested-path, judge-look-changes-in-the-running-app-with-frame-cost, test-networked-motion-end-to-end-per-frame, test-shortcuts-with-real-keyboard-dispatch |
| [verify-unchanged-files-with-git-hash-object](../lessons/tooling/verify-unchanged-files-with-git-hash-object.md) | verify-frozen-doc-with-git-hash-object |
| [visible-at-normal-size-then-triage-the-rest](../lessons/ui-and-ux/visible-at-normal-size-then-triage-the-rest.md) | visible-at-normal-size-then-triage-the-rest |
| [watch-long-enough-for-the-failure](../lessons/diagnosis/watch-long-enough-for-the-failure.md) | watch-long-enough-for-the-failure |
| [weigh-reviewer-asks-by-repetition-and-settle-reversals](../lessons/review/weigh-reviewer-asks-by-repetition-and-settle-reversals.md) | weigh-critic-asks-by-repetition-and-cap-each-nudge, when-critics-contradict-stop-after-the-first-reversal |
| [when-a-buried-decision-is-found-say-so-first](../lessons/decisions/when-a-buried-decision-is-found-say-so-first.md) | when-a-buried-decision-is-found-say-so-first |
| [when-a-fix-keeps-failing-change-the-cause-not-the-constants](../lessons/iteration/when-a-fix-keeps-failing-change-the-cause-not-the-constants.md) | when-a-fix-keeps-failing-change-the-cause-not-the-constants |
| [when-corrected-make-the-correction-without-defence](../lessons/iteration/when-corrected-make-the-correction-without-defence.md) | when-corrected-make-the-correction-without-defence |
| [when-the-owner-asks-why-nothing-runs-do-the-integration](../lessons/delivery/when-the-owner-asks-why-nothing-runs-do-the-integration.md) | when-the-owner-asks-why-nothing-runs-do-the-integration |
| [write-a-reference-card-before-designing-a-port](../lessons/reuse-and-dependencies/write-a-reference-card-before-designing-a-port.md) | write-a-reference-card-before-designing-a-port, trace-the-reference-interaction-not-its-look |
| [write-and-freeze-the-implementation-contract](../lessons/delegation/write-and-freeze-the-implementation-contract.md) | write-and-freeze-the-implementation-contract |
| [write-patch-scripts-to-files-not-heredocs](../lessons/tooling/write-patch-scripts-to-files-not-heredocs.md) | write-patch-scripts-to-files-not-heredocs |
| [write-portable-run-here-name-unrun-platforms](../lessons/tooling/write-portable-run-here-name-unrun-platforms.md) | write-portable-run-here-name-unrun-platforms |
| [write-requested-postmortems-at-once-in-the-erring-repo](../lessons/decisions/write-requested-postmortems-at-once-in-the-erring-repo.md) | write-requested-postmortems-at-once-in-the-erring-repo |
| [write-the-finish-line-from-the-diff-before-verifying](../lessons/scope/write-the-finish-line-from-the-diff-before-verifying.md) | write-the-finish-line-from-the-diff-before-verifying |
| [write-the-question-and-decision-before-any-probe](../lessons/diagnosis/write-the-question-and-decision-before-any-probe.md) | write-the-question-and-decision-before-any-probe |
| [write-the-screens-decision-and-inventory-first](../lessons/ui-and-ux/write-the-screens-decision-and-inventory-first.md) | write-the-screens-decision-and-inventory-in-owner-words-first, screen-load-counts-are-a-check-not-a-goal |
| [write-the-standard-control-table-before-building-controls](../lessons/ui-and-ux/write-the-standard-control-table-before-building-controls.md) | write-the-genre-control-table-before-building-controls |
| [write-visual-briefs-in-viewer-terms](../lessons/verification/write-visual-briefs-in-viewer-terms.md) | write-visual-briefs-in-viewer-terms |

## Dropped zzRules lessons

| zzRules theme | zzRules lesson | Why it was dropped |
| --- | --- | --- |
| ai-bots-telemetry | ai-aims-with-human-pilot-limits | Game AI aiming model |
| ai-bots-telemetry | ai-difficulty-is-pilot-skill-not-machine-stats | Game AI difficulty tuning |
| ai-bots-telemetry | balance-with-a-test-that-plays-the-whole-arc | Game progression and economy balance |
| ai-bots-telemetry | bot-navigation-bakes-a-recast-navmesh-from-final-collision | Bot navigation meshes with Recast and Detour |
| ai-bots-telemetry | judge-ai-and-animation-from-playthrough-evidence | Reviewing game AI and animation from visual evidence |
| ai-bots-telemetry | rts-keep-selection-intent-orders-and-execution-distinct | RTS unit selection and orders |
| ai-bots-telemetry | script-player-beats-and-exploits-into-the-ai-harness-first | Game AI encounter design |
| ai-bots-telemetry | tag-ai-stimuli-with-zone-provenance-and-clip-rays | Game AI perception across zones and floors |
| ai-bots-telemetry | verify-every-nav-edge-with-capsule-walkability-on-every-floor | Game navigation-graph walkability testing |
| asset-pipeline | account-for-gltf-v-flip | glTF UV orientation convention |
| asset-pipeline | audit-dependencies-before-copy-or-append | Blender datablock dependencies when appending or copying assets |
| asset-pipeline | audit-vertex-counts-on-exported-gltf | glTF vertex splitting and vertex budgets |
| asset-pipeline | author-linear-colour-constants-with-headroom | Linear colour space and albedo headroom in shaders |
| asset-pipeline | blender-gltf-image-export-traps | Blender glTF exporter image traps |
| asset-pipeline | check-pack-scale-against-human-landmarks | 3D scene scale checked against human-size landmarks |
| asset-pipeline | decide-landmark-kit-budget-before-modelling | Repo-specific 3D landmark kit budgets |
| asset-pipeline | export-architecture-at-true-metric-scale | Metric scale for exported 3D architecture |
| asset-pipeline | find-where-source-shader-keeps-alpha | Shader alpha sources in material conversion |
| asset-pipeline | inventory-incoming-character-keep-source-rig | Character and rig intake in Blender |
| asset-pipeline | inventory-roots-and-append-complete-closures | Asset-pack hierarchy closures and appends in Blender |
| asset-pipeline | keep-heavily-instanced-meshes-vertex-lean | GPU cost of heavily instanced meshes |
| asset-pipeline | place-assets-through-their-root | Moving assets through their root in Blender hierarchies |
| asset-pipeline | read-target-shader-before-authoring-materials | Renderer material tables and shaders; the general 'read the consumer first' point is carried by the loader-contract lesson |
| asset-pipeline | resolve-images-before-fbx-import | Blender FBX image resolution |
| asset-pipeline | triangulate-ngons-before-gltf-export | Mesh triangulation before glTF export |
| asset-pipeline | unity-lh-to-gltf-rh-x-reflection | Unity-to-glTF coordinate handedness conversion |
| automation-testing | renderer-shell-automation-script-gotchas | Gotchas of one studio tool's automation-script format and flags. |
| blender-scripting | aim-blender-cameras-with-track-quat | Blender camera-aiming API detail |
| blender-scripting | import-fresh-never-adopt-scene-objects-by-hash | Blender scene staging provenance markers |
| blender-scripting | materialize-collection-before-visibility-changes | Blender collection-cache quirk; the general form (do not mutate a live view while iterating it) is textbook |
| blender-scripting | preserve-generated-texture-coordinates-on-rebind | Blender procedural texture coordinates on rig rebind |
| blender-scripting | treat-caches-as-derived-never-run-untrusted-projects | Blender asset-pack cache policy, advice without an incident |
| blender-scripting | variant-is-what-the-source-file-draws | Blender character-variant visibility |
| blender-scripting | workshop-tools-live-in-the-blend | about one studio repo's Blender workshop tooling |
| characters-rigging-animation | add-on-looks-wrong-fix-the-base | character art (hair, paint, outfits on a base face) |
| characters-rigging-animation | anime-novice-fault-checklist-before-showing | about one studio game's character fault list |
| characters-rigging-animation | auto-weights-are-a-starting-point | automatic skin weighting |
| characters-rigging-animation | broad-monotonic-limb-weights | skin weight authoring |
| characters-rigging-animation | build-hair-roots-against-the-accepted-scalp | hair modelling |
| characters-rigging-animation | build-human-head-from-skull-face-jaw-neck-masses | human head modelling |
| characters-rigging-animation | check-skin-matrix-conditioning-not-weight-sums | skinning matrix conditioning |
| characters-rigging-animation | classify-deformation-defect-layer-before-editing | rigged-character deformation taxonomy |
| characters-rigging-animation | continuous-uv-parametrization-across-adjacent-pieces | hair UV parametrisation |
| characters-rigging-animation | derive-rig-frames-from-evaluated-joints-and-geometry | rig joint frames |
| characters-rigging-animation | drive-correctives-from-calibrated-quaternions | corrective shape-key drivers |
| characters-rigging-animation | edit-skinned-meshes-in-authoring-space | skinned-mesh shape-key editing |
| characters-rigging-animation | fit-reference-with-coherent-fields | mesh fitting to reference |
| characters-rigging-animation | fix-cm-bone-scale-skinning-mismatch | armature unit-scale fix |
| characters-rigging-animation | human-arm-upper-arm-led-mass-and-localized-elbow | human arm modelling |
| characters-rigging-animation | inspect-donor-and-choose-transfer-method | donor mesh transfer methods |
| characters-rigging-animation | joint-construction-matches-character-type | character joint design |
| characters-rigging-animation | keep-bind-zero-and-recovery-distinct | rig bind pose and reset state |
| characters-rigging-animation | length-changes-move-joints-not-only-surface | rig proportion sliders |
| characters-rigging-animation | measure-clearance-to-exact-surface | 3D clearance measurement |
| characters-rigging-animation | measure-on-evaluated-geometry-in-a-stated-frame | 3D fit and deformation measurement |
| characters-rigging-animation | morph-targets-are-additive-without-cross-terms | morph-target maths |
| characters-rigging-animation | never-double-count-deformation | morph and deformation blending |
| characters-rigging-animation | no-world-space-material-bands-on-skinned-meshes | skinned-mesh material setup |
| characters-rigging-animation | place-control-properties-without-dependency-cycles | Blender rig driver dependency graph |
| characters-rigging-animation | protect-support-and-dependencies-in-local-edits | local mesh sculpt protection |
| characters-rigging-animation | rebind-is-one-coupled-migration | skinned-rig rebinding |
| characters-rigging-animation | reduce-topology-by-simplifying-not-free-remesh | mesh topology cleanup |
| characters-rigging-animation | replay-stored-poses-through-high-level-controls | Blender rig pose replay |
| characters-rigging-animation | retarget-via-bone-local-deltas-and-whole-arm-chain | animation retargeting |
| characters-rigging-animation | select-donor-regions-by-inspecting-data | donor mesh region selection |
| characters-rigging-animation | set-root-motion-policy-explicitly | game animation root motion |
| characters-rigging-animation | start-athletic-animation-from-mocap-baselines | athletic animation authoring |
| characters-rigging-animation | topology-change-transfers-all-data | mesh data transfer on topology change |
| characters-rigging-animation | topology-growth-must-earn-its-cost | mesh polygon budget |
| characters-rigging-animation | trace-mesh-structure-by-adjacency | scripted mesh topology detection |
| characters-rigging-animation | treat-each-hand-as-its-own-physical-case | hand rig mirroring |
| characters-rigging-animation | uv-layout-test-area-distortion-and-paintable-charts | UV layout quality |
| characters-rigging-animation | verify-rigid-following-across-all-influences | skinning verification |
| characters-rigging-animation | vroid-anime-lashes-on-skin-and-readable-brows | anime face texturing |
| characters-rigging-animation | weld-seams-per-side-not-across-midline | mesh welding |
| claims-and-status | label-where-work-really-executes | CPU-versus-GPU placement labelling in wgpu compute work; its general part (no hidden fallback behind a labelled mode) is already in exposed-controls-work-or-fail-visibly |
| delivery | start-experiments-from-cargo-exp-new | Repo-specific experiment tooling (one studio's cargo subcommand); its general point, that the first change makes the requested thing run, is in first-checkpoint-is-the-requested-thing-running. |
| hands-and-grips | accept-a-grip-only-with-contact-and-anatomy-together | hand grip posing |
| hands-and-grips | clamp-hand-travel-separately-from-prop-travel | held-part animation travel |
| hands-and-grips | decouple-the-kinematic-grab-from-the-displayed-hand | VR grab physics |
| hands-and-grips | design-a-held-object-with-the-gripping-hand-present | held-object design |
| hands-and-grips | drive-mechanical-fingers-about-their-hinge-pins | mechanical hand rigging |
| hands-and-grips | fit-against-evaluated-skin-with-bounded-solvers | body and hand fitting |
| hands-and-grips | ground-a-new-grip-in-real-manipulation-photos-and-accepted-donors | grip pose references |
| hands-and-grips | inspect-a-fitted-hand-unobstructed-from-every-side | hand fit inspection |
| hands-and-grips | models-carry-marker-nodes-that-tests-hold-the-game-to | game model marker nodes for cameras and wheels |
| hands-and-grips | move-everything-on-the-vr-rig-through-one-delta | VR rig locomotion |
| hands-and-grips | one-displayed-attachment-frame-for-hand-and-held-object | hand and held-object attachment smoothing |
| hands-and-grips | place-hands-with-named-frames-not-euler-angles | hand placement transforms |
| hands-and-grips | pose-a-hand-palm-first-through-its-joints | hand posing |
| hands-and-grips | same-kind-sibling-weapon-keeps-the-approved-hold | about one studio game's weapon holds |
| hands-and-grips | seat-the-trigger-within-index-finger-reach | weapon trigger placement |
| hands-and-grips | use-a-grip-reference-only-for-what-it-establishes | grip reference use |
| hard-surface-environment | a-cliffside-must-read-as-a-cliff | terrain art direction |
| hard-surface-environment | add-real-textures-before-more-geometry-on-plain-surfaces | environment texturing |
| hard-surface-environment | author-new-mech-leg-nodes-to-the-ik-axis-conventions | about one studio repo's mech IK conventions |
| hard-surface-environment | build-hard-surface-from-distinct-parts-not-one-shell | hard-surface modelling |
| hard-surface-environment | build-hero-controls-from-a-switch-diagram | cockpit control modelling |
| hard-surface-environment | check-control-handedness-against-the-operators-view | cockpit control placement |
| hard-surface-environment | check-mech-heads-for-unintended-faces | robot head design |
| hard-surface-environment | check-placed-or-moved-parts-against-neighbouring-geometry | 3D part intersection checks |
| hard-surface-environment | choose-foliage-by-silhouette-in-a-gameplay-shot | foliage asset selection |
| hard-surface-environment | continuous-shells-and-parts-grown-from-the-host | hard-surface structural modelling |
| hard-surface-environment | coupe-roof-peaks-over-the-seats | car body design |
| hard-surface-environment | curved-bodywork-needs-clean-quads-and-subdivision | car bodywork modelling |
| hard-surface-environment | delete-or-remake-a-flagged-prop-never-hide-it | art critique of props and effects |
| hard-surface-environment | design-a-helmet-as-its-own-model | helmet design |
| hard-surface-environment | design-mech-weapons-as-machines-not-infantry-kit | mech weapon design |
| hard-surface-environment | finish-new-components-separately-from-an-approved-joined-mesh | Blender Boolean modelling |
| hard-surface-environment | give-hero-and-close-range-assets-real-modelled-form | hero asset modelling |
| hard-surface-environment | integrated-optic-grows-from-the-receiver | weapon optic design |
| hard-surface-environment | judge-scenery-at-the-players-real-view-distances | scenery look review |
| hard-surface-environment | lay-out-a-cockpit-from-the-drivers-eye-outward | cockpit layout |
| hard-surface-environment | letter-every-plate-no-blank-fields | environment set dressing |
| hard-surface-environment | marine-helmets-squared-plated-front-one-piece-centre | about one studio's helmet set |
| hard-surface-environment | match-mech-gear-to-the-hosts-engineering-family | mech gear styling |
| hard-surface-environment | mech-arm-armour-closed-to-the-wrist | about one studio's mech arm design |
| hard-surface-environment | mech-head-reads-as-armour-and-optics | about one studio's mech head design |
| hard-surface-environment | military-mech-armour-from-planar-cut-plates | about one studio's mech armour style |
| hard-surface-environment | model-mech-shields-as-bulkheads-with-a-detailed-inner-face | mech shield design |
| hard-surface-environment | model-moulded-grips-as-creased-subdivision-cages | subdivision modelling of grips |
| hard-surface-environment | model-real-3d-relief-not-flat-stickers | environment modelling |
| hard-surface-environment | mount-and-ground-every-visible-part | 3D scene dressing |
| hard-surface-environment | offset-overlays-above-the-surface-beneath | z-fighting of coplanar overlays |
| hard-surface-environment | parts-riding-on-a-moving-part-live-in-its-mesh | 3D model hierarchy for moving parts |
| hard-surface-environment | place-flap-hinges-at-or-behind-the-plates-rear-edge | articulated armour hinge placement |
| hard-surface-environment | place-parts-from-measured-local-geometry | 3D part placement |
| hard-surface-environment | plate-steps-and-ridges-can-shade-as-cracks | armour plate shading |
| hard-surface-environment | pose-kit-variants-with-the-hosts-torso-pitch-and-head-nod | about one studio repo's kit posing |
| hard-surface-environment | prefer-geometric-props-in-critic-judged-scenes | scene prop choice for visual critics |
| hard-surface-environment | recalculate-normals-only-on-closed-pieces | mesh normal recalculation |
| hard-surface-environment | sculpt-close-up-organic-hero-forms-not-parametric-primitives | organic 3D modelling |
| hard-surface-environment | size-details-for-the-game-camera | game asset detail scale |
| hard-surface-environment | solve-armed-poses-with-ik-so-the-gear-works | character IK posing |
| hard-surface-environment | vr-stick-grip-follows-the-named-sticks-form | about one studio VR cockpit asset |
| modelling-process | brief-image-gives-shapes-not-the-sets-rules | asset-set design rules |
| modelling-process | build-complex-hero-models-component-by-component | hero model construction |
| modelling-process | fix-the-wrong-part-keep-the-grip-datum | weapon proportion fixes |
| modelling-process | generator-scripts-cite-a-reference-for-every-shape-table | script-built 3D models in the studio's modelling repos |
| modelling-process | judge-fitted-gear-scale-on-the-whole-host | fitted weapon scale review |
| modelling-process | judge-proportions-beside-accepted-siblings | asset proportion review |
| modelling-process | measure-side-photos-in-the-near-plane-from-the-hubs | photo measurement for car modelling |
| modelling-process | model-at-real-world-scale-from-the-first-version | 3D asset scale |
| modelling-process | pass-uncropped-16x9-frames-to-the-motion-strip-critic | about one studio critic tool's input format |
| modelling-process | pick-the-iconic-standard-design-not-a-novelty | design reference selection for game assets |
| modelling-process | reference-every-built-view-from-two-sources | 3D modelling reference gathering |
| modelling-process | references-are-cues-not-templates-for-original-designs | original 3D design from references |
| modelling-process | shape-from-photos-never-correct-on-taste | photo-matched modelling |
| modelling-process | silhouette-and-masses-before-detail | 3D modelling process |
| modelling-process | vehicle-dimensions-from-the-makers-table-before-detail | vehicle modelling |
| modelling-process | write-a-measured-design-target-before-modelling | 3D design targets |
| performance | batch-static-geometry-by-material | GPU draw-call batching of static meshes by material |
| performance | cull-geometry-on-the-cpu-before-every-pass | GPU geometry culling per render pass |
| performance | cull-ray-marches-with-analytic-early-outs | shader ray-march early-outs; the general 'skip work that cannot contribute' point is carried by exhaust-lossless-work-removal-before-quality-cuts |
| performance | depth-prepass-at-scene-msaa-and-backface-culling-for-forward-pbr | forward-rendering pipeline setup (depth prepass, MSAA, face culling) |
| performance | draw-opaque-occluders-first-through-discard-free-pipelines | GPU draw order and hidden-surface removal |
| performance | evaluate-heavy-shader-helpers-once | shader inlining, unrolling and register pressure |
| performance | exclude-ground-cover-in-the-compute-scatter | GPU grass-scatter technique |
| performance | gpu-timing-scope-covers-every-pass | GPU timestamp-query placement across render and compute passes; the general 'say what a timer covers' point is carried by label-what-each-measurement-is-and-do-not-over-attribute |
| performance | keep-gpu-passes-split-not-one-megakernel | GPU kernel register pressure |
| performance | no-profile-output-during-an-open-ended-owner-drive | one studio engine's profiling flag whose time budget closes the game; tool-specific |
| performance | paired-frame-time-doublets-mean-gpu-backpressure | GPU swapchain frame-pacing signature (paired up/down frame times near the refresh interval); no concrete general version |
| performance | parse-gpu-and-cpu-profile-spans-differently | one studio profiler's output file format |
| performance | run-ssao-at-half-resolution-by-default | screen-space ambient occlusion configuration |
| performance | wgsl-select-evaluates-both-branches | WGSL shader semantics |
| performance | zzrs3d-wrap-the-scene-pass-for-gpu-scene-timing | one studio renderer's API for its on-screen GPU timing |
| physics-collision | apply-forces-where-they-act-from-local-flow | rigid-body force application |
| physics-collision | approximate-the-forces-not-the-manoeuvre | flight and vehicle physics modelling |
| physics-collision | assists-act-only-through-actuators | vehicle control assists in physics simulation |
| physics-collision | clamp-accumulated-impulse-in-pgs | PGS contact solver technique |
| physics-collision | colliders-from-exact-outlines-and-guarded-semantics | game collider authoring |
| physics-collision | compare-variants-at-equal-distance-before-the-crash | vehicle-handling comparison method; the general first-divergence idea is in find-the-first-diverging-boundary-before-correcting |
| physics-collision | contact-constraints-are-inequalities | character controller contact resolution |
| physics-collision | derive-mass-properties-from-the-measured-model | vehicle mass and inertia setup |
| physics-collision | design-within-the-reused-movers-contract | game movement-controller design |
| physics-collision | exact-arithmetic-offline-bounded-solver-at-runtime | game-tick collision solver arithmetic |
| physics-collision | flag-stair-risers-as-stairs | one engine's stair collision flag |
| physics-collision | implicit-momentum-balance-for-stiff-contacts | physics solver integration technique |
| physics-collision | judge-a-turn-by-the-path-not-the-nose | vehicle handling evaluation |
| physics-collision | keep-walk-through-foliage-out-of-colliders | game collision content rule |
| physics-collision | loft-walkable-decks-as-one-continuous-mesh | walkable level geometry construction |
| physics-collision | model-handling-as-one-causal-chain | car handling physics |
| physics-collision | prune-capped-spatial-queries-against-the-real-shape | voxel spatial-query pruning |
| physics-collision | recompute-capsule-segment-per-triangle | capsule-versus-triangle collision loop |
| physics-collision | rescale-only-dimension-sized-physics | vehicle physics rescaling |
| physics-collision | shape-colliders-for-the-solver | physics collider shaping |
| physics-collision | sweep-fast-projectiles | projectile collision detection |
| physics-collision | walker-support-is-max-within-the-step-band | character controller ground support |
| physics-collision | walker-vertical-decisions-after-the-horizontal-move | character controller step-up logic |
| preserving-work | use-the-blender-instance-the-repo-prescribes | Per-repo choice of which Blender instance (live or headless) to use; the general care for a live session is in probe-and-back-up-a-live-session-before-mutating. |
| rendering-lookdev | add-effects-only-toward-the-reference-cheapest-first | visual-effects look development |
| rendering-lookdev | airless-bodies-use-matte-photometry | planetary surface shading model |
| rendering-lookdev | align-shadow-caster-lod-with-far-cascade | shadow cascade LOD |
| rendering-lookdev | bake-contact-shadow-at-texel-resolution | contact-shadow baking |
| rendering-lookdev | bound-stacked-effect-brightness | visual-effect blending and brightness |
| rendering-lookdev | check-ground-and-aerial-views-for-haze-and-range | atmospheric haze and draw range in game views |
| rendering-lookdev | coverage-first-shadowed-light-selection | shadowed-light budgeting |
| rendering-lookdev | cull-each-secondary-pass-with-its-own-frustum | render-pass culling |
| rendering-lookdev | depth-prepass-mirrors-vertex-deformation | depth prepass and vertex shader consistency |
| rendering-lookdev | derive-anomalies-from-terrain-not-stamps | planetary surface detail in one space project |
| rendering-lookdev | do-not-double-count-relief | texture and normal-map shading |
| rendering-lookdev | hair-highlight-terms-stay-low-frequency | retired in zzRules |
| rendering-lookdev | hdrframe-black-point-saturates-tinted-darks | one engine's HDR presentation black point |
| rendering-lookdev | heal-mosaic-seams-without-blurring | planetary mosaic image processing in one space project |
| rendering-lookdev | inspect-source-maps-and-pin-landmarks-before-prep | planetary map preparation in one space project |
| rendering-lookdev | keep-balanced-studio-lighting-for-glass | Blender studio lighting for glass renders |
| rendering-lookdev | light-landing-from-behind-viewer | scene lighting composition |
| rendering-lookdev | match-detail-frequency-to-pixel-footprint | texture and procedural detail filtering |
| rendering-lookdev | no-camera-dependent-fakery | rendering effect plausibility |
| rendering-lookdev | no-planet-scale-coordinates-in-f32 | GPU coordinate precision for planet-scale rendering |
| rendering-lookdev | no-realtime-ray-tracing-in-raster-game-scenes | one engine family's rendering policy |
| rendering-lookdev | ocean-glint-from-orbit-uses-varying-wind | ocean sun-glint shading in one space renderer |
| rendering-lookdev | one-continuous-monotonic-transition | shading and geometry transition functions |
| rendering-lookdev | orbit-atmosphere-per-pixel-march | atmosphere rendering technique in one space renderer |
| rendering-lookdev | outdoor-light-only-on-exterior-and-portals | interior lighting in game scenes |
| rendering-lookdev | photo-match-tonemap-and-measured-white-balance | tone mapping and white balance for rendering |
| rendering-lookdev | present-scaled-hdr-to-the-full-surface | one engine's HDR presentation API |
| rendering-lookdev | procedural-cumulus-from-single-octave-blobs | procedural cloud shading |
| rendering-lookdev | process-equirectangular-maps-seam-and-pole-aware | equirectangular map image processing |
| rendering-lookdev | ray-cone-lod-uses-local-ray-distance | ray-cone LOD termination |
| rendering-lookdev | ray-march-steps-vs-feature-width | ray-marching sampling in shaders |
| rendering-lookdev | real-data-where-geography-is-iconic | real-world terrain data for game scenes |
| rendering-lookdev | render-static-shadow-and-lighting-work-once | static shadow and lighting caching in game renderers |
| rendering-lookdev | sample-each-light-shadow-once-and-gate-sun-on-sky | forward-lighting shader cost |
| rendering-lookdev | separate-the-axes-of-a-voxel-technique | voxel ray-tracing research framing |
| rendering-lookdev | shadow-casters-only-blockers-and-measure-after-export | shadow-caster selection and render-cost audit |
| rendering-lookdev | shadow-frustum-wider-than-lit-cone | shadow-map setup |
| rendering-lookdev | zzrs3d-bloom-threshold-and-radius | one engine's bloom settings |
| repo-and-machine | mirror-claude-and-agents-definitions | One repo's convention of mirroring two agent harnesses' definition folders; no general lesson beyond keeping duplicates in sync. |
| showing-work | let-the-owner-control-headset-comfort | VR headset comfort and physical safety; only makes sense in that domain |
| simulation-netcode | ads-view-follows-recoil-pattern-not-spread | First-person shooter aim-down-sights recoil presentation |
| simulation-netcode | car-switch-keeps-relay-metadata-interval | Repo-specific multiplayer relay detail |
| simulation-netcode | clamp-hermite-tangents-to-the-chord | Spline interpolation of networked motion |
| simulation-netcode | classify-each-feature-determinism-tier | Game determinism tiers for gameplay versus cosmetic simulation |
| simulation-netcode | clock-and-predictor-recovery-invariants | Netcode client clock and predictor recovery |
| simulation-netcode | interpolate-remote-entities-never-snap | Presenting remote entities' motion in networked games |
| simulation-netcode | jitter-from-arrival-times-not-tick-ratios | Real-time netcode jitter and delay estimation |
| simulation-netcode | latch-input-edges-until-a-tick-consumes-them | Input edge handling in a fixed-tick game loop |
| simulation-netcode | network-profile-roles | Studio-specific network-simulation profiles and their gating roles |
| simulation-netcode | one-fixed-tick-clock-steps-every-actor | Fixed-tick game loop stepping of actors |
| simulation-netcode | one-rounding-convention-for-seconds-to-ticks | Porting game timers to ticks; the general version (pick one rounding rule) is thin advice |
| simulation-netcode | predict-local-input-with-one-identity | Client-side prediction in multiplayer games |
| simulation-netcode | presentation-clock-error-against-nominal | Netcode presentation-clock discipline |
| simulation-netcode | presentation-effect-on-its-owning-transform | Placing camera, recoil and cockpit effects on the right 3D transform |
| simulation-netcode | relay-forwards-validated-state-immediately | Real-time multiplayer relay broadcast design |
| simulation-netcode | separate-ack-progress-from-encoding-anchor | Snapshot delta compression with acknowledgements |
| simulation-netcode | stamp-packet-arrival-on-the-io-thread | Netcode clock and jitter estimation; the general point (timestamp at the source) is thin without its domain |
| tooling-builds-repo | pi-static-custom-child-freezes-settings | Plugin-loader quirk of one agent harness used in one repo; no general principle survives beyond it. |
| ui-input-vr-audio | apply-synth-envelopes-inside-resonant-filters | Audio DSP envelope placement |
| ui-input-vr-audio | audio-callback-renders-and-counts-only | Real-time safety of native audio callbacks |
| ui-input-vr-audio | audition-synthesized-sound-as-a-wav-before-the-game | Repo-specific procedural audio audition |
| ui-input-vr-audio | centre-vr-comfort-vignettes-on-the-optical-axis | VR comfort vignette rendering |
| ui-input-vr-audio | design-the-manoeuvre-contract-before-the-control-law | Vehicle and flight control-law design |
| ui-input-vr-audio | friction-sounds-need-stick-slip-impulses-not-resonances | Audio synthesis of friction sounds |
| ui-input-vr-audio | level-match-each-view-to-the-accepted-audition | Repo-specific audio level matching |
| ui-input-vr-audio | test-vr-locomotion-unarmed-and-armed | VR locomotion testing |
| ui-input-vr-audio | third-person-camera-yaw-independent-of-facing | Third-person game camera control |
| ui-input-vr-audio | validate-vr-scale-and-readability-in-the-headset | VR scale and readability in the headset |
| ui-input-vr-audio | verify-audio-muted-from-captures-the-owner-listens | Verifying procedural audio from captures |
| ui-input-vr-audio | verify-gamepad-lifecycle-before-promising-invariants | Gamepad backend lifecycle semantics |
| ui-input-vr-audio | write-the-vr-behaviour-contract-before-choosing-the-api | VR behaviour contracts |
| verification | iterate-hero-form-on-studio-renders-first | 3D asset workflow (isolated studio renders before engine integration); the general 'iterate in isolation first' version is vague and pulls against reaching the real path early. |
| verification | prove-rendering-by-gpu-submission-and-visible-result | wgpu/GPU rendering specifics with no incident; its general points are covered by evidence-proves-only-what-it-exercised and exit-code-parity-and-log-cleanliness-are-separate-checks. |
| wgpu-engine | bound-simultaneous-staging-uploads-on-browser-webgpu | browser WebGPU staging-memory limits |
| wgpu-engine | count-binding-and-buffer-headroom-before-adding-gpu-resources | GPU binding and buffer limits in wgpu |
| wgpu-engine | decide-sprite-renderer-policies-before-coding | sprite renderer design choices |
| wgpu-engine | decouple-renderpass-lifetime-from-data-borrows | wgpu RenderPass lifetime signature in Rust |
| wgpu-engine | follow-the-rs3d-shell-clock-contract | one studio engine shell's frame-clock contract |
| wgpu-engine | naga-validates-bindings-module-wide | Naga/WGSL module validation quirk |
| wgpu-engine | port-to-web-and-mobile-through-audited-tiers-keeping-desktop-frozen | render tiers and baked texture limits for one engine's web and mobile ports |
| wgpu-engine | shape-engine-features-as-small-generic-composing-capabilities | about designing features for one studio rendering engine |
| wgpu-engine | share-immutable-gpu-resources-give-each-view-its-own-mutable-state | GPU command-encoding semantics (bind groups do not snapshot buffers); the general aliasing version is textbook |
| wgpu-engine | spritegame-rule-known-suspects-in-or-out | about one studio game repo's known bugs |
| wgpu-engine | touch-ui-emits-intent-only-desktop-stays-isolated | game touch-control and gamepad input architecture |
| wgpu-engine | use-engine-wgsl-binding-helpers-and-check-helper-signatures | about one engine's shader binding helpers and their signatures |
| wgpu-engine | verify-the-selected-xr-runtime-path-before-coding-or-claiming | XR runtime graphics binding |
| wgpu-engine | wasm-destroy-stale-scene-gpu-resources-explicitly | WebGPU-on-wasm scene teardown detail |
| wgpu-engine | wasm-never-destroy-resources-an-in-flight-submit-reads | WebGPU-on-wasm resource lifetime detail |
| wgpu-engine | webgpu-destroy-devices-on-pagehide-and-drain-upload-buffers | WebGPU device lifecycle in browsers |
| wgpu-engine | wgsl-no-component-access-on-const-vectors | WGSL compiler workaround |
| wgpu-engine | wgsl-uniform-sampling-explicit-shared-layouts-no-reserved-words | WGSL shader-language rules |
| wgpu-engine | zzrs3d-culling-depth-convention-and-negative-exclusion | one engine's frustum-culling depth conventions |
