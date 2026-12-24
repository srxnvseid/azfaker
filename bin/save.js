import { closeSync, existsSync, mkdirSync, openSync, writeSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { createFaker, csvChunks, data, jsonChunks, jsonlChunks, sqlChunks } from '../src/index.js'

export const formats = ['json', 'jsonl', 'csv', 'sql']

export function checkFormat(format) {
  if (!formats.includes(format)) throw new Error(`Unknown format "${format}". Use: ${formats.join(', ')}`)
}

// "hotel,school", "health" (a sector) or "all" becomes a list of topic names.
export function findTopics(words) {
  const names = words.flatMap((word) => word.split(',')).map((word) => word.trim()).filter(Boolean).flatMap((word) => {
    if (word === 'all') return data.topics.map(({ name }) => name)
    if (Object.hasOwn(data.sectors, word)) return data.topics.filter(({ sector }) => sector === word).map(({ name }) => name)
    if (data.topics.some(({ name }) => name === word)) return [word]
    throw new Error(`Unknown topic "${word}". Run "azfaker topics" to see them all`)
  })
  if (!names.length) throw new Error('Name at least one topic, one sector, or "all". Run "azfaker topics" to see them')
  return [...new Set(names)]
}

export function writeChunks(path, chunks) {
  mkdirSync(dirname(path), { recursive: true })
  const file = openSync(path, 'w')
  let bytes = 0
  try {
    for (const chunk of chunks) {
      const buffer = Buffer.from(chunk)
      for (let done = 0; done < buffer.length;) done += writeSync(file, buffer, done)
      bytes += buffer.length
    }
  } finally {
    closeSync(file)
  }
  return bytes
}

export function chunksFor(format, records, { excel, ...sql } = {}) {
  if (format === 'csv') return csvChunks(records, { bom: excel })
  if (format === 'sql') return sqlChunks(records, sql)
  return format === 'jsonl' ? jsonlChunks(records) : jsonChunks(records)
}

export class FilesExist extends Error {
  constructor(paths) {
    super(`These files already exist:\n  ${paths.slice(0, 5).join('\n  ')}${paths.length > 5 ? `\n  and ${paths.length - 5} more` : ''}`)
    this.paths = paths
    this.code = 'exists'
  }
}

// Writes one topic: <out>/hotel/rooms.csv and so on, or <out>/hotel.sql.
export function saveTopic(topic, { out, size, format = 'json', seed, place, force, excel, create, dialect, realisticPhones }) {
  checkFormat(format)
  const scene = createFaker({ seed, realisticPhones }).scene(topic, { size, ...place })
  const files = format === 'sql'
    // Many topics have "customers". The topic name in front keeps the tables apart in one database.
    ? [{ path: resolve(out, `${topic}.sql`), rows: Object.values(scene).reduce((sum, { length }) => sum + length, 0), chunks: () => sqlChunks(scene, { create, dialect, prefix: `${topic}_` }) }]
    : Object.entries(scene).map(([table, records]) => ({ path: resolve(join(out, topic, `${table}.${format}`)), rows: records.length, chunks: () => chunksFor(format, records, { excel }) }))
  // Look at every file first, so a refusal never leaves half of a topic behind.
  const taken = files.map(({ path }) => path).filter((path) => existsSync(path))
  if (taken.length && !force) throw new FilesExist(taken)
  return files.map(({ path, rows, chunks }) => ({ path, rows, bytes: writeChunks(path, chunks()) }))
}
