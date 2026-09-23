# ESLint for AppDev

- **`/lint [paths]`** — runs the project's ESLint and summarises the problems, without editing.
- **`/lint-fix [paths]`** — `--fix` first, then fixes what remains by hand; never by disabling rules.
- **`eslint` skill** — flat config, rule interpretation and CI failures.

There is no after-edit hook: AppDev's agent already lints the files it changed as part of its own verification, so a hook would run the same check twice on every edit.
