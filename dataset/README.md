# Sample dataset

The fixtures are deliberately fictional. Each represents an issue with a reference solution diff, test diff, repair tests and maintenance tests. Example commit identifiers are placeholders.

Read the [human-readable dataset catalog](catalog.md) for every issue, test requirement, and formatted reference diff directly on GitHub.

| Task | Scenario | FAIL_TO_PASS | PASS_TO_PASS |
|---|---|---:|---:|
| [101](sample-task.json) | User validation | 1 | 1 |
| [102](sample__issue-102.json) | Shopping cart quantity | 2 | 1 |
| [103](sample__issue-103.json) | Pagination | 2 | 2 |
| [104](sample__issue-104.json) | Display name whitespace | 2 | 2 |
| [105](sample__issue-105.json) | Temperature conversion | 2 | 1 |

The dataset API exposes this record for learning, while the simulated agent-facing task API selects only the issue and repository context. Read [the field guide](../docs/04-understanding-dataset-fields.md) for semantics.

