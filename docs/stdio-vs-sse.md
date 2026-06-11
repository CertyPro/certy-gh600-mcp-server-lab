# stdio vs SSE transports

- **stdio** - the host launches the server as a child process and talks over
  standard input/output. Simple, local, and the default for desktop tools. This
  lab uses stdio.
- **SSE / streamable HTTP** - the server runs as an HTTP service and the host
  connects over the network. Needed for remote or shared servers.

Security notes:
- stdio inherits the launching user's permissions, so the server should still
  allowlist what it can touch (see `src/security/allowlist.ts`).
- An HTTP transport must authenticate and authorise callers, use TLS, and rate
  limit (see `src/security/rateLimit.ts`). Never expose an unauthenticated MCP
  server that can read files or call privileged tools.
