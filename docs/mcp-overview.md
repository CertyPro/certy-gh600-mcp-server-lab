# MCP overview

The Model Context Protocol (MCP) is a standard way for an AI host (such as an
agent or IDE) to talk to external capabilities through a server. An MCP server
exposes three kinds of things:

- **Tools** - actions the model can call (here: getRepoInfo, listOpenIssues,
  createIssueSummary, safeFileRead).
- **Resources** - read-only context the host can pull in (here: repo-context).
- **Prompts** - reusable prompt templates (not used in this lab).

The host connects to the server over a transport (stdio or SSE/streamable HTTP),
discovers the server's capabilities, and then calls tools or reads resources. This
lab's server is deterministic and needs no network or tokens.
