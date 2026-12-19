# Project idea — AI Benchmark Evaluation Orchestrator

An architecture-learning project for evaluating AI coding agents against large benchmark datasets. Imagine selecting 2,000 software engineering tasks, submitting them to three agents, and tracking the resulting 6,000 task-agent executions using a bounded worker pool, isolated environments and automated grading.

The proposal is an extension of the existing [SWE-bench learning notes](../README.md). It is documentation for a possible future project. The official SWE-bench harness would handle benchmark-specific evaluation. Redis, BullMQ, a run database, and a distributed worker pool are proposed platform components.

## Study plan

| Stage | Topics |
|---|---|
| 1. Orchestration | [Overview](orchestration-overview.md) · [System architecture](system-architecture.md) · [Run lifecycle](benchmark-run-lifecycle.md) · [Queues and scheduling](job-queues-and-scheduling.md) · [Worker pool](worker-pool.md) |
| 2. Execution | [Sandbox environments](sandbox-environments.md) · [Agent execution](agent-execution.md) · [Patch collection and application](patch-collection-and-application.md) · [Testing and grading](test-execution-and-grading.md) |
| 3. Reliability and scale | [Resource management](concurrency-and-resource-management.md) · [Failure handling](failure-handling-and-retries.md) · [Security and isolation](security-and-isolation.md) · [Results and leaderboards](results-and-leaderboards.md) · [Scaling to thousands of tasks](scaling-to-thousands-of-tasks.md) |

## Possible implementation path

1. Model a run and its task-agent jobs using the existing local JSON examples.
2. Introduce a queue and a small worker pool with simulated operations.
3. Connect one agent adapter and a disposable execution environment.
4. Connect the official harness for grading a prediction file.
5. Add durable results, retries, resource budgets and a run dashboard.
6. Increase the number of tasks only after validating correctness, isolation and resource usage.

The [official SWE-bench repository](https://github.com/SWE-bench/SWE-bench) and its [CLI reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md) are the starting points for actual integration.
