# Introduction to SWE-bench

SWE-bench evaluates whether a software engineering system can fix issues drawn from actual repositories. Each instance describes a problem and a particular repository snapshot. A candidate system proposes changes, and the evaluator checks the resulting software behavior using tests.

The original test collection includes 2,294 instances from 12 Python projects. The challenge combines code navigation, diagnosis, editing, and validation. A system can propose an approach that differs from the historical pull request and still satisfy the test criteria.

Think of an instance as a single assignment, a prediction as the submitted solution, and the harness as the infrastructure responsible for checking it.

In this project, an Express API models these roles with local data and supplied test statuses. Read [the evaluation workflow](05-how-evaluation-works.md) next to understand the difference between an assignment and its grading.

Source: [Original dataset card](https://huggingface.co/datasets/princeton-nlp/SWE-bench), [original paper](https://arxiv.org/abs/2310.06770).

