---
description: Send an HTTP request and show the response
argument-hint: "<METHOD> <url> [JSON body]"
---
Send this HTTP request and show me the response: $ARGUMENTS

1. Send it with `curl` through `run_script`, passing each argument as its own argv element: `-sS -i -X <METHOD>`, a `Content-Type: application/json` header when there is a body, and the body with `--data`. Add `--max-time 30`.
2. Show the status line, the headers that matter (content type, caching, auth challenges, rate limits) and the body — pretty-printed when it is JSON, cut to the first 200 lines when it is long.
3. If the URL needs a token, ask me for it or read it from an environment variable I name. Never write a token into a file.
