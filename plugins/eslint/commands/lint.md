---
description: Run the project's ESLint and report the problems
argument-hint: "[paths or globs — default: files changed in git]"
---
Lint with this project's ESLint, without changing anything.

Targets: $ARGUMENTS
If no targets were given, lint the JavaScript/TypeScript files that are changed or untracked in git. If `package.json` has a `lint` script and no targets were given, prefer that script.

1. Confirm the project uses ESLint (an `eslint` dependency, or `eslint.config.*` / `.eslintrc*`). If it does not, say so and stop — do not install ESLint unless I ask.
2. Run ESLint through the project's package manager (`pnpm exec eslint`, `yarn eslint`, `npx --no-install eslint`). Add `--concurrency auto` when the installed ESLint is 9.34 or newer.
3. Summarise by file: the rule, the line and what it means. Separate errors from warnings. Do not edit files.
