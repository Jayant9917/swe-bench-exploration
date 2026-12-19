# Candidate patch scenarios

Each scenario contains a candidate Git diff and a JSON submission for POST /api/evaluations. Test statuses are illustrative evidence supplied to the simulator. The index records expected scores so the examples can be verified against the scoring code.

Read [the evaluation report](results.md) to see each test's supplied outcome and the calculated score directly on GitHub. The complete [calculated results JSON](results.json) is also available.

| Scenario | Candidate patch | Request | Score |
|---|---|---|---:|
| Both invalid quantities are rejected and positive quantities still work. | [diff](102-resolved.diff) | [JSON](102-resolved.json) | 1 |
| Negative quantities are rejected but zero is still accepted. | [diff](102-partial.diff) | [JSON](102-partial.json) | 0 |
| Correct zero-based indexing fixes both page requests. | [diff](103-resolved.diff) | [JSON](103-resolved.json) | 1 |
| Whitespace is normalized but lowercasing breaks capitalization. | [diff](104-regression.diff) | [JSON](104-regression.json) | 0 |
| A correct-looking patch has a skipped repair test, so the evidence is incomplete. | [diff](104-skipped.diff) | [JSON](104-skipped.json) | 0 |
| The conversion looks correct, but the negative-temperature test was not reported. | [diff](105-missing-test.diff) | [JSON](105-missing-test.json) | 0 |
| The diff targets a different file, so simulated application fails. | [diff](105-patch-failure.diff) | [JSON](105-patch-failure.json) | 0 |
| A different implementation performs the same conversion correctly. | [diff](105-resolved.diff) | [JSON](105-resolved.json) | 1 |

The server exposes these sample evaluations at [GET /api/evaluations/examples](http://localhost:3000/api/evaluations/examples). To create a normal evaluation, submit one request file and then score the returned evaluation ID using the README commands.
