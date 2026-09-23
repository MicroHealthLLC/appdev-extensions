---
description: Run a Postman collection with Newman and report the results
argument-hint: "[collection.json] [environment.json]"
---
Run a Postman collection and report the results.

Arguments: $ARGUMENTS
If no collection was named, look for `*.postman_collection.json` in the project (skip `node_modules`); if there are several, list them and ask which. Use an environment file (`*.postman_environment.json`) only when I named one or exactly one exists.

1. Use `newman` from the project if it is a dependency; otherwise run it once with the package manager's one-off runner (`pnpm dlx newman`, `npx --yes newman`). Do not add it to `package.json` unless I ask.
2. Run `newman run <collection> [-e <environment>] --reporters cli`.
3. Report: requests sent, assertions passed and failed, and for each failure the request, the assertion and the actual response. Point to the code that most likely produced a failing response when it is in this repository.
