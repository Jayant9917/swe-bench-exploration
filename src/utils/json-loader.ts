import { readFileSync } from "node:fs";

export function loadJson(path: string): unknown {
  return JSON.parse(readFileSync(path, "utf8"));
}

