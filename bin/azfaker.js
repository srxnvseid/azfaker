#!/usr/bin/env node
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import { createFaker, data, defaultPassword, flatten } from '../src/index.js'
import { FilesExist, checkFormat, chunksFor, findTopics, saveTopic, writeChunks } from './save.js'

const help = `azfaker: fake Azerbaijani data for testing

  azfaker serve                         open the page on localhost and click
  azfaker make <topics> --out <folder>  save topics as files, for example:
                                          azfaker make hotel,school --size 500 --format csv --out data
                                          azfaker make health --out data      (a whole sector)
                                          azfaker make all --out data         (all 50 topics)
  azfaker topics                        show every topic and sector
  azfaker list                          show every single type
  azfaker <type>                        one kind of record: azfaker person --count 5
  azfaker scene <topic>                 print one topic: azfaker scene shop --format sql

  -n, --count <number>     how many records of a type (default 10)
      --size <number>      how big a topic is (default 20)
  -f, --format <name>      json, jsonl, csv or sql (default json)
      --set <name=value>   an option, can be repeated: --set city=Gəncə
      --fields <a,b.c>     keep only these fields of a type
  -s, --seed <text>        the same seed always gives the same data
  -o, --out <path>         where to save (make: default azfaker-data)
      --password <text>    the password of every test login (default Test1234!)
      --force              replace files that already exist
      --create             sql: add CREATE TABLE
      --dialect <name>     sql: postgres, mysql or sqlite (default postgres)
      --table <name>       sql: the table name of a type
      --excel              csv: open correctly in Excel
      --port <number>      serve: the port (default 4321)
      --realistic-phones   numbers that look real. They may belong to someone!`

function value(text) {
  if (text === 'true') return true
  if (text === 'false') return false
  return text !== '' && !Number.isNaN(Number(text)) ? Number(text) : text
}

function print(chunks) {
  for (const chunk of chunks) process.stdout.write(chunk)
}

async function run() {
  const { values: flags, positionals: [command, ...names] } = parseArgs({
    allowPositionals: true,
    options: {
      count: { type: 'string', short: 'n', default: '10' }, size: { type: 'string', default: '20' }, format: { type: 'string', short: 'f', default: 'json' },
      fields: { type: 'string' }, set: { type: 'string', multiple: true, default: [] }, seed: { type: 'string', short: 's' }, out: { type: 'string', short: 'o' }, password: { type: 'string' },
      force: { type: 'boolean' }, create: { type: 'boolean' }, dialect: { type: 'string' }, table: { type: 'string' }, excel: { type: 'boolean' },
      port: { type: 'string', default: '4321' }, 'realistic-phones': { type: 'boolean' }, help: { type: 'boolean', short: 'h' },
    },
  })
  if (flags.help || !command) return console.log(help)
  if (command === 'serve') return (await import('./serve.js')).serve(Number(flags.port))
  if (command === 'topics') {
    for (const [key, sector] of Object.entries(data.sectors)) {
      console.log(`\n${key}: ${sector.en} / ${sector.az}`)
      for (const topic of data.topics.filter((item) => item.sector === key)) console.log(`  ${topic.name.padEnd(14)}${topic.en} / ${topic.az}`)
    }
    return
  }

  checkFormat(flags.format)
  const { format, seed, force, create, dialect, excel } = flags
  const realisticPhones = flags['realistic-phones']
  const options = Object.fromEntries(flags.set.map((pair) => {
    const split = pair.indexOf('=')
    if (split < 1) throw new Error(`Write --set as name=value, not "${pair}"`)
    return [pair.slice(0, split), value(pair.slice(split + 1))]
  }))

  if (flags.password !== undefined) options.password = flags.password

  if (command === 'make') {
    const out = resolve(flags.out ?? 'azfaker-data')
    let rows = 0
    for (const topic of findTopics(names)) {
      const files = saveTopic(topic, { out, size: Number(flags.size), format, seed, place: options, force, excel, create, dialect, realisticPhones })
      const count = files.reduce((sum, file) => sum + file.rows, 0)
      rows += count
      console.log(`${topic.padEnd(14)}${String(count).padStart(9)} rows  ${files.length} file${files.length > 1 ? 's' : ''}`)
    }
    console.log(`\n${rows} rows saved in ${out}`)
    return console.log(`Test logins are in "accounts". Password of all of them: ${flags.password ?? defaultPassword}`)
  }

  const az = createFaker({ seed, realisticPhones })
  if (command === 'list') return console.log(az.types.join('\n'))

  if (command === 'scene') {
    if (flags.fields) throw new Error('--fields works with one type, not with a topic')
    if (flags.out) throw new Error('To save a topic as files, use: azfaker make <topic> --out <folder>')
    if (format === 'csv' || format === 'jsonl') throw new Error(`A topic has several tables, so ${format} needs files. Use: azfaker make ${names[0] ?? '<topic>'} --format ${format} --out <folder>`)
    const scene = az.scene(names[0], { size: Number(flags.size), ...options })
    return print(format === 'sql' ? chunksFor('sql', scene, { create, dialect }) : [JSON.stringify(scene, null, 2), '\n'])
  }

  let records = az.many(command, Number(flags.count), options)
  if (flags.fields) {
    const fields = flags.fields.split(',').map((field) => field.trim())
    records = records.map((record) => {
      const flat = flatten(record)
      return Object.fromEntries(fields.map((field) => {
        if (!Object.hasOwn(flat, field)) throw new Error(`There is no field "${field}". Use: ${Object.keys(flat).join(', ')}`)
        return [field, flat[field]]
      }))
    })
  }
  const chunks = format === 'json' ? [JSON.stringify(records, null, 2), '\n'] : chunksFor(format, records, { excel, create, dialect, table: flags.table ?? command })
  if (!flags.out) return print(chunks)
  const path = resolve(flags.out)
  if (existsSync(path) && !force) throw new FilesExist([path])
  writeChunks(path, chunks)
  console.log(`Saved ${path}`)
}

run().catch((error) => {
  console.error(error instanceof FilesExist ? `${error.message}\nAdd --force to replace them.` : error.message)
  process.exitCode = 1
})
