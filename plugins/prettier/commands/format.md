---
description: Format files with the project's own Prettier
argument-hint: "[paths or globs — default: files changed in git]"
---
Format code with this project's Prettier.

Targets: $ARGUMENTS
If no targets were given, format the files that are changed or untracked in git (`git status`), not the whole repository.

1. Confirm the project uses Prettier: a `prettier` dependency in `package.json`, or a Prettier config (`.prettierrc*`, `prettier.config.*`, a `"prettier"` key in `package.json`). If it does not, say so and stop — do not install Prettier or add a config unless I ask.
2. Run Prettier through the project's package manager (the lockfile decides: `pnpm exec`, `yarn`, `npx --no-install`, `bunx`), with `--write --ignore-unknown` and the target paths. Respect `.prettierignore`.
3. Report which files changed. If Prettier failed on a file (usually a syntax error), show the error and fix the syntax, not the formatter config.
