# Labs

Work in your own copy. Run `npm test` after each change.

1. **Resources vs tools** - read `docs/mcp-overview.md`; identify which capabilities
   are tools and which is a resource in `src/index.ts`.
2. **Register a tool** - add a new tool (for example `getIssue`) backed by a pure
   function, with a zod input schema, and test the function.
3. **Input schema validation** - give a tool a stricter schema (for example
   `repo: z.string().min(3)`) and observe validation.
4. **Safe file read** - extend the allowlist, then prove traversal is still blocked.
5. **stdio vs SSE** - read `docs/stdio-vs-sse.md` and list the extra controls SSE
   needs.
6. **Tool allowlisting** - add a tool allowlist check before dispatch.
7. **Execution context logging** - log each tool call (name + arguments).
8. **Test tool responses** - add tests asserting a tool's content output.
