import assert from 'node:assert/strict'
import { once } from 'node:events'
import { mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { get } from 'node:http'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { columnLabel, tables as tableLabels } from '../app/labels.js'
import { serve } from '../bin/serve.js'
import { createFaker, data, lower, slugify, toAscii, toCSV, toCyrillic, toSQL, upper } from '../src/index.js'

const az = createFaker({ seed: 'test' })

test('every type works, and the same seed repeats it', () => {
  for (const type of az.types) {
    const first = createFaker({ seed: 7 }).many(type, 200)
    assert.deepEqual(createFaker({ seed: 7 }).many(type, 200), first, type)
    assert.doesNotMatch(JSON.stringify(first), /undefined|NaN/, type)
  }
})

test('no official numbers anywhere', () => {
  const keys = JSON.stringify([...az.types.map((type) => az.make(type)), ...az.scenes.map((name) => az.scene(name, { size: 3 }))])
  assert.doesNotMatch(keys, /"(fin|pin|passport|serial|voen|iban|card|cardNumber|plate|vin)(Code|Number|No)?":/i)
})

test('the details of a person agree', () => {
  for (const p of az.many('person', 3000, { minAge: 0, maxAge: 90 })) {
    if (p.gender === 'qadın') assert.doesNotMatch(p.lastName, /[oe]v$/)
    assert.ok(p.patronymic.endsWith(p.gender === 'kişi' ? ' oğlu' : ' qızı'))
    const birthday = new Date(p.birthDate)
    birthday.setUTCFullYear(birthday.getUTCFullYear() + p.age)
    const next = new Date(p.birthDate)
    next.setUTCFullYear(next.getUTCFullYear() + p.age + 1)
    assert.ok(birthday <= new Date('2026-01-01T12:00:00Z') && next > new Date('2026-01-01T00:00:00Z'), `${p.birthDate} ${p.age}`)
    if (p.age < 18) assert.ok(!p.job && p.maritalStatus === 'subay' && !p.children)
    if (p.phone) assert.match(p.phone, /^\+994 (10|50|51|55|60|70|77|99) 000 \d\d \d\d$/)
    const city = data.cities.find(({ name }) => name === p.address.city)
    assert.equal(p.address.postcode, city.postcode)
    assert.ok(p.address.full.includes(city.postcode))
  }
})

test('emails do not repeat', () => {
  const emails = az.many('person', 5000).map(({ email }) => email)
  assert.equal(new Set(emails).size, emails.length)
})

test('a family shares a surname, an address and the father’s name', () => {
  for (const { members, surname, address } of az.many('family', 300)) {
    const [father, mother, ...children] = members
    for (const child of children) {
      assert.equal(child.patronymic.split(' ')[0], father.firstName)
      assert.ok(child.lastName.startsWith(surname) && mother.age - child.age >= 20)
      assert.equal(child.address, address)
    }
  }
})

test('options are respected, in any spelling, and wrong ones are refused', () => {
  for (const city of ['Gəncə', 'gence', 'Ganja', 'Гянджа']) assert.equal(az.address({ city }).city, 'Gəncə')
  assert.equal(az.address({ region: 'Qarabağ' }).region, 'Qarabağ')
  assert.equal(az.product({ category: 'erzaq' }).category, 'Ərzaq')
  assert.equal(az.review({ rating: 1 }).title, 'Pis')
  for (const bad of [() => az.person({ city: 'Paris' }), () => az.make('nope'), () => az.make('toString'), () => az.many('person', -1), () => az.scene('nope'), () => az.person({ minAge: 40, maxAge: 20 }), () => az.job({ sector: 'nope' })]) assert.throws(bad)
})

test('order totals add up', () => {
  for (const order of az.many('order', 500)) {
    const sum = order.items.reduce((total, item) => total + item.price * item.quantity, 0)
    assert.ok(Math.abs(sum + order.delivery - order.total) < 0.011)
    if (order.deliveredAt) assert.ok(order.deliveredAt >= order.createdAt)
  }
})

// "hotelId" leads to "hotels", "homeTeamId" to "teams", "authorId" to "authors" or "users".
function targetOf(scene, key) {
  const word = key.slice(0, -2)
  const last = word.replace(/^.*?([A-Z][a-z]+)$/, (_, end) => end.toLowerCase())
  const plurals = [word, last].flatMap((name) => [`${name}s`, `${name}es`, name.replace(/y$/, 'ies')])
  const special = { author: 'users', sender: 'users', receiver: 'users', seller: 'companies', buyer: 'companies' }[word]
  return scene[[...plurals, special].find((name) => scene[name])]
}

test('every topic is complete, repeatable, and every link leads to a record', () => {
  assert.equal(az.scenes.length, 50)
  for (const name of az.scenes) for (const size of [1, 2, 30]) {
    const scene = createFaker({ seed: size }).scene(name, { size })
    assert.deepEqual(createFaker({ seed: size }).scene(name, { size }), scene, name)
    assert.doesNotMatch(JSON.stringify(scene), /undefined|NaN/, name)
    for (const [table, records] of Object.entries(scene)) {
      records.forEach((record, i) => {
        assert.equal(record.id, i + 1, `${name}.${table}`)
        for (const [key, id] of Object.entries(record)) {
          assert.ok(id !== undefined && !Number.isNaN(id) && !(Math.abs(id) === Infinity), `${name}.${table}.${key} is ${id}`)
          if (key.endsWith('Id')) assert.equal(targetOf(scene, key)?.[id - 1]?.id, id, `${name}.${table}.${key} = ${id}`)
        }
      })
    }
  }
})

test('numbers that depend on each other add up', () => {
  const total = (records, key) => records.reduce((sum, record) => sum + record[key], 0)
  const near = (a, b) => assert.ok(Math.abs(a - b) < 0.02, `${a} and ${b}`)
  const { teams, standings, matches, goals } = az.scene('football', { size: 20 })
  assert.equal(total(matches, 'homeGoals') + total(matches, 'awayGoals'), goals.length)
  assert.equal(total(standings, 'scored'), total(standings, 'conceded'))
  assert.equal(standings.length, teams.length)
  for (const invoice of az.scene('invoices').invoices) near(invoice.net + invoice.vat, invoice.total)
  for (const invoice of az.scene('invoices').invoices) assert.notEqual(invoice.sellerId, invoice.buyerId)
  const { loans, payments } = az.scene('loans', { size: 100 })
  for (const loan of loans) near(loan.balance + total(payments.filter(({ loanId }) => loanId === loan.id), 'principal'), loan.amount)
  const { items, movements } = az.scene('warehouse', { size: 50 })
  assert.ok(movements.every(({ stockAfter }) => stockAfter >= 0))
  for (const item of items) assert.equal(movements.findLast(({ itemId }) => itemId === item.id).stockAfter, item.stock)
  const { bookings } = az.scene('hotel', { size: 50 })
  bookings.forEach((stay, i) => { if (bookings[i + 1]?.roomId === stay.roomId) assert.ok(bookings[i + 1].checkIn >= stay.checkOut) })
  assert.ok(az.scene('tours', { size: 60 }).tours.every(({ seatsLeft }) => seatsLeft >= 0))
})

test('every topic has test logins that agree with its tables', () => {
  for (const name of az.scenes) {
    const scene = az.scene(name, { size: 30, password: '0123' })
    assert.equal(new Set(scene.accounts.map(({ email }) => email)).size, scene.accounts.length, name)
    assert.ok(scene.accounts.length > 10, name)
    for (const { email, password, linkedTable, linkedRecord } of scene.accounts) {
      assert.match(email, /^[a-z0-9._]+@example\.com$/)
      assert.equal(password, '0123')
      if (linkedTable) assert.equal(scene[linkedTable][linkedRecord - 1].email, email)
    }
    for (const { accountId, success } of scene.signIns) if (success) assert.ok(!scene.accounts[accountId - 1].blocked && scene.accounts[accountId - 1].emailVerified)
    assert.ok(Object.keys(scene).length >= 7, name)
  }
  const { accounts, loginTests } = az.scene('shop')
  for (const { form, email, password, expected } of loginTests.filter(({ form }) => form === 'login')) {
    const found = accounts.find((account) => account.email === email.trim().toLowerCase() && account.password === password)
    if (['success', 'blocked', 'verify-email'].includes(expected)) assert.equal(expected, found.blocked ? 'blocked' : found.emailVerified ? 'success' : 'verify-email', form)
    else assert.equal(found, undefined, email)
  }
})

test('every table and column has an Azerbaijani label for the page', () => {
  for (const name of az.scenes) for (const [table, records] of Object.entries(az.scene(name))) {
    assert.ok(tableLabels[table], table)
    for (const key of new Set(records.flatMap(Object.keys))) assert.ok(columnLabel(key), key)
  }
})

test('custom shapes take fields from one record', () => {
  const row = az.custom({ ad: 'person.firstName', tam: 'person.fullName', şəhər: 'person.address.city', bal: (f) => f.int(5, 5) })
  assert.ok(row.tam.startsWith(row.ad) && row.bal === 5)
  assert.throws(() => az.custom({ x: 'person.nope' }), /nope/)
})

test('letters', () => {
  assert.equal(upper('işıq'), 'İŞIQ')
  assert.equal(lower('İŞIQ'), 'işıq')
  assert.equal(toAscii('Əliyev Şəki ığdır'), 'Eliyev Seki igdir')
  assert.equal(slugify('  Göy İşıq! '), 'goy-isiq')
  assert.equal(toCyrillic('Bakı Əliyev Ismayıl'), 'Бакы Әлијев Ысмајыл')
  assert.ok(/[а-я]/.test(data.hardTexts.find(([name]) => name === 'mixed-alphabet')[1]))
})

test('exports survive the hard texts', () => {
  const records = data.hardTexts.map(([name, value]) => ({ name, value, nested: { list: ['a', 'b'] } }))
  const csv = toCSV(records)
  assert.ok(csv.startsWith('name,value,nested.list\r\n') && csv.includes('"""Nar"" kafesi, «Buta» zalı"'))
  const sql = toSQL(records, { table: 'x', create: true })
  assert.ok(sql.includes("'Məs''ud Cür''ətli'") && sql.includes('"nested_list" text'))
  assert.ok(toSQL([{ a: 'x\\' }], { dialect: 'mysql' }).includes("'x\\\\'"))
  assert.throws(() => toSQL([], { dialect: 'oracle' }))
})

test('the local server saves files, and refuses strangers', async (t) => {
  const folder = mkdtempSync(join(tmpdir(), 'azfaker-'))
  t.mock.method(console, 'log', () => {})
  const server = serve(0)
  await once(server, 'listening')
  t.after(() => { server.close(); server.closeAllConnections(); rmSync(folder, { recursive: true }) })
  const { port } = server.address()
  const page = await (await fetch(`http://localhost:${port}/`)).text()
  const secret = page.match(/const secret = '(\w+)'/)[1]
  const ask = (body, headers = { 'x-azfaker': secret }) => fetch(`http://localhost:${port}/api/save`, { method: 'POST', headers, body: JSON.stringify(body) })
  const body = { topic: 'hotel', size: 5, format: 'csv', out: folder }

  assert.equal((await ask(body, {})).status, 403)
  const status = await new Promise((done) => get({ port, host: '127.0.0.1', headers: { host: 'evil.example' } }, (response) => { response.resume(); done(response.statusCode) }))
  assert.equal(status, 403)
  assert.deepEqual(readdirSync(folder), [])

  assert.equal((await ask(body)).status, 200)
  assert.deepEqual(readdirSync(join(folder, 'hotel')).sort(), ['accounts.csv', 'bookings.csv', 'cleanings.csv', 'guests.csv', 'loginTests.csv', 'payments.csv', 'reviews.csv', 'roomServices.csv', 'rooms.csv', 'signIns.csv'])
  assert.equal((await ask(body)).status, 409)
  assert.equal((await ask({ ...body, force: true })).status, 200)
  for (const bad of [{ topic: 'nope' }, { topic: '../x' }, { size: 0 }, { size: 1e9 }, { format: 'exe' }, { out: '' }, { password: '' }, { city: 'Paris', force: true }]) assert.equal((await ask({ ...body, ...bad })).status, 400, JSON.stringify(bad))
})
