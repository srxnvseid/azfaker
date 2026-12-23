import { toAscii } from './text.js'

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value)
const snake = (key) => toAscii(key).replace(/([a-z0-9])([A-Z])/g, '$1_$2').replace(/\./g, '_').toLowerCase()
const asList = (records) => Array.isArray(records) ? records : [records]
const ROWS = 500

// { address: { city: 'Bakı' } } becomes { 'address.city': 'Bakı' }
export function flatten(record, prefix = '') {
  if (!isObject(record)) return { value: record }
  const flat = {}
  for (const [key, value] of Object.entries(record)) {
    if (isObject(value)) Object.assign(flat, flatten(value, `${prefix}${key}.`))
    else flat[prefix + key] = value
  }
  return flat
}

function kindOf(value) {
  if (typeof value === 'boolean') return 'boolean'
  if (typeof value === 'number') return Number.isInteger(value) ? 'integer' : 'number'
  if (/^\d{4}-\d\d-\d\d$/.test(value)) return 'date'
  if (/^\d{4}-\d\d-\d\dT[\d:.]+Z$/.test(value)) return 'time'
  return 'text'
}

// Column name -> the kinds of values in it
function readColumns(records) {
  const columns = new Map()
  for (const record of records) for (const [key, value] of Object.entries(flatten(record))) {
    if (!columns.has(key)) columns.set(key, new Set())
    if (value !== null && value !== undefined) columns.get(key).add(kindOf(value))
  }
  return columns
}

// The "chunks" functions give the text in pieces, so a file of any size can be written without holding it in memory.
export function* csvChunks(records, { separator = ',', bom = false } = {}) {
  const list = asList(records)
  const columns = [...readColumns(list).keys()]
  const cell = (value) => {
    const text = String((Array.isArray(value) ? (value.some(isObject) ? JSON.stringify(value) : value.join('; ')) : value) ?? '')
    return text.includes(separator) || /["\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
  }
  const line = (values) => values.map(cell).join(separator) + '\r\n'
  yield (bom ? '\ufeff' : '') + line(columns)
  for (let i = 0; i < list.length; i += ROWS) {
    yield list.slice(i, i + ROWS).map((record) => { const flat = flatten(record); return line(columns.map((column) => flat[column])) }).join('')
  }
}

const quoted = (name) => `"${name.replace(/"/g, '""')}"`
const quoteName = { postgres: quoted, sqlite: quoted, mysql: (name) => `\`${name.replace(/`/g, '``')}\`` }

function columnType(kinds, dialect) {
  const [kind] = kinds
  if (kinds.size === 2 && kinds.has('integer') && kinds.has('number')) return 'numeric(14, 5)'
  if (kinds.size !== 1) return 'text'
  return { boolean: 'boolean', integer: 'integer', number: 'numeric(14, 5)', date: 'date', time: dialect === 'postgres' ? 'timestamptz' : 'datetime', text: 'text' }[kind]
}

// Takes one table (with a name) or a whole scene: { users: [...], orders: [...] }
export function* sqlChunks(data, { table = 'data', dialect = 'postgres', create = false, prefix = '' } = {}) {
  if (!Object.hasOwn(quoteName, dialect)) throw new TypeError(`Unknown dialect "${dialect}". Use: ${Object.keys(quoteName).join(', ')}`)
  const name = quoteName[dialect]
  const literal = (value, type) => {
    if (value === null || value === undefined) return 'NULL'
    if (typeof value === 'number') return String(value)
    if (typeof value === 'boolean') return dialect === 'postgres' ? String(value).toUpperCase() : value ? '1' : '0'
    let text = Array.isArray(value) ? JSON.stringify(value) : String(value)
    if (type === 'datetime') text = text.slice(0, 19).replace('T', ' ')
    if (dialect === 'mysql') text = text.replace(/\\/g, '\\\\')
    return `'${text.replace(/'/g, "''")}'`
  }
  const tables = isObject(data) && Object.values(data).every(Array.isArray) ? data : { [table]: asList(data) }
  for (const [title, records] of Object.entries(tables)) {
    if (!records.length) continue
    const columns = [...readColumns(records)].map(([key, kinds]) => ({ key, name: name(snake(key)), type: columnType(kinds, dialect) }))
    const target = name(snake(prefix + title))
    if (create) yield `CREATE TABLE ${target} (\n${columns.map((column) => `  ${column.name} ${column.type}${column.key === 'id' ? ' PRIMARY KEY' : ''}`).join(',\n')}\n);\n`
    // Databases limit the size of one statement, so rows go in groups.
    for (let i = 0; i < records.length; i += ROWS) {
      const lines = records.slice(i, i + ROWS).map((record) => { const flat = flatten(record); return `  (${columns.map(({ key, type }) => literal(flat[key], type)).join(', ')})` })
      yield `INSERT INTO ${target} (${columns.map((column) => column.name).join(', ')}) VALUES\n${lines.join(',\n')};\n`
    }
    yield '\n'
  }
}

export function* jsonChunks(records) {
  const list = asList(records)
  yield '[\n'
  for (let i = 0; i < list.length; i += ROWS) yield list.slice(i, i + ROWS).map((record) => `  ${JSON.stringify(record)}`).join(',\n') + (i + ROWS < list.length ? ',\n' : '\n')
  yield ']\n'
}

// JSON Lines: one record per line. Good for big files and for BigQuery, DuckDB or pandas.
export function* jsonlChunks(records) {
  const list = asList(records)
  for (let i = 0; i < list.length; i += ROWS) yield list.slice(i, i + ROWS).map((record) => JSON.stringify(record) + '\n').join('')
}

export const toCSV = (records, options) => [...csvChunks(records, options)].join('')
export const toSQL = (data, options) => [...sqlChunks(data, options)].join('')
export const toJSONL = (records) => [...jsonlChunks(records)].join('')
