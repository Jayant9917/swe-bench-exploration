# Concurrency and resource management

Concurrency is the number of jobs progressing at the same time. A bounded worker pool limits concurrency according to available resources. Running all 6,000 task-agent executions simultaneously would create thousands of environments and could exceed CPU, memory, disk, network or model-endpoint limits.

## Estimate a capacity bound

Imagine a Linux worker host with 32 CPU cores and 64 GiB of RAM. Reserve 4 cores and 8 GiB for the host, leaving 28 cores and 56 GiB for sandboxes. Suppose a typical sandbox is limited to 2 cores and 4 GiB.

| Constraint | Calculation | Maximum simultaneous sandboxes |
|---|---|---:|
| CPU | floor(28 / 2) | 14 |
| Memory | floor(56 / 4) | 14 |

The theoretical upper bound for those assumptions is 14. A cautious initial setting of 12 allows additional headroom. These figures are hypothetical and should be adjusted using measured workload variation, host services and other constraints.

Docker provides CPU and memory controls. Add storage and process limits appropriate to the environment. Resource consumption may differ significantly between repositories, so hard limits and observed usage both matter. [Docker resource constraints](https://docs.docker.com/engine/containers/resource_constraints/).

## Independent stage limits

Inference often waits for model responses and is limited by token and request quotas. Grading is often CPU and memory intensive because of test processes. Separate stage queues make it possible to tune their concurrency independently, but both must share an overall host capacity constraint when co-located.

Use per-stage timeouts, a global budget, and rate-limit handling. Reserve capacity before creating a sandbox and release it after confirmed cleanup. If an inference job finishes faster than grading, queued grading work should provide backpressure.

Measure job wait time, runtime distributions, CPU/memory usage, image cache size, API request/token rates and queue depth. Scale only when the bottleneck is understood.

Next: [failure handling and retries](failure-handling-and-retries.md).
