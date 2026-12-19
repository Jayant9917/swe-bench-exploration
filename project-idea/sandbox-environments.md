# Sandbox environments

A Docker image packages operating-system files, tools and other dependencies from which a container can start. A container is an isolated set of processes with its own writable filesystem layer and a controlled view of host resources. Containers normally share the host kernel. [Docker container fundamentals](https://docs.docker.com/learn/content/what-is-a-container/).

Different tasks can require incompatible dependency versions, repository revisions, or test runners. Starting isolated environments from reproducible image references reduces cross-task contamination. Record the image digest and base commit in the execution provenance.

```mermaid
flowchart TD
    T["Select task and image digest"] --> A["Create agent sandbox"]
    A --> B["Prepare repository at base commit"]
    B --> C["Install or verify pinned dependencies"]
    C --> D["Run agent within budget"]
    D --> E["Capture diff and logs"]
    E --> F["Dispose agent sandbox"]
    E --> G["Create independent grading sandbox"]
    G --> H["Verify clean base and grader dependencies"]
    H --> I["Apply candidate patch and evaluation tests"]
    I --> J["Run prescribed tests"]
    J --> K["Collect report and logs"]
    K --> L["Dispose grading sandbox"]
```

The lifecycle also needs cleanup when initialization fails or an execution times out. A worker should record the sandbox's identity as soon as creation succeeds, and a reconciler should be able to find abandoned environments.

## Images and reproducibility

An environment may be prebuilt with repository dependencies, so preparing an instance need not reinstall packages on every attempt. Pull or build verified images before a large run and reuse immutable layers. Each execution receives fresh mutable workspace state.

The official SWE-bench harness has documented image preparation, patch application and test execution. A platform should use the image and test configuration expected by its pinned harness version, because packaging conventions can change. [Harness reference](https://github.com/SWE-bench/SWE-bench/blob/main/docs/reference/harness.md).

Isolation and cleanup protect reproducibility. See [security and isolation](security-and-isolation.md) for the stronger boundary needed when running potentially hostile code.

Next: [agent execution](agent-execution.md).
