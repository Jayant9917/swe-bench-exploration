import { describe, expect, it } from "vitest";
import { findDatasetRecord, listDataset } from "../src/services/dataset.service";
import { findTask } from "../src/services/task.service";
import { datasetSchema } from "../src/types/dataset.types";

describe("dataset", () => {
  it("loads the example task", () => {
    expect(listDataset()).toHaveLength(5);
    expect(findDatasetRecord("sample__issue-101")?.patch).toBeTruthy();
  });
  it("selects only agent-facing fields", () => {
    expect(Object.keys(findTask("sample__issue-101")!).sort()).toEqual(
      ["base_commit", "instance_id", "problem_statement", "repo"],
    );
  });
  it("returns undefined for unknown tasks", () => {
    expect(findTask("unknown")).toBeUndefined();
  });
  it("has unique instance IDs", () => {
    const ids = listDataset().map(record => record.instance_id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it.each(listDataset())("keeps evaluator-only fields out of $instance_id", record => {
    expect(findTask(record.instance_id)).toEqual({
      instance_id: record.instance_id,
      repo: record.repo,
      base_commit: record.base_commit,
      problem_statement: record.problem_statement,
    });
  });
  it("rejects duplicate required tests across groups", () => {
    const task = listDataset()[0];
    expect(datasetSchema.safeParse({ ...task, PASS_TO_PASS: task.FAIL_TO_PASS }).success).toBe(false);
  });
  it("rejects an empty repair test group", () => {
    const task = listDataset()[0];
    expect(datasetSchema.safeParse({ ...task, FAIL_TO_PASS: [] }).success).toBe(false);
  });
});

