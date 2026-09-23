---
description: Generate a Postman collection from the API in this repository
argument-hint: "[output path — default: postman/<project>.postman_collection.json]"
---
Generate a Postman collection (v2.1 format) for the HTTP API defined in this repository.

Output: $ARGUMENTS
If no output path was given, write `postman/<project name>.postman_collection.json`.

1. If the repository has an OpenAPI/Swagger document, build the collection from it. Otherwise find the routes in the code (Express/Fastify/Koa/Hono/Next.js route handlers, FastAPI/Flask/Django, Rails, Spring, ASP.NET, Go routers) and read each handler for its method, path, parameters and body.
2. One folder per resource or router. Each request has a name, method, URL using `{{baseUrl}}`, path/query parameters, and an example body built from the handler's validation or types.
3. Auth goes in collection-level `auth` using variables (`{{token}}`), never a literal credential.
4. Also write `postman/<project name>.postman_environment.json` with `baseUrl` (from the dev server's port) and empty secret variables, and tell me to add it to `.gitignore` if it will hold real values.
5. Validate the JSON parses, then list the endpoints included and any you found but could not describe.
