# Execution context

The execution context is everything the server can see and do when it runs: the
working directory, environment variables, network access, and the identity it acts
as. Treat it as a security boundary.

Principles used in this lab:
- **Least privilege** - the file-read tool only serves allowlisted paths and
  rejects traversal (`src/security/allowlist.ts`).
- **Rate limiting** - expensive or sensitive tools are bounded
  (`src/security/rateLimit.ts`).
- **Logging** - log which tool ran with which arguments, so actions are auditable.
- **No secrets in context** - never read real secrets into tool output; this lab
  uses only fake data.
