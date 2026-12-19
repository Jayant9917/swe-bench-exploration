import { afterAll, beforeAll, expect, it } from "vitest";
import { Server } from "node:http";
import { AddressInfo } from "node:net";
import { app } from "../src/app";
import { readFileSync } from "node:fs";
import { listEvaluationExamples } from "../src/services/example.service";

let server: Server;
let base: string;

beforeAll(async () => {
  server = await new Promise<Server>(resolve => {
    const listener = app.listen(0, "127.0.0.1", () => resolve(listener));
  });
  base = "http://127.0.0.1:" + (server.address() as AddressInfo).port;
});

afterAll(async () => {
  if (server) await new Promise<void>((resolve, reject) => {
    server.close(error => error ? reject(error) : resolve());
  });
});

it("demonstrates the complete API evaluation workflow", async () => {
  const home = await fetch(base + "/");
  expect(home.status).toBe(200);
  expect(await home.json()).toHaveProperty("endpoints.dataset", "/api/dataset");
  const benchmarks = await fetch(base + "/api/benchmarks");
  expect(await benchmarks.json()).toHaveLength(4);
  const dataset = await fetch(base + "/api/dataset");
  expect(await dataset.json()).toHaveLength(5);
  const record = await fetch(base + "/api/dataset/sample__issue-101");
  expect(await record.json()).toHaveProperty("fieldMeanings.patch");
  const task = await fetch(base + "/api/tasks/sample__issue-101");
  expect(await task.json()).not.toHaveProperty("patch");

  const submission = await fetch(base + "/api/evaluations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: readFileSync("examples/evaluation-request.json", "utf8"),
  });
  expect(submission.status).toBe(201);
  const created = await submission.json();
  expect(created.simulated).toBe(true);
  const saved = await fetch(base + "/api/evaluations/" + created.id);
  expect(await saved.json()).toEqual(created);
  const scored = await fetch(base + "/api/evaluations/" + created.id + "/score", { method: "POST" });
  expect(await scored.json()).toMatchObject({ simulated: true, result: { resolved: true, score: 1 } });
});

it("lists the sample scenarios with calculated scores", async () => {
  const response = await fetch(base + "/api/evaluations/examples");
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual(listEvaluationExamples());
});

it.each(listEvaluationExamples())("submits and scores $id through the HTTP API", async example => {
  const submission = await fetch(base + "/api/evaluations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(example.input),
  });
  expect(submission.status).toBe(201);
  const evaluation = await submission.json();
  const score = await fetch(base + "/api/evaluations/" + evaluation.id + "/score", { method: "POST" });
  expect(score.status).toBe(200);
  expect((await score.json()).result).toEqual(example.result);
  const repeated = await fetch(base + "/api/evaluations/" + evaluation.id + "/score", { method: "POST" });
  expect(await repeated.json()).toEqual({ ...evaluation, result: example.result });
});

it.each([
  ["/api/dataset/unknown", 404],
  ["/api/tasks/unknown", 404],
  ["/api/evaluations/unknown", 404],
])("returns an appropriate status for %s", async (path, status) => {
  const response = await fetch(base + path);
  expect(response.status).toBe(status);
});

const valid = listEvaluationExamples()[0].input;
it.each([
  { name: "unknown task", input: { ...valid, instance_id: "unknown" }, status: 404 },
  { name: "unknown test", input: { ...valid, test_results: { unknown: "passed" } }, status: 400 },
  { name: "invalid test status", input: { ...valid, test_results: { unknown: "maybe" } }, status: 400 },
  { name: "invalid patch", input: { ...valid, agent_patch: "not a diff" }, status: 400 },
  { name: "invalid application flag", input: { ...valid, patch_applied: "yes" }, status: 400 },
  { name: "extra reference patch", input: { ...valid, patch: "reference" }, status: 400 },
])("rejects $name", async ({ input, status }) => {
  const response = await fetch(base + "/api/evaluations", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  expect(response.status).toBe(status);
});
