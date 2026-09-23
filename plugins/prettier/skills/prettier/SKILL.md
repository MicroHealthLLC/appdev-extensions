---
name: prettier
description: Use when formatting code, fixing formatting-only CI failures, or setting up or changing Prettier configuration in a JavaScript/TypeScript project.
---
# Working with Prettier

- **Use the project's Prettier, never a global one.** Run it through the package manager the lockfile names (`pnpm exec prettier`, `yarn prettier`, `npx --no-install prettier`). A different Prettier version formats differently and produces a noisy diff.
- **Format only what you changed.** Pass the paths you edited; never run `prettier --write .` unless asked, because it rewrites files nobody touched and buries the real change in the diff.
- **Configuration lives in one place.** Look for `.prettierrc*`, `prettier.config.*` or the `"prettier"` key in `package.json` before adding anything; never create a second config. `.editorconfig` is read too.
- **`.prettierignore` is authoritative.** Generated files, lockfiles and build output belong there, not in a `--ignore-path` on one command.
- **A Prettier error is almost always a syntax error** in the file. Fix the code; do not add the file to `.prettierignore` to make the error go away.
- **ESLint and Prettier together:** formatting rules belong to Prettier. If ESLint reports formatting (indent, quotes, semicolons), the fix is `eslint-config-prettier` in the ESLint config, not hand-editing to satisfy both.
- **CI formatting failures:** run `prettier --check` on the files CI named, format them, and commit only those files.
