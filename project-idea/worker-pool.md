# Worker pool

A worker is a long-running process that claims a queue job and performs its orchestration logic. A worker pool is a group of these processes. Each worker may run one or multiple jobs concurrently within configured limits.

A sandbox is a task-specific runtime environment. One worker can create a new sandbox for each attempt and dispose of it when finished. Workers should avoid executing untrusted repository code in their own process.

## Typical worker behavior

1. Receive a job containing an execution ID and stage.
2. Check whether a valid outcome already exists or the run has been cancelled.
3. Create an attempt record and obtain the required capacity allocation.
4. Prepare the sandbox and invoke the stage-specific agent or grader.
5. Capture output and store artifacts before committing a durable verdict.
6. Clean up the sandbox and release capacity.
7. Complete the queue job or report a retryable failure.

BullMQ supports local concurrency per worker and distributed worker processes. Workloads that spend time awaiting network I/O can benefit from higher asynchronous concurrency. CPU-heavy work requires actual CPU capacity and can interfere with lock renewal if it blocks the worker's event loop.

For example, five inference workers with concurrency four offer up to twenty active inference jobs, subject to global resource limits. A separate grading pool might allow ten jobs. Configure global limits or a shared resource allocator so independent pools cannot overload the same host.

Use graceful shutdown to stop accepting fresh jobs, finish or cancel active work under a deadline, and let stalled-job recovery handle unexpected crashes.

References: [BullMQ worker concurrency](https://docs.bullmq.io/guide/workers/concurrency), [stalled jobs](https://docs.bullmq.io/guide/jobs/stalled).

Next: [sandbox environments](sandbox-environments.md).
