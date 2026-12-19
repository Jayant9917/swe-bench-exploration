import { z } from "zod";

export const evaluationSchema = z.object({
  instance_id: z.string().min(1),
  agent_patch: z.string().trim().min(1).max(100000),
  patch_applied: z.boolean(),
  test_results: z.record(z.string(), z.enum(["passed", "failed", "skipped"])),
}).strict();

export type EvaluationInput = z.infer<typeof evaluationSchema>;

export interface TestGroupScore {
  passed: string[];
  unsuccessful: string[];
  fraction: number;
}

export interface EvaluationScore {
  resolved: boolean;
  score: 0 | 1;
  FAIL_TO_PASS: TestGroupScore;
  PASS_TO_PASS: TestGroupScore;
}

export interface EvaluationRecord extends EvaluationInput {
  id: string;
  simulated: true;
  created_at: string;
  result?: EvaluationScore;
}

