# Software-engineering-bench

Personal learning and revision notes on SWE-bench and how AI coding agents are evaluated.

## Benchmark websites to explore

- [SWE-bench](https://www.swebench.com/) — evaluates AI agents on real software issues.
- [Terminal-Bench](https://www.tbench.ai/) — evaluates agent performance on terminal-based tasks and provides benchmark results.
- [SWE-Bench Pro](https://labs.scale.com/leaderboard/swe_bench_pro?tab=public) — measures coding agents on complex, longer software engineering tasks.
- [SWE-Lancer](https://openai.com/index/swe-lancer/) — evaluates freelance software engineering and technical decision-making tasks.
- [SWE Atlas](https://scale.com/blog/swe-atlas-complete) — tests repository understanding, test creation and refactoring.
- [LiveCodeBench](https://livecodebench.github.io/) — measures coding skills using regularly collected programming contest problems.
- [Aider Polyglot](https://aider.chat/docs/leaderboards/) — compares code-writing and editing capabilities across programming languages.

## Revision notes

1. [Introduction to SWE-bench](docs/01-introduction-to-swe-bench.md)
2. [SWE-bench variants](docs/02-types-of-swe-bench.md)
3. [Dataset structure](docs/03-dataset-structure.md)
4. [Dataset fields](docs/04-understanding-dataset-fields.md)
5. [Evaluation workflow](docs/05-how-evaluation-works.md)
6. [FAIL_TO_PASS and PASS_TO_PASS](docs/06-test-validation.md)
7. [Scoring and metrics](docs/07-scoring-and-metrics.md)
8. [Limitations](docs/08-limitations-and-challenges.md)

## Project idea

[AI Benchmark Evaluation Orchestrator](project-idea/README.md) — a technical architecture learning project for running thousands of AI coding-agent evaluations using job queues, worker pools, isolated sandboxes, automated grading and a results dashboard. Includes a 6,000-execution scaling example and five architecture diagrams.

## Sample data

The [five sample records](dataset/README.md) contain fictional repository details, issue descriptions, reference patches, test patches and expected test groups.

Follow a single example directly on GitHub.

1. [Dataset record](dataset/sample-task.json)
2. [Agent patch](examples/agent-patch.diff)
3. [Evaluation request](examples/evaluation-request.json)
4. [Evaluation result](examples/evaluation-result.json)

## Optional practice API

The Node.js, Express and TypeScript app demonstrates the evaluation workflow using supplied test statuses.

```powershell
npm.cmd ci
npm.cmd run dev
```

- [API directory](http://localhost:3000/)
- [Benchmark types](http://localhost:3000/api/benchmarks)
- [Sample dataset](http://localhost:3000/api/dataset)
- [Sample record](http://localhost:3000/api/dataset/sample__issue-101)
- [Agent task](http://localhost:3000/api/tasks/sample__issue-101)

Use `npm.cmd test` to run the automated tests and `npm.cmd run build` to compile the app.

The application simulates evaluation outcomes using local example data.
