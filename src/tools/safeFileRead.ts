import { isPathAllowed } from '../security/allowlist'

// A guarded file-read tool. Backed by a small in-memory file map so the lab needs
// no real filesystem. Only allowlisted paths can be read.
const FAKE_FILES: Record<string, string> = {
  'README.md': '# Demo repo\nA tiny example repository.',
  'docs/notes.md': 'Some project notes.',
}

export interface FileReadResult {
  ok: boolean
  path: string
  content?: string
  error?: string
}

export function safeFileRead(path: string): FileReadResult {
  if (!isPathAllowed(path)) {
    return { ok: false, path, error: 'Path is not allowed' }
  }
  const content = FAKE_FILES[path]
  if (content === undefined) {
    return { ok: false, path, error: 'File not found' }
  }
  return { ok: true, path, content }
}
