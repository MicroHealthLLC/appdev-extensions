# Prettier for AppDev

- **`/format [paths]`** — formats the given paths, or the files changed in git, with the project's Prettier.
- **`/format-check [paths]`** — reports unformatted files without writing.
- **`prettier` skill** — how the agent should use Prettier (project version, only touched files, one config).
- **Format after edit (hook)** — after `write_file`, `search_replace` or `rename_file`, formats the files git reports as changed in the last 20 seconds. AppDev asks you to allow it when the plugin is installed.

The hook needs `node` on `PATH` and does nothing in a project without Prettier installed in `node_modules`. It never installs Prettier.
