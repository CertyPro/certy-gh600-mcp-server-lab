export interface IssueSummary {
  number: number
  title: string
}

const FAKE_ISSUES: Record<string, IssueSummary[]> = {
  'CertyPro/demo': [
    { number: 1, title: 'Login crashes on empty password' },
    { number: 2, title: 'Add dark mode' },
    { number: 3, title: 'Update the README' },
  ],
}

export function listOpenIssues(repo: string): IssueSummary[] {
  return FAKE_ISSUES[repo] ?? []
}
