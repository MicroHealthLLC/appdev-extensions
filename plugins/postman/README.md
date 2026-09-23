# Postman for AppDev

- **`/request <METHOD> <url> [body]`** — sends one request with `curl` and shows the response.
- **`/run-collection [collection] [environment]`** — runs a collection with Newman and explains failures.
- **`/generate-collection [path]`** — builds a v2.1 collection and environment from the repository's routes or OpenAPI document.
- **`postman` skill** — collection format, variables, tests and Newman.

No MCP server is bundled: Postman's needs your own API key, so add it in Settings → Integrations → MCP, where the key is stored in the OS keychain.
