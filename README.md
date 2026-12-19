# Software-engineering-bench

A learning project for understanding SWE-bench and how coding agents are evaluated.

## Learn directly on GitHub

You can follow the complete learning workflow here without installing dependencies or starting the application.

| Step | What to explore | GitHub resource |
|---|---|---|
| 1 | Understand benchmark variants and how task records work | [Benchmark variants](docs/02-types-of-swe-bench.md), [field guide](docs/04-understanding-dataset-fields.md) |
| 2 | Inspect every sample issue, reference patch and test patch | [Dataset catalog — all five tasks](dataset/catalog.md) |
| 3 | Compare candidate solutions | [Eight candidate patches and submissions](examples/scenarios/README.md) |
| 4 | Examine pass/fail evidence and calculated scores | [Evaluation report](examples/scenarios/results.md), [calculated JSON results](examples/scenarios/results.json) |
| 5 | Follow a complete worked example | [Partial vs. resolved patch](docs/09-comparing-candidate-patches.md) |
| 6 | Understand and inspect the implementation | [Scoring service](src/services/scoring.service.ts), [dataset tests](tests/dataset.test.ts), [scenario tests](tests/examples.test.ts), [HTTP tests](tests/api.test.ts) |

The sample data and results are fictional educational examples. All repository-relative links above work directly on GitHub.

## Learning path

1. [Introduction](docs/01-introduction-to-swe-bench.md)
2. [Benchmark variants](docs/02-types-of-swe-bench.md)
3. [Dataset structure](docs/03-dataset-structure.md)
4. [Dataset fields](docs/04-understanding-dataset-fields.md)
5. [Evaluation workflow](docs/05-how-evaluation-works.md)
6. [Test validation](docs/06-test-validation.md)
7. [Scoring](docs/07-scoring-and-metrics.md)
8. [Limitations](docs/08-limitations-and-challenges.md)
9. [Compare candidate patches](docs/09-comparing-candidate-patches.md)

## Optional — run the API locally

Requires Node.js 20+.

```sh
npm ci
npm run dev
```

The server defaults to http://localhost:3000. Run `npm test` and `npm run build` to verify the project.

On Windows PowerShell, use `npm.cmd run dev` if `npm run dev` returns without starting the server.

## Explore the API

Once the local server is running, open any of these links in your browser.

- [API directory](http://localhost:3000/)
- [Benchmark types](http://localhost:3000/api/benchmarks)
- [Sample dataset](http://localhost:3000/api/dataset)
- [Sample record and field explanations](http://localhost:3000/api/dataset/sample__issue-101)
- [Agent task](http://localhost:3000/api/tasks/sample__issue-101)
- [Eight sample evaluations and their scores](http://localhost:3000/api/evaluations/examples)

### Browse all sample tasks

| Task | Inspect dataset record | Agent-facing issue |
|---|---|---|
| User validation | [101](http://localhost:3000/api/dataset/sample__issue-101) | [Task 101](http://localhost:3000/api/tasks/sample__issue-101) |
| Shopping cart | [102](http://localhost:3000/api/dataset/sample__issue-102) | [Task 102](http://localhost:3000/api/tasks/sample__issue-102) |
| Pagination | [103](http://localhost:3000/api/dataset/sample__issue-103) | [Task 103](http://localhost:3000/api/tasks/sample__issue-103) |
| Display names | [104](http://localhost:3000/api/dataset/sample__issue-104) | [Task 104](http://localhost:3000/api/tasks/sample__issue-104) |
| Temperature | [105](http://localhost:3000/api/dataset/sample__issue-105) | [Task 105](http://localhost:3000/api/tasks/sample__issue-105) |

Explore the [candidate patch collection](examples/scenarios/README.md) to compare successful, partial, regressing, skipped, missing-test, and failed-application cases.

Follow the [worked patch comparison](docs/09-comparing-candidate-patches.md) to understand how different submissions for the same task produce different scores.

## API

| Method | Path | Purpose |
|---|---|---|
| GET | /api/benchmarks | List benchmark variants |
| GET | /api/dataset | List sample records for learning |
| GET | /api/dataset/:id | Inspect a dataset record and its fields |
| GET | /api/tasks/:id | Retrieve the agent-facing task |
| POST | /api/evaluations | Submit a simulated evaluation |
| GET | /api/evaluations/examples | Browse sample candidate patches and calculated results |
| GET | /api/evaluations/:id | Retrieve the evaluation |
| POST | /api/evaluations/:id/score | Calculate the simulated score |

See [the sample dataset](dataset/README.md), [example submission](examples/evaluation-request.json) and [evaluation example](examples/evaluation-result.json).

### Try an evaluation (PowerShell)

```powershell
Invoke-RestMethod http://localhost:3000/api/tasks/sample__issue-101
$evaluation = Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/evaluations -ContentType application/json -InFile examples/evaluation-request.json
Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/evaluations/$($evaluation.id)/score"
```

The dataset routes are for evaluator-side study and include reference answers. The simulated agent uses the task route only, which provides the issue and starting repository. Submissions contain a candidate diff and supplied test outcomes. No code or patch is executed. Evaluation records are held in memory and reset when the server restarts. All reported results are educational simulations.

