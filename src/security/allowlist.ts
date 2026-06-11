// Only files under an allowlisted prefix may be read, and path traversal is
// rejected. This keeps a file-read tool from wandering outside its sandbox.
const ALLOWED_PREFIXES = ['docs/', 'src/', 'README.md']

export function isPathAllowed(path: string): boolean {
  if (path.includes('..')) return false
  if (path.startsWith('/') || /^[A-Za-z]:/.test(path)) return false
  return ALLOWED_PREFIXES.some((p) => path === p || path.startsWith(p))
}
