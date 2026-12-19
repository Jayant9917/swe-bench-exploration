import { resolve } from "node:path";
import { datasetSchema } from "../types/dataset.types";
import { loadJson } from "../utils/json-loader";

const records = [
  "sample-task.json",
  "sample__issue-102.json",
  "sample__issue-103.json",
  "sample__issue-104.json",
  "sample__issue-105.json",
].map(file => datasetSchema.parse(loadJson(resolve(process.cwd(), "dataset", file))));

// Start the application from the repository root.
export function listDataset() {
  return records;
}

export function findDatasetRecord(id: string) {
  return records.find(record => record.instance_id === id);
}

export const fieldMeanings = {
  instance_id: "Unique task identifier",
  repo: "Repository owner and name",
  base_commit: "Starting revision",
  problem_statement: "Issue description",
  patch: "Historical reference solution",
  test_patch: "Evaluator test changes",
  FAIL_TO_PASS: "Tests that should pass after the fix",
  PASS_TO_PASS: "Baseline tests that should continue passing",
};

