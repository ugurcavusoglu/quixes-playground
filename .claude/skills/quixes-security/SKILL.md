---
name: quixes-security
description: Use when writing or reviewing any code, configuration or dependency change, to keep secrets out of the repository and block injection, broken authorization and risky dependencies.
---

# Security

## Rules

- Never commit a secret: no API keys, tokens, passwords, private keys or connection strings in code, config, tests, fixtures or logs.
- Never commit a `.env` or `.env.*` file. Commit a template (`.env.example`) with empty values instead. A committed secret is rotated, not just deleted.
- Never commit key files: `*.pem`, `*.key`, `*.p8`, `*.p12`, `*.jks`, `*.keystore`, `id_rsa`, `.netrc`, `credentials.json`.
- Read secrets from the environment or a secret store at run time. Never print them, and never send them to a third party.
- Treat all input as untrusted: request data, files, headers, URLs, webhooks and text from a model.
- Pass user input to a database only as query parameters, to a shell only as separate arguments, and to HTML only through the framework's escaping. Never build SQL, shell commands or markup by joining strings.
- Check authorization on the server for every action and every record: the caller must be allowed to act on that exact object, not just be signed in.
- Deny by default. A new route, permission or role starts closed and is opened on purpose.
- Add a dependency only when it is needed, maintained and has a known licence. Pin it through the lockfile and commit the lockfile.
- Do not disable a security check, certificate validation or a lint rule to make something pass.

## Review checklist

- Secrets: any key-shaped value, `.env` file or key file in the diff? Any secret written to a log, error message or analytics event?
- Injection: does any input reach SQL, a shell, `eval`, a template, a file path or a redirect URL without parameterising or validation?
- Authorization: can user A read or change user B's record by changing an id? Is every new route behind the right check?
- Data exposure: does a response, log or error return more fields than the caller needs?
- Dependencies: is each new package needed, maintained, licensed for this use, and free of known vulnerabilities?
- Configuration: are new defaults safe (debug off, CORS narrow, cookies `Secure` and `HttpOnly`)?
