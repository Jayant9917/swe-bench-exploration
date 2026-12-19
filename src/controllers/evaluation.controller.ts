import { Request, Response } from "express";
import { evaluationSchema } from "../types/evaluation.types";
import { findDatasetRecord } from "../services/dataset.service";
import { calculateEvaluation, createEvaluation, findEvaluation } from "../services/evaluator.service";
import { isCandidateDiff } from "../services/patch.service";
import { listEvaluationExamples } from "../services/example.service";

export function getExamples(_request: Request, response: Response) {
  response.json(listEvaluationExamples());
}

export function submitEvaluation(request: Request, response: Response) {
  const parsed = evaluationSchema.safeParse(request.body);
  if (!parsed.success) {
    response.status(400).json({ error: "Invalid evaluation input", details: parsed.error.flatten() });
    return;
  }
  const input = parsed.data;
  const task = findDatasetRecord(input.instance_id);
  if (!task) {
    response.status(404).json({ error: "Task not found" });
    return;
  }
  if (!isCandidateDiff(input.agent_patch)) {
    response.status(400).json({ error: "Provide a unified Git diff as agent_patch" });
    return;
  }
  const required = new Set([...task.FAIL_TO_PASS, ...task.PASS_TO_PASS]);
  const unknown = Object.keys(input.test_results).filter(test => !required.has(test));
  if (unknown.length) {
    response.status(400).json({ error: "Unknown test names", unknown });
    return;
  }
  const evaluation = createEvaluation(input);
  response.status(201).json(evaluation);
}

export function getEvaluation(request: Request<{ id: string }>, response: Response) {
  const evaluation = findEvaluation(request.params.id);
  if (!evaluation) {
    response.status(404).json({ error: "Evaluation not found" });
    return;
  }
  response.json(evaluation);
}

export function score(request: Request<{ id: string }>, response: Response) {
  const evaluation = calculateEvaluation(request.params.id);
  if (!evaluation) {
    response.status(404).json({ error: "Evaluation not found" });
    return;
  }
  response.json(evaluation);
}

