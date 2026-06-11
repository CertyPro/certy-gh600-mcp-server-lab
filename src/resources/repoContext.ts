import { getRepoInfo } from '../tools/getRepoInfo'
import { listOpenIssues } from '../tools/listOpenIssues'

// An MCP resource: read-only context the host can pull in. Here it assembles a
// short repository context string from the fake data.
export function repoContext(repo: string): string {
  const info = getRepoInfo(repo)
  const issues = listOpenIssues(repo)
  return [
    `Repository: ${info.name}`,
    `Default branch: ${info.defaultBranch}`,
    `Visibility: ${info.visibility}`,
    `Open issues: ${issues.length}`,
  ].join('\n')
}
