# azfaker walkthrough

[Azərbaycanca](guide.md) · [Back to the README](../README.en.md)

Read steps 1–4 first. They take about ten minutes and cover most needs. The rest is there to look things up.

1. [Install and make one person](#1-install-and-make-one-person)
2. [Make many records](#2-make-many-records)
3. [Get the same data every time](#3-get-the-same-data-every-time)
4. [Choose what you get](#4-choose-what-you-get)
5. [Every type](#5-every-type)
6. [Your own shape](#6-your-own-shape)
7. [Topics: linked tables](#7-topics-linked-tables)
8. [Save as JSON, CSV or SQL](#8-save-as-json-csv-or-sql)
9. [The page and the commands](#9-the-page-and-the-commands)
10. [Find bugs with hard texts](#10-find-bugs-with-hard-texts)
11. [Recipes](#11-recipes)
12. [Text helpers and raw lists](#12-text-helpers-and-raw-lists)
13. [Problems and answers](#13-problems-and-answers)

## 1. Install and make one person

```sh
npm install --save-dev github:srxnvseid/azfaker
```

Create `try.mjs`:

```js
import { createFaker } from 'azfaker'

const az = createFaker()
console.log(az.person())
```

Run it with `node try.mjs`. You get one adult with about 35 details: name, birth date, job, salary, hobbies, address and more. Run it again and you get someone else.

The details depend on each other. A child has no job, a student has a university, and only people with a degree become doctors.

## 2. Make many records

```js
const people = az.many('person', 100)
const cars = az.many('vehicle', 20)
```

`many` adds an `id` that starts at 1. Types that return plain text, such as `sentence`, give a list of texts without an id.

Emails never repeat within one faker. Phone numbers can repeat in large sets, because only 80,000 safe mobile numbers exist.

## 3. Get the same data every time

Random data makes tests fail at random. Give a seed, and the same code always makes the same data:

```js
const a = createFaker({ seed: 7 }).person()
const b = createFaker({ seed: 7 }).person()
a.fullName === b.fullName   // true
```

- A seed can be a number or a text, such as `'checkout-test'`.
- Order matters. If you add a call in the middle, everything after it changes. Give each test its own faker.
- With a seed, "today" is always 1 January 2026, so ages do not change next year. Set your own day with `now`:

```js
createFaker({ seed: 7, now: '2027-06-01' })
```

- A new version of azfaker with longer lists can give different data for the same seed.

## 4. Choose what you get

Most types take options. `many` takes them last:

```js
az.person({ gender: 'qadın', minAge: 20, maxAge: 30, city: 'Gəncə' })
az.many('product', 50, { category: 'Ərzaq' })
```

You do not need Azerbaijani letters in options. `gence`, `Ganja` and `Гянджа` all mean Gəncə, and `erzaq` means Ərzaq.

A wrong value stops with a message that lists the right ones:

```js
try {
  az.person({ city: 'Paris' })
} catch (error) {
  console.log(error.message)   // Unknown city "Paris". Use: Bakı, Sumqayıt, …
}
```

`city` and `region` work in every type marked "place" below. The regions are the 14 economic regions, for example `Qarabağ` or `Lənkəran-Astara`. Big cities come up more often, as in real life.

## 5. Every type

Dates and times are ISO texts in UTC. Baku is 4 hours ahead. Prices are in AZN. Records with a price also have `currency: 'AZN'`.

### People

| Type | Options | What it gives |
|---|---|---|
| `person` | place, `gender`, `minAge`, `maxAge`, `surname`, `fatherName`, `maritalStatus`, `children`, `home` | One person |
| `family` | place, `children` (0–10), `surname` | `surname`, `address`, `members` with a `role`: ata, ana, oğul, qız |
| `student` | same as `person` | A person plus `faculty`, `programme`, `year`, `group`, `grades`, `average`, `scholarship` |

The fields of a person:

| Group | Fields |
|---|---|
| Name | `firstName` `lastName` `patronymic` `fullName` `officialName` `initials` `cyrillicName` `asciiName` |
| Life | `gender` `birthDate` `age` `zodiac` `maritalStatus` `children` |
| Contact | `phone` `operator` `email` `username` |
| Work and study | `occupation` `job` `sector` `company` `salary` `education` `university` |
| Personal | `languages` `hobbies` `bloodType` `height` `weight` |
| Place | `address` (every field is in the next table) |
| Account | `registeredAt` `active` |

`null` means "does not apply". For example, children under 13 have no phone or email. Set `minAge: 0` to include children.

Write `surname` in the male form, `Əliyev`. Women get `Əliyeva` automatically.

### Contacts and places

| Type | Options | What it gives |
|---|---|---|
| `address` | place | `country` `region` `city` `cityEn` `cityRu` `district` `area` `metro` `street` `building` `entrance` `floor` `apartment` `postcode` `latitude` `longitude` `landmark` `full` |
| `city` | place | One of 72 cities: `name` `en` `ru` `region` `postcode` `areaCode` `latitude` `longitude` |
| `phone` | `operator`: Azercell, Bakcell, Nar, Naxtel | `number` `national` `e164` `digits` `kind` `operator` |
| `landline` | place | Same as `phone`, with the area code of the city |
| `email` | `name` | A text, such as `nigar.quliyeva@example.com` |

`district`, `area` and `metro` are filled only for Bakı. Coordinates are within about 1 km of the city centre, so they do not match the street.

### Work

| Type | Options | What it gives |
|---|---|---|
| `company` | place, `sector` | `name` `brand` `legalForm` `sector` `slogan` `founded` `employees` `director` `phone` `email` `website` `opens` `closes` `workDays` `address` |
| `job` | place, `sector` | `title` `sector` `company` `city` `salaryMin` `salaryMax` `schedule` `experienceYears` `education` `languages` `requirements` `benefits` `postedAt` `deadline` |

Sectors: İnformasiya texnologiyaları, Dizayn və media, Səhiyyə, Təhsil, Maliyyə, Hüquq, Tikinti, Sənaye, Nəqliyyat və logistika, Ticarət, Turizm və iaşə, Xidmət, Kənd təsərrüfatı, Energetika, Telekommunikasiya, Sığorta, İdman, Mədəniyyət və incəsənət, Ekologiya, Daşınmaz əmlak, Avtomobil, Qida sənayesi.

### Selling

| Type | Options | What it gives |
|---|---|---|
| `product` | `category` | `name` `slug` `category` `description` `price` `oldPrice` `discount` `unit` `color` `size` `stock` `rating` `reviewCount` `warrantyMonths` `addedAt` |
| `order` | place, `category` | `customer` `items` `status` `subtotal` `delivery` `total` `payment` `paid` `note` `createdAt` `deliveredAt` `address`. The totals add up |
| `service` | place, `category` | A listing by a local professional: `title` `category` `description` `priceType` `price` `per` `experienceYears` `provider` `city` `region` `comesToYou` `photos` `views` `rating` `status` `createdAt` |
| `vehicle` | place, `make` | `title` `make` `model` `year` `body` `color` `engine` `fuel` `gearbox` `mileage` `owners` `price` `condition` `credit` `barter` `features` `city` `createdAt`. Older cars are cheaper |
| `property` | place, `deal`: satış, kirayə | `title` `deal` `type` `rooms` `area` `landArea` `floor` `floors` `price` `pricePer` `repair` `heating` `documents` `furnished` `features` `address` `createdAt` |
| `dish` | `group` | `name` `slug` `group` `ingredients` `price` `cookingMinutes` `portionGrams` `calories` `spicy` `vegetarian` `available` |

- Product categories: Elektronika, Məişət texnikası, Geyim, Ayaqqabı, Ev və mebel, Mətbəx, Ərzaq, Gözəllik, Uşaq, İdman, Kitab, Avtomobil, Heyvanlar.
- Service categories: Təmir, Santexnik, Elektrik, Təmizlik, Məişət texnikası təmiri, Daşınma, Repetitor, Gözəllik, Foto və video, İT xidmətləri, Bağ və həyət, Tədbir.
- Dish groups: Plov, Dolma, Kabab, Şorba, Xəmir yeməyi, Balıq, Toyuq, İsti yemək, Səhər yeməyi, Salat, Şirniyyat, İçki.

### Activity

| Type | Options | What it gives |
|---|---|---|
| `review` | `rating` 1–5 | `rating` `title` `text` `author` `helpful` `verified` `reply` `createdAt`. The text fits the rating |
| `message` | `kind`: sual, cavab, təşəkkür, şikayət | `kind` `from` `text` `read` `sentAt` |
| `notification` | – | `text` `channel` `read` `sentAt` |
| `article` | – | `title` `slug` `category` `tags` `summary` `body` `author` `readingMinutes` `views` `publishedAt`. The body is filler and does not follow the title |
| `event` | place, `category` | `title` `category` `venue` `city` `startsAt` `durationMinutes` `price` `free` `capacity` `sold` `ageLimit` |
| `appointment` | place, `speciality` | `patient` `doctor` `speciality` `complaint` `status` `room` `price` `startsAt` `durationMinutes` `firstVisit` |
| `transaction` | – | `category` `direction` `amount` `method` `counterparty` `status` `createdAt` |
| `trip` | `from`, `to` (cities) | `from` `to` `distanceKm` `durationMinutes` `price` `class` `driver` `passenger` `rating` `status` `departsAt` `arrivesAt`. Distances are estimates |

### Other

| Type | Options | What it gives |
|---|---|---|
| `weather` | place, `date` | `city` `date` `high` `low` `sky` `humidity` `windKmh` `windDirection`. It fits the season, but it is not real weather |
| `holiday` | `year` | `date` `name` `en` `dayOff` `weekday`. Ramazan and Qurban are missing, because their dates move every year |
| `color` | – | `name` `en` `hex` |
| `sentence`, `proverb` | – | A text |
| `paragraph` | `sentences` | A text |
| `hardText` | `case` | `case` `value` `why`. See [step 10](#10-find-bugs-with-hard-texts) |

## 6. Your own shape

Your table probably has other field names. Write them on the left, and where the value comes from on the right:

```js
const row = az.custom({
  ad_soyad: 'person.fullName',
  şəhər: 'person.address.city',
  telefon: 'person.phone',
  maşın: 'vehicle.title',
  rol: (faker) => faker.pick(['admin', 'istifadəçi']),
  bal: (faker) => faker.int(1, 100),
  ölkə: () => 'AZ',
})
```

Paths that start with the same type use the same record. Here the name, city and phone belong to one person.

For many rows:

```js
const rows = Array.from({ length: 50 }, () => az.custom({ ad: 'person.fullName', iş: 'person.job' }))
```

Small helpers for your functions:

| Helper | Result |
|---|---|
| `int(1, 6)` | A whole number from 1 to 6 |
| `pick(list)` | One item |
| `some(list, 3)` | Three different items |
| `chance(0.2)` | `true` in about 20% of calls |
| `past(30)`, `future(30)` | A time within the last or next 30 days |

Use these instead of `Math.random()`. Otherwise the seed cannot repeat your data.

## 7. Topics: linked tables

An app needs records that point at each other. A topic gives you several tables at once. In code it is called a scene:

```js
const shop = az.scene('shop', { size: 50 })

const order = shop.orders[0]
const customer = shop.customers.find((person) => person.id === order.customerId)
const lines = shop.orderItems.filter((item) => item.orderId === order.id)
```

There are 50 topics in 10 sectors. The [README](../README.en.md#the-50-topics) lists each one with its tables. In code, `az.topics` gives the list with Azerbaijani and English names, and `az.scenes` gives only the names.

- `size` is the number of main people or items (default 20). Other tables grow with it. A shop of 50 has 50 customers, 100 products and 100 orders.
- `city` and `region` work here too: `az.scene('clinic', { city: 'Şəki' })`.
- Links end with `Id`, and every link leads to a record that exists.
- Ratings of listings and products are worked out from their reviews. An item without reviews has `null`.
- Nobody reviews their own listing, and only delivered products get reviews.
- Some tables have a fixed length, for example the 12 films of `cinema` and the 28 medicines of `pharmacy`.
- `football` grows fast: every 16 teams make a league, and each pair plays twice. 100 teams give about 1,450 matches.

### Test logins

Every topic also has `accounts`, `signIns` and `loginTests`. The first five accounts are always `admin@`, `manager@`, `user@`, `blocked@` and `unverified@example.com`. The password is `Test1234!`, or your own: `az.scene('shop', { password: 'MyTest#2026' })`.

The best way to load them is through the sign-up code of your app, because it stores the password the right way:

```js
const { accounts, loginTests } = az.scene('shop', { size: 20 })

const signUp = async ({ email, password, fullName }) => {}   // your sign-up function here
for (const account of accounts) await signUp(account)

for (const { form, email, password, expected, why } of loginTests) {
  // type these into your form and compare its answer with "expected"
}
```

`expected` is one of `success`, `wrong-login`, `invalid`, `blocked`, `verify-email`, `already-exists` and `weak-password`. Your app can use other words. What matters is that it does the same thing.

If you load `accounts` as SQL, the `password` column is plain text. A login form will refuse it until you store a hash, because real apps never keep plain passwords. In Postgres, for an app that uses bcrypt:

```sql
create extension if not exists pgcrypto;
update shop_accounts set password = crypt(password, gen_salt('bf'));
```

In Supabase, users live in its own `auth` tables. Create them with `supabase.auth.admin.createUser({ email, password, email_confirm: true })` from a script on your computer, in a **test** project.

> **Never load these accounts into a live site.** Everyone can read the password.

## 8. Save as JSON, CSV or SQL

```js
import { writeFileSync } from 'node:fs'
import { toCSV, toSQL } from 'azfaker'

writeFileSync('people.json', JSON.stringify(az.many('person', 100), null, 2))
writeFileSync('people.csv', toCSV(az.many('person', 100), { bom: true }))
writeFileSync('shop.sql', toSQL(az.scene('shop'), { create: true }))
```

| Function | Option | Meaning |
|---|---|---|
| `toCSV` | `bom: true` | Excel shows ə, ş, ı correctly |
| | `separator: ';'` | For Excel with Russian or Azerbaijani settings |
| `toSQL` | `table: 'people'` | Table name, for a single list |
| | `create: true` | Adds `CREATE TABLE` |
| | `dialect` | `postgres` (default), `mysql` or `sqlite` |
| | `prefix: 'shop_'` | Goes in front of every table name |
| `toJSONL` | – | One record per line, for BigQuery, DuckDB or pandas |

For very big files use `csvChunks`, `sqlChunks`, `jsonChunks` or `jsonlChunks`. They take the same options and give the text in pieces:

```js
import { createWriteStream } from 'node:fs'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { csvChunks } from 'azfaker'

await pipeline(Readable.from(csvChunks(az.many('product', 5000))), createWriteStream('products.csv'))
```

Nested fields become flat. `address.city` stays `address.city` in CSV and becomes `address_city` in SQL. `createdAt` becomes `created_at`.

`CREATE TABLE` is a quick start for tests. It has no foreign keys or indexes. If you already have tables, leave `create` out and use `custom` to match your columns.

> **Load SQL only into a test database.** Check the connection address before you run it.

## 9. The page and the commands

### The page

```sh
npx azfaker serve
```

Open http://localhost:4321. If that port is busy, azfaker takes the next free one and prints the address. Stop it with Ctrl+C.

| Setting | Meaning |
|---|---|
| Folder | Where the files go. **Browse** shows the folders on your computer |
| Size | The number of main records, up to 20,000. For more, use the commands |
| Format | CSV, JSON, JSON Lines or SQL |
| City | Only people and places from one city. Topics without cities ignore it |
| Seed | The same seed gives the same files |
| Password | For the [test logins](#test-logins). Do not type a real one |
| Replace existing files | Off by default, so nothing is lost by accident |

The page can write files, so it is closed to everyone else. It listens only on your own computer, and every request needs a secret that only the open page has.

### The commands

```sh
npx azfaker topics
npx azfaker make hotel --out data
npx azfaker make hotel,school,health --size 500 --format csv --excel --out data
npx azfaker make all --size 1000 --seed 7 --format sql --create --out data
npx azfaker make clinic --set city=Şəki --out data
npx azfaker scene shop --size 5
npx azfaker list
npx azfaker person --count 100 --fields fullName,phone,address.city --format csv --excel --out people.csv
npx azfaker product --count 50 --set category=Ərzaq --format sql --table products --out products.sql
```

`make` saves `data/hotel/rooms.csv` and so on, one file for each table. In SQL each topic is one file, `data/hotel.sql`, and its tables are called `hotel_rooms`, `hotel_guests` and so on.

| Flag | Meaning |
|---|---|
| `-n`, `--count` | How many records (10) |
| `--size` | Size of a topic (20) |
| `-f`, `--format` | `json`, `jsonl`, `csv`, `sql` |
| `--fields` | Keep only these fields of a type |
| `--set name=value` | An option from [step 5](#5-every-type). Repeat it for more |
| `-s`, `--seed` | Repeatable data |
| `-o`, `--out` | For `make`, a folder. For a type, a file |
| `--force` | Replace files that already exist |
| `--create`, `--dialect`, `--table` | SQL settings from step 8 |
| `--excel` | CSV that opens correctly in Excel |
| `--password` | Password of the test logins (Test1234!) |
| `--port` | Port of the page (4321) |

In Windows PowerShell use `--out`, not `>`, because `>` can damage Azerbaijani letters.

## 10. Find bugs with hard texts

Most apps work with "Test User" and break with real text. `hardText` gives you the values that break them:

```js
import { data } from 'azfaker'

for (const [name, value, why] of data.hardTexts) {
  console.log(name, JSON.stringify(value), why)
}
```

| Try this | Cases | It should |
|---|---|---|
| Search | `no-diacritics`, `cyrillic`, `mixed-alphabet`, `decomposed`, `dotted-i` | Find `Şəki` when someone types `seki` |
| Forms | `extra-spaces`, `one-letter`, `empty`, `invisible`, `non-breaking-space` | Clean the text, or explain what is wrong |
| Layout | `long-word`, `long-text`, `emoji` | Not push the page sideways |
| Safety | `html`, `apostrophe` | Show the text as it is, and never run it |
| Export | `quotes`, `comma-and-newline`, `formula` | Give the same text back after import |

A test that goes through all of them:

```js
import assert from 'node:assert/strict'

const save = (name) => name.trim()          // your function here

for (const [name, value] of data.hardTexts) {
  assert.doesNotThrow(() => save(value), name)
}
```

## 11. Recipes

**Fill a Postgres or Supabase test database**

```sh
npx azfaker make marketplace --size 100 --seed 7 --format sql --create --out seed
```

Paste `seed/marketplace.sql` into the SQL editor of your **test** project, or run it with `psql "$TEST_DATABASE_URL" -f seed/marketplace.sql`.

**A test for a sign-up form**

```js
import { test } from 'node:test'

test('accepts Azerbaijani names', () => {
  const az = createFaker({ seed: 'signup' })
  for (const person of az.many('person', 200)) {
    assert.match(person.fullName, /^[\p{L} -]+$/u)   // your check here
  }
})
```

**A mock API without a server**

```js
import { createServer } from 'node:http'

const listings = createFaker({ seed: 7 }).many('service', 200)
const server = createServer((request, response) => {
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.end(JSON.stringify(listings))
})
// server.listen(3000)
```

**A page with 3 good and 2 bad reviews**

```js
const reviews = [5, 5, 4, 2, 1].map((rating) => az.review({ rating }))
```

**A big family from Lənkəran**

```js
az.family({ city: 'Lənkəran', children: 5, surname: 'Əliyev' })
```

**In a web page, without a build step**

Copy the `src` folder next to your page:

```html
<script type="module">
  import { createFaker } from './src/index.js'
  document.body.textContent = createFaker().person().fullName
</script>
```

## 12. Text helpers and raw lists

```js
import { formatDate, lower, slugify, toAscii, toCyrillic, upper } from 'azfaker'

upper('işıq')               // 'İŞIQ'
lower('IŞIQ')               // 'ışıq'
toAscii('Şəki')             // 'Seki'
slugify('Göy qurşağı!')     // 'goy-qursagi'
toCyrillic('Salam')         // 'Салам'
formatDate('2026-03-20')    // '20 mart 2026'
```

Every list is in `data`, for example `data.cities`, `data.dishes`, `data.holidays`, `data.maleNames`.

## 13. Problems and answers

| Problem | Answer |
|---|---|
| Excel shows `É™` instead of `ə` | Use `--excel`, or `bom: true` in code |
| Everything is in one Excel column | Use `separator: ';'` in code |
| My form refuses the phone numbers | Some forms do not accept `000` after the operator code. Use `createFaker({ realisticPhones: true })` or `--realistic-phones`. Those numbers may belong to real people, so turn off SMS and calls first |
| The same seed gives other data | The order of calls, the options or the azfaker version changed |
| I need a FIN, a card number or a VÖEN | azfaker does not make them. For payments, use the test cards of your payment provider |
| I need `require` | azfaker is an ES module. Use `import`, or `await import('azfaker')` in older files |
| Is this safe for passwords or tokens? | No. The random numbers are predictable |
