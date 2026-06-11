// Pure tool functions. They are deterministic and have no network calls, so they
// are easy to unit test and safe to run anywhere. The MCP server (src/index.ts)
// registers these as MCP tools.

export interface RepoInfo {
  name: string
  defaultBranch: string
  visibility: 'public' | 'private'
  openIssues: number
}

const FAKE_REPOS: Record<string, RepoInfo> = {
  'CertyPro/demo': { name: 'CertyPro/demo', defaultBranch: 'main', visibility: 'public', openIssues: 3 },
}

export function getRepoInfo(repo: string): RepoInfo {
  return (
    FAKE_REPOS[repo] ?? { name: repo, defaultBranch: 'main', visibility: 'public', openIssues: 0 }
  )
}
