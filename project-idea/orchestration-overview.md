# Orchestration overview

Orchestration is the coordination of independent pieces of work to complete a larger workflow. In an evaluation platform, it decides what should run, when capacity is available, which stage comes next, and how outcomes become a complete benchmark report.

An execution environment performs a particular operation. For example, an agent reads files and edits code, or a grader runs tests. The orchestrator tracks those operations and their dependencies.

## Why it is useful

A single task can be evaluated manually using the [evaluation workflow](../docs/05-how-evaluation-works.md). When the dataset contains 2,000 tasks and we wish to compare three agents, manually launching 6,000 executions creates coordination problems. Some jobs finish early, some take longer, and others encounter transient environment errors. We need scheduling, durable progress tracking, limited parallelism and a defined completion condition.

## Vocabulary

| Concept | Meaning |
|---|---|
| Benchmark run | An experiment with a fixed dataset version, split, selected tasks and agent configurations |
| Task | A dataset instance describing one software issue |
| Execution | A planned task-agent combination within a run |
| Attempt | One try at performing an execution or one of its stages |
| Job | A queue message that schedules work for an execution stage |
| Worker | A process that claims jobs and coordinates work |
| Sandbox | An isolated environment in which task-specific operations occur |
| Grade | A verdict derived from a candidate patch and benchmark tests |

A retry creates another attempt for the same logical execution. It should not silently increase the number of tasks in the benchmark denominator.

## Proposed approach

Create a run, snapshot its configuration, materialize one execution per selected task-agent combination, and enqueue inference jobs. Each successful inference emits a patch artifact, making its grading job eligible. Terminal outcomes update run progress. Once every planned execution reaches a terminal outcome, aggregate results.

The official SWE-bench tooling already provides inference and evaluation commands. A proposed orchestrator would coordinate these operations across jobs and workers, preserving the harness's grading semantics. [Official CLI reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md).

Next: [system architecture](system-architecture.md).
