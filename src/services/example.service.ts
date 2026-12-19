import { resolve } from "node:path";
import { z } from "zod";
import { evaluationSchema } from "../types/evaluation.types";
import { loadJson } from "../utils/json-loader";
import { findDatasetRecord } from "./dataset.service";
import { scoreEvaluation } from "./scoring.service";

const directory = resolve(process.cwd(), "examples/scenarios");
const indexSchema = z.array(z.object({
  id: z.string(),
  description: z.string(),
  request: z.string().regex(/^[a-z0-9-]+\.json$/),
}));

export function listEvaluationExamples() {
  const entries = indexSchema.parse(loadJson(resolve(directory, "index.json")));
  return entries.map(entry => {
    const input = evaluationSchema.parse(loadJson(resolve(directory, entry.request)));
    const task = findDatasetRecord(input.instance_id);
    if (!task) throw new Error("Example references an unknown task: " + input.instance_id);
    return {
      id: entry.id,
      description: entry.description,
      simulated: true,
      input,
      result: scoreEvaluation(task, input),
    };
  });
}
