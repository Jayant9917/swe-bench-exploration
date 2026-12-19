import { findDatasetRecord } from "./dataset.service";

export function findTask(id: string) {
  const record = findDatasetRecord(id);
  if (!record) return undefined;
  const { instance_id, repo, base_commit, problem_statement } = record;
  return { instance_id, repo, base_commit, problem_statement };
}

