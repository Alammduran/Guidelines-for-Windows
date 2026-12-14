import { join } from 'path'
import { pathToFileURL } from 'url'
import { app, net, protocol, session } from 'electron'
import { resolveInside } from './renderer-path'

const SCHEME = 'app'
const RENDERER_DIR = join(__dirname, '../renderer')

// Packaged pages come from this scheme instead of file://, so file:// needs no extra privileges
// (the grantFileProtocolExtraPrivileges fuse is off). Must be registered before the app is ready.
protocol.registerSchemesAsPrivileged([{ scheme: SCHEME, privileges: { standard: true, secure: true } }])

// Where Pauta's own pages live. The dev server is used only when unpackaged, so a packaged
// app never loads a URL taken from its environment.
const devUrl = !app.isPackaged && process.env['ELECTRON_RENDERER_URL']
export const RENDERER_ROOT = devUrl ? `${devUrl}/` : `${SCHEME}://pauta/`

// Serve app://pauta/<path> from out/renderer only. Call once the app is ready, before any window loads.
export function serveRenderer() {
  session.defaultSession.protocol.handle(SCHEME, (req) => {
    const file = resolveInside(RENDERER_DIR, new URL(req.url).pathname)
    return file ? net.fetch(pathToFileURL(file).href) : new Response(null, { status: 404 })
  })
}
