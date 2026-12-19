import { Request, Response } from "express";
import { fieldMeanings, findDatasetRecord, listDataset } from "../services/dataset.service";

export function listRecords(_request: Request, response: Response) {
  response.json(listDataset());
}

export function getRecord(request: Request<{ id: string }>, response: Response) {
  const record = findDatasetRecord(request.params.id);
  if (!record) {
    response.status(404).json({ error: "Dataset record not found" });
    return;
  }
  response.json({ record, fieldMeanings });
}

