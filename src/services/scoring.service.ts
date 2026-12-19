import { DatasetRecord } from "../types/dataset.types";
import { EvaluationInput, EvaluationScore, TestGroupScore } from "../types/evaluation.types";

function scoreGroup(tests: string[], results: EvaluationInput["test_results"]): TestGroupScore {
  const passed = tests.filter(test => results[test] === "passed");
  const unsuccessful = tests.filter(test => results[test] !== "passed");
  return { passed, unsuccessful, fraction: tests.length ? passed.length / tests.length : 1 };
}

export function scoreEvaluation(task: DatasetRecord, evaluation: EvaluationInput): EvaluationScore {
  const FAIL_TO_PASS = scoreGroup(task.FAIL_TO_PASS, evaluation.test_results);
  const PASS_TO_PASS = scoreGroup(task.PASS_TO_PASS, evaluation.test_results);
  const resolved = evaluation.patch_applied && FAIL_TO_PASS.fraction === 1 && PASS_TO_PASS.fraction === 1;
  return { resolved, score: resolved ? 1 : 0, FAIL_TO_PASS, PASS_TO_PASS };
}

