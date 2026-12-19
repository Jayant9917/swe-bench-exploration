# Limitations and challenges

- Test coverage is finite. A patch can pass the selected assertions and still contain a defect.
- Historical dependencies, operating systems and browsers can drift, making evaluations difficult to reproduce.
- Ambiguous issues and incomplete requirements can constrain the validity of tests as a measure of correctness.
- Public issue and solution data may have appeared in model training data.
- Different time budgets, tools, models, retries and environments can affect comparisons.
- Benchmark performance measures a particular sample of work. Broader software engineering also involves design, collaboration, maintainability and operational constraints.

Our local simulator makes the scoring logic visible using explicit status inputs. Since it uses invented tasks and no actual execution, its scores cannot support conclusions about agent capability.

Sources: [Original SWE-bench paper](https://arxiv.org/abs/2310.06770), [Multimodal reproducibility updates](https://www.swebench.com/multimodal.html).

