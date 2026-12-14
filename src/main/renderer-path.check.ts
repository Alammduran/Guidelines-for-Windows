// Self-check: node --experimental-strip-types src/main/renderer-path.check.ts
import assert from 'node:assert/strict'
import { join, resolve, sep } from 'node:path'
import { resolveInside } from './renderer-path.ts'

const root = resolve('out/renderer')

assert.equal(resolveInside(root, '/overlay/index.html'), join(root, 'overlay/index.html'))
assert.equal(resolveInside(root, '/assets/a%20b.js'), join(root, 'assets/a b.js'))
assert.equal(resolveInside(root, '/../main/index.js'), null)
assert.equal(resolveInside(root, '/%2e%2e/main/index.js'), null)
assert.equal(resolveInside(root, '/overlay/..%2F..%2Fmain/index.js'), null)
assert.equal(resolveInside(root, '/%2E%2E%2F%2E%2E%2Fpackage.json'), null)
assert.equal(resolveInside(root, '/../renderer-evil/x.js'), null) // sibling sharing the prefix
assert.equal(resolveInside(root, '/%E0%A4%A'), null)
if (sep === '\\') assert.equal(resolveInside(root, '/..%5C..%5Cpackage.json'), null)

console.log('renderer-path: ok')
