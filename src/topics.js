// Forty more scenes. Each one returns tables that point at each other: hotelId leads to a row of "hotels".
import * as L from './data/topics.js'
import { cities } from './data/places.js'

const HOUR = 3600000
const money = (value) => Math.round(value * 100) / 100
const step = (value, size) => Math.round(value / size) * size
const sum = (records, key) => money(records.reduce((total, record) => total + record[key], 0))
const groupBy = (records, key) => {
  const groups = new Map()
  for (const record of records) groups.has(record[key]) ? groups.get(record[key]).push(record) : groups.set(record[key], [record])
  return (id) => groups.get(id) ?? []
}

export function createTopics(az, { real, weighted, today }) {
  const { pick, some, int, chance, past, future } = az
  const table = (count, make) => Array.from({ length: count }, (_, i) => ({ id: i + 1, ...make(i) }))
  const few = (size, share) => Math.max(2, Math.ceil(size / share))
  const day = (iso) => iso.slice(0, 10)
  // Never later than today, so finished things do not end in the future.
  const later = (iso, hours) => new Date(Math.min(new Date(iso).getTime() + hours * HOUR, today.getTime())).toISOString()
  const addDays = (date, days) => day(new Date(new Date(date).getTime() + days * 24 * HOUR).toISOString())
  const months = (count) => Array.from({ length: count }, (_, i) => day(new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - count + i, 1)).toISOString()))
  const yearsAgo = (date) => Math.floor((today - new Date(date)) / (365.25 * 24 * HOUR))
  const who = (options) => {
    const { fullName, gender, birthDate, age, phone, email, address, registeredAt } = az.person(options)
    return { fullName, gender, birthDate, age, phone, email, city: address.city, registeredAt }
  }
  const staff = (options) => {
    const { fullName, gender, age, phone, email, city } = who({ minAge: 22, maxAge: 62, ...options })
    return { fullName, gender, phone, email, city, experienceYears: int(0, age - 20) }
  }
  // An address of a whole building, without a flat number.
  const site = (options) => { const address = az.address(options); return { ...address, full: address.full.replace(/, mənzil \d+/, '') } }
  const people = (count, options) => table(count, () => who(options))
  // Rows for one day and place, such as "seat 14 is taken": each number is used once.
  const numbers = (from, to, count) => some(Array.from({ length: to - from + 1 }, (_, i) => from + i), count).sort((a, b) => a - b)
  const flat = (records) => records.map((record, i) => ({ id: i + 1, ...record }))

  return {
    // --- trade ---
    carmarket(size, place) {
      const sellers = table(few(size, 2), () => ({ ...who({ minAge: 20, ...place }), kind: pick(['şəxsi', 'şəxsi', 'avtosalon']) }))
      const cars = table(size, () => { const seller = pick(sellers); return { sellerId: seller.id, ...az.vehicle({ city: seller.city }) } })
      const offers = table(size * 3, () => { const car = pick(cars); return { carId: car.id, buyer: az.review().author, amount: step(car.price * real(0.75, 1), 50), message: pick(['Son qiymət nə olar?', 'Bu gün baxa bilərəm.', 'Barter maraqlıdır?', 'Nağd ödəyirəm.']), status: pick(['gözləyir', 'rədd edilib', 'qəbul edilib']), sentAt: later(car.createdAt, int(1, 500)) } })
      return { sellers, cars, offers }
    },
    warehouse(size, place) {
      const warehouses = table(few(size, 20), () => { const address = site(place); return { name: `${address.city} anbarı ${int(1, 99)}`, city: address.city, address: address.full, areaM2: step(int(200, 9000), 50), cold: chance(0.3), manager: az.review().author } })
      const suppliers = table(few(size, 8), () => { const { name, phone, email, address } = az.company(); return { name, phone, email, city: address.city } })
      const items = table(size, () => { const { name, category, unit, price } = az.product(); return { warehouseId: pick(warehouses).id, supplierId: pick(suppliers).id, name, category, unit, cost: money(price * 0.7), minStock: int(5, 40), shelf: `${pick([...'ABCDEF'])}-${int(1, 30)}` } })
      const movements = []
      const stocked = items.map((item) => {
        let stock = 0
        const times = Array.from({ length: int(4, 8) }, () => past(180)).sort()
        for (const movedAt of times) {
          const incoming = stock < 10 || chance(0.4)
          const quantity = incoming ? int(20, 200) : int(1, stock)
          stock += incoming ? quantity : -quantity
          movements.push({ id: movements.length + 1, itemId: item.id, kind: incoming ? 'mədaxil' : 'məxaric', quantity, stockAfter: stock, reason: incoming ? 'tədarükçüdən qəbul' : pick(['satış', 'satış', 'başqa anbara', 'silinmə']), movedAt })
        }
        return { ...item, stock, low: stock < item.minStock }
      })
      return { warehouses, suppliers, items: stocked, movements }
    },

    // --- health ---
    hospital(size, place) {
      const departments = table(L.departments.length, (i) => ({ name: L.departments[i], floor: 1 + i % 7, beds: int(10, 60), phoneExtension: 100 + i, head: az.review().author }))
      const doctors = table(Math.max(departments.length, few(size, 6)), (i) => ({ departmentId: departments[i % departments.length].id, ...staff({ minAge: 27 }), title: pick(['həkim', 'həkim', 'baş həkim köməkçisi', 'professor']) }))
      const byDepartment = groupBy(doctors, 'departmentId')
      const patients = table(size, () => { const { bloodType, height, weight } = az.person({ minAge: 18 }); return { ...who({ minAge: 0, maxAge: 90, ...place }), bloodType, height, weight, allergy: chance(0.2) ? pick(['penisillin', 'fındıq', 'toz', 'polen']) : null } })
        .map(({ height, weight, ...patient }) => patient.age >= 18 ? { ...patient, height, weight } : { ...patient, height: null, weight: null })
      const admissions = table(Math.ceil(size * 1.5), () => {
        const patient = pick(patients)
        const department = pick(departments.filter(({ name }) => (name === 'Pediatriya') === (patient.age < 18)))
        const admittedAt = past(300)
        const stillHere = chance(0.12)
        return { patientId: patient.id, departmentId: department.id, doctorId: pick(byDepartment(department.id)).id, diagnosis: pick(L.diagnoses.find(([name]) => name === department.name)[1].split(', ')), room: department.floor * 100 + int(1, 30), urgent: chance(0.35), admittedAt, dischargedAt: stillHere ? null : later(admittedAt, int(24, 340)), result: stillHere ? 'müalicə davam edir' : pick(['sağalıb', 'sağalıb', 'yaxşılaşıb', 'başqa klinikaya göndərilib']) }
      })
      const labResults = table(size * 4, () => {
        const admission = pick(admissions)
        const test = pick(L.labTests)
        const value = Math.round(real(test.low * 0.75, test.high * 1.2) * 10) / 10
        return { admissionId: admission.id, test: test.name, value, unit: test.unit, normalLow: test.low, normalHigh: test.high, flag: value < test.low ? 'aşağı' : value > test.high ? 'yüksək' : 'normal', takenAt: later(admission.admittedAt, int(1, 20)) }
      })
      return { departments, doctors, patients, admissions, labResults }
    },
    pharmacy(size, place) {
      const branches = table(few(size, 15), () => { const address = site(place); return { name: `${pick(['Şəfa', 'Loğman', 'Ümid', 'Sağlam', 'Nanə'])} aptek ${int(1, 60)}`, city: address.city, address: address.full, phone: az.landline({ city: address.city }).number, open24h: chance(0.25) } })
      const medicines = table(L.medicines.length, (i) => { const { min, max, ...medicine } = L.medicines[i]; return { ...medicine, price: money(real(min, max)), maker: pick(['yerli', 'Türkiyə', 'Almaniya', 'Sloveniya', 'Hindistan']), expiresAt: day(future(900)) } })
      const stock = flat(branches.flatMap((branch) => medicines.map((medicine) => ({ branchId: branch.id, medicineId: medicine.id, quantity: chance(0.08) ? 0 : int(1, 150) }))))
      const sales = table(size * 5, () => { const medicine = pick(medicines); const quantity = int(1, 3); return { branchId: pick(branches).id, medicineId: medicine.id, quantity, price: medicine.price, total: money(medicine.price * quantity), prescriptionShown: medicine.prescription, payment: pick(['kart', 'nağd']), soldAt: past(120) } })
      return { branches, medicines, stock, sales }
    },
    veterinary(size, place) {
      const owners = people(size, { minAge: 18, ...place })
      const pets = table(Math.ceil(size * 1.4), () => { const kind = pick(L.animals); const grams = real(kind.min, kind.max); return { ownerId: pick(owners).id, name: pick(kind.names), kind: kind.kind, breed: pick(kind.breeds), gender: pick(['erkək', 'dişi']), birthDate: day(past(365 * 12)), weightKg: grams < 1 ? Math.round(grams * 1000) / 1000 : Math.round(grams * 10) / 10, color: pick(['ağ', 'qara', 'boz', 'kürən', 'ala']), vaccinated: chance(0.75) } })
      const visits = table(size * 3, () => { const pet = pick(pets); const days = Math.max(1, Math.floor((today - new Date(pet.birthDate)) / (24 * HOUR)) - 1); return { petId: pet.id, vet: az.review().author, reason: pick(L.vetReasons), treatment: pick(['müayinə', 'dərman yazıldı', 'peyvənd vuruldu', 'sarğı qoyuldu', 'analiz götürüldü']), price: step(real(10, 120), 5), visitedAt: past(Math.min(700, days)) } })
      return { owners, pets, visits }
    },
    fitness(size, place) {
      const trainers = table(few(size, 8), () => ({ ...staff(place), speciality: pick(L.workouts) }))
      const members = table(size, () => { const [plan, days, price] = pick(L.memberships); const startsAt = day(past(400)); const endsAt = addDays(startsAt, days); return { ...who({ minAge: 14, maxAge: 68, ...place }), plan, price, startsAt, endsAt, active: endsAt >= day(today.toISOString()), goal: pick(['arıqlamaq', 'əzələ toplamaq', 'sağlam qalmaq', 'yarışa hazırlıq']) } })
      const classes = table(size, () => { const trainer = pick(trainers); return { trainerId: trainer.id, name: chance(0.6) ? trainer.speciality : pick(L.workouts), room: pick(['Zal 1', 'Zal 2', 'Hovuz', 'Açıq meydança']), startsAt: past(60), durationMinutes: pick([45, 60, 90]), capacity: pick([8, 12, 20]) } })
      const bookings = flat(classes.flatMap((lesson) => some(members, int(1, Math.min(lesson.capacity, 10))).map((member) => ({ classId: lesson.id, memberId: member.id, attended: chance(0.82), bookedAt: new Date(new Date(lesson.startsAt).getTime() - int(2, 72) * HOUR).toISOString() }))))
      return { trainers, members, classes, bookings }
    },

    // --- education ---
    school(size, place) {
      const teachers = table(Math.max(L.schoolSubjects.length, few(size, 12)), (i) => ({ ...staff(place), subject: L.schoolSubjects[i % L.schoolSubjects.length] }))
      const classes = table(Math.min(33, few(size, 20)), (i) => ({ name: `${i % 11 + 1}${'ABV'[Math.floor(i / 11)]}`, grade: i % 11 + 1, teacherId: pick(teachers).id, room: int(1, 60), shift: pick([1, 1, 2]) }))
      const pupils = table(size, (i) => { const room = classes[i % classes.length]; const age = room.grade + 5; const child = who({ minAge: age, maxAge: age, ...place }); const parent = az.person({ minAge: age + 22, maxAge: age + 40, ...place }); return { classId: room.id, fullName: child.fullName, gender: child.gender, birthDate: child.birthDate, age, parentPhone: parent.phone, bus: chance(0.2), hobby: pick(['şahmat', 'futbol', 'rəsm', 'musiqi', 'rəqs', 'robototexnika']) } })
      const marks = flat(pupils.flatMap((pupil) => some(teachers.slice(0, L.schoolSubjects.length), 6).map((teacher) => ({ pupilId: pupil.id, teacherId: teacher.id, subject: teacher.subject, mark: weighted([[5, 4], [4, 4], [3, 3], [2, 1]]), kind: pick(['gündəlik', 'KSQ', 'BSQ']), date: day(past(90)) }))))
      const absences = table(size, () => ({ pupilId: pick(pupils).id, date: day(past(90)), reason: pick(['xəstəlik', 'ailə səbəbi', 'üzürsüz']), lessons: int(1, 6) }))
      return { teachers, classes, pupils, marks, absences }
    },
    elearning(size, place) {
      const teachers = table(few(size, 8), () => staff(place))
      const courses = table(L.courses.length, (i) => ({ teacherId: pick(teachers).id, ...L.courses[i], level: pick(['başlanğıc', 'orta', 'qabaqcıl']), lessons: Math.round(L.courses[i].hours / 2), currency: 'AZN', language: pick(['az', 'az', 'ru', 'en']) }))
      const learners = people(size, { minAge: 14, maxAge: 60, ...place })
      const enrolments = flat(learners.flatMap((learner) => some(courses, int(1, 4)).map((course) => { const enrolledAt = past(365); const progress = chance(0.3) ? 100 : int(0, 99); return { learnerId: learner.id, courseId: course.id, paid: chance(0.1) ? 0 : course.price, lessonsDone: Math.floor(course.lessons * progress / 100), progress, score: progress === 100 ? int(55, 100) : null, certificate: progress === 100, enrolledAt, lastSeenAt: later(enrolledAt, int(1, 3000)) } })))
      const reviews = flat(enrolments.filter(({ progress }) => progress > 50 && chance(0.6)).map((item) => { const { rating, text } = az.review(); return { courseId: item.courseId, learnerId: item.learnerId, rating, text, createdAt: later(item.lastSeenAt, 5) } }))
      const own = groupBy(reviews, 'courseId')
      return { teachers, courses: courses.map((course) => { const list = own(course.id); return { ...course, rating: list.length ? Math.round(sum(list, 'rating') / list.length * 10) / 10 : null, reviewCount: list.length } }), learners, enrolments, reviews }
    },
    library(size, place) {
      const books = table(L.books.length, (i) => ({ ...L.books[i], language: pick(['az', 'az', 'az', 'ru']), pages: int(80, 620), copies: int(2, 12), shelf: `${pick([...'ABCDEF'])}${int(1, 40)}` }))
      const readers = table(size, () => ({ ...who({ minAge: 7, maxAge: 85, ...place }), category: pick(['şagird', 'tələbə', 'müəllim', 'digər']) })).map((reader) => ({ ...reader, category: reader.age < 18 ? 'şagird' : reader.category === 'şagird' ? 'digər' : reader.category }))
      const loans = table(size * 3, () => { const takenAt = day(past(200)); const dueAt = addDays(takenAt, 14); const now = day(today.toISOString()); const back = addDays(takenAt, int(2, 25)); const returnedAt = back <= now ? back : null; const end = returnedAt ?? now; const lateDays = Math.max(0, Math.round((new Date(end) - new Date(dueAt)) / (24 * HOUR))); return { bookId: pick(books).id, readerId: pick(readers).id, takenAt, dueAt, returnedAt, lateDays, fine: money(lateDays * 0.2) } })
      return { books, readers, loans }
    },

    // --- money and office ---
    loans(size, place) {
      const clients = table(size, () => { const { salary, occupation } = az.person({ minAge: 21, maxAge: 64 }); return { ...who({ minAge: 21, maxAge: 64, ...place }), occupation, monthlyIncome: salary ?? int(150, 500), score: int(300, 850) } })
      const loans = table(Math.ceil(size * 1.3), () => {
        const [purpose, min, max, rateMin, rateMax] = pick(L.loanPurposes)
        const amount = step(int(min, max), 100)
        const termMonths = purpose === 'ipoteka' ? pick([120, 180, 240, 300]) : pick([6, 12, 18, 24, 36, 48])
        const annualRate = int(rateMin, rateMax)
        const monthly = annualRate / 1200
        const ageMonths = int(1, Math.min(24, termMonths + 3))
        return { clientId: pick(clients).id, purpose, amount, currency: 'AZN', annualRate, termMonths, monthlyPayment: money(amount * monthly / (1 - (1 + monthly) ** -termMonths)), startedAt: months(ageMonths)[0], status: ageMonths > termMonths ? 'bağlanıb' : 'aktiv' }
      })
      const payments = flat(loans.flatMap((loan) => {
        let balance = loan.amount
        const start = new Date(loan.startedAt)
        const due = months(24).filter((month) => new Date(month) > start).slice(0, loan.termMonths)
        return due.map((dueAt, i) => {
          const interest = money(balance * loan.annualRate / 1200)
          const principal = i + 1 === loan.termMonths ? balance : money(Math.min(balance, loan.monthlyPayment - interest))
          balance = money(balance - principal)
          const lateDays = chance(0.12) ? int(1, 25) : 0
          return { loanId: loan.id, number: i + 1, dueAt, paidAt: addDays(dueAt, lateDays), lateDays, amount: money(principal + interest), interest, principal, balanceAfter: balance }
        })
      }))
      const paid = groupBy(payments, 'loanId')
      return { clients, loans: loans.map((loan) => { const balance = paid(loan.id).at(-1)?.balanceAfter ?? loan.amount; return { ...loan, balance, status: balance === 0 ? 'bağlanıb' : 'aktiv' } }), payments }
    },
    insurance(size, place) {
      const clients = people(size, { minAge: 18, ...place })
      const policies = table(Math.ceil(size * 1.5), () => { const kind = pick(L.insurances); const startsAt = day(past(500)); const endsAt = addDays(startsAt, kind.type === 'Səyahət sığortası' ? int(5, 30) : 365); return { clientId: pick(clients).id, type: kind.type, price: step(int(kind.min, kind.max), 5), cover: step(int(kind.coverMin, kind.coverMax), 500), currency: 'AZN', startsAt, endsAt, active: endsAt >= day(today.toISOString()), agent: az.review().author } })
      const claims = table(few(size, 2), () => { const policy = pick(policies); const kind = L.insurances.find(({ type }) => type === policy.type); const last = Math.min(new Date(policy.endsAt), today); const span = Math.max(0, Math.floor((last - new Date(policy.startsAt)) / (24 * HOUR))); const happenedAt = addDays(policy.startsAt, int(0, span)); const asked = step(policy.cover * real(0.02, 0.5), 10); const status = pick(['ödənilib', 'ödənilib', 'araşdırılır', 'rədd edilib']); return { policyId: policy.id, cause: pick(kind.causes), asked, paid: status === 'ödənilib' ? step(asked * real(0.6, 1), 10) : 0, status, happenedAt } })
      return { clients, policies, claims }
    },
    invoices(size, place) {
      const companies = table(few(size, 3), () => { const { name, sector, phone, email, address } = az.company(place); return { name, sector, phone, email, address: address.full } })
      const invoiceItems = []
      const invoices = table(size, (i) => {
        const sellerId = pick(companies).id
        const buyerId = sellerId % companies.length + 1
        const lines = some(L.invoiceLines, int(1, 5)).map((line) => { const price = money(real(line.min, line.max)); const quantity = line.max > 500 ? 1 : int(1, 20); return { invoiceId: i + 1, name: line.name, unit: line.unit, quantity, price, total: money(price * quantity) } })
        for (const line of lines) invoiceItems.push({ id: invoiceItems.length + 1, ...line })
        const net = sum(lines, 'total')
        const vat = money(net * 0.18)
        const issuedAt = day(past(300))
        const dueAt = addDays(issuedAt, pick([7, 15, 30]))
        const status = chance(0.75) ? 'ödənilib' : dueAt < day(today.toISOString()) ? 'gecikir' : 'gözləyir'
        const paidAt = addDays(issuedAt, int(0, 30))
        return { sellerId, buyerId, issuedAt, dueAt, net, vat, total: money(net + vat), currency: 'AZN', status, paidAt: status === 'ödənilib' ? (paidAt > day(today.toISOString()) ? day(today.toISOString()) : paidAt) : null }
      })
      return { companies, invoices, invoiceItems }
    },
    hr(size, place) {
      const departments = table(L.officeDepartments.length, (i) => ({ name: L.officeDepartments[i].name, floor: int(1, 9), budget: step(int(50000, 900000), 1000) }))
      const employees = table(size, () => { const department = pick(departments); const base = who({ minAge: 20, maxAge: 64, ...place }); return { departmentId: department.id, ...base, role: pick(L.officeDepartments[department.id - 1].roles), salary: step(int(500, 4500), 50), contract: pick(['müddətsiz', 'müddətsiz', 'müddətli', 'sınaq müddəti']), hiredAt: day(past(Math.min(3000, (base.age - 18) * 365))), remote: chance(0.2), vacationDaysLeft: int(0, 30) } })
      const leaves = table(size, () => { const startsAt = day(past(360)); const days = int(1, 21); return { employeeId: pick(employees).id, kind: pick(['məzuniyyət', 'məzuniyyət', 'xəstəlik', 'ödənişsiz']), startsAt, endsAt: addDays(startsAt, days - 1), days, status: pick(['təsdiqlənib', 'təsdiqlənib', 'rədd edilib']) } })
      // The deduction is a round 15% for tests. It is not a tax calculation.
      const payslips = flat(employees.flatMap((employee) => months(6).filter((month) => month >= employee.hiredAt).map((month) => { const bonus = chance(0.15) ? step(employee.salary * 0.2, 10) : 0; const gross = employee.salary + bonus; const deductions = money(gross * 0.15); return { employeeId: employee.id, month: month.slice(0, 7), base: employee.salary, bonus, gross, deductions, net: money(gross - deductions) } })))
      return { departments, employees, leaves, payslips }
    },

    // --- transport ---
    delivery(size, place) {
      const couriers = table(few(size, 6), () => ({ ...staff({ maxAge: 50, ...place }), vehicle: pick(['moped', 'avtomobil', 'velosiped', 'piyada']), rating: Math.round(real(3.6, 5) * 10) / 10, online: chance(0.6) }))
      const steps = ['qəbul edildi', 'çeşidləmə mərkəzində', 'yoldadır', 'çatdırıldı']
      const events = []
      const parcels = table(size * 2, (i) => {
        const courier = pick(couriers)
        const to = az.address({ city: courier.city })
        const createdAt = past(60)
        const reached = weighted([[4, 7], [3, 2], [2, 1], [1, 1]])
        let time = createdAt
        for (const status of steps.slice(0, reached)) { events.push({ parcelId: i + 1, status, place: status === 'çatdırıldı' ? to.city : pick([to.city, 'Bakı']), happenedAt: time }); time = later(time, real(1, 14)) }
        const weightKg = Math.round(real(0.1, 18) * 10) / 10
        return { courierId: courier.id, sender: az.review().author, receiver: az.review().author, receiverPhone: az.phone().number, content: pick(L.parcelContents), weightKg, fragile: chance(0.2), address: to.full, price: money(2.5 + weightKg * 0.35), currency: 'AZN', status: steps[reached - 1], createdAt }
      })
      return { couriers, parcels, trackingEvents: flat(events) }
    },
    flights(size, place) {
      const flights = table(few(size, 5), (i) => {
        const home = pick(L.airports.slice(0, 5))
        const away = pick(L.airports.filter(([name]) => name !== home[0]))
        const [from, to] = chance(0.5) ? [home, away] : [away, home]
        const km = Math.round(111 * Math.hypot(from[1] - to[1], (from[2] - to[2]) * Math.cos((from[1] + to[1]) * Math.PI / 360)))
        const minutes = Math.round(30 + km / 13)
        const departsAt = past(60)
        const seats = pick([72, 150, 180])
        const delayMinutes = chance(0.2) ? int(10, 180) : 0
        // Not limited by today: a flight that left on time also lands on time.
        return { code: `TEST ${100 + i}`, airline: pick(L.airlines), from: from[0], to: to[0], distanceKm: km, durationMinutes: minutes, departsAt, arrivesAt: new Date(new Date(departsAt).getTime() + (minutes + delayMinutes) * 60000).toISOString(), delayMinutes, status: delayMinutes ? 'gecikib' : 'vaxtında', gate: `${pick([...'ABC'])}${int(1, 20)}`, seats, basePrice: step(35 + km * 0.09, 5) }
      })
      const passengers = table(size, () => { const { fullName, gender, birthDate, age, phone, email } = who({ minAge: 0, maxAge: 85, ...place }); return { fullName, gender, birthDate, age, phone, email, citizenship: weighted([['Azərbaycan', 8], ['Türkiyə', 1], ['Gürcüstan', 1]]), miles: int(0, 60000) } })
      const taken = new Map()
      const tickets = table(size * 2, () => {
        const flight = pick(flights)
        const seat = (taken.get(flight.id) ?? 0) + 1
        taken.set(flight.id, seat)
        const business = seat <= 8
        return { flightId: flight.id, passengerId: pick(passengers).id, seat: `${Math.ceil(seat / 6)}${'ABCDEF'[(seat - 1) % 6]}`, class: business ? 'biznes' : 'ekonom', price: step(flight.basePrice * (business ? 2.4 : 1) * real(0.8, 1.4), 1), currency: 'AZN', bagKg: pick([0, 10, 23, 30]), checkedIn: chance(0.95), boughtAt: new Date(new Date(flight.departsAt).getTime() - int(1, 60) * 24 * HOUR).toISOString() }
      })
      // A bigger plane if more tickets were sold than the first one could hold.
      return { flights: flights.map((flight) => ({ ...flight, seats: Math.max(flight.seats, taken.get(flight.id) ?? 0), sold: taken.get(flight.id) ?? 0 })), passengers, tickets }
    },
    buses(size, place) {
      const routes = table(few(size, 6), () => { const { from, to, distanceKm, durationMinutes } = az.trip({ from: place?.city ?? 'Bakı' }); return { from, to, distanceKm, durationMinutes, price: step(Math.max(1, distanceKm * 0.045), 0.5), stops: some(cities.map(({ name }) => name).filter((name) => name !== from && name !== to), int(0, 3)) } })
      const trips = table(size, () => ({ routeId: pick(routes).id, driver: az.review().author, bus: pick(['Mercedes-Benz Travego', 'Setra S 415', 'Isuzu Novo', 'Mercedes-Benz Sprinter']), seats: pick([19, 29, 49]), departsAt: past(45), status: weighted([['başa çatıb', 9], ['ləğv edilib', 1]]) }))
      const tickets = flat(trips.flatMap((trip) => numbers(1, trip.seats, int(1, Math.min(trip.seats, 12))).map((seat) => ({ tripId: trip.id, seat, passenger: az.review().author, phone: az.phone().number, price: routes[trip.routeId - 1].price, currency: 'AZN', payment: pick(['kart', 'nağd']), refunded: trip.status === 'ləğv edilib' }))))
      return { routes, trips, tickets }
    },
    carservice(size, place) {
      const customers = people(size, { minAge: 18, ...place })
      const cars = table(Math.ceil(size * 1.2), () => { const { make, model, year, color, fuel, mileage } = az.vehicle(); return { customerId: pick(customers).id, make, model, year, color, fuel, mileage } })
      const mechanics = table(few(size, 8), () => ({ ...staff(place), speciality: pick(['mühərrik', 'elektrik', 'asqı', 'kuzov', 'universal']) }))
      const jobs = table(size * 2, () => { const car = pick(cars); const work = pick(L.repairs); const parts = money(real(work.partsMin, work.partsMax)); const labour = int(work.min, work.max); const startedAt = past(300); const status = weighted([['hazırdır', 8], ['işlənir', 1], ['hissə gözləyir', 1]]); return { carId: car.id, mechanicId: pick(mechanics).id, work: work.name, parts, labour, total: money(parts + labour), currency: 'AZN', status, warrantyDays: pick([0, 14, 30, 90]), startedAt, finishedAt: status === 'hazırdır' ? later(startedAt, int(1, 72)) : null } })
      return { customers, cars, mechanics, jobs }
    },

    // --- tourism and services ---
    hotel(size, place) {
      const rooms = table(size, (i) => { const [type, beds, min, max] = pick(L.roomTypes); return { number: (Math.floor(i / 20) + 1) * 100 + i % 20 + 1, floor: Math.floor(i / 20) + 1, type, sleeps: beds, price: step(int(min, max), 5), balcony: chance(0.4), breakfast: chance(0.7) } })
      const guests = table(size, () => ({ ...who({ minAge: 18, ...place }), country: weighted([['Azərbaycan', 6], ['Türkiyə', 1], ['Gürcüstan', 1], ['Qazaxıstan', 1], ['BƏƏ', 1]]) }))
      const now = day(today.toISOString())
      // Stays in one room follow each other, so no room is booked twice for the same night.
      const bookings = flat(rooms.flatMap((room) => { let from = addDays(now, -int(20, 60)); return Array.from({ length: int(1, 5) }, () => { const nights = int(1, 7); const checkIn = from; const checkOut = addDays(checkIn, nights); from = addDays(checkOut, int(0, 12)); return { roomId: room.id, guestId: pick(guests).id, checkIn, checkOut, nights, people: int(1, room.sleeps), total: room.price * nights, currency: 'AZN', source: pick(['sayt', 'telefon', 'agentlik', 'resepsiya']), status: checkOut <= now ? 'başa çatıb' : checkIn <= now ? 'otaqdadır' : 'gözlənilir' } }) }))
      const reviews = flat(bookings.filter(({ status }) => status === 'başa çatıb' && chance(0.4)).map((booking) => { const { rating } = az.review(); return { bookingId: booking.id, rating, text: rating >= 4 ? pick(['Otaq təmiz, işçilər mehribandır.', 'Səhər yeməyi əla idi.', 'Mənzərə gözəldir, yenə gələcəyik.']) : pick(['Otaq soyuq idi.', 'İnternet zəif işləyirdi.', 'Gecə səs çox idi.']), createdAt: booking.checkOut } }))
      return { rooms, guests, bookings, reviews }
    },
    tours(size, place) {
      const guides = table(few(size, 8), () => ({ ...staff(place), languages: ['azərbaycan', ...some(['rus', 'ingilis', 'türk', 'ərəb', 'alman'], int(1, 3))] }))
      const tours = table(size, () => { const tour = pick(L.tours); return { guideId: pick(guides).id, title: tour.title, city: tour.city, days: tour.days, price: step(int(tour.min, tour.max), 5), currency: 'AZN', startsAt: day(future(120)), seats: pick([8, 15, 25, 45]), includes: ['bələdçi', ...(tour.days > 1 ? ['otel'] : []), ...some(['nəqliyyat', 'nahar', 'giriş biletləri', 'sığorta'], int(1, 4))], difficulty: pick(['asan', 'orta', 'çətin']) } })
      const travellers = people(size * 2, { minAge: 18, maxAge: 70, ...place })
      const bookings = flat(tours.flatMap((tour) => { let left = tour.seats; return Array.from({ length: int(1, 6) }, () => { const people = Math.min(left, int(1, 4)); left -= people; return { tourId: tour.id, travellerId: pick(travellers).id, people, total: tour.price * people, paid: chance(0.8), bookedAt: past(40) } }).filter(({ people }) => people > 0) }))
      const booked = groupBy(bookings, 'tourId')
      return { guides, tours: tours.map((tour) => ({ ...tour, seatsLeft: tour.seats - sum(booked(tour.id), 'people') })), travellers, bookings }
    },
    beauty(size, place) {
      const services = table(L.beautyServices.length, (i) => { const { min, max, ...service } = L.beautyServices[i]; return { ...service, price: int(min, max), currency: 'AZN' } })
      const masters = table(few(size, 8), () => ({ ...staff({ maxAge: 50, ...place }), group: pick([...new Set(services.map(({ group }) => group))]) }))
      const clients = people(size, { minAge: 16, ...place })
      const visits = table(size * 3, () => { const master = pick(masters); const service = pick(services.filter(({ group }) => group === master.group)); const status = weighted([['gəldi', 8], ['gəlmədi', 1], ['ləğv edib', 1]]); return { clientId: pick(clients).id, masterId: master.id, serviceId: service.id, price: service.price, tip: status === 'gəldi' && chance(0.3) ? int(1, 10) : 0, status, startsAt: past(120) } })
      return { services, masters, clients, visits }
    },
    wedding(size, place) {
      const weddings = table(few(size, 10), () => { const type = weighted(L.weddingTypes); return { type, bride: az.person({ gender: 'qadın', minAge: 19, maxAge: 35 }).fullName, groom: az.person({ gender: 'kişi', minAge: 21, maxAge: 40 }).fullName, hall: pick(L.weddingHalls), city: az.city(place).name, date: day(past(400)), pricePerGuest: step(int(35, 120), 5), music: pick(['canlı musiqi', 'muğam üçlüyü', 'DJ', 'xalq çalğı alətləri']), menu: pick(['milli', 'milli', 'Avropa', 'qarışıq']) } })
      const guests = table(size * 5, () => { const event = pick(weddings); const came = chance(0.88); return { weddingId: event.id, fullName: az.review().author, side: pick(['gəlin tərəfi', 'oğlan tərəfi']), relation: pick(['qohum', 'qohum', 'dost', 'qonşu', 'iş yoldaşı']), people: int(1, 5), table: int(1, 40), came } })
      const gifts = flat(guests.filter(({ came }) => came).map((guest) => { const cash = chance(0.85); return { weddingId: guest.weddingId, guestId: guest.id, kind: cash ? 'nəmər' : pick(['qab dəsti', 'yataq dəsti', 'qızıl üzük', 'xalça']), amount: cash ? pick([30, 50, 50, 60, 80, 100, 100, 150, 200]) : null } }))
      return { weddings, guests, gifts }
    },

    // --- culture and sport ---
    cinema(size) {
      const films = table(L.films.length, (i) => ({ ...L.films[i], ageLimit: ['dəhşət', 'triller'].includes(L.films[i].genre) ? 16 : pick([0, 6, 12]), language: pick(['az', 'az', 'ru', 'tr']), rating: Math.round(real(5, 9.4) * 10) / 10 }))
      const halls = table(few(size, 25), (i) => ({ name: `Zal ${i + 1}`, seats: pick([60, 90, 140]), format: pick(['2D', '2D', '3D', 'IMAX']) }))
      const screenings = table(size, () => ({ filmId: pick(films).id, hallId: pick(halls).id, startsAt: past(30), price: pick([5, 7, 8, 10, 12]), currency: 'AZN' }))
      const tickets = flat(screenings.flatMap((show) => numbers(1, halls[show.hallId - 1].seats, int(1, 12)).map((seat) => { const kind = pick(['böyük', 'böyük', 'tələbə', 'uşaq']); return { screeningId: show.id, row: Math.ceil(seat / 12), seat: (seat - 1) % 12 + 1, kind, price: kind === 'böyük' ? show.price : money(show.price * 0.7), online: chance(0.7) } })))
      return { films, halls, screenings, tickets }
    },
    museum(size) {
      const halls = table(L.museumHalls.length, (i) => ({ name: L.museumHalls[i], floor: 1 + Math.floor(i / 3), areaM2: int(60, 400) }))
      const items = table(size, () => { const [name, material, hall] = pick(L.exhibits); const old = hall === 'Arxeologiya'; return { hallId: L.museumHalls.indexOf(hall) + 1, name, material, century: hall === 'Təbiət tarixi' ? null : old ? `e.ə. ${pick(['I', 'II', 'V', 'VIII'])} əsr` : hall === 'Müasir incəsənət' ? 'XX əsr' : `${pick(['XVI', 'XVII', 'XVIII', 'XIX'])} əsr`, foundIn: pick(cities).name, heightCm: int(2, 180), condition: pick(['yaxşı', 'orta', 'bərpa olunub']), onDisplay: chance(0.7) } })
      const visits = table(size * 5, () => { const kind = pick(['böyük', 'böyük', 'tələbə', 'uşaq', 'qrup']); const people = kind === 'qrup' ? int(8, 30) : int(1, 4); const price = { böyük: 10, tələbə: 5, uşaq: 3, qrup: 4 }[kind]; return { kind, people, price, total: price * people, currency: 'AZN', guide: chance(0.25), country: weighted([['Azərbaycan', 7], ['Türkiyə', 1], ['Almaniya', 1], ['Hindistan', 1]]), visitedAt: past(365) } })
      return { halls, exhibits: items, visits }
    },
    football(size) {
      const leagues = table(Math.ceil(Math.max(4, size) / 16), (i) => ({ name: `Test Liqası ${i + 1}`, season: `${today.getUTCFullYear() - 1}/${String(today.getUTCFullYear()).slice(2)}` }))
      const teams = table(Math.max(4, size), (i) => { const league = Math.floor(i / 16); const city = pick(cities); return { leagueId: league + 1, name: `${L.teamNames[i % 16]} ${city.name}`, city: city.name, founded: int(1950, 2022), coach: az.person({ gender: 'kişi', minAge: 34 }).fullName, stadium: `${city.name} şəhər stadionu`, colors: some(['ağ', 'qara', 'qırmızı', 'mavi', 'yaşıl', 'sarı'], 2) } })
      const players = flat(teams.flatMap((team) => { const shirts = numbers(2, 40, 15); return Array.from({ length: 16 }, (_, i) => { const man = az.person({ gender: 'kişi', minAge: 17, maxAge: 36 }); return { teamId: team.id, fullName: man.fullName, number: i ? shirts[i - 1] : 1, position: i < 2 ? 'qapıçı' : i < 7 ? 'müdafiəçi' : i < 12 ? 'yarımmüdafiəçi' : 'hücumçu', birthDate: man.birthDate, heightCm: Math.max(168, man.height ?? 175) } }) }))
      const squad = groupBy(players, 'teamId')
      const goals = []
      const matches = []
      for (const league of leagues) {
        const own = teams.filter(({ leagueId }) => leagueId === league.id)
        for (const home of own) for (const away of own) {
          if (home === away) continue
          const score = [weighted([[0, 3], [1, 4], [2, 3], [3, 1], [4, 0.4]]), weighted([[0, 4], [1, 4], [2, 2], [3, 0.7]])]
          matches.push({ id: matches.length + 1, leagueId: league.id, homeTeamId: home.id, awayTeamId: away.id, homeGoals: score[0], awayGoals: score[1], spectators: int(100, 9000), playedAt: past(240) })
          for (const [team, count] of [[home, score[0]], [away, score[1]]]) for (const minute of numbers(1, 90, count)) goals.push({ id: goals.length + 1, matchId: matches.length, teamId: team.id, playerId: pick(squad(team.id).slice(7)).id, minute, penalty: chance(0.1) })
        }
      }
      const home = groupBy(matches, 'homeTeamId')
      const away = groupBy(matches, 'awayTeamId')
      const standings = flat(teams.map((team) => {
        const games = [...home(team.id).map((m) => [m.homeGoals, m.awayGoals]), ...away(team.id).map((m) => [m.awayGoals, m.homeGoals])]
        const won = games.filter(([a, b]) => a > b).length
        const drawn = games.filter(([a, b]) => a === b).length
        const scored = games.reduce((total, [a]) => total + a, 0)
        const conceded = games.reduce((total, [, b]) => total + b, 0)
        return { leagueId: team.leagueId, teamId: team.id, played: games.length, won, drawn, lost: games.length - won - drawn, scored, conceded, points: won * 3 + drawn }
      }).sort((a, b) => a.leagueId - b.leagueId || b.points - a.points || (b.scored - b.conceded) - (a.scored - a.conceded)))
      return { leagues, teams, players, matches, goals, standings }
    },
    games(size, place) {
      const players = table(size, () => { const { username, email, address, registeredAt } = az.person({ minAge: 13, maxAge: 45, ...place }); return { username, email, city: address.city, level: int(1, 80), coins: int(0, 25000), hero: pick(['Koroğlu', 'Qaraca Çoban', 'Burla Xatun', 'Məlikməmməd']), registeredAt, banned: chance(0.03) } })
      const matches = table(size * 3, () => { const list = some(players, 2); return { mode: pick(['duel', 'turnir', 'məşq']), map: pick(['Qız Qalası', 'Şuşa Qalası', 'Qobustan', 'Xəzər sahili']), firstPlayerId: list[0].id, secondPlayerId: (list[1] ?? list[0]).id, winnerPlayerId: pick(list).id, durationSeconds: int(60, 1500), playedAt: past(60) } })
      const purchases = table(size, () => { const [item, price] = pick(L.gameItems); return { playerId: pick(players).id, item, price, currency: 'AZN', boughtAt: past(120) } })
      return { players, matches, purchases }
    },

    // --- technology ---
    social(size, place) {
      const users = table(size, () => { const person = az.person({ minAge: 13, maxAge: 65, ...place }); return { username: person.username, fullName: person.fullName, city: person.address.city, email: person.email, bio: chance(0.7) ? `${person.address.city} · ${person.hobbies.slice(0, 2).join(', ')}` : null, verified: chance(0.04), private: chance(0.25), joinedAt: person.registeredAt } })
      const posts = table(size * 3, () => { const user = pick(users); return { userId: user.id, text: pick(L.posts), photo: chance(0.6), place: chance(0.4) ? user.city : null, createdAt: past(120) } })
      const comments = table(size * 6, () => { const post = pick(posts); return { postId: post.id, userId: pick(users).id, text: pick(L.comments), createdAt: later(post.createdAt, real(0.1, 72)) } })
      const likes = flat(posts.flatMap((post) => some(users, int(0, Math.min(12, users.length))).map((user) => ({ postId: post.id, userId: user.id, createdAt: later(post.createdAt, real(0.1, 72)) }))))
      const follows = flat(users.flatMap((user) => some(users, int(0, Math.min(8, users.length))).filter(({ id }) => id !== user.id).map((other) => ({ followerUserId: user.id, followedUserId: other.id }))))
      const liked = groupBy(likes, 'postId')
      const said = groupBy(comments, 'postId')
      const fans = groupBy(follows, 'followedUserId')
      return { users: users.map((user) => ({ ...user, followers: fans(user.id).length })), posts: posts.map((post) => ({ ...post, likeCount: liked(post.id).length, commentCount: said(post.id).length })), comments, likes, follows }
    },
    support(size, place) {
      const agents = table(few(size, 10), () => ({ ...staff({ maxAge: 45, ...place }), team: pick(['birinci xətt', 'texniki', 'ödənişlər']) }))
      const customers = people(size, place)
      const replies = []
      const tickets = table(size * 2, (i) => {
        const issue = pick(L.issues)
        const agent = pick(agents)
        const createdAt = past(90)
        const status = weighted([['həll olunub', 7], ['açıq', 2], ['cavab gözləyir', 1]])
        const add = (author, text, time) => replies.push({ id: replies.length + 1, ticketId: i + 1, author, text, createdAt: time })
        add('müştəri', `Salam. ${issue.subject}. Kömək edə bilərsiniz?`, createdAt)
        const firstReplyMinutes = status === 'açıq' ? null : int(3, 900)
        const answered = firstReplyMinutes === null ? null : later(createdAt, firstReplyMinutes / 60)
        if (answered) add('operator', `Salam! ${issue.answer}`, answered)
        const solvedAt = status === 'həll olunub' ? later(answered, real(0.2, 60)) : null
        if (solvedAt) add('müştəri', pick(['Çox sağ olun, düzəldi.', 'Təşəkkür edirəm!', 'Oldu, sağ olun.']), solvedAt)
        return { customerId: pick(customers).id, agentId: agent.id, subject: issue.subject, category: issue.category, priority: pick(['aşağı', 'orta', 'orta', 'yüksək']), channel: pick(['tətbiq', 'e-poçt', 'telefon', 'WhatsApp']), status, firstReplyMinutes, rating: solvedAt && chance(0.6) ? weighted([[5, 6], [4, 3], [3, 1], [1, 1]]) : null, createdAt, solvedAt }
      })
      return { agents, customers, tickets, replies }
    },
    projects(size, place) {
      const members = table(few(size, 3), () => ({ ...staff(place), role: pick(['proqramçı', 'proqramçı', 'dizayner', 'test mühəndisi', 'layihə meneceri']) }))
      const projects = table(few(size, 8), (i) => { const startedAt = day(past(400)); return { name: `${L.projectNames[i % L.projectNames.length]} ${Math.floor(i / L.projectNames.length) + 1}`, client: az.company().name, leadMemberId: pick(members).id, budget: step(int(3000, 120000), 500), currency: 'AZN', startedAt, deadline: addDays(startedAt, int(60, 500)) } })
      const tasks = table(size * 3, () => { const createdAt = past(200); const status = pick(['yeni', 'işlənir', 'yoxlamada', 'hazırdır', 'hazırdır']); return { projectId: pick(projects).id, memberId: pick(members).id, title: pick(L.taskTitles), status, priority: pick(['aşağı', 'orta', 'yüksək']), estimateHours: int(1, 24), labels: some(['frontend', 'backend', 'dizayn', 'səhv', 'sənəd'], int(0, 2)), createdAt, doneAt: status === 'hazırdır' ? later(createdAt, int(3, 400)) : null } })
      const timeLogs = flat(tasks.filter(({ status }) => status !== 'yeni').flatMap((task) => Array.from({ length: int(1, 3) }, () => ({ taskId: task.id, memberId: task.memberId, hours: int(1, 16) / 2, loggedAt: later(task.createdAt, int(1, 200)) }))))
      const hours = groupBy(timeLogs, 'taskId')
      const own = groupBy(tasks, 'projectId')
      return { members, projects: projects.map((project) => { const list = own(project.id); return { ...project, progress: list.length ? Math.round(list.filter(({ status }) => status === 'hazırdır').length / list.length * 100) : 0 } }), tasks: tasks.map((task) => ({ ...task, spentHours: sum(hours(task.id), 'hours') })), timeLogs }
    },
    analytics(size, place) {
      const visitors = table(size, () => ({ city: az.city(place).name, device: weighted([['telefon', 7], ['kompüter', 3], ['planşet', 0.5]]), browser: weighted([['Chrome', 7], ['Safari', 2], ['Edge', 1], ['Firefox', 0.6]]), language: pick(['az', 'az', 'ru', 'en']), firstSeenAt: past(180) }))
      const pageViews = []
      const sessions = table(size * 3, (i) => { const visitor = pick(visitors); const startedAt = later(visitor.firstSeenAt, real(0, 2000)); let seconds = 0; const count = weighted([[1, 4], [int(2, 5), 4], [int(6, 12), 1]]); for (let n = 0; n < count; n++) { const secondsOnPage = int(3, 240); pageViews.push({ id: pageViews.length + 1, sessionId: i + 1, page: pick(L.pages), secondsOnPage, viewedAt: new Date(new Date(startedAt).getTime() + seconds * 1000).toISOString() }); seconds += secondsOnPage } return { visitorId: visitor.id, source: pick(['axtarış', 'birbaşa', 'Instagram', 'Facebook', 'reklam', 'e-poçt']), startedAt, seconds, pageCount: count, bounced: count === 1, converted: count > 3 && chance(0.25) } })
      return { visitors, sessions, pageViews }
    },
    smarthome(size, place) {
      const homes = table(size, () => { const address = az.address(place); return { owner: az.review().author, city: address.city, address: address.full, areaM2: int(35, 260), residents: int(1, 7) } })
      const devices = table(size * 3, () => { const { name, metric, unit } = pick(L.devices); return { homeId: pick(homes).id, name, metric, unit, room: pick(['qonaq otağı', 'mətbəx', 'yataq otağı', 'uşaq otağı', 'dəhliz']), battery: int(3, 100), online: chance(0.93), installedAt: past(700) } })
      const start = new Date(today.getTime() - 24 * HOUR)
      const readings = flat(devices.flatMap((device) => { const { min, max } = L.devices.find(({ name }) => name === device.name); let value = real(min, max); return Array.from({ length: 24 }, (_, hour) => { value = Math.min(max, Math.max(min, value + real(-0.1, 0.1) * (max - min))); return { deviceId: device.id, value: Math.round(value * 100) / 100, measuredAt: new Date(start.getTime() + hour * HOUR).toISOString() } }) }))
      return { homes, devices, readings }
    },
    telecom(size, place) {
      const plans = table(L.mobilePlans.length, (i) => { const [name, price, gigabytes, minutes] = L.mobilePlans[i]; return { name, price, currency: 'AZN', gigabytes, minutes } })
      const subscribers = table(size, () => ({ planId: pick(plans).id, ...who({ minAge: 14, ...place }), balance: money(real(-2, 40)), prepaid: chance(0.8), status: weighted([['aktiv', 9], ['dayandırılıb', 1]]) }))
      const usage = flat(subscribers.flatMap((subscriber) => months(6).map((month) => { const plan = plans[subscriber.planId - 1]; const gigabytes = Math.round(plan.gigabytes * real(0.2, 1.3) * 10) / 10; const extraGigabytes = Math.round(Math.max(0, gigabytes - plan.gigabytes) * 10) / 10; return { subscriberId: subscriber.id, month: month.slice(0, 7), gigabytes, minutes: int(20, plan.minutes), sms: int(0, 60), extraGigabytes, total: money(plan.price + extraGigabytes * 1.5) } })))
      return { plans, subscribers, usage }
    },

    // --- society ---
    utilities(size, place) {
      const households = table(size, () => { const address = az.address(place); return { owner: az.review().author, phone: az.phone().number, city: address.city, address: address.full, residents: int(1, 8), areaM2: int(30, 280) } })
      const readings = new Map()
      const bills = flat(households.flatMap((home) => months(12).flatMap((month) => L.utilities.map(([service, unit, winter, summer, price]) => {
        const number = +month.slice(5, 7)
        const cold = [11, 12, 1, 2, 3].includes(number)
        const used = Math.round((cold ? winter : summer) * (0.4 + home.residents * 0.17) * real(0.7, 1.3))
        const key = `${home.id}${service}`
        const previous = readings.get(key) ?? int(500, 9000)
        readings.set(key, previous + used)
        const paid = chance(0.93)
        return { householdId: home.id, month: month.slice(0, 7), service, previousReading: previous, currentReading: previous + used, used, unit, unitPrice: price, total: money(used * price), currency: 'AZN', paid }
      }))))
      return { households, bills }
    },
    appeals(size, place) {
      const citizens = people(size, { minAge: 18, ...place })
      const appeals = table(size * 2, () => { const citizen = pick(citizens); const { title, category } = pick(L.civicIssues); const where = az.address({ city: citizen.city }); const createdAt = past(200); const status = weighted([['həll olunub', 5], ['icradadır', 3], ['yeni', 2], ['rədd edilib', 0.7]]); return { citizenId: citizen.id, title, category, address: where.full, latitude: where.latitude, longitude: where.longitude, photo: chance(0.6), supporters: int(0, 140), status, createdAt, closedAt: ['həll olunub', 'rədd edilib'].includes(status) ? later(createdAt, int(10, 700)) : null } })
      const answers = flat(appeals.filter(({ status }) => status !== 'yeni').map((appeal) => ({ appealId: appeal.id, office: `${appeal.category} şöbəsi`, text: { 'həll olunub': 'Müraciətiniz yerində yoxlanıldı, problem aradan qaldırıldı.', icradadır: 'Müraciətiniz qəbul olunub, iş plana salınıb.', 'rədd edilib': 'Bu məsələ qurumumuzun səlahiyyətinə aid deyil.' }[appeal.status], createdAt: appeal.closedAt ?? later(appeal.createdAt, int(5, 100)) })))
      return { citizens, appeals, answers }
    },
    surveys(size, place) {
      const surveys = table(L.surveyTopics.length, (i) => ({ title: L.surveyTopics[i].title, anonymous: chance(0.7), openedAt: day(past(200)) }))
      const questions = flat(surveys.flatMap((survey) => L.surveyTopics[survey.id - 1].questions.map((text, i) => ({ surveyId: survey.id, position: i + 1, text, scale: '1–5' }))))
      const respondents = table(size, () => { const { gender, age, address, education, occupation } = az.person({ ...place }); return { gender, age, city: address.city, region: address.region, education, occupation } })
      const own = groupBy(questions, 'surveyId')
      const answers = flat(respondents.flatMap((person) => some(surveys, int(1, 3)).flatMap((survey) => { const mood = int(2, 5); return own(survey.id).map((question) => ({ questionId: question.id, respondentId: person.id, score: Math.min(5, Math.max(1, mood + int(-1, 1))) })) })))
      return { surveys, questions, respondents, answers }
    },
    charity(size, place) {
      const donors = table(size, () => { const { fullName, email, city } = who({ minAge: 18, ...place }); return { fullName, email, city, monthly: chance(0.2) } })
      const campaigns = table(L.campaigns.length, (i) => ({ title: L.campaigns[i], city: az.city(place).name, goal: step(int(1000, 40000), 500), currency: 'AZN', startedAt: past(300), volunteers: int(2, 80) }))
      const donations = table(size * 4, () => { const campaign = pick(campaigns); const hidden = chance(0.3); return { campaignId: campaign.id, donorId: pick(donors).id, amount: pick([2, 5, 5, 10, 10, 20, 50, 100]), anonymous: hidden, note: chance(0.2) ? pick(['Allah qəbul etsin.', 'Uğurlar!', 'Kiçik də olsa, dəstək olsun.']) : null, createdAt: later(campaign.startedAt, int(1, 5000)) } })
      const own = groupBy(donations, 'campaignId')
      return { donors, campaigns: campaigns.map((campaign) => { const raised = sum(own(campaign.id), 'amount'); return { ...campaign, raised, donationCount: own(campaign.id).length, reached: raised >= campaign.goal } }), donations }
    },
    airquality(size, place) {
      const stations = table(few(size, 2), (i) => { const { city, latitude, longitude, district } = az.address(place); return { name: `${city} stansiyası ${i + 1}`, city, district, latitude, longitude, kind: pick(['yol kənarı', 'yaşayış', 'sənaye', 'park']), installedAt: day(past(2000)) } })
      const now = day(today.toISOString())
      const measurements = flat(stations.flatMap((station) => { let pm25 = real(6, { 'yol kənarı': 45, yaşayış: 28, sənaye: 60, park: 16 }[station.kind]); return Array.from({ length: 30 }, (_, i) => { pm25 = Math.min(120, Math.max(2, pm25 + real(-7, 7))); const value = Math.round(pm25 * 10) / 10; return { stationId: station.id, date: addDays(now, i - 30), pm25: value, pm10: Math.round(value * real(1.5, 2.2) * 10) / 10, no2: int(5, 70), o3: int(20, 110), level: value <= 12 ? 'yaxşı' : value <= 35 ? 'orta' : value <= 55 ? 'həssaslar üçün zərərli' : 'zərərli' } }) }))
      return { stations, measurements }
    },

    // --- industry ---
    farm(size, place) {
      const farms = table(size, () => { const address = az.address(place ?? { city: pick(cities.slice(4)).name }); return { name: `${pick(['Bərəkət', 'Bulaq', 'Çinar', 'Günəş', 'Yaşıl Vadi', 'Zəmi'])} təsərrüfatı ${int(1, 999)}`, farmer: az.review().author, phone: az.phone().number, city: address.city, region: address.region, latitude: address.latitude, longitude: address.longitude, workers: int(1, 60), founded: int(1996, today.getUTCFullYear() - 1) } })
      const fields = table(size * 2, () => { const crop = pick(L.crops); return { farmId: pick(farms).id, crop: crop.name, hectares: Math.round(real(0.5, 60) * 10) / 10, irrigation: pick(['damcı', 'şırım', 'yağış', 'çiləmə']), soil: pick(['gilli', 'qumlu', 'qaratorpaq', 'şabalıdı']) } })
      const harvests = flat(fields.flatMap((field) => { const crop = L.crops.find(({ name }) => name === field.crop); return [3, 2, 1].map((ago) => { const tonnes = Math.round(field.hectares * real(crop.min, crop.max) * 10) / 10; const pricePerTonne = step(crop.price * real(0.8, 1.25), 10); return { fieldId: field.id, year: today.getUTCFullYear() - ago, month: crop.month, tonnes, pricePerTonne, income: money(tonnes * pricePerTonne), currency: 'AZN' } }) }))
      const animals = flat(farms.flatMap((farm) => some(L.livestock, int(0, 3)).map(([kind, min, max]) => ({ farmId: farm.id, kind, count: int(min, max), vaccinatedAt: day(past(300)) }))))
      return { farms, fields, harvests, animals }
    },
    factory(size, place) {
      const lines = table(few(size, 15), (i) => { const [product, unit] = L.factoryGoods[i % L.factoryGoods.length]; return { name: `Xətt ${i + 1}`, product, unit, perHour: step(int(200, 5000), 50), builtIn: int(2000, today.getUTCFullYear() - 1), status: weighted([['işləyir', 8], ['təmirdə', 1]]) } })
      const workers = table(size, () => ({ lineId: pick(lines).id, ...staff(place), role: pick(['operator', 'operator', 'texnik', 'növbə rəisi', 'keyfiyyət nəzarətçisi']), shift: pick(['səhər', 'axşam', 'gecə']) }))
      const defects = []
      const batches = table(size * 3, (i) => { const line = pick(lines); const hours = int(4, 12); const made = Math.round(line.perHour * hours * real(0.7, 1)); let bad = 0; for (const kind of some(L.defectKinds, int(0, 3))) { const count = int(1, Math.max(1, Math.floor(made * 0.01))); bad += count; defects.push({ id: defects.length + 1, batchId: i + 1, kind, count }) } return { lineId: line.id, date: day(past(120)), hours, made, defective: bad, good: made - bad, defectRate: Math.round(bad / made * 10000) / 100, approved: bad / made < 0.02 } })
      return { lines, workers, batches, defects }
    },
    construction(size, place) {
      const sites = table(few(size, 4), () => { const [type, min, max] = pick(L.buildings); const address = site(place); const startedAt = day(past(900)); const stage = int(0, L.buildStages.length - 1); return { name: `${address.city}, ${type}`, type, floors: int(min, max), address: address.full, city: address.city, contractor: az.company({ sector: 'Tikinti' }).name, budget: step(int(120000, 9000000), 10000), currency: 'AZN', stage: L.buildStages[stage], progress: Math.round((stage + 1) / L.buildStages.length * 100), startedAt, deadline: addDays(startedAt, int(200, 1200)) } })
      const workers = table(size, () => ({ siteId: pick(sites).id, ...staff({ gender: chance(0.9) ? 'kişi' : 'qadın', ...place }), trade: pick(L.buildTrades), dailyPay: step(int(30, 120), 5), safetyTraining: chance(0.92) }))
      const purchases = table(size * 2, () => { const item = pick(L.materials); const price = money(real(item.min, item.max)); const quantity = item.max > 500 ? int(1, 40) : int(10, 900); return { siteId: pick(sites).id, material: item.name, unit: item.unit, quantity, price, total: money(price * quantity), currency: 'AZN', supplier: az.company({ sector: 'Tikinti' }).name, boughtAt: day(past(400)) } })
      const reports = table(size * 2, () => { const site = pick(sites); return { siteId: site.id, date: day(past(90)), workersPresent: int(3, 70), weather: az.weather({ city: site.city }).sky, incident: chance(0.05), note: pick(['İş plan üzrə gedir.', 'Material gecikir.', 'Beton işləri tamamlandı.', 'Külək səbəbindən kran dayandı.', 'Yoxlama keçirildi, irad yoxdur.']) } })
      return { sites, workers, purchases, reports }
    },
    energy(size, place) {
      const plants = table(few(size, 2), (i) => { const [kind, min, max] = pick(L.powerPlants); const { city, region, latitude, longitude } = az.address(place); return { name: `${city} ${kind} stansiyası ${i + 1}`, kind, city, region, latitude, longitude, capacityMw: int(min, max), startedIn: int(2008, today.getUTCFullYear() - 1), status: weighted([['işləyir', 9], ['təmirdə', 1]]) } })
      const now = day(today.toISOString())
      const production = flat(plants.flatMap((plant) => { const [, , , winter, summer] = L.powerPlants.find(([kind]) => kind === plant.kind); return Array.from({ length: 60 }, (_, i) => { const date = addDays(now, i - 60); const warm = +date.slice(5, 7) >= 4 && +date.slice(5, 7) <= 9; const load = plant.status === 'təmirdə' ? 0 : Math.min(0.95, (warm ? summer : winter) * real(0.4, 1.5)); return { plantId: plant.id, date, megawattHours: Math.round(plant.capacityMw * 24 * load * 10) / 10, loadPercent: Math.round(load * 1000) / 10 } }) }))
      const made = groupBy(production, 'plantId')
      return { plants: plants.map((plant) => ({ ...plant, last60DaysMwh: Math.round(sum(made(plant.id), 'megawattHours')) })), production }
    },
  }
}
