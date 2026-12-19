# Results and leaderboards

Each planned execution should have one accepted terminal outcome. Store detailed attempts and logs separately. Summarization reads the durable execution records and produces a run report grouped by agent configuration.

## What to record

| Level | Information |
|---|---|
| Run | Dataset release, split, selected IDs, harness version, budgets and retry policy |
| Execution | Task ID, agent configuration, final outcome and selected attempt |
| Attempt | Timestamp, runtime, stage, failure category, worker identity and sandbox/image reference |
| Artifact | Candidate patch digest, logs, test report and model usage where available |

The [scoring notes](../docs/07-scoring-and-metrics.md) explain resolution rate. A proposed leaderboard can display resolved tasks, unresolved tasks, infrastructure errors, missing outcomes, runtime and cost. Publish the comparison's denominator and treatment of interrupted work, so an agent that only completed the easiest tasks cannot appear to outperform another that evaluated all tasks.

## Illustrative comparison

For a fictional experiment where all 2,000 selected tasks per agent are included in the denominator:

| Agent | Resolved | Unresolved | Infrastructure error | Total | Resolution rate |
|---|---:|---:|---:|---:|---:|
| A | 1,200 | 760 | 40 | 2,000 | 60% |
| B | 1,100 | 880 | 20 | 2,000 | 55% |
| C | 900 | 1,070 | 30 | 2,000 | 45% |

These numbers are invented. A different denominator or selection rule changes the interpretation. Report retries, costs and configuration alongside scores. An infrastructure error should be visible as a separate category even when the published denominator counts it as unresolved.

The official SWE-bench CLI documents evaluation summaries, saved-log regrading and submission verification. Use its report and submission format for official comparison. A custom platform's unofficial leaderboard is a separate view over its own reproducible experiments. [Official CLI reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md).

Next: [scaling to thousands of tasks](scaling-to-thousands-of-tasks.md).
