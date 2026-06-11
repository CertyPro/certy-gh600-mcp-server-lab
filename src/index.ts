import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { z } from 'zod'
import { getRepoInfo } from './tools/getRepoInfo'
import { listOpenIssues } from './tools/listOpenIssues'
import { createIssueSummary } from './tools/createIssueSummary'
import { safeFileRead } from './tools/safeFileRead'
import { repoContext } from './resources/repoContext'

// A minimal but real MCP server over stdio. It registers four tools backed by the
// deterministic functions in src/tools, so it runs with no network or tokens.
export function buildServer(): McpServer {
  const server = new McpServer({ name: 'certy-gh600-mcp', version: '1.0.0' })

  server.registerTool(
    'getRepoInfo',
    { description: 'Get basic information about a repository.', inputSchema: { repo: z.string() } },
    async ({ repo }) => ({ content: [{ type: 'text', text: JSON.stringify(getRepoInfo(repo)) }] }),
  )

  server.registerTool(
    'listOpenIssues',
    { description: 'List the open issues for a repository.', inputSchema: { repo: z.string() } },
    async ({ repo }) => ({ content: [{ type: 'text', text: JSON.stringify(listOpenIssues(repo)) }] }),
  )

  server.registerTool(
    'createIssueSummary',
    { description: 'Summarise a repository\'s open issues.', inputSchema: { repo: z.string() } },
    async ({ repo }) => ({
      content: [{ type: 'text', text: createIssueSummary(repo, listOpenIssues(repo)) }],
    }),
  )

  server.registerTool(
    'safeFileRead',
    { description: 'Read an allowlisted file safely.', inputSchema: { path: z.string() } },
    async ({ path }) => {
      const result = safeFileRead(path)
      return {
        content: [{ type: 'text', text: result.ok ? (result.content ?? '') : `error: ${result.error}` }],
        isError: !result.ok,
      }
    },
  )

  server.registerResource(
    'repo-context',
    'repo://CertyPro/demo',
    { description: 'Read-only repository context.' },
    async (uri) => ({ contents: [{ uri: uri.href, text: repoContext('CertyPro/demo') }] }),
  )

  return server
}

async function main(): Promise<void> {
  const server = buildServer()
  const transport = new StdioServerTransport()
  await server.connect(transport)
}

if (process.argv[1] && process.argv[1].endsWith('index.ts')) {
  main().catch((err) => {
    console.error(err)
    process.exit(1)
  })
}
