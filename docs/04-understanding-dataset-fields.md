# Understanding dataset fields

| Field | Meaning | Agent input in this project |
|---|---|---|
| instance_id | Identifier for an issue-revision task | Yes |
| repo | Repository owner and name | Yes |
| base_commit | Revision at which work begins | Yes |
| problem_statement | Issue description and desired behavior | Yes |
| patch | Historical solution diff | Evaluator only |
| test_patch | Changes to evaluation tests | Evaluator only |
| FAIL_TO_PASS | Tests demonstrating behavior repaired by the historical fix | Evaluator only |
| PASS_TO_PASS | Tests whose baseline success should be preserved | Evaluator only |
| environment_setup_commit | Revision used when deriving setup requirements | Evaluator only |
| version | Version metadata used for selecting an environment | Evaluator only |
| created_at | Pull-request creation time in the original dataset | Evaluator only |
| hints_text | Relevant early issue discussion | Optional context in other workflows |
| image | Container environment reference in some releases | Evaluator only |
| eval_script | Instructions for running evaluation in some releases | Evaluator only |
| image_assets | Visual resources in multimodal tasks | Depends on asset role |

The availability, encoding, and meaning of additional fields depend on the release. The [sample record](../dataset/sample-task.json) contains fictional values and a minimal subset. Its base commit is illustrative and cannot be checked out.

The reference patch is useful for building or analyzing the dataset. Giving it to a coding agent would disclose the solution. The dataset endpoint is an evaluator learning interface. The task endpoint explicitly selects only identification and issue context.

Sources: [Original dataset schema](https://huggingface.co/datasets/princeton-nlp/SWE-bench), [harness task construction](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/utils.py).

