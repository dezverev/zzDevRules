# read-the-first-error

**Rule:** When an invocation fails, read its first error before anything else; a trailing 'no tests found' or a later cascade often hides an invocation defect that came before it.

**Why:** A launcher running in the wrong module context and a test filter forwarded to the build looked like test or runtime failures.

**Check:** The diagnosis quotes the first error the invocation printed and says whether later errors follow from it.

**Triggers:** a test command reports no tests found; a gate fails with a long list of errors; a test run fails unexpectedly with a long cascade of errors; a build or tool prints many errors after one early one

**Theme:** [Diagnosis and root cause](../../index/diagnosis.md) · **Kind:** conduct · **Strength:** incident-backed

## What happened

- A private test launcher inherited the wrong ES module/CommonJS package context and the trailing 'No tests found' was secondary; in the same session a wasm-pack version forwarded a test filter to cargo build.
