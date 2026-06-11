import type { IssueSummary } from './listOpenIssues'

// Summarises a list of issues into a short, human-readable digest.
export function createIssueSummary(repo: string, issues: IssueSummary[]): string {
  if (issues.length === 0) return `${repo} has no open issues.`
  const lines = issues.map((i) => `- #${i.number}: ${i.title}`)
  return `${repo} has ${issues.length} open issue(s):\n${lines.join('\n')}`
}
