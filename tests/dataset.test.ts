import { describe, expect, it } from "vitest";
import { findDatasetRecord, listDataset } from "../src/services/dataset.service";
import { findTask } from "../src/services/task.service";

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
});

