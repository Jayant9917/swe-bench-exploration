import express from "express";
import { benchmarkRouter } from "./routes/benchmark.routes";
import { datasetRouter } from "./routes/dataset.routes";
import { taskRouter } from "./routes/task.routes";
import { evaluationRouter } from "./routes/evaluation.routes";

export const app = express();
app.use(express.json({ limit: "256kb" }));
app.get("/", (_request, response) => {
  response.json({
    name: "Software-engineering-bench",
    description: "Educational SWE-bench evaluation simulator",
    endpoints: {
      benchmarks: "/api/benchmarks",
      dataset: "/api/dataset",
      sampleRecord: "/api/dataset/sample__issue-101",
      sampleTask: "/api/tasks/sample__issue-101",
      exampleEvaluations: "/api/evaluations/examples",
      submitEvaluation: "POST /api/evaluations",
      getEvaluation: "GET /api/evaluations/:id",
      scoreEvaluation: "POST /api/evaluations/:id/score",
    },
  });
});
app.use("/api/benchmarks", benchmarkRouter);
app.use("/api/dataset", datasetRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/evaluations", evaluationRouter);
app.use((_request, response) => {
  response.status(404).json({ error: "Endpoint not found" });
});

