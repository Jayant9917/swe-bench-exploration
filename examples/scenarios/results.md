# Evaluation results

These eight scenarios use fictional tasks and hypothetical test statuses. The results below were calculated by the simulator's scoring service. Every example is also checked by the automated test suite. The score measures the simulated task outcome.

[Full calculated JSON output](results.json) · [Scoring implementation](../../src/services/scoring.service.ts) · [Scenario tests](../../tests/examples.test.ts)

| Candidate | Task | Patch applied | Repair fraction | Preservation fraction | Result |
|---|---|---|---:|---:|---|
| [102-resolved](#102-resolved) | [sample__issue-102](../../dataset/catalog.md#sample__issue-102) | Yes | 1 | 1 | Resolved (1) |
| [102-partial](#102-partial) | [sample__issue-102](../../dataset/catalog.md#sample__issue-102) | Yes | 0.5 | 1 | Unresolved (0) |
| [103-resolved](#103-resolved) | [sample__issue-103](../../dataset/catalog.md#sample__issue-103) | Yes | 1 | 1 | Resolved (1) |
| [104-regression](#104-regression) | [sample__issue-104](../../dataset/catalog.md#sample__issue-104) | Yes | 1 | 0.5 | Unresolved (0) |
| [104-skipped](#104-skipped) | [sample__issue-104](../../dataset/catalog.md#sample__issue-104) | Yes | 0.5 | 1 | Unresolved (0) |
| [105-missing-test](#105-missing-test) | [sample__issue-105](../../dataset/catalog.md#sample__issue-105) | Yes | 0.5 | 1 | Unresolved (0) |
| [105-patch-failure](#105-patch-failure) | [sample__issue-105](../../dataset/catalog.md#sample__issue-105) | No | 0 | 0 | Unresolved (0) |
| [105-resolved](#105-resolved) | [sample__issue-105](../../dataset/catalog.md#sample__issue-105) | Yes | 1 | 1 | Resolved (1) |

## 102-resolved

Both invalid quantities are rejected and positive quantities still work.

[Candidate diff](102-resolved.diff) · [Submitted JSON](102-resolved.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-102)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_cart.py::test_zero_quantity` | FAIL_TO_PASS | passed |
| `tests/test_cart.py::test_negative_quantity` | FAIL_TO_PASS | passed |
| `tests/test_cart.py::test_positive_quantity` | PASS_TO_PASS | passed |

**Outcome:** Resolved (score 1). Patch application: reported successful. Repair fraction: 1. Preservation fraction: 1.

## 102-partial

Negative quantities are rejected but zero is still accepted.

[Candidate diff](102-partial.diff) · [Submitted JSON](102-partial.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-102)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_cart.py::test_zero_quantity` | FAIL_TO_PASS | failed |
| `tests/test_cart.py::test_negative_quantity` | FAIL_TO_PASS | passed |
| `tests/test_cart.py::test_positive_quantity` | PASS_TO_PASS | passed |

**Outcome:** Unresolved (score 0). Patch application: reported successful. Repair fraction: 0.5. Preservation fraction: 1.

## 103-resolved

Correct zero-based indexing fixes both page requests.

[Candidate diff](103-resolved.diff) · [Submitted JSON](103-resolved.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-103)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_pagination.py::test_first_page` | FAIL_TO_PASS | passed |
| `tests/test_pagination.py::test_second_page` | FAIL_TO_PASS | passed |
| `tests/test_pagination.py::test_empty_collection` | PASS_TO_PASS | passed |
| `tests/test_pagination.py::test_beyond_end` | PASS_TO_PASS | passed |

**Outcome:** Resolved (score 1). Patch application: reported successful. Repair fraction: 1. Preservation fraction: 1.

## 104-regression

Whitespace is normalized but lowercasing breaks capitalization.

[Candidate diff](104-regression.diff) · [Submitted JSON](104-regression.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-104)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_names.py::test_trim` | FAIL_TO_PASS | passed |
| `tests/test_names.py::test_repeated_spaces` | FAIL_TO_PASS | passed |
| `tests/test_names.py::test_capitalization` | PASS_TO_PASS | failed |
| `tests/test_names.py::test_empty_name` | PASS_TO_PASS | passed |

**Outcome:** Unresolved (score 0). Patch application: reported successful. Repair fraction: 1. Preservation fraction: 0.5.

## 104-skipped

A correct-looking patch has a skipped repair test, so the evidence is incomplete.

[Candidate diff](104-skipped.diff) · [Submitted JSON](104-skipped.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-104)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_names.py::test_trim` | FAIL_TO_PASS | passed |
| `tests/test_names.py::test_repeated_spaces` | FAIL_TO_PASS | skipped |
| `tests/test_names.py::test_capitalization` | PASS_TO_PASS | passed |
| `tests/test_names.py::test_empty_name` | PASS_TO_PASS | passed |

**Outcome:** Unresolved (score 0). Patch application: reported successful. Repair fraction: 0.5. Preservation fraction: 1.

## 105-missing-test

The conversion looks correct, but the negative-temperature test was not reported.

[Candidate diff](105-missing-test.diff) · [Submitted JSON](105-missing-test.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-105)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_temperature.py::test_boiling_point` | FAIL_TO_PASS | passed |
| `tests/test_temperature.py::test_negative_forty` | FAIL_TO_PASS | Not reported |
| `tests/test_temperature.py::test_freezing_point` | PASS_TO_PASS | passed |

**Outcome:** Unresolved (score 0). Patch application: reported successful. Repair fraction: 0.5. Preservation fraction: 1.

## 105-patch-failure

The diff targets a different file, so simulated application fails.

[Candidate diff](105-patch-failure.diff) · [Submitted JSON](105-patch-failure.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-105)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_temperature.py::test_boiling_point` | FAIL_TO_PASS | Not reported |
| `tests/test_temperature.py::test_negative_forty` | FAIL_TO_PASS | Not reported |
| `tests/test_temperature.py::test_freezing_point` | PASS_TO_PASS | Not reported |

**Outcome:** Unresolved (score 0). Patch application: reported failed. Repair fraction: 0. Preservation fraction: 0.

## 105-resolved

A different implementation performs the same conversion correctly.

[Candidate diff](105-resolved.diff) · [Submitted JSON](105-resolved.json) · [Task and reference patch](../../dataset/catalog.md#sample__issue-105)

| Required test | Group | Supplied status |
|---|---|---|
| `tests/test_temperature.py::test_boiling_point` | FAIL_TO_PASS | passed |
| `tests/test_temperature.py::test_negative_forty` | FAIL_TO_PASS | passed |
| `tests/test_temperature.py::test_freezing_point` | PASS_TO_PASS | passed |

**Outcome:** Resolved (score 1). Patch application: reported successful. Repair fraction: 1. Preservation fraction: 1.
