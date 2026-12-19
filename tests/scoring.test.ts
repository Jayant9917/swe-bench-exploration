import { describe, expect, it } from "vitest";
import { findDatasetRecord } from "../src/services/dataset.service";
import { scoreEvaluation } from "../src/services/scoring.service";
import { EvaluationInput } from "../src/types/evaluation.types";

const task = findDatasetRecord("sample__issue-101")!;
const input: EvaluationInput = {
  instance_id: task.instance_id,
  agent_patch: "candidate diff",
  patch_applied: true,
  test_results: {
    [task.FAIL_TO_PASS[0]]: "passed",
    [task.PASS_TO_PASS[0]]: "passed",
  },
};

describe("simulated scoring", () => {
  it("resolves when every required test passes", () => {
    expect(scoreEvaluation(task, input)).toMatchObject({ resolved: true, score: 1 });
  });
  it("does not resolve if a regression occurs", () => {
    expect(scoreEvaluation(task, {
      ...input, test_results: { ...input.test_results, [task.PASS_TO_PASS[0]]: "failed" },
    }).score).toBe(0);
  });
  it("requires reported passing statuses", () => {
    expect(scoreEvaluation(task, { ...input, test_results: {} }).resolved).toBe(false);
  });
  it("does not resolve when patch application fails", () => {
    expect(scoreEvaluation(task, { ...input, patch_applied: false }).resolved).toBe(false);
  });
  it("treats a skipped repair test as unsuccessful", () => {
    const result = scoreEvaluation(task, {
      ...input, test_results: { ...input.test_results, [task.FAIL_TO_PASS[0]]: "skipped" },
    });
    expect(result.FAIL_TO_PASS).toEqual({ passed: [], unsuccessful: task.FAIL_TO_PASS, fraction: 0 });
    expect(result.resolved).toBe(false);
  });
  it("handles a task with no preservation tests", () => {
    const result = scoreEvaluation({ ...task, PASS_TO_PASS: [] }, input);
    expect(result.PASS_TO_PASS).toEqual({ passed: [], unsuccessful: [], fraction: 1 });
    expect(result.resolved).toBe(true);
  });
});

