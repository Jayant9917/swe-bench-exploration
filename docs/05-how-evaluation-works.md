# How evaluation works

1. Choose a task from the intended dataset and split.
2. Prepare the repository at its specified base revision and install its dependencies.
3. Provide the issue and repository context to the coding agent.
4. Capture the agent's proposed changes as a candidate diff.
5. Attempt to apply that diff to an evaluation environment.
6. Install the evaluation test changes and run the selected tests.
7. Interpret test output for the expected repair cases.
8. Check the specified regression cases.
9. Record whether the instance was resolved and whether infrastructure failed.

The official harness prepares reproducible environments and collects logs for grading. Behavioral tests determine whether the implementation meets the expected conditions, so candidate diffs need not match the historical solution text.

Here, GET /api/tasks/:id models step 3. POST /api/evaluations represents the submission and supplies hypothetical patch application and test statuses. POST /api/evaluations/:id/score calculates the educational outcome. The app does not check out repositories or perform steps 5 and 6.

Source: [Official harness](https://github.com/SWE-bench/SWE-bench/tree/main/swebench/harness).

