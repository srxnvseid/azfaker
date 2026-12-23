// A scene is a set of tables that point at each other by id: { users: [...], listings: [...] }
const average = (records) => records.length ? Math.round(records.reduce((sum, { rating }) => sum + rating, 0) / records.length * 10) / 10 : null
const without = (record, ...keys) => Object.fromEntries(Object.entries(record).filter(([key]) => !keys.includes(key)))

export function createScenes(az, { orderFrom, orderLine }) {
  const { many, pick, some, int, chance } = az
  const table = (count, make) => Array.from({ length: count }, (_, i) => ({ id: i + 1, ...make(i) }))
  const other = (records, id) => {
    const found = pick(records)
    return found.id === id && records.length > 1 ? records[found.id % records.length] : found
  }
  // Ratings are worked out from the reviews, so the numbers on the page add up.
  const rate = (items, reviews, key) => {
    const own = items.map(() => [])
    for (const review of reviews) own[review[key] - 1].push(review)
    return items.map((item, i) => ({ ...item, rating: average(own[i]), reviewCount: own[i].length }))
  }
  const ordersFor = (customers, items, count, itemKey) => {
    const orderItems = []
    const orders = table(count, (i) => {
      const customer = pick(customers)
      const lines = some(items, int(1, 4)).map((item) => ({ item, line: orderLine(item) }))
      for (const { item, line } of lines) orderItems.push({ id: orderItems.length + 1, orderId: i + 1, [itemKey]: item.id, ...line })
      return { customerId: customer.id, ...orderFrom(lines.map(({ line }) => line), customer.address.full) }
    })
    return { orders, orderItems }
  }

  return {
    marketplace(size, place) {
      const users = many('person', size, place)
      const listings = table(size * 2, () => {
        const owner = pick(users)
        return { userId: owner.id, ...az.service({ city: owner.address.city }) }
      })
      const reviews = table(size * 3, () => {
        const listing = pick(listings)
        const author = other(users, listing.userId)
        return { listingId: listing.id, authorId: author.id, ...without(az.review(), 'author') }
      })
      const messages = table(size * 3, () => {
        const listing = pick(listings)
        return { listingId: listing.id, senderId: other(users, listing.userId).id, receiverId: listing.userId, ...without(az.message({ kind: 'sual' }), 'from') }
      })
      return { users, listings: rate(listings, reviews, 'listingId'), reviews, messages }
    },

    shop(size, place) {
      const customers = many('person', size, place)
      const products = many('product', size * 2)
      const { orders, orderItems } = ordersFor(customers, products, size * 2, 'productId')
      const bought = orderItems.filter((item) => orders[item.orderId - 1].status === 'çatdırılıb')
      const reviews = table(Math.ceil(bought.length / 2), (i) => {
        const item = bought[i * 2]
        return { productId: item.productId, customerId: orders[item.orderId - 1].customerId, ...without(az.review(), 'author') }
      })
      return { customers, products: rate(products, reviews, 'productId'), orders, orderItems, reviews }
    },

    restaurant(size, place) {
      const customers = many('person', size, place)
      const seen = new Set()
      const dishes = many('dish', 80).filter((dish) => !seen.has(dish.name) && seen.add(dish.name)).map((dish, i) => ({ ...dish, id: i + 1 }))
      const { orders, orderItems } = ordersFor(customers, dishes, size * 2, 'dishId')
      const reservations = table(size, () => ({ customerId: pick(customers).id, guests: int(1, 10), table: int(1, 25), startsAt: az.future(30), status: pick(['təsdiqlənib', 'gözləyir', 'ləğv edilib']) }))
      return { customers, dishes, orders, orderItems, reservations }
    },

    clinic(size, place) {
      const patients = many('person', size, { minAge: 18, maxAge: 85, ...place })
      const doctors = table(Math.max(2, Math.ceil(size / 5)), () => {
        const doctor = az.person({ minAge: 28, maxAge: 64, ...place })
        let visit = az.appointment()
        while (visit.speciality === 'Pediatr') visit = az.appointment() // every patient here is an adult
        return { fullName: doctor.fullName, gender: doctor.gender, speciality: visit.speciality, experienceYears: int(1, doctor.age - 26), phone: doctor.phone, email: doctor.email, room: int(1, 40), price: visit.price }
      })
      const appointments = table(size * 2, () => {
        const doctor = pick(doctors)
        const visit = az.appointment({ speciality: doctor.speciality })
        return { patientId: pick(patients).id, doctorId: doctor.id, ...without(visit, 'patient', 'doctor', 'speciality'), room: doctor.room, price: doctor.price }
      })
      return { patients, doctors, appointments }
    },

    university(size, place) {
      const students = many('student', size, place).map((student) => without(student, 'grades', 'average', 'scholarship'))
      const courses = table(8, () => ({ credits: pick([3, 4, 5, 6]), teacher: az.person({ minAge: 28, maxAge: 64 }).fullName }))
      const names = some(az.student().grades.map(({ subject }) => subject), 5)
      while (names.length < courses.length) for (const { subject } of az.student().grades) if (!names.includes(subject) && names.length < courses.length) names.push(subject)
      const named = courses.map(({ id, ...course }, i) => ({ id, name: names[i], ...course }))
      let id = 0
      const grades = students.flatMap((student) => some(named, 5).map((course) => {
        const score = int(35, 100)
        return { id: ++id, studentId: student.id, courseId: course.id, score, letter: score > 90 ? 'A' : score > 80 ? 'B' : score > 70 ? 'C' : score > 60 ? 'D' : score > 50 ? 'E' : 'F', passed: score > 50, absences: int(0, 8) }
      }))
      return { students, courses: named, grades }
    },

    realestate(size, place) {
      const agents = table(Math.max(2, Math.ceil(size / 5)), () => {
        const agent = az.person({ minAge: 22, maxAge: 60, ...place })
        return { fullName: agent.fullName, phone: agent.phone, email: agent.email, city: agent.address.city }
      })
      const clients = many('person', size, { minAge: 22, ...place })
      const properties = table(size * 2, () => ({ agentId: pick(agents).id, ...az.property(place) }))
      const viewings = table(size * 2, () => ({ propertyId: pick(properties).id, clientId: pick(clients).id, startsAt: az.future(21), status: pick(['təsdiqlənib', 'gözləyir', 'ləğv edilib']) }))
      return { agents, clients, properties, viewings }
    },

    taxi(size, place) {
      const drivers = table(Math.max(2, Math.ceil(size / 3)), () => {
        const driver = az.person({ minAge: 21, maxAge: 62, ...place })
        const car = az.vehicle()
        return { fullName: driver.fullName, phone: driver.phone, city: driver.address.city, car: `${car.make} ${car.model}`, carYear: car.year, carColor: car.color, online: chance(0.6) }
      })
      const passengers = many('person', size, place)
      const trips = table(size * 3, () => {
        const driver = pick(drivers)
        const trip = az.trip({ from: driver.city, to: chance(0.8) ? driver.city : undefined })
        return { driverId: driver.id, passengerId: pick(passengers).id, ...without(trip, 'driver', 'passenger') }
      })
      return { drivers, passengers, trips }
    },

    jobs(size, place) {
      const companies = many('company', Math.max(2, Math.ceil(size / 3)), place)
      const vacancies = table(size, () => {
        const company = pick(companies)
        return { companyId: company.id, ...without(az.job({ sector: company.sector, city: company.address.city }), 'company') }
      })
      const candidates = many('person', size * 2, { maxAge: 60, ...place })
      const applications = table(size * 3, () => ({ vacancyId: pick(vacancies).id, candidateId: pick(candidates).id, status: pick(['yeni', 'baxılır', 'müsahibə', 'qəbul edilib', 'rədd edilib']), coverLetter: `Salam. ${pick(['Bu vakansiya təcrübəmə uyğundur.', 'Komandanıza qoşulmaq istəyirəm.', 'Müsahibəyə istənilən gün gələ bilərəm.'])}`, appliedAt: az.past(30) }))
      return { companies, vacancies, candidates, applications }
    },

    finance(size, place) {
      const customers = many('person', size, place)
      const transactions = table(size * 10, () => ({ customerId: pick(customers).id, ...az.transaction() })).sort((a, b) => a.createdAt.localeCompare(b.createdAt)).map((record, i) => ({ ...record, id: i + 1 }))
      return { customers, transactions }
    },

    blog(size, place) {
      const authors = many('person', Math.max(2, Math.ceil(size / 5)), place)
      const articles = table(size, (i) => {
        const article = az.article()
        return { authorId: pick(authors).id, ...without(article, 'author'), slug: `${article.slug}-${i + 1}` }
      })
      const comments = table(size * 3, () => ({ articleId: pick(articles).id, author: az.review().author, text: az.sentence(), likes: int(0, 60), createdAt: az.past(60) }))
      return { authors, articles, comments }
    },
  }
}
