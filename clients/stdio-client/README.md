# stdio client

Point any MCP-capable host at this server over stdio using
`../../mcp-config.example.json`, which runs `npx tsx src/index.ts`. The host spawns
the server, discovers its tools and the repo-context resource, and can then call
them. No network or token is required.
