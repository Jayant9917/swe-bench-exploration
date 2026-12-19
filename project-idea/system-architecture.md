# System architecture

The proposed platform can be understood as a control plane that schedules work, and an execution plane that performs inference and grading. The control plane records the experiment's intent and keeps progress visible even when workers restart.

```mermaid
flowchart TD
    U["User or dashboard"] --> API["Run API and orchestrator"]
    D["Versioned benchmark dataset"] --> API
    API --> DB["Run and execution database"]
    API --> IQ["Inference queue"]
    IQ --> IW["Bounded inference workers"]
    IW --> AS["Agent sandbox"]
    AS --> M["Model endpoint via controlled tool gateway"]
    IW --> A["Patch and log artifact storage"]
    IW --> DB
    DB --> C["Stage scheduler"]
    C --> GQ["Grading queue"]
    GQ --> GW["Bounded grading workers"]
    A --> GW
    D --> GW
    GW --> GS["Clean grading sandbox and official harness"]
    GW --> DB
    GW --> A
    DB --> R["Results aggregator"]
    R --> U
```

The dataset is a source for the selected task identifiers and evaluator metadata. The orchestrator gives the inference worker only the permitted issue and repository context. The grading worker has access to the grading metadata and captured patch.

## Components and responsibilities

| Component | Responsibility |
|---|---|
| Run API | Validate the run specification and return an identifier |
| Database | Record the planned executions, attempt history and accepted verdicts |
| Redis and BullMQ | Carry queue messages, scheduling state and job claims |
| Inference worker | Prepare an agent environment, run the adapter, collect candidate changes |
| Grading worker | Prepare an independent evaluation environment and invoke the harness |
| Artifact store | Preserve diffs, logs and reports with their run and attempt identifiers |
| Aggregator | Compute progress and final metrics from durable outcomes |

For a first prototype, one process could coordinate both queues and local files could provide artifact storage. A larger deployment benefits from a transactional database for authoritative state and separate pools for model-bound and CPU-bound work.

SWE-bench documents the Docker-based harness and its evaluation pipeline. The run API, database and queues in this diagram are design choices for this project idea. [Harness reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/harness.md).

Next: [benchmark run lifecycle](benchmark-run-lifecycle.md).
