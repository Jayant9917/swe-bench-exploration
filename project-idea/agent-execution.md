# Agent execution

Agent inference is the process of giving a coding system a task and allowing it to investigate and propose changes. An agent may call a model repeatedly, read source files, execute authorized tools, and edit files. The final artifact is a candidate patch.

An evaluation platform can support different agents through a shared adapter contract. The adapter translates the platform's task input and budgets into the configuration each agent accepts, then returns its outcome and artifacts.

## Proposed adapter interface

| Input | Output |
|---|---|
| Instance ID, repository revision, issue | Candidate patch or no-patch outcome |
| Workspace and allowed tools | Agent trajectory or diagnostic log |
| Agent/model version and settings | Tokens, time, tool calls and available cost data |
| Time, token and tool-call budgets | Completion, budget exhaustion or execution error |

Give the agent a clean checkout at the selected base commit, along with the problem statement and permitted context. The platform should withhold reference solution patches, evaluation-only tests and grading reports while inference is active. Some benchmark tasks are public, so isolation reduces accidental leakage without proving the model has never encountered the task.

```mermaid
sequenceDiagram
    participant W as Inference worker
    participant A as Agent adapter and sandbox
    participant S as Artifact store
    participant G as Grading worker
    participant H as Official harness
    W->>A: Issue, base revision, and tool budget
    A->>A: Inspect, edit, and run allowed checks
    A-->>W: Candidate changes and trajectory
    W->>S: Save patch and provenance
    Note over W,G: Scheduler admits grading after patch is recorded
    G->>S: Retrieve immutable candidate patch
    G->>H: Grade patch in a clean environment
    H-->>G: Test logs and verdict
    G->>S: Save evaluation artifacts
```

For integration, the documented SWE-bench CLI includes `swebench infer`, which wraps mini-SWE-agent and generates predictions and trajectories. Other adapters can produce the expected prediction representation using their own workflows. [Official inference and evaluation CLI](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/cli.md).

Inference can produce a plausible patch that later fails evaluation. Keep its execution outcome separate from the grading verdict and preserve the original artifact for reproducibility.

Next: [patch collection and application](patch-collection-and-application.md).
