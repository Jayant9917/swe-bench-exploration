# Job queues and scheduling

A job queue holds work that is ready to be performed, waiting for an available consumer. Producers enqueue jobs, workers claim them, and completion or failure updates queue state. This provides backpressure by allowing thousands of jobs to wait while a limited number are active.

## Redis and BullMQ

Redis is a data store with fast access to structured data. BullMQ is a Node.js queue library that can use Redis to coordinate producers and consumers. Its queue operations provide job storage, workers, retries and concurrency controls. In an educational TypeScript platform, the orchestrator would enqueue small messages such as a run ID, execution ID, stage and configuration reference.

Redis persistence and deployment configuration affect durability. The run database remains the authoritative record of intended and accepted work.

```mermaid
flowchart TD
    P["Scheduler publishes job"] --> W["Waiting"]
    W --> A["Worker claims job"]
    A --> B["Attempt starts"]
    B --> C{"Stage outcome"}
    C -->|Success or valid terminal verdict| D["Persist outcome"]
    D --> E["Acknowledge completion"]
    C -->|Retryable error| F["Record failed attempt"]
    F --> G["Delayed retry with backoff"]
    G --> W
    C -->|Permanent or exhausted error| H["Persist terminal failure"]
    B -->|Worker loses lease| I["Recover stalled work"]
    I --> W
```

Queue waiting, active, delayed, completed and failed states describe delivery and processing. Application-level execution outcomes require their own state. A valid unresolved evaluation can complete its queue job successfully.

## Scheduling and reliability

Use separate inference and grading queues to control distinct resources. Enqueue the initial execution records in batches if necessary. Use stable job IDs to help avoid duplicate publication and keep payloads free of large patches or credentials. Add a durable stage-transition record or transactional outbox so a worker crash between saving a patch and scheduling grading cannot lose work. A reconciler can resend pending publications.

A worker can process a job more than once after a crash or lost lock. Make durable writes idempotent, using a unique execution-stage key, attempt ID and conditional updates. A queue job ID alone does not protect all downstream effects or model call costs.

References: [BullMQ concurrency](https://docs.bullmq.io/guide/workers/concurrency), [idempotent jobs](https://docs.bullmq.io/patterns/idempotent-jobs), [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/).

Next: [worker pool](worker-pool.md).
