# Patch collection and application

A patch is a description of changes relative to a particular repository state. In SWE-bench, a candidate is evaluated against its task's expected base. The [dataset field guide](../docs/04-understanding-dataset-fields.md) explains how the reference patch and evaluation test patch are represented.

## Collecting the candidate

After inference ends, capture relevant staged and unstaged changes and any intended new files. The adapter should produce a diff compatible with the official evaluator's expected representation. Record the base revision, artifact digest, execution and attempt ID. Handle empty changes, unsupported binary assets, oversized diffs and workspace pollution explicitly.

For instance, a hypothetical JSONL prediction contains one task ID, the agent label, and its submitted diff:

```json
{"instance_id":"sample__issue-101","model_name_or_path":"example-agent","model_patch":"diff --git a/users.py b/users.py\n--- a/users.py\n+++ b/users.py\n@@ -1,2 +1,2 @@\n def valid_user(name):\n-    return True\n+    return bool(name)\n"}
```

This sample ID is fictional, so it cannot be evaluated by the official dataset. See the repository's [candidate diff](../examples/agent-patch.diff) for a readable version of the change.

## Applying the candidate

The grading worker retrieves the saved artifact, starts an evaluator environment at the required base, and hands the candidate to the pinned harness. If application is unsuccessful, record that as a patch failure and preserve diagnostic output. Successful application is a prerequisite for meaningful subsequent test grading under the usual evaluator flow.

The harness applies the candidate and configures its evaluation tests according to the selected variant. Avoid grading the modified inference workspace directly because it may contain untracked files, dependency changes or agent-generated test modifications.

Different implementations can pass the same required tests, even if their textual diffs differ from the reference solution.

References: [SWE-bench harness API](https://www.swebench.com/SWE-bench/api/harness/), [harness implementation](https://github.com/SWE-bench/SWE-bench/tree/main/swebench/harness).

Next: [test execution and grading](test-execution-and-grading.md).
