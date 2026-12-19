# Failure handling and retries

A durable benchmark run needs to survive worker crashes and transient failures without counting an execution twice. Keep the logical task-agent execution ID stable. Assign new attempt IDs to retries and retain the attempt history.

## Distinguish failure types

| Example | Classification | Possible response |
|---|---|---|
| Agent proposes a patch that fails tests | Valid benchmark outcome | Record unresolved |
| Agent exhausts its configured token or time budget | Agent outcome under the run policy | Record budget exhaustion |
| Model endpoint returns a transient rate-limit response | Infrastructure or service failure | Retry with backoff within policy |
| Image download or host capacity failure | Infrastructure failure | Retry after backoff or defer elsewhere |
| Worker crashes after storing patch | Processing failure | Resume from durable artifact and schedule grading |
| Test runner is killed by infrastructure | Infrastructure failure, subject to harness rules | Preserve logs, retry grading if permitted |
| Candidate cannot apply to correct clean base | Patch failure | Record outcome and diagnostics |

Publish the retry rules before running the comparison. Automatically rerunning agents until they solve a task would change the evaluation protocol and can inflate scores. A grading retry for a transient host failure can reuse the same candidate without spending additional model tokens.

## Retry policy example

For eligible transient errors, allow at most three total attempts, with exponential delay and jitter to avoid many workers retrying at once. Enforce an overall run deadline and cost budget. Mark exhausted attempts terminal and retain diagnostics.

BullMQ supports bounded attempts and configurable backoff. Active jobs may be recovered if locks are lost. Stalled recovery has its own limits and may cause duplicate execution attempts. [Retrying failing jobs](https://docs.bullmq.io/guide/retrying-failing-jobs), [stalled jobs](https://docs.bullmq.io/guide/jobs/stalled).

## Crash recovery

Suppose a worker finishes grading and dies just before acknowledging the queue message. A replacement may receive the same job. It should check for the already-accepted result, acknowledge it idempotently, and avoid adding another result to the run. Use conditional writes or a generation/lease token to prevent an old worker from overwriting a newer attempt. Clean orphaned sandboxes through a reconciler.

External calls may already have consumed resources when a crash occurs. Record cost and attempts where available rather than assuming exactly-once execution.

Next: [security and isolation](security-and-isolation.md).
