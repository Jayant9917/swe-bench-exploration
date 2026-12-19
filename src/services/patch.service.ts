// Candidate diffs are stored as text only; patch application is simulated.
export function isCandidateDiff(patch: string) {
  return patch.startsWith("diff --git ") && patch.includes("\n@@ ");
}

