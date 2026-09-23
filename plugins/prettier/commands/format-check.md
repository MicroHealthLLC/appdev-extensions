---
description: Check formatting with Prettier without changing files
argument-hint: "[paths or globs — default: the whole project]"
---
Check formatting with this project's Prettier, without writing anything.

Targets: $ARGUMENTS
If no targets were given, check `.` (Prettier applies `.prettierignore`).

Run Prettier through the project's package manager with `--check --ignore-unknown`. List the files that are not formatted, and ask whether to format them with /format. If the project does not use Prettier, say so and stop.
