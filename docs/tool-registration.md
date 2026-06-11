# Registering a tool

In `src/index.ts` each tool is registered with `server.registerTool(name, schema,
handler)`:

```ts
server.registerTool(
  'getRepoInfo',
  { description: 'Get basic information about a repository.', inputSchema: { repo: z.string() } },
  async ({ repo }) => ({ content: [{ type: 'text', text: JSON.stringify(getRepoInfo(repo)) }] }),
)
```

- The **inputSchema** uses zod, so arguments are validated before your handler runs.
- The handler returns `content` blocks. Set `isError: true` to signal a failure.
- Keep the actual logic in a pure function (here in `src/tools/`) so it is testable
  on its own.
