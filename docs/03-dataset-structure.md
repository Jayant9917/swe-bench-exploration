# Dataset structure

A dataset consists of task records, commonly grouped into splits such as training, development and test. Evaluate against a named release and split so that results can be reproduced. Development tasks can support experimentation before measuring performance on the test set.

Each record joins an issue with repository identity, the starting revision, reference changes, evaluation test changes and expected test behavior. Consult [the field guide](04-understanding-dataset-fields.md) for the individual fields.

Representation varies between releases. Some dataset exports serialize test lists as JSON strings, while others use native arrays. Newer harness tooling also supports task repositories with metadata and tests stored in separate files.

This application reads five invented [sample records](../dataset/README.md) containing 16 required test identifiers across both test groups. Zod validates each record before the API uses it. The local schema intentionally expects native arrays.

Sources: [Dataset guide](https://github.com/SWE-bench/SWE-bench/blob/main/docs/guides/datasets.md), [harness changelog](https://github.com/SWE-bench/SWE-bench/blob/main/CHANGELOG.md).

