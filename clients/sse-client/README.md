# SSE client (notes)

This lab ships a stdio server. To serve the same tools over the network you would
add an HTTP/SSE (or streamable HTTP) transport and connect a remote client. Before
doing that, add authentication, authorisation, TLS, and rate limiting - an MCP
server that can read files or call tools must never be exposed unauthenticated. See
`../../docs/stdio-vs-sse.md`.
