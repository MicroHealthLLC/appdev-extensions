---
name: eslint
description: Use when fixing lint errors, interpreting an ESLint rule, writing or migrating ESLint configuration (flat config, typescript-eslint, plugins), or when a lint step fails in CI.
---
# Working with ESLint

- **Use the project's ESLint.** Run it through the package manager the lockfile names. Rules, plugins and even output differ between versions.
- **Flat config is the current format.** ESLint 9 reads `eslint.config.{js,mjs,cjs,ts}`; `.eslintrc*` is legacy and ignored unless `ESLINT_USE_FLAT_CONFIG=false`. When migrating, keep the same rules and severities — a migration that quietly drops rules is a loosening, not a migration.
- **Fix the code, not the rule.** A rule violation is a finding. Disabling a rule, adding an `eslint-disable` comment, or ignoring a file is only right when the finding is a false positive, and then the comment carries a reason: `// eslint-disable-next-line no-console -- CLI output`.
- **Read the rule before fixing it.** `react-hooks/exhaustive-deps`, `@typescript-eslint/no-floating-promises` and similar rules point at real bugs; satisfying them mechanically (adding every dependency, `void`-ing every promise) can introduce new ones.
- **Formatting is not ESLint's job** when the project uses Prettier: formatting rules belong in `eslint-config-prettier`, not fixed by hand.
- **Type-aware rules** (`parserOptions.project` / `projectService`) need the files to be in a tsconfig; "file not included in project" is a config problem, not a code problem.
- **CI lint failures:** run the same command CI runs (usually the `lint` script) so the config and file set match.
