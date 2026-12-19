# Sample dataset catalog

Five fictional SWE-bench-style tasks, browsable directly on GitHub. Each task has an agent-facing issue, a starting revision, expected tests, and reference diffs for evaluator study. Repository names and base commit identifiers are illustrative.

| Task | Repository | Repair tests | Preservation tests | Full JSON |
|---|---|---:|---:|---|
| [sample__issue-101](#sample__issue-101) | `example/project` | 1 | 1 | [Record](sample-task.json) |
| [sample__issue-102](#sample__issue-102) | `example/shopping-cart` | 2 | 1 | [Record](sample__issue-102.json) |
| [sample__issue-103](#sample__issue-103) | `example/pagination` | 2 | 2 | [Record](sample__issue-103.json) |
| [sample__issue-104](#sample__issue-104) | `example/text-tools` | 2 | 2 | [Record](sample__issue-104.json) |
| [sample__issue-105](#sample__issue-105) | `example/temperature` | 2 | 1 | [Record](sample__issue-105.json) |

## sample__issue-101

**Issue:** Fix incorrect user validation so empty usernames are rejected.

- Repository: `example/project`
- Base revision: `abc123`
- [Original JSON record](sample-task.json)

### Required tests

| Test | Group | Baseline expectation | Target |
|---|---|---|---|
| `tests/test_users.py::test_empty_user` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_users.py::test_existing_user` | PASS_TO_PASS | Pass | Pass |

<details>
<summary>Evaluator reference solution patch</summary>

```diff
diff --git a/users.py b/users.py
--- a/users.py
+++ b/users.py
@@ -1,2 +1,2 @@
 def valid_user(name):
-    return True
+    return bool(name)
```

</details>

<details>
<summary>Evaluator test patch</summary>

```diff
diff --git a/tests/test_users.py b/tests/test_users.py
--- a/tests/test_users.py
+++ b/tests/test_users.py
@@ -1,2 +1,5 @@
 def test_existing_user():
     assert valid_user('Alice')
+
+def test_empty_user():
+    assert not valid_user('')
```

</details>

## sample__issue-102

**Issue:** Prevent a negative or zero quantity from reducing the shopping cart total. Valid positive quantities must still be priced correctly.

- Repository: `example/shopping-cart`
- Base revision: `def456`
- [Original JSON record](sample__issue-102.json)

### Required tests

| Test | Group | Baseline expectation | Target |
|---|---|---|---|
| `tests/test_cart.py::test_zero_quantity` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_cart.py::test_negative_quantity` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_cart.py::test_positive_quantity` | PASS_TO_PASS | Pass | Pass |

<details>
<summary>Evaluator reference solution patch</summary>

```diff
diff --git a/cart.py b/cart.py
--- a/cart.py
+++ b/cart.py
@@ -1,2 +1,4 @@
-def line_total(price, quantity):
-    return price * quantity
+def line_total(price, quantity):
+    if quantity <= 0:
+        raise ValueError('quantity must be positive')
+    return price * quantity
```

</details>

<details>
<summary>Evaluator test patch</summary>

```diff
diff --git a/tests/test_cart.py b/tests/test_cart.py
--- a/tests/test_cart.py
+++ b/tests/test_cart.py
@@ -1,5 +1,13 @@
 import pytest
 from cart import line_total
 
 def test_positive_quantity():
     assert line_total(5, 3) == 15
+
+def test_zero_quantity():
+    with pytest.raises(ValueError):
+        line_total(5, 0)
+
+def test_negative_quantity():
+    with pytest.raises(ValueError):
+        line_total(5, -2)
```

</details>

## sample__issue-103

**Issue:** Return no items for pages beyond the end and start page one at the first record. Preserve normal pagination.

- Repository: `example/pagination`
- Base revision: `a1b2c3`
- [Original JSON record](sample__issue-103.json)

### Required tests

| Test | Group | Baseline expectation | Target |
|---|---|---|---|
| `tests/test_pagination.py::test_first_page` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_pagination.py::test_second_page` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_pagination.py::test_empty_collection` | PASS_TO_PASS | Pass | Pass |
| `tests/test_pagination.py::test_beyond_end` | PASS_TO_PASS | Pass | Pass |

<details>
<summary>Evaluator reference solution patch</summary>

```diff
diff --git a/pagination.py b/pagination.py
--- a/pagination.py
+++ b/pagination.py
@@ -1,3 +1,3 @@
-def page_items(items, page, size):
-    start = page * size
-    return items[start:start + size]
+def page_items(items, page, size):
+    start = (page - 1) * size
+    return items[start:start + size]
```

</details>

<details>
<summary>Evaluator test patch</summary>

```diff
diff --git a/tests/test_pagination.py b/tests/test_pagination.py
--- a/tests/test_pagination.py
+++ b/tests/test_pagination.py
@@ -1,7 +1,13 @@
 from pagination import page_items
 
 def test_empty_collection():
     assert page_items([], 1, 2) == []
 
 def test_beyond_end():
     assert page_items([1, 2], 3, 2) == []
+
+def test_first_page():
+    assert page_items([1, 2, 3, 4], 1, 2) == [1, 2]
+
+def test_second_page():
+    assert page_items([1, 2, 3, 4], 2, 2) == [3, 4]
```

</details>

## sample__issue-104

**Issue:** Normalize repeated whitespace and surrounding whitespace in a display name while preserving capitalization.

- Repository: `example/text-tools`
- Base revision: `e4f5a6`
- [Original JSON record](sample__issue-104.json)

### Required tests

| Test | Group | Baseline expectation | Target |
|---|---|---|---|
| `tests/test_names.py::test_trim` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_names.py::test_repeated_spaces` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_names.py::test_capitalization` | PASS_TO_PASS | Pass | Pass |
| `tests/test_names.py::test_empty_name` | PASS_TO_PASS | Pass | Pass |

<details>
<summary>Evaluator reference solution patch</summary>

```diff
diff --git a/names.py b/names.py
--- a/names.py
+++ b/names.py
@@ -1,2 +1,2 @@
-def display_name(name):
-    return name
+def display_name(name):
+    return ' '.join(name.split())
```

</details>

<details>
<summary>Evaluator test patch</summary>

```diff
diff --git a/tests/test_names.py b/tests/test_names.py
--- a/tests/test_names.py
+++ b/tests/test_names.py
@@ -1,7 +1,13 @@
 from names import display_name
 
 def test_capitalization():
     assert display_name('Ada Lovelace') == 'Ada Lovelace'
 
 def test_empty_name():
     assert display_name('') == ''
+
+def test_trim():
+    assert display_name('  ada  ') == 'ada'
+
+def test_repeated_spaces():
+    assert display_name('ada   lovelace') == 'ada lovelace'
```

</details>

## sample__issue-105

**Issue:** Convert Celsius to Fahrenheit using the correct scale, including below-freezing temperatures. Preserve the freezing-point result.

- Repository: `example/temperature`
- Base revision: `b7c8d9`
- [Original JSON record](sample__issue-105.json)

### Required tests

| Test | Group | Baseline expectation | Target |
|---|---|---|---|
| `tests/test_temperature.py::test_boiling_point` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_temperature.py::test_negative_forty` | FAIL_TO_PASS | Fail | Pass |
| `tests/test_temperature.py::test_freezing_point` | PASS_TO_PASS | Pass | Pass |

<details>
<summary>Evaluator reference solution patch</summary>

```diff
diff --git a/temperature.py b/temperature.py
--- a/temperature.py
+++ b/temperature.py
@@ -1,2 +1,2 @@
-def to_fahrenheit(celsius):
-    return celsius + 32
+def to_fahrenheit(celsius):
+    return celsius * 9 / 5 + 32
```

</details>

<details>
<summary>Evaluator test patch</summary>

```diff
diff --git a/tests/test_temperature.py b/tests/test_temperature.py
--- a/tests/test_temperature.py
+++ b/tests/test_temperature.py
@@ -1,4 +1,10 @@
 from temperature import to_fahrenheit
 
 def test_freezing_point():
     assert to_fahrenheit(0) == 32
+
+def test_boiling_point():
+    assert to_fahrenheit(100) == 212
+
+def test_negative_forty():
+    assert to_fahrenheit(-40) == -40
```

</details>
