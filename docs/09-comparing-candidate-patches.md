# Compare candidate patches

Use the shopping-cart example to investigate why two candidate patches for the same issue can get different scores.

1. Open [task 102](http://localhost:3000/api/tasks/sample__issue-102) and read its problem statement.
2. Inspect the [dataset record](http://localhost:3000/api/dataset/sample__issue-102) and identify two repair tests and one preservation test.
3. Compare the [partial candidate](../examples/scenarios/102-partial.diff) and the [resolved candidate](../examples/scenarios/102-resolved.diff). The first rejects negative quantities while the second also rejects zero.
4. Compare the [calculated example outcomes](http://localhost:3000/api/evaluations/examples).

| Candidate | Zero quantity | Negative quantity | Positive quantity | Repair fraction | Preservation fraction | Task score |
|---|---|---|---|---:|---:|---:|
| Partial | Failed | Passed | Passed | 0.5 | 1 | 0 |
| Resolved | Passed | Passed | Passed | 1 | 1 | 1 |

The partial fix earns diagnostic credit for one repair test but does not resolve the task. The resolved patch satisfies both groups.

## Submit the two candidates yourself

Run the server using `npm.cmd run dev` in one PowerShell terminal. In another terminal, from the project directory, run:

```powershell
foreach ($scenario in @("102-partial", "102-resolved")) {
    $evaluation = Invoke-RestMethod -Method Post -Uri http://localhost:3000/api/evaluations -ContentType application/json -InFile "examples/scenarios/$scenario.json"
    $scored = Invoke-RestMethod -Method Post -Uri "http://localhost:3000/api/evaluations/$($evaluation.id)/score"
    $scored.result | ConvertTo-Json -Depth 5
}
```

Try the other request JSON files in [the scenario collection](../examples/scenarios/README.md) to inspect the effect of a regression, a skipped or missing test, or failed patch application. These examples use supplied, hypothetical test statuses.
