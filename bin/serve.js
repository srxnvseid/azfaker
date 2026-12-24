import { randomBytes } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { createServer } from 'node:http'
import { homedir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { createFaker, data, defaultPassword } from '../src/index.js'
import { columnLabel, tables as tableLabels } from '../app/labels.js'
import { FilesExist, findTopics, formats, saveTopic } from './save.js'

const MAX_SIZE = 20000
const page = new URL('../app/index.html', import.meta.url)

// The page has its own Azerbaijani and English text for each code.
const problem = (code, message) => Object.assign(new Error(message), { code })

function folderPath(text) {
  if (typeof text !== 'string' || !text.trim()) throw problem('folder', 'Choose a folder first')
  return resolve(text.trim().replace(/^~(?=$|[\\/])/, homedir()))
}

function listFolders(text) {
  const path = folderPath(text)
  const parent = dirname(path)
  const folders = readdirSync(path, { withFileTypes: true }).filter((entry) => entry.isDirectory() && !entry.name.startsWith('.') && !entry.name.startsWith('$')).map(({ name }) => ({ name, path: resolve(path, name) }))
  const drives = process.platform === 'win32' && parent === path ? [...'CDEFGHIJKLMNOPQRSTUVWXYZ'].map((letter) => `${letter}:\\`).filter((drive) => drive !== path && existsSync(drive)).map((drive) => ({ name: drive, path: drive })) : []
  return { path, parent: parent === path ? null : parent, folders: [...drives, ...folders] }
}

function readOptions({ topic, size, format, seed, city, password, out, force, excel, create, dialect }) {
  const [name] = findTopics([String(topic)])
  if (!Number.isInteger(size) || size < 1 || size > MAX_SIZE) throw problem('size', `The size must be a whole number from 1 to ${MAX_SIZE}. For more, use the command line`)
  if (password !== undefined && (typeof password !== 'string' || !password || password.length > 200)) throw problem('password', 'The password must have 1 to 200 characters')
  return [name, { size, format, seed: seed === '' || seed === undefined ? undefined : String(seed), place: { ...(city && { city: String(city) }), ...(password && { password }) }, out, force: force === true, excel: excel === true, create: create === true, dialect }]
}

const actions = {
  info: () => ({ topics: data.topics, sectors: data.sectors, cities: data.cities.map(({ name }) => name), formats, maxSize: MAX_SIZE, password: defaultPassword, folder: resolve('azfaker-data'), start: process.cwd() }),
  folders: ({ path }) => listFolders(path),
  preview(body) {
    const [name, { seed, place }] = readOptions({ ...body, size: 5 })
    const scene = createFaker({ seed }).scene(name, { size: 5, ...place })
    const tables = Object.fromEntries(Object.entries(scene).map(([table, records]) => [table, records.slice(0, 5)]))
    const columns = [...new Set(Object.values(tables).flat().flatMap(Object.keys))]
    return { tables, labels: { tables: tableLabels, columns: Object.fromEntries(columns.map((key) => [key, columnLabel(key)])) } }
  },
  save(body) {
    const [name, options] = readOptions(body)
    return { files: saveTopic(name, { ...options, out: folderPath(options.out) }) }
  },
}

async function readBody(request) {
  let text = ''
  for await (const chunk of request) {
    text += chunk
    if (text.length > 20000) throw new Error('The request is too big')
  }
  return JSON.parse(text || '{}')
}

export function serve(port) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('The port must be a number from 0 to 65535')
  // This server writes files, so other websites must not be able to use it:
  // it listens only on this computer, checks the address it was called by, and wants a secret that only our page has.
  const secret = randomBytes(24).toString('hex')
  const server = createServer(async (request, response) => {
    const send = (status, body, type = 'application/json; charset=utf-8') => {
      response.writeHead(status, { 'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; connect-src 'self'; img-src data:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'" })
      response.end(typeof body === 'string' ? body : JSON.stringify(body))
    }
    const own = server.address().port
    if (![`localhost:${own}`, `127.0.0.1:${own}`].includes(request.headers.host)) return send(403, { error: 'Forbidden' })
    if (request.method === 'GET' && request.url === '/') return send(200, readFileSync(page, 'utf8').replace('__SECRET__', secret), 'text/html; charset=utf-8')
    const action = request.url.replace('/api/', '')
    if (request.method !== 'POST' || !Object.hasOwn(actions, action)) return send(404, { error: 'Not found' })
    if (request.headers['x-azfaker'] !== secret) return send(403, { error: 'Reload the page', code: 'reload' })
    try {
      send(200, actions[action](await readBody(request)))
    } catch (error) {
      send(error instanceof FilesExist ? 409 : 400, { error: error.message, code: error.code })
    }
  })
  let tries = 0
  server.on('error', (error) => {
    if (error.code === 'EADDRINUSE' && tries++ < 10) return server.listen(++port, '127.0.0.1')
    console.error(error.message)
    process.exitCode = 1
  })
  server.on('listening', () => console.log(`azfaker is ready: http://localhost:${server.address().port}\nPress Ctrl+C to stop.`))
  server.listen(port, '127.0.0.1')
  return server
}
