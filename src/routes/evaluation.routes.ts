import { Router } from "express";
import { getEvaluation, score, submitEvaluation } from "../controllers/evaluation.controller";

export const evaluationRouter = Router();
evaluationRouter.post("/", submitEvaluation);
evaluationRouter.get("/:id", getEvaluation);
evaluationRouter.post("/:id/score", score);

