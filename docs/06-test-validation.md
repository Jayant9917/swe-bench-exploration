# Test validation

Suppose a validation function accepts an empty username. A regression test for that input fails at the starting revision, then succeeds after a correct fix. That requirement belongs to FAIL_TO_PASS. An existing test that accepts a valid username belongs to PASS_TO_PASS if it succeeds before and after the historical fix.

| Group | Baseline | Candidate target |
|---|---|---|
| FAIL_TO_PASS | Fail | Pass |
| PASS_TO_PASS | Pass | Pass |

The simulator requires an explicit passed status for every listed test. Failed, skipped and unreported tests are treated as unsuccessful for this exercise. Each submitted status is associated with a known test name to avoid counting arbitrary tests toward success.

Compare [the candidate patch scenarios](../examples/scenarios/README.md) to see how each of those conditions affects the outcome.

Official grading has variant-specific log parsing, handling for skipped tests and infrastructure errors. See [official grading code](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py).

