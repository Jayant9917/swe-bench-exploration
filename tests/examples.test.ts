import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { listEvaluationExamples } from "../src/services/example.service";
import { findDatasetRecord } from "../src/services/dataset.service";
import { EvaluationScore } from "../src/types/evaluation.types";
import { isCandidateDiff } from "../src/services/patch.service";

interface ExpectedExample {
  id: string;
  expected: EvaluationScore;
}

const expected: ExpectedExample[] = JSON.parse(readFileSync("examples/scenarios/index.json", "utf8"));
const examples = listEvaluationExamples();

describe("candidate patch examples", () => {
  it("includes a result for every indexed scenario", () => {
    expect(examples.map(example => example.id)).toEqual(expected.map(example => example.id));
  });

  it("keeps the GitHub-readable result snapshot synchronized with the scorer", () => {
    const published = JSON.parse(readFileSync("examples/scenarios/results.json", "utf8"));
    expect(published).toEqual(examples);
  });

  it.each(expected)("calculates the expected outcome for $id", scenario => {
    const example = examples.find(item => item.id === scenario.id)!;
    expect(example.simulated).toBe(true);
    expect(example.result).toEqual(scenario.expected);
    expect(isCandidateDiff(example.input.agent_patch)).toBe(true);
    const diff = readFileSync("examples/scenarios/" + scenario.id + ".diff", "utf8");
    expect(example.input.agent_patch).toEqual(diff.replace(/\r\n/g, "\n").trim());
    const task = findDatasetRecord(example.input.instance_id)!;
    expect(example.input.agent_patch).not.toEqual(task.patch.trim());
    const required = [...task.FAIL_TO_PASS, ...task.PASS_TO_PASS];
    expect(Object.keys(example.input.test_results).every(test => required.includes(test))).toBe(true);
  });
});
