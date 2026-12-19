import { Request, Response } from "express";
import { BenchmarkVariant } from "../types/benchmark.types";

const benchmarks: BenchmarkVariant[] = [
  { name: "SWE-bench (original)", testTasks: 2294, description: "Original Python issue benchmark", source: "https://huggingface.co/datasets/princeton-nlp/SWE-bench" },
  { name: "SWE-bench Lite", testTasks: 300, description: "Selected tasks for faster evaluation", source: "https://www.swebench.com/lite" },
  { name: "SWE-bench Verified", testTasks: 500, description: "Human-reviewed tasks", source: "https://huggingface.co/datasets/princeton-nlp/SWE-bench_Verified" },
  { name: "SWE-bench Multimodal v2", testTasks: 480, description: "Visual software tasks", source: "https://www.swebench.com/multimodal.html" },
];

export function listBenchmarks(_request: Request, response: Response) {
  response.json(benchmarks);
}

