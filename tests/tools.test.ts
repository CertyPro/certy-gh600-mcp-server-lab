import test from 'node:test'
import assert from 'node:assert'
import { getRepoInfo } from '../src/tools/getRepoInfo'
import { listOpenIssues } from '../src/tools/listOpenIssues'
import { createIssueSummary } from '../src/tools/createIssueSummary'
import { safeFileRead } from '../src/tools/safeFileRead'
import { isPathAllowed } from '../src/security/allowlist'
import { RateLimiter } from '../src/security/rateLimit'

test('getRepoInfo returns known repo data', () => {
  assert.strictEqual(getRepoInfo('CertyPro/demo').defaultBranch, 'main')
})

test('listOpenIssues returns the seeded issues', () => {
  assert.strictEqual(listOpenIssues('CertyPro/demo').length, 3)
})

test('createIssueSummary digests the issue list', () => {
  const summary = createIssueSummary('CertyPro/demo', listOpenIssues('CertyPro/demo'))
  assert.ok(summary.includes('3 open issue'))
  assert.ok(summary.includes('#1'))
})

test('safeFileRead allows an allowlisted file', () => {
  assert.ok(safeFileRead('README.md').ok)
})

test('safeFileRead blocks path traversal', () => {
  const r = safeFileRead('../etc/passwd')
  assert.ok(!r.ok)
  assert.strictEqual(r.error, 'Path is not allowed')
})

test('isPathAllowed rejects absolute and traversal paths', () => {
  assert.ok(!isPathAllowed('/etc/passwd'))
  assert.ok(!isPathAllowed('docs/../../secret'))
  assert.ok(isPathAllowed('docs/notes.md'))
})

test('RateLimiter enforces the limit within a window', () => {
  const rl = new RateLimiter(2, 1000)
  assert.ok(rl.allow(0))
  assert.ok(rl.allow(100))
  assert.ok(!rl.allow(200))
  assert.ok(rl.allow(1300))
})
