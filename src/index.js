import * as people from './data/people.js'
import * as places from './data/places.js'
import * as things from './data/things.js'
import * as texts from './data/texts.js'
import * as topicLists from './data/topics.js'
import { createRandom } from './random.js'
import { createAccounts, createExtras, defaultPassword } from './extras.js'
import { createScenes } from './scenes.js'
import { createTopics } from './topics.js'
import { lower, slugify, toAscii, toCyrillic, upper } from './text.js'

export { defaultPassword } from './extras.js'
export { csvChunks, flatten, jsonChunks, jsonlChunks, sqlChunks, toCSV, toJSONL, toSQL } from './export.js'
export { lower, slugify, toAscii, toCyrillic, upper } from './text.js'
export const data = { ...people, ...places, ...things, ...texts, ...topicLists }

const { sectors, topics } = topicLists
const DAY = 86400000
const money = (value) => Math.round(value * 100) / 100
const isoDay = (date) => date.toISOString().slice(0, 10)
const round = (value, step) => Math.round(value / step) * step
const female = (surname) => /[oe]v$/.test(surname) ? `${surname}a` : surname
const plainKey = (text) => slugify(String(text))

export function formatDate(value) {
  const date = new Date(value)
  return `${date.getUTCDate()} ${places.months[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}

function kilometres(a, b) {
  const rad = Math.PI / 180
  const h = Math.sin((b.latitude - a.latitude) * rad / 2) ** 2 +
    Math.cos(a.latitude * rad) * Math.cos(b.latitude * rad) * Math.sin((b.longitude - a.longitude) * rad / 2) ** 2
  return 12742 * Math.asin(Math.sqrt(h))
}

export function createFaker({ seed, now, realisticPhones = false } = {}) {
  const random = createRandom(seed ?? Math.floor(Math.random() * 2 ** 32))
  const { int, real, chance, pick, some, weighted } = random
  // With a seed, "today" is fixed too. Otherwise ages and dates would change from day to day.
  const today = new Date(now ?? (seed === undefined ? Date.now() : '2026-01-01T12:00:00Z'))
  if (Number.isNaN(today.getTime())) throw new TypeError('"now" is not a valid date')
  const usedEmails = new Set()

  // --- small helpers ---

  const at = (days) => {
    const date = new Date(today.getTime() + days * DAY)
    date.setUTCHours(int(5, 17), // 09:00–21:59 in Baku
      int(0, 59), int(0, 59), 0)
    return date.toISOString()
  }
  const past = (days = 365) => at(-int(1, days))
  const future = (days = 60) => at(int(1, days))

  function choose(items, wanted, what, key = (item) => item) {
    if (wanted === undefined) return pick(items)
    const found = items.filter((item) => plainKey(key(item)) === plainKey(wanted))
    if (!found.length) throw new TypeError(`Unknown ${what} "${wanted}". Use: ${[...new Set(items.map(key))].join(', ')}`)
    return pick(found)
  }

  function findCity(wanted, region) {
    if (wanted !== undefined) {
      const key = plainKey(wanted)
      const found = places.cities.find((city) => plainKey(city.name) === key || plainKey(city.en) === key || city.ru === wanted)
      if (!found) throw new TypeError(`Unknown city "${wanted}". Use: ${places.cities.map((city) => city.name).join(', ')}`)
      return found
    }
    let pool = places.cities
    if (region !== undefined) {
      pool = pool.filter((city) => plainKey(city.region) === plainKey(region))
      if (!pool.length) throw new TypeError(`Unknown region "${region}". Use: ${[...new Set(places.cities.map((city) => city.region))].join(', ')}`)
    }
    return weighted(pool.map((city) => [city, places.cityWeights[city.name] ?? 1]))
  }

  // --- places and contacts ---

  // "000" after the operator code keeps the shape right without pointing at an ordinary subscriber's number.
  const subscriber = () => {
    const start = realisticPhones ? `${int(2, 9)}${int(0, 9)}${int(0, 9)}` : '000'
    return [start, String(int(0, 99)).padStart(2, '0'), String(int(0, 99)).padStart(2, '0')]
  }
  const phoneFormats = (code, [a, b, c], kind, operator) => ({
    number: `+994 ${code} ${a} ${b} ${c}`,
    national: `0${code} ${a} ${b} ${c}`,
    e164: `+994${code}${a}${b}${c}`,
    digits: `0${code}${a}${b}${c}`,
    kind,
    operator,
  })
  function phone({ operator } = {}) {
    const [name, codes] = operator === undefined
      ? weighted(places.operators.map((item) => [item, item[2]]))
      : choose(places.operators, operator, 'operator', (item) => item[0])
    return phoneFormats(pick(codes), subscriber(), 'mobil', name)
  }
  const landline = ({ city, region } = {}) => phoneFormats(findCity(city, region).areaCode, subscriber(), 'şəhər', null)

  function address({ city: wanted, region } = {}) {
    const city = findCity(wanted, region)
    const district = city.name === 'Bakı' ? pick(places.bakuDistricts) : null
    const metro = district?.metro.length && chance(0.7) ? pick(district.metro) : null
    const street = pick(places.streets)
    const building = `${int(1, 180)}${chance(0.15) ? pick(['A', 'B', 'C']) : ''}`
    const flat = chance(district ? 0.8 : 0.4)
    const floors = flat ? pick([5, 5, 9, 9, 12, 16, 18]) : null
    const parts = [`${city.name} şəhəri`, district && `${district.name} rayonu`, `${street} ${building}`]
    const apartment = flat ? int(1, floors * 8) : null
    if (apartment) parts.push(`mənzil ${apartment}`)
    return {
      country: 'Azərbaycan',
      region: city.region,
      city: city.name,
      cityEn: city.en,
      cityRu: city.ru,
      district: district?.name ?? null,
      area: district ? pick(district.areas) : null,
      metro,
      street,
      building,
      entrance: flat ? int(1, 6) : null,
      floor: flat ? int(1, floors) : null,
      apartment,
      postcode: city.postcode,
      latitude: Number((city.latitude + real(-0.01, 0.01)).toFixed(5)),
      longitude: Number((city.longitude + real(-0.01, 0.01)).toFixed(5)),
      landmark: metro ? `"${metro}" metrosunun yaxınlığı` : `${pick(places.landmarks)} yaxınlığı`,
      full: `${parts.filter(Boolean).join(', ')}, ${city.postcode}`,
    }
  }

  function email({ name } = {}) {
    const base = slugify(name ?? personName()).replace(/-/g, pick(['.', '_', ''])) || 'user'
    let result = `${base}@example.com`
    while (usedEmails.has(result)) result = `${base}${int(1, 99999)}@example.com`
    usedEmails.add(result)
    return result
  }

  // --- people ---

  function person({ gender, minAge = 18, maxAge = 75, city, region, surname, fatherName, home, maritalStatus, children } = {}) {
    if (!(minAge >= 0 && maxAge >= minAge && maxAge <= 110)) throw new RangeError('Ages must be 0–110, and minAge must not be above maxAge')
    const sex = gender === undefined ? pick(['kişi', 'qadın']) : { male: 'kişi', female: 'qadın' }[gender] ?? choose(['kişi', 'qadın'], gender, 'gender')
    const man = sex === 'kişi'
    const age = int(Math.ceil(minAge), Math.floor(maxAge))
    const birth = new Date(Date.UTC(today.getUTCFullYear() - age, today.getUTCMonth(), today.getUTCDate() - int(0, 364)))
    const firstName = pick(man ? people.maleNames : people.femaleNames)
    const stem = surname ?? pick(people.surnames)
    const lastName = man ? stem : female(stem)
    const father = fatherName ?? pick(people.maleNames)
    const patronymic = `${father} ${man ? 'oğlu' : 'qızı'}`
    const where = home ?? address({ city, region })

    const status = age < 6 ? 'uşaq' : age < 18 ? 'şagird' : age < 22 && chance(0.7) ? 'tələbə' : age >= 65 ? 'təqaüdçü' : chance(0.9) ? 'işləyir' : 'işsiz'
    const canHaveDegree = age >= 22
    const job = status === 'işləyir' ? pick(people.jobs.filter((item) => canHaveDegree || !item.degree)) : null
    const degree = job?.degree || (canHaveDegree && chance(0.3))
    const education = age < 6 ? null : age < 18 ? 'məktəbli' : status === 'tələbə' ? 'natamam ali' : degree ? (age >= 24 && chance(0.25) ? 'magistr' : 'bakalavr') : pick(['orta', 'orta', 'peşə'])
    const married = maritalStatus ?? (age < 20 ? 'subay' : weighted(age < 28 ? [['subay', 7], ['evli', 3]] : age < 60 ? [['evli', 8], ['subay', 1], ['boşanmış', 1]] : [['evli', 7], ['dul', 2], ['boşanmış', 1]]))
    const family = children ?? (married === 'subay' ? 0 : Math.min(weighted([[0, 1], [1, 3], [2, 4], [3, 2], [4, 0.5]]), Math.max(0, Math.floor((age - 19) / 2))))
    const online = age >= 13
    const height = age >= 18 ? int(man ? 164 : 153, man ? 193 : 178) : null
    const [day, sign] = people.zodiac[birth.getUTCMonth()]
    const created = online ? past(900) : null
    const mobile = online ? phone() : null

    return {
      firstName,
      lastName,
      patronymic,
      fullName: `${firstName} ${lastName}`,
      officialName: `${lastName} ${firstName} ${patronymic}`,
      initials: `${firstName[0]}.${lastName[0]}.`,
      cyrillicName: toCyrillic(`${firstName} ${lastName}`),
      asciiName: toAscii(`${firstName} ${lastName}`),
      gender: sex,
      birthDate: isoDay(birth),
      age,
      zodiac: birth.getUTCDate() < day ? sign : people.zodiac[(birth.getUTCMonth() + 1) % 12][1],
      maritalStatus: married,
      children: family,
      phone: mobile?.number ?? null,
      operator: mobile?.operator ?? null,
      email: online ? email({ name: `${firstName} ${lastName}` }) : null,
      username: online ? `${slugify(firstName).replace(/-/g, '')}_${slugify(lastName).replace(/-/g, '').slice(0, 5)}${int(1, 999)}` : null,
      occupation: status,
      job: job?.title ?? null,
      sector: job?.sector ?? null,
      company: job ? companyName(job.sector).name : null,
      salary: job ? round(int(job.min, job.max), 10) : null,
      education,
      university: ['bakalavr', 'magistr', 'natamam ali'].includes(education) ? pick(people.universities) : null,
      languages: ['azərbaycan', ...(age >= 7 ? some(people.languages, int(0, 3)) : [])],
      hobbies: age >= 5 ? some(people.hobbies, int(1, 4)) : [],
      bloodType: weighted(people.bloodTypes),
      height,
      weight: height ? round((height / 100) ** 2 * real(19, 30), 1) : null,
      address: where,
      registeredAt: created,
      active: online ? chance(0.85) : false,
    }
  }

  // Shared surname and address, and patronymics that come from the father's name.
  function family({ city, region, children = int(1, 4), surname = pick(people.surnames) } = {}) {
    if (!Number.isInteger(children) || children < 0 || children > 10) throw new RangeError('"children" must be a whole number from 0 to 10')
    const home = address({ city, region })
    const shared = { home, maritalStatus: 'evli', children }
    const mother = person({ ...shared, gender: 'qadın', minAge: 26 + children * 2, maxAge: 50, surname: chance(0.6) ? surname : undefined })
    const father = person({ ...shared, gender: 'kişi', minAge: mother.age, maxAge: mother.age + 8, surname })
    const kids = Array.from({ length: children }, () => person({ home, surname, fatherName: father.firstName, maritalStatus: 'subay', children: 0, minAge: 0, maxAge: Math.min(17, mother.age - 20) }))
    return {
      surname,
      address: home,
      members: [
        { role: 'ata', ...father },
        { role: 'ana', ...mother },
        ...kids.sort((a, b) => b.age - a.age).map((child) => ({ role: child.gender === 'kişi' ? 'oğul' : 'qız', ...child })),
      ],
    }
  }

  function student(options = {}) {
    const base = person({ minAge: 18, maxAge: 23, ...options })
    const faculty = pick(people.faculties)
    const grades = some(people.subjects, 5).map((subject) => ({ subject, score: int(45, 100) }))
    const programme = pick(faculty.programmes)
    return {
      ...base,
      occupation: 'tələbə', job: null, sector: null, company: null, salary: null, education: 'natamam ali',
      university: base.university ?? pick(people.universities),
      faculty: faculty.name,
      programme,
      year: Math.min(4, Math.max(1, base.age - 17)),
      group: `${upper(slugify(programme).slice(0, 3))}${int(1, 4)}${int(1, 9)}`,
      grades,
      average: Math.round(grades.reduce((sum, { score }) => sum + score, 0) / grades.length * 10) / 10,
      scholarship: grades.every(({ score }) => score >= 71),
    }
  }

  // --- work and business ---

  function companyName(wanted) {
    const sector = choose(Object.keys(things.sectorWords), wanted, 'sector')
    const legalForm = weighted([['MMC', 8], ['ASC', 1], ['QSC', 1]])
    const brand = `${pick(things.companyWords)} ${pick(things.sectorWords[sector])}`
    return { name: `"${brand}" ${legalForm}`, brand, legalForm, sector }
  }

  function company({ sector, city, region } = {}) {
    const title = companyName(sector)
    const where = address({ city, region })
    const site = slugify(title.brand)
    const [opens, closes] = pick([['09:00', '18:00'], ['10:00', '19:00'], ['08:00', '17:00'], ['10:00', '22:00']])
    return {
      ...title,
      slogan: pick(things.slogans),
      founded: int(1995, today.getUTCFullYear() - 1),
      employees: weighted([[int(2, 10), 5], [int(11, 50), 4], [int(51, 250), 2], [int(251, 3000), 0.5]]),
      director: `${pick(people.maleNames)} ${pick(people.surnames)}`,
      phone: landline({ city: where.city }).number,
      email: `info@${site}.example`,
      website: `https://${site}.example`,
      opens,
      closes,
      workDays: pick(['B.e–C.', 'B.e–Ş.', 'Hər gün']),
      address: where,
    }
  }

  function job({ sector, city, region } = {}) {
    const pool = sector === undefined ? people.jobs : people.jobs.filter((item) => plainKey(item.sector) === plainKey(sector))
    if (!pool.length) choose(people.jobs, sector, 'sector', (item) => item.sector)
    const role = pick(pool)
    const from = round(int(role.min, (role.min + role.max) / 2), 50)
    const experience = pick([0, 1, 1, 2, 3, 5])
    return {
      title: role.title,
      sector: role.sector,
      company: companyName(role.sector).name,
      city: findCity(city, region).name,
      salaryMin: from,
      salaryMax: from + round(int(100, Math.max(200, role.max - from)), 50),
      currency: 'AZN',
      schedule: pick(['tam ştat', 'tam ştat', 'yarım ştat', 'növbəli', 'uzaqdan']),
      experienceYears: experience,
      education: role.degree ? 'ali' : 'vacib deyil',
      languages: ['azərbaycan', ...some(people.languages.slice(0, 2), int(0, 2))],
      requirements: some(['məsuliyyətli olmaq', 'komanda ilə işləmək', 'kompüter bilikləri', 'ünsiyyət bacarığı', 'vaxtı düzgün bölmək', 'sürücülük bacarığı'], 3),
      benefits: some(['rəsmi əmək müqaviləsi', 'nahar', 'tibbi sığorta', 'mükafat', 'təlimlər', 'nəqliyyat xərci'], int(1, 4)),
      postedAt: past(30),
      deadline: future(30).slice(0, 10),
    }
  }

  // --- shop ---

  function product({ category } = {}) {
    const item = choose(things.products, category, 'category', (product) => product.category)
    const price = item.max < 40 ? money(real(item.min, item.max)) : round(int(item.min, item.max), 1) - 0.01
    const discount = chance(0.3) ? pick([5, 10, 15, 20, 25, 30, 50]) : 0
    const hasColor = !['Ərzaq', 'Kitab', 'Gözəllik', 'Heyvanlar', 'Avtomobil'].includes(item.category)
    return {
      name: item.name,
      slug: `${slugify(item.name)}-${int(100, 9999)}`,
      category: item.category,
      description: `${item.name}. ${pick(['Yeni məhsuldur.', 'Ən çox satılanlardandır.', 'Hədiyyə üçün uyğundur.', 'Gündəlik istifadə üçündür.'])} ${pick(['Çatdırılma var.', 'Mağazadan götürmək olar.', 'Bakı daxilində çatdırılma pulsuzdur.'])}`,
      price: money(price * (1 - discount / 100)),
      oldPrice: discount ? money(price) : null,
      discount,
      currency: 'AZN',
      unit: item.unit,
      color: hasColor ? pick(things.colors).name : null,
      size: item.category === 'Geyim' ? pick(['XS', 'S', 'M', 'L', 'XL', 'XXL']) : item.category === 'Ayaqqabı' ? String(int(36, 45)) : null,
      stock: chance(0.1) ? 0 : int(1, 250),
      rating: Math.round(real(3, 5) * 10) / 10,
      reviewCount: int(0, 400),
      warrantyMonths: ['Elektronika', 'Məişət texnikası'].includes(item.category) ? pick([12, 24, 36]) : 0,
      addedAt: past(700),
    }
  }

  function orderFrom(lines, shipTo) {
    const subtotal = money(lines.reduce((sum, line) => sum + line.total, 0))
    const status = weighted([['çatdırılıb', 6], ['yoldadır', 2], ['hazırlanır', 2], ['yeni', 1], ['ləğv edilib', 1], ['qaytarılıb', 0.5]])
    const delivery = subtotal >= 50 ? 0 : pick([2, 3, 5])
    const payment = pick(['kart', 'kart', 'nağd', 'hissə-hissə'])
    const createdAt = past(['yeni', 'hazırlanır', 'yoldadır'].includes(status) ? 3 : 365)
    return {
      status,
      subtotal,
      delivery,
      total: money(subtotal + delivery),
      currency: 'AZN',
      payment,
      paid: status !== 'ləğv edilib' && status !== 'qaytarılıb' && (payment !== 'nağd' || status === 'çatdırılıb'),
      note: chance(0.25) ? pick(['Qapıya çatanda zəng edin.', 'Axşam 6-dan sonra gətirin.', 'Mühafizəçiyə verin.', 'Hədiyyə qablaşdırması olsun.']) : null,
      createdAt,
      deliveredAt: status === 'çatdırılıb' ? new Date(Math.min(new Date(createdAt).getTime() + int(2, 96) * 3600000, today.getTime())).toISOString() : null,
      address: shipTo,
    }
  }
  const orderLine = (item) => {
    const quantity = weighted([[1, 6], [2, 3], [3, 1]])
    return { name: item.name, unit: item.unit ?? 'porsiya', price: item.price, quantity, total: money(item.price * quantity) }
  }
  function order({ city, region, category } = {}) {
    const customer = person({ city, region })
    const items = Array.from({ length: int(1, 5) }, () => orderLine(product({ category })))
    return { customer: { fullName: customer.fullName, phone: customer.phone, email: customer.email }, items, ...orderFrom(items, customer.address.full) }
  }

  // --- listings ---

  function service({ category, city, region } = {}) {
    const item = choose(things.services, category, 'category', (entry) => entry.category)
    const where = findCity(city, region)
    const price = item.max < 20 ? int(Math.ceil(item.min), item.max) : round(int(item.min, item.max), 5)
    const kind = weighted([['sabit', 5], ['başlayır', 3], ['razılaşma ilə', 2]])
    const years = int(1, 25)
    return {
      title: item.name,
      category: item.category,
      description: `${item.name}. ${years} il təcrübə. ${pick(['Zəmanət verilir.', 'Materialı özümüz alırıq.', 'Ünvana gəlirik.', 'Həftəsonu da işləyirik.'])}`,
      priceType: kind,
      price: kind === 'razılaşma ilə' ? null : price,
      currency: 'AZN',
      per: item.per,
      experienceYears: years,
      provider: pick(['fərdi usta', 'fərdi usta', 'şirkət']),
      city: where.name,
      region: where.region,
      comesToYou: chance(0.7),
      photos: int(0, 10),
      views: int(3, 5000),
      rating: Math.round(real(3, 5) * 10) / 10,
      status: weighted([['aktiv', 8], ['yoxlamada', 1], ['bitib', 1]]),
      createdAt: past(180),
    }
  }

  function vehicle({ make, city, region } = {}) {
    const model = choose(things.cars, make, 'make', (car) => car.make)
    const year = int(model.from, model.to)
    const age = Math.max(0, today.getUTCFullYear() - year)
    const where = findCity(city, region)
    const mileage = round(age * int(9000, 22000) + int(0, 9000), 100)
    return {
      title: `${model.make} ${model.model}, ${year}`,
      make: model.make,
      model: model.model,
      year,
      body: model.body,
      color: pick(things.colors.slice(0, 13)).name,
      engine: pick(model.engines),
      fuel: model.model === 'Prius' ? 'hibrid' : weighted([['benzin', 7], ['dizel', 2], ['qaz', 1]]),
      gearbox: age > 18 || model.make.startsWith('LADA') ? 'mexaniki' : weighted([['avtomat', 7], ['mexaniki', 2], ['robot', 1]]),
      mileage,
      owners: Math.min(6, 1 + Math.floor(age / int(3, 7))),
      price: Math.max(1500, round(model.price * 0.9 ** age * real(0.85, 1.15), 100)),
      currency: 'AZN',
      condition: age < 2 ? 'yeni kimi' : pick(['vuruğu yoxdur, rənglənməyib', 'bir detalı rənglənib', 'təmirə ehtiyacı var', 'vuruğu var']),
      credit: chance(0.25),
      barter: chance(0.2),
      features: some(['kondisioner', 'dəri salon', 'arxa kamera', 'lyuk', 'park radarı', 'ABS', 'oturacaqların isidilməsi', 'ksenon lampalar'], int(1, 6)),
      city: where.name,
      createdAt: past(90),
    }
  }

  function property({ deal, city, region } = {}) {
    const type = weighted([['yeni tikili', 5], ['köhnə tikili', 4], ['həyət evi', 2], ['ofis', 1]])
    const kind = choose(['satış', 'kirayə'], deal, 'deal')
    let where = address({ city, region })
    const rooms = type === 'həyət evi' ? int(3, 7) : weighted([[1, 2], [2, 4], [3, 4], [4, 1]])
    const area = Math.round(rooms * real(20, type === 'köhnə tikili' ? 27 : 38) + 12)
    const house = type === 'həyət evi'
    const floors = house ? int(1, 2) : type === 'köhnə tikili' ? pick([5, 9]) : int(9, 20)
    const floor = house ? null : int(1, floors)
    const apartment = house ? null : int(1, floors * 8)
    // The building decides the floor and flat, so the address has to follow it.
    where = {
      ...where, floor, apartment, entrance: house ? null : int(1, 6),
      full: [`${where.city} şəhəri`, where.district && `${where.district} rayonu`, `${where.street} ${where.building}`, apartment && `mənzil ${apartment}`, where.postcode].filter(Boolean).join(', '),
    }
    const metre = { Bakı: 2100, Xırdalan: 1100, Sumqayıt: 1200, Gəncə: 1050 }[where.city] ?? 700
    const price = metre * area * real(0.75, 1.5)
    const word = type === 'ofis' ? 'ofis' : house ? 'ev' : 'mənzil'
    return {
      title: `${rooms} otaqlı ${word}, ${area} m²`,
      deal: kind,
      type,
      rooms,
      area,
      landArea: house ? int(2, 12) : null,
      floor,
      floors,
      price: kind === 'satış' ? round(price, 500) : round(price / 200, 10),
      pricePer: kind === 'satış' ? null : 'ay',
      currency: 'AZN',
      repair: pick(['təmirsiz', 'orta təmir', 'yaxşı təmir', 'əla təmir']),
      heating: pick(['kombi', 'mərkəzi', 'yoxdur']),
      documents: pick(['çıxarış var', 'çıxarış var', 'müqavilə ilə']),
      furnished: chance(0.4),
      features: some(['lift', 'qaz', 'daimi su', 'eyvan', 'parking', 'kondisioner', 'internet', 'mühafizə', 'mətbəx mebeli'], int(2, 7)),
      address: where,
      createdAt: past(120),
    }
  }

  // --- everyday records ---

  function review({ rating = weighted([[5, 6], [4, 4], [3, 2], [2, 1], [1, 1]]) } = {}) {
    if (!texts.reviews[rating]) throw new RangeError('"rating" must be a whole number from 1 to 5')
    const createdAt = past(400)
    const reply = chance(0.3)
    return { rating, title: texts.reviewTitles[rating], text: pick(texts.reviews[rating]), author: personName(), helpful: int(0, 40), verified: chance(0.8), reply: reply ? (rating >= 4 ? pick(texts.replies.slice(0, 2)) : pick(texts.replies.slice(2))) : null, createdAt }
  }
  const personName = () => chance(0.5) ? `${pick(people.maleNames)} ${pick(people.surnames)}` : `${pick(people.femaleNames)} ${female(pick(people.surnames))}`

  function message({ kind } = {}) {
    const type = choose(Object.keys(texts.messages), kind, 'kind')
    return { kind: type, from: personName(), text: pick(texts.messages[type]), read: chance(0.7), sentAt: past(30) }
  }
  const notification = () => ({ text: pick(texts.notifications), channel: pick(['push', 'sms', 'email']), read: chance(0.6), sentAt: past(14) })

  function article() {
    const [title, category, tags] = pick(texts.articles)
    const body = Array.from({ length: int(3, 6) }, () => paragraph())
    return { title, slug: slugify(title), category, tags, summary: pick(texts.sentences), body: body.join('\n\n'), author: personName(), readingMinutes: Math.max(1, Math.round(body.join(' ').split(' ').length / 180)), views: int(10, 20000), publishedAt: past(500) }
  }

  function event({ category, city, region } = {}) {
    const item = choose(things.events, category, 'category', (entry) => entry.category)
    const price = item.max === 0 || chance(0.15) ? 0 : int(item.min, item.max)
    const capacity = pick([40, 80, 120, 300, 600, 1500])
    return { title: item.title, category: item.category, venue: item.venue, city: findCity(city, region).name, startsAt: `${future(90).slice(0, 10)}T${pick(['10:00', '14:00', '15:00', '16:00'])}:00.000Z`, durationMinutes: pick([60, 90, 120, 180]), price, free: price === 0, currency: 'AZN', capacity, sold: int(0, capacity), ageLimit: pick([0, 0, 6, 12, 16]) }
  }

  function appointment({ speciality, city, region } = {}) {
    const field = choose(things.specialities, speciality, 'speciality', (entry) => entry.name)
    const status = weighted([['təsdiqlənib', 4], ['başa çatıb', 5], ['gözləyir', 2], ['ləğv edilib', 1], ['gəlmədi', 0.5]])
    const done = ['başa çatıb', 'gəlmədi'].includes(status)
    const child = field.name === 'Pediatr'
    const patient = person({ city, region, ...(child ? { minAge: 0, maxAge: 17 } : {}) })
    return {
      patient: { fullName: patient.fullName, age: patient.age, gender: patient.gender, phone: patient.phone ?? phone().number },
      doctor: personName(),
      speciality: field.name,
      complaint: pick(field.complaints),
      status,
      room: int(1, 40),
      price: round(int(20, 90), 5),
      currency: 'AZN',
      startsAt: `${(done ? past(120) : future(30)).slice(0, 10)}T${String(int(5, 13)).padStart(2, '0')}:${pick(['00', '30'])}:00.000Z`,
      durationMinutes: pick([15, 30, 45]),
      firstVisit: chance(0.4),
    }
  }

  function transaction() {
    const item = pick(things.transactions)
    return { category: item.category, direction: item.direction === 'in' ? 'mədaxil' : 'məxaric', amount: money(real(item.min, item.max)), currency: 'AZN', method: pick(['kart', 'kart', 'köçürmə', 'nağd']), counterparty: item.sector === 'şəxs' ? personName() : companyName(item.sector || undefined).name, status: weighted([['uğurlu', 9], ['gözləyir', 1], ['uğursuz', 0.5]]), createdAt: past(180) }
  }

  function dish({ group } = {}) {
    const item = choose(things.dishes, group, 'group', (entry) => entry.group)
    return { name: item.name, slug: slugify(item.name), group: item.group, ingredients: item.ingredients, price: money(round(real(item.min, item.max), 0.5)), currency: 'AZN', cookingMinutes: item.minutes, portionGrams: round(int(150, 450), 10), calories: round(int(90, 750), 10), spicy: chance(0.15), vegetarian: !/əti|toyuq|kütüm|içalat|quyruq/.test(item.ingredients.join()), available: chance(0.9) }
  }

  function trip({ from, to } = {}) {
    const start = findCity(from)
    let end = findCity(to)
    while (to === undefined && end === start) end = findCity()
    // Roads are longer than a straight line. This is an estimate for tests, not navigation.
    const km = start === end ? real(2, 25) : kilometres(start, end) * 1.35
    const distance = Math.round(km * 10) / 10
    const minutes = Math.max(5, Math.round(km / (start === end ? 28 : 72) * 60))
    const departs = new Date(past(60))
    return { from: start.name, to: end.name, distanceKm: distance, durationMinutes: minutes, price: money(Math.max(2.5, km * (start === end ? 0.75 : 0.45))), currency: 'AZN', class: pick(['ekonom', 'komfort', 'biznes', 'minivan']), driver: `${pick(people.maleNames)} ${pick(people.surnames)}`, passenger: personName(), rating: chance(0.7) ? int(3, 5) : null, status: weighted([['başa çatıb', 8], ['ləğv edilib', 1]]), departsAt: departs.toISOString(), arrivesAt: new Date(departs.getTime() + minutes * 60000).toISOString() }
  }

  function weather({ city, region, date = past(365).slice(0, 10) } = {}) {
    const where = findCity(city, region)
    const month = new Date(date).getUTCMonth()
    if (Number.isNaN(month)) throw new TypeError(`"${date}" is not a valid date`)
    const usual = [4, 5, 8, 14, 20, 25, 28, 27, 23, 17, 11, 6][month]
    const high = Math.round(usual + real(1, 7))
    const low = Math.round(usual - real(3, 8))
    const sky = pick(low < 1 ? ['qar', 'buludlu', 'dumanlı', 'aydın'] : month > 4 && month < 9 ? ['günəşli', 'günəşli', 'az buludlu', 'yağış'] : ['buludlu', 'yağış', 'az buludlu', 'günəşli'])
    return { city: where.name, date, high, low, sky, humidity: int(35, 95), windKmh: int(3, where.name === 'Bakı' ? 65 : 35), windDirection: pick(['şimal', 'cənub', 'şərq', 'qərb', 'şimal-qərb', 'cənub-şərq']) }
  }

  function holiday({ year = today.getUTCFullYear() } = {}) {
    const item = pick(places.holidays)
    const date = `${year}-${item.date}`
    return { ...item, date, weekday: places.weekdays[new Date(date).getUTCDay()] }
  }

  // --- text ---

  const sentence = () => pick(texts.sentences)
  const paragraph = ({ sentences = int(3, 6) } = {}) => some(texts.sentences, sentences).join(' ')
  const proverb = () => pick(texts.proverbs)
  const color = () => ({ ...pick(things.colors) })
  function hardText({ case: wanted } = {}) {
    const [name, value, why] = choose(texts.hardTexts, wanted, 'case', (entry) => entry[0])
    return { case: name, value, why }
  }
  const city = ({ city: wanted, region } = {}) => ({ ...findCity(wanted, region) })

  const types = { person, family, student, address, city, phone, landline, email, company, job, product, order, service, vehicle, property, review, message, notification, article, event, appointment, transaction, dish, trip, weather, holiday, sentence, paragraph, proverb, color, hardText }

  function make(type, options) {
    if (!Object.hasOwn(types, type)) throw new TypeError(`Unknown type "${type}". Use: ${Object.keys(types).join(', ')}`)
    return types[type](options)
  }

  function many(type, count, options) {
    if (!Number.isInteger(count) || count < 0) throw new RangeError('"count" must be a whole number, 0 or more')
    return Array.from({ length: count }, (_, i) => {
      const record = make(type, options)
      return typeof record === 'object' ? { id: i + 1, ...record } : record
    })
  }

  // { ad: 'person.fullName', şəhər: 'person.address.city' }: both fields come from the same person.
  function custom(shape) {
    const records = {}
    return Object.fromEntries(Object.entries(shape).map(([key, value]) => {
      if (typeof value === 'function') return [key, value(faker)]
      if (typeof value !== 'string') return [key, value]
      const [type, ...path] = value.split('.')
      records[type] ??= { value: make(type) }
      const result = path.reduce((current, part) => {
        if (current === null) return null
        if (typeof current !== 'object' || !Object.hasOwn(current, part)) throw new TypeError(`"${value}" does not exist: there is no "${part}"`)
        return current[part]
      }, records[type].value)
      return [key, result]
    }))
  }

  const faker = { ...types, make, many, custom, types: Object.keys(types), pick, some, chance, int, past, future }
  const scenes = { ...createScenes(faker, { orderFrom, orderLine }), ...createTopics(faker, { real, weighted, today }) }
  faker.scenes = topics.map(({ name }) => name)
  faker.topics = topics.map((topic) => ({ ...topic, sectorAz: sectors[topic.sector].az, sectorEn: sectors[topic.sector].en }))
  const extras = createExtras(faker, { real, weighted, today })
  faker.scene = (name, { size = 20, password = defaultPassword, ...options } = {}) => {
    if (!Object.hasOwn(scenes, name)) throw new TypeError(`Unknown scene "${name}". Use: ${faker.scenes.join(', ')}`)
    if (!Number.isInteger(size) || size < 1) throw new RangeError('"size" must be a whole number, 1 or more')
    if (String(password) === '') throw new TypeError('"password" must not be empty')
    const tables = scenes[name](size, Object.keys(options).length ? options : undefined)
    for (const [title, records] of Object.entries(extras[name](tables, size))) {
      if (tables[title]) throw new Error(`Two tables called "${title}" in "${name}"`)
      tables[title] = records
    }
    return { ...tables, ...createAccounts(faker, tables, String(password), size) }
  }
  return faker
}

export default createFaker()
