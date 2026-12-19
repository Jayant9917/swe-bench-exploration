import { z } from "zod";

export const datasetSchema = z.object({
  instance_id: z.string().min(1),
  repo: z.string().min(1),
  base_commit: z.string().min(1),
  problem_statement: z.string().min(1),
  patch: z.string().min(1),
  test_patch: z.string(),
  FAIL_TO_PASS: z.array(z.string().min(1)).min(1),
  PASS_TO_PASS: z.array(z.string().min(1)),
}).refine(record => {
  const tests = [...record.FAIL_TO_PASS, ...record.PASS_TO_PASS];
  return new Set(tests).size === tests.length;
}, "Required test names must be unique");

export type DatasetRecord = z.infer<typeof datasetSchema>;

