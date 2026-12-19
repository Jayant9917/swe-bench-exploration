import { Router } from "express";
import { getEvaluation, getExamples, score, submitEvaluation } from "../controllers/evaluation.controller";

export const evaluationRouter = Router();
evaluationRouter.post("/", submitEvaluation);
evaluationRouter.get("/examples", getExamples);
evaluationRouter.get("/:id", getEvaluation);
evaluationRouter.post("/:id/score", score);

