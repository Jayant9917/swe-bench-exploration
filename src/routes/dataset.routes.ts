import { Router } from "express";
import { getRecord, listRecords } from "../controllers/dataset.controller";

export const datasetRouter = Router();
datasetRouter.get("/", listRecords);
datasetRouter.get("/:id", getRecord);

