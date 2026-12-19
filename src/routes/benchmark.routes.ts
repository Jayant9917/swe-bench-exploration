import { Router } from "express";
import { listBenchmarks } from "../controllers/benchmark.controller";

export const benchmarkRouter = Router();
benchmarkRouter.get("/", listBenchmarks);

