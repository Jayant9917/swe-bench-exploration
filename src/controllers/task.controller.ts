import { Request, Response } from "express";
import { findTask } from "../services/task.service";

export function getTask(request: Request<{ id: string }>, response: Response) {
  const task = findTask(request.params.id);
  if (!task) {
    response.status(404).json({ error: "Task not found" });
    return;
  }
  response.json(task);
}

