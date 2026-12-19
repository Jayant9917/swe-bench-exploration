import { randomUUID } from "node:crypto";
import { EvaluationInput, EvaluationRecord } from "../types/evaluation.types";
import { findDatasetRecord } from "./dataset.service";
import { scoreEvaluation } from "./scoring.service";

const evaluations = new Map<string, EvaluationRecord>();

export function createEvaluation(input: EvaluationInput) {
  const record: EvaluationRecord = {
    ...input,
    id: randomUUID(),
    simulated: true,
    created_at: new Date().toISOString(),
  };
  evaluations.set(record.id, record);
  return record;
}

export function findEvaluation(id: string) {
  return evaluations.get(id);
}

export function calculateEvaluation(id: string) {
  const record = findEvaluation(id);
  if (!record) return undefined;
  const task = findDatasetRecord(record.instance_id);
  if (!task) return undefined;
  record.result = scoreEvaluation(task, record);
  return record;
}

