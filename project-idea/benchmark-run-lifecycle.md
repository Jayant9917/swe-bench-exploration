# Benchmark run lifecycle

A run is created from an immutable specification. Example fields include dataset release, split, task IDs, agent and model versions, tool permissions, environment image references, timeout policy, token budget, attempt policy and grading harness version.

Before scheduling, validate task availability, agent configuration and required images. Assign the run an ID and persist one execution record for each task-agent pair. A unique key such as `(run_id, instance_id, agent_config_id)` prevents duplicate logical executions.

```mermaid
stateDiagram-v2
    [*] --> Created
    Created --> Queued: Validation succeeds and jobs recorded
    Created --> Failed: Run setup fails
    Queued --> Running: First job claimed
    Running --> Finalizing: All executions terminal
    Finalizing --> Completed: Report persisted
    Finalizing --> Failed: Unrecoverable report failure
    Queued --> Cancelling: Cancellation requested
    Running --> Cancelling: Cancellation requested
    Cancelling --> Cancelled: Active work stopped and recorded
    Completed --> [*]
    Failed --> [*]
    Cancelled --> [*]
```

These are proposed run-level states. A completed run may include unresolved tasks or exhausted infrastructure errors. Completion means the requested work has been accounted for and reported.

## Execution lifecycle

An execution begins pending inference, advances through agent execution to patch collection, then waits for grading. A durable patch reference is required before the grading stage is admitted. Grading produces a terminal verdict or a retryable attempt failure. The system reports unresolved, infrastructure-error, and cancelled outcomes separately.

The run should not be finalized solely because the queue currently looks empty. Jobs may be active, delayed for retries, or awaiting publication. Check the database against the complete planned execution list.

The official CLI provides separate inference and evaluation commands, and records evaluation artifacts under a run-specific directory. [CLI reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md).

Next: [job queues and scheduling](job-queues-and-scheduling.md).
