---
description: Fix ESLint problems — autofix first, then the rest by hand
argument-hint: "[paths or globs — default: files changed in git]"
---
Fix the ESLint problems in: $ARGUMENTS
If no targets were given, use the JavaScript/TypeScript files that are changed or untracked in git.

1. Run the project's ESLint with `--fix` on the targets.
2. Run it again without `--fix` and fix each remaining problem in the code itself.
3. Never make a problem go away by disabling the rule, adding `eslint-disable` without a same-line `-- reason`, loosening the config, or adding the file to an ignore list. If a problem cannot be fixed correctly, leave it and explain why.
4. Finish with ESLint's final output for the targets, and list what you changed that was not an autofix.
