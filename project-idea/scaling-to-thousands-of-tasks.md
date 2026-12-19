# Scaling to thousands of tasks

Assume the experiment selects 2,000 tasks from an appropriate benchmark release and compares three configured agents. There are 2,000 x 3 = 6,000 planned task-agent executions. Each normally consists of an inference stage and, if a patch is collected, a grading stage. Retries add attempts to existing executions.

## Example execution plan

1. Validate the dataset, task IDs, image availability and agent configurations.
2. Record all 6,000 executions so there is a stable denominator.
3. Enqueue inference jobs gradually or in manageable batches.
4. Let a bounded inference pool prepare sandboxes, request model calls and collect patches.
5. Schedule grading only after patch artifacts are durable.
6. Process grading with an independent concurrency budget.
7. Track eligible retries and finalize once the planned executions are terminal.
8. Aggregate per-agent results, costs and failure categories.

## Estimate runtime

Consider four hosts that together admit up to 48 running sandboxes (12 each, based on the assumptions in [resource management](concurrency-and-resource-management.md)). Allocate 24 sandbox slots to inference and 24 to grading. Suppose the average inference lasts 12 minutes and average grading lasts 6 minutes.

| Stage | Average duration | Max active | Ideal throughput | Ideal elapsed work |
|---|---:|---:|---:|---:|
| Inference | 12 min | 24 | 120/hour | 50 h |
| Grading | 6 min | 24 | 240/hour | 25 h |

Grading can consume patches as they arrive. Under the idealized assumptions, inference is the bottleneck, so the critical throughput implies around 50 hours plus startup and final grading time. The estimate excludes retries, image pulls, variable task duration, provider limits and cross-stage delays. Actual experiments require measured timings.

If 5% of inference executions need one retry at the same average cost, that adds 300 inference attempts and approximately 2.5 hours of work at the same throughput. The logical execution count is still 6,000.

## Ways to scale

- Reuse verified image layers, while creating fresh writable sandboxes.
- Increase worker hosts when queue backlog and resource measurements indicate capacity is the bottleneck.
- Separate model API quotas from grading compute limits, and apply backpressure if one stage outruns the other.
- Schedule across agents fairly so one configuration does not monopolize scarce resources.
- Persist progress and automate recovery before attempting full-dataset workloads.

Start with a few local examples, then a small real evaluation with the official harness, and expand only after confirming artifact integrity, cleanup and valid grading. The SWE-bench CLI exposes worker and timeout settings that a platform can build upon. [Official CLI reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md).

Return to [project idea](README.md).
