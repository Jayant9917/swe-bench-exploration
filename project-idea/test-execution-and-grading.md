# Test execution and grading

Grading determines the evaluation outcome from the candidate patch and benchmark-defined tests. It follows inference and can be repeated using a saved prediction without calling the agent again.

For background on the expected test groups, see [test validation](../docs/06-test-validation.md). The simplified principle is that the repair tests should pass and the required baseline behavior should be preserved.

## Worker flow

1. Retrieve the candidate, matching task metadata and grading image.
2. Apply the patch within the official evaluation environment.
3. Run the evaluator's prescribed test commands, with the matching test changes and execution policy.
4. Store raw output, runner status, timing and relevant failure diagnostics.
5. Interpret output using the benchmark's supported log parser and grading rules.
6. Persist the report and one accepted verdict for that execution.

A test process exit code alone cannot provide all per-test outcomes. A grader needs a reliable interpretation of runner output. Missing or truncated output can indicate an environment failure. Official rules for skipped tests, failure-only parsers, timeouts and other special cases may differ by benchmark and version. Use the pinned harness rather than replacing it with an approximate score.

## Example official command

With a compatible SWE-bench installation, dataset and valid prediction file, the documented CLI supports a command of this form:

```sh
swebench eval verified -p predictions.jsonl --run-id my-evaluation -j 8
```

This evaluates supplied predictions with a bounded number of parallel workers. The official tool also provides reporting commands for regrading saved logs. Verify the flags against the installed release's help. [Official CLI reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md).

## Classification

| Observation | Proposed platform outcome |
|---|---|
| Harness reports full resolution | Resolved |
| Applicable patch fails required tests | Unresolved |
| Candidate unavailable or unapplicable | No patch or patch failure |
| Environment or runner cannot produce trustworthy evidence | Infrastructure failure |
| Run was cancelled | Cancelled |

The platform's classification preserves the harness verdict and infrastructure diagnostics. A deployment must document how each outcome contributes to the benchmark denominator.

References: [Official grading implementation](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py), [existing scoring notes](../docs/07-scoring-and-metrics.md).

Next: [concurrency and resource management](concurrency-and-resource-management.md).
