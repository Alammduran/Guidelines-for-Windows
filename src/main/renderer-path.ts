import { join, sep } from 'path'

// Map a URL pathname to a file inside root, or null if it would land outside (plain or %-encoded ..).
export function resolveInside(root: string, pathname: string): string | null {
  let decoded: string
  try {
    decoded = decodeURIComponent(pathname)
  } catch {
    return null // malformed %-escape
  }
  const file = join(root, decoded)
  return file.startsWith(join(root, sep)) ? file : null
}
