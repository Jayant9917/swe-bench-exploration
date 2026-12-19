# Project guidance

This is an educational SWE-bench exploration with a Node.js, Express and TypeScript simulator.

- Work in small, understandable stages and explain each module's relationship to the benchmark.
- Use Zod for untrusted inputs and Vitest for tests.
- Keep agent input free of reference patches and evaluator-only test information.
- Use representative local fixtures. Never execute user-supplied patches or arbitrary commands.
- Label simulated outcomes explicitly and cite official sources for benchmark facts.
- Run npm test and npm run build before committing implementation changes.

