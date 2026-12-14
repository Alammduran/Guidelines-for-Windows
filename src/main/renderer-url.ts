import { join } from 'path'
import { pathToFileURL } from 'url'
import { app } from 'electron'

// Where Pauta's own pages live. The dev server is used only when unpackaged, so a packaged
// app never loads a URL taken from its environment.
const devUrl = !app.isPackaged && process.env['ELECTRON_RENDERER_URL']
export const RENDERER_ROOT = devUrl ? `${devUrl}/` : pathToFileURL(join(__dirname, '../renderer/')).href
