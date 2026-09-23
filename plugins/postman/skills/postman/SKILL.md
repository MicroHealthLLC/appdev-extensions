---
name: postman
description: Use when working with Postman collections or environments, Newman runs, API request testing, or when asked to exercise or document an HTTP API.
---
# Postman collections and API testing

- **Collection format v2.1** (`"schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"`): `info`, then `item` (requests, or folders with their own `item`), plus optional `auth`, `variable` and `event` (pre-request and test scripts).
- **Variables, not literals.** URLs use `{{baseUrl}}`; credentials use `{{token}}`-style variables resolved from an environment file. A collection is shared and committed; an environment with real values is not — it belongs in `.gitignore`.
- **Tests are JavaScript in `event` → `test`**, using `pm.test('name', () => pm.expect(pm.response.code).to.eql(200))` and `pm.response.json()`. Keep one behaviour per test so a failure names what broke.
- **Newman runs collections headless:** `newman run collection.json -e env.json`; `--bail` stops at the first failure, `--reporters cli,junit --reporter-junit-export results.xml` for CI.
- **Postman CLI** (`postman collection run <id-or-file>`) is the alternative when the person uses Postman's cloud workspaces; it needs `postman login` with their own API key, which they run themselves.
- **Quick requests** do not need a collection: `curl -sS -i` with each flag as its own argument.
- **Postman's MCP server** gives the agent access to cloud workspaces. It needs the person's Postman API key, so it is added as a connection in Settings → Integrations → MCP (or `appdev mcp add`), where the key goes into the OS keychain — never into a project file.
