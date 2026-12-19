# Scoring and metrics

An instance is resolved in this simulator when the patch is reported applied and all required tests in both groups explicitly pass.

For diagnostic purposes, each group has a success fraction:

- Repair fraction = passing FAIL_TO_PASS tests / required FAIL_TO_PASS tests.
- Preservation fraction = passing PASS_TO_PASS tests / required PASS_TO_PASS tests.

Empty groups have a fraction of 1 because there are no requirements in that group. The sample schema requires at least one repair test. A task receives 1 if resolved and 0 otherwise.

For a benchmark experiment with a defined set of N tasks, the resolution rate is resolved tasks / N × 100%. For example, resolving 30 out of 100 tasks produces a 30% resolution rate. Report the dataset and denominator, including how missing predictions and infrastructure failures are handled.

The API produces task-level simulated scores. Real SWE-bench grading also accounts for runner output and environment conditions.

Source: [Grading implementation](https://github.com/SWE-bench/SWE-bench/blob/main/swebench/harness/grading.py).

