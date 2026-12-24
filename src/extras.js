// More tables for every topic. Each function gets the finished tables of its topic (s) and adds rows that point at them.
import * as L from './data/topics.js'

const HOUR = 3600000
const money = (value) => Math.round(value * 100) / 100
const weekdays = ['bazar ertəsi', 'çərşənbə axşamı', 'çərşənbə', 'cümə axşamı', 'cümə', 'şənbə']

export function createExtras(az, { real, weighted, today }) {
  const { pick, some, int, chance, past, future } = az
  const table = (count, make) => Array.from({ length: count }, (_, i) => ({ id: i + 1, ...make(i) }))
  const each = (records, make) => records.map((record, i) => ({ id: i + 1, ...make(record) }))
  const flat = (records) => records.map((record, i) => ({ id: i + 1, ...record }))
  const name = () => az.review().author
  const day = (iso) => iso.slice(0, 10)
  const later = (time, hours) => new Date(Math.min(new Date(time).getTime() + hours * HOUR, today.getTime())).toISOString()
  const after = (time, days) => day(new Date(new Date(time).getTime() + days * 24 * HOUR).toISOString())
  const few = (size, share) => Math.max(2, Math.ceil(size / share))
  const review = () => { const { rating, text } = az.review(); return { rating, text } }
  const stars = (good, bad) => { const { rating } = az.review(); return { rating, text: pick(rating >= 4 ? good : bad) } }
  const method = () => pick(['kart', 'kart', 'nağd', 'köçürmə'])
  const kindOfWork = () => ({ technician: name(), kind: pick(['planlı baxış', 'nasazlıq', 'hissə dəyişilməsi']), cost: int(5, 400) * 10, currency: 'AZN', doneAt: past(300) })
  // Nobody likes the same thing twice.
  const pairs = (left, right, leftKey, rightKey, most, extra = () => ({})) => flat(left.flatMap((a) => some(right, int(0, Math.min(most, right.length))).map((b) => ({ [leftKey]: a.id, [rightKey]: b.id, ...extra(a, b) }))))
  const addedAt = () => ({ addedAt: past(120) })

  return {
    marketplace: (s, size) => ({
      favourites: pairs(s.users, s.listings, 'userId', 'listingId', 4, addedAt),
      reports: table(few(size, 5), () => ({ listingId: pick(s.listings).id, userId: pick(s.users).id, reason: pick(['Qiymət yanlışdır', 'Şəkil uyğun deyil', 'Təkrar elan', 'Şübhəli elan']), status: pick(['yeni', 'yoxlanılır', 'bağlanıb']), createdAt: past(60) })),
    }),
    shop: (s, size) => ({
      cartItems: table(size, () => ({ customerId: pick(s.customers).id, productId: pick(s.products).id, quantity: int(1, 3), ...addedAt() })),
      favourites: pairs(s.customers, s.products, 'customerId', 'productId', 4, addedAt),
      payments: each(s.orders.filter(({ paid }) => paid), (order) => ({ orderId: order.id, amount: order.total, currency: 'AZN', method: order.payment, status: 'uğurlu', paidAt: order.createdAt })),
      coupons: table(8, (i) => ({ code: `${pick(['NOVRUZ', 'YAZ', 'XOSGELDIN', 'PAYIZ'])}${i + 1}`, discountPercent: pick([5, 10, 15, 20]), minTotal: pick([0, 20, 50, 100]), used: int(0, 200), startsAt: day(past(90)), endsAt: day(chance(0.7) ? future(60) : today.toISOString()), active: true })).map((coupon) => ({ ...coupon, active: coupon.endsAt > day(today.toISOString()) })),
    }),
    restaurant: (s, size) => ({
      diningTables: table(25, (i) => ({ number: i + 1, seats: pick([2, 4, 4, 6, 10]), zone: pick(['zal', 'terras', 'kabinet']), smoking: chance(0.2) })),
      dishReviews: table(size, () => ({ dishId: pick(s.dishes).id, customerId: pick(s.customers).id, ...stars(['Çox dadlı idi.', 'Porsiya boldur, dad əladır.', 'Evdəki kimi.'], ['Soyuq gətirdilər.', 'Duzu çox idi.', 'Gec gəldi.']), createdAt: past(90) })),
      payments: each(s.orders.filter(({ paid }) => paid), (order) => ({ orderId: order.id, amount: order.total, tip: chance(0.3) ? int(1, 10) : 0, currency: 'AZN', method: order.payment, paidAt: order.createdAt })),
    }),
    clinic: (s) => ({
      prescriptions: each(s.appointments.filter(() => chance(0.5)), (visit) => ({ appointmentId: visit.id, medicine: pick(L.medicines).name, timesPerDay: int(1, 3), days: pick([3, 5, 7, 10, 14]), note: pick(['Yeməkdən sonra', 'Yeməkdən əvvəl', 'Yatmazdan əvvəl', null]) })),
      workingHours: flat(s.doctors.flatMap((doctor) => some(weekdays, int(3, 5)).map((weekday) => ({ doctorId: doctor.id, weekday, opens: pick(['09:00', '10:00']), closes: pick(['14:00', '17:00', '18:00']) })))),
      bills: each(s.appointments, (visit) => ({ appointmentId: visit.id, patientId: visit.patientId, amount: visit.price, currency: 'AZN', method: method(), paid: chance(0.85) })),
    }),
    university: (s) => ({
      timetable: flat(s.courses.flatMap((course) => some(weekdays, 2).map((weekday) => ({ courseId: course.id, weekday, startsAt: pick(['09:00', '10:35', '12:10', '14:00']), room: int(101, 520), kind: pick(['mühazirə', 'seminar', 'laboratoriya']) })))),
      attendance: flat(s.grades.flatMap((grade) => Array.from({ length: 3 }, () => ({ studentId: grade.studentId, courseId: grade.courseId, date: day(past(100)), present: chance(0.88) })))),
      assignments: flat(s.courses.flatMap((course) => Array.from({ length: 3 }, (_, i) => ({ courseId: course.id, title: `Sərbəst iş ${i + 1}`, maxScore: 10, dueAt: day(future(60)) })))),
    }),
    realestate: (s, size) => ({
      offers: table(size, () => { const home = pick(s.properties); return { propertyId: home.id, clientId: pick(s.clients).id, amount: Math.round(home.price * real(0.85, 1) / 10) * 10, currency: 'AZN', status: pick(['gözləyir', 'qəbul edilib', 'rədd edilib']), createdAt: past(60) } }),
      favourites: pairs(s.clients, s.properties, 'clientId', 'propertyId', 4, addedAt),
    }),
    taxi: (s, size) => ({
      payments: each(s.trips, (trip) => ({ tripId: trip.id, amount: trip.price, currency: 'AZN', method: pick(['kart', 'nağd']), tip: chance(0.15) ? int(1, 3) : 0 })),
      complaints: table(few(size, 5), () => ({ tripId: pick(s.trips).id, text: pick(['Sürücü gec gəldi.', 'Maşın təmiz deyildi.', 'Yol uzadıldı.', 'Əşyam maşında qalıb.']), status: pick(['yeni', 'baxılır', 'həll olunub']), createdAt: past(60) })),
    }),
    jobs: (s) => ({
      interviews: each(s.applications.filter(({ status }) => ['müsahibə', 'qəbul edilib'].includes(status)), (item) => ({ applicationId: item.id, kind: pick(['telefon', 'onlayn', 'ofisdə']), interviewer: name(), startsAt: item.status === 'müsahibə' ? future(14) : later(item.appliedAt, int(24, 200)), score: item.status === 'müsahibə' ? null : int(6, 10) })),
      savedVacancies: pairs(s.candidates, s.vacancies, 'candidateId', 'vacancyId', 3, addedAt),
    }),
    finance: (s) => ({
      budgets: flat(s.customers.flatMap((customer) => some([...new Set(s.transactions.map(({ category }) => category))], 3).map((category) => ({ customerId: customer.id, category, monthlyLimit: int(5, 80) * 10, currency: 'AZN' })))),
      savingsGoals: each(s.customers, (customer) => { const target = int(5, 200) * 100; return { customerId: customer.id, name: pick(['Tətil', 'Yeni telefon', 'Avtomobil', 'Təhsil', 'Toy', 'Ehtiyat pul']), target, saved: money(target * real(0, 1)), currency: 'AZN', deadline: day(future(700)) } }),
    }),
    blog: (s, size) => ({
      likes: flat(s.articles.flatMap((article) => Array.from({ length: int(0, 8) }, () => ({ articleId: article.id, reader: name(), createdAt: past(60) })))),
      subscribers: table(size, () => ({ email: az.email(), confirmed: chance(0.85), source: pick(['məqalə', 'ana səhifə', 'sosial şəbəkə']), createdAt: past(300) })),
    }),
    carmarket: (s, size) => ({
      favourites: pairs(s.sellers, s.cars, 'sellerId', 'carId', 3, addedAt),
      dailyViews: flat(s.cars.flatMap((car) => Array.from({ length: 7 }, (_, i) => ({ carId: car.id, date: after(today, i - 7), views: int(0, 300), calls: int(0, 12) })))),
      inspections: table(few(size, 2), () => ({ carId: pick(s.cars).id, engine: int(5, 10), body: int(4, 10), interior: int(5, 10), result: pick(['yaxşı', 'orta', 'təmir tələb edir']), inspectedAt: past(90) })),
    }),
    warehouse: (s, size) => ({
      purchaseOrders: table(size, () => { const item = pick(s.items); const quantity = int(10, 300); return { supplierId: item.supplierId, itemId: item.id, quantity, total: money(quantity * item.cost), currency: 'AZN', status: pick(['göndərilib', 'yoldadır', 'qəbul edilib']), orderedAt: past(90) } }),
      stockCounts: each(s.items, (item) => { const difference = chance(0.8) ? 0 : -int(0, Math.min(5, item.stock)); return { itemId: item.id, expected: item.stock, counted: item.stock + difference, difference: difference || 0, countedBy: name(), countedAt: day(today.toISOString()) } }),
    }),
    hospital: (s) => ({
      prescriptions: flat(s.admissions.flatMap((stay) => Array.from({ length: int(1, 3) }, () => ({ admissionId: stay.id, doctorId: stay.doctorId, medicine: pick(L.medicines).name, timesPerDay: int(1, 4), days: int(2, 10) })))),
      bills: each(s.admissions.filter(({ dischargedAt }) => dischargedAt), (stay) => { const days = Math.max(1, Math.ceil((new Date(stay.dischargedAt) - new Date(stay.admittedAt)) / (24 * HOUR))); const perDay = int(4, 20) * 10; const treatment = int(5, 200) * 10; return { admissionId: stay.id, days, perDay, treatment, total: days * perDay + treatment, currency: 'AZN', paid: chance(0.9) } }),
    }),
    pharmacy: (s, size) => { const suppliers = table(4, () => { const { name: title, phone, email } = az.company(); return { name: title, phone, email } }); return {
      suppliers,
      deliveries: table(size, () => ({ supplierId: pick(suppliers).id, branchId: pick(s.branches).id, medicineId: pick(s.medicines).id, quantity: int(2, 40) * 5, arrivedAt: past(120) })),
      shifts: flat(s.branches.flatMap((branch) => weekdays.map((weekday) => ({ branchId: branch.id, weekday, pharmacist: name(), opens: branch.open24h ? '00:00' : '09:00', closes: branch.open24h ? '24:00' : '21:00' })))),
    } },
    veterinary: (s) => ({
      vaccinations: flat(s.pets.filter(({ vaccinated }) => vaccinated).map((pet) => { const from = Math.max(1, Math.min(300, Math.floor((today - new Date(pet.birthDate)) / (24 * HOUR)))); const givenAt = day(past(from)); return { petId: pet.id, vaccine: pick(['quduzluq', 'kompleks peyvənd', 'parazit əleyhinə']), givenAt, nextAt: after(givenAt, 365) } })),
      reminders: each(s.pets, (pet) => ({ petId: pet.id, ownerId: pet.ownerId, text: `${pet.name} üçün ${pick(['peyvənd vaxtıdır', 'müayinə vaxtıdır'])}.`, channel: pick(['SMS', 'e-poçt', 'WhatsApp']), sendAt: future(60) })),
    }),
    fitness: (s) => ({
      payments: each(s.members, (member) => ({ memberId: member.id, amount: member.price, currency: 'AZN', method: method(), paidAt: member.startsAt })),
      measurements: flat(s.members.flatMap((member) => { const start = int(50, 105); return [90, 60, 30].map((ago, i) => ({ memberId: member.id, weightKg: money(start - i * real(-0.5, 2)), waistCm: Math.round(start * 1.05) - i, measuredAt: after(today, -ago) })) })),
    }),
    school: (s) => ({
      timetable: flat(s.classes.flatMap((room) => weekdays.slice(0, 5).flatMap((weekday) => some(s.teachers, 5).map((teacher, i) => ({ classId: room.id, teacherId: teacher.id, weekday, lesson: i + 1, subject: teacher.subject }))))),
      homework: flat(s.classes.flatMap((room) => some(s.teachers, 5).map((teacher) => ({ classId: room.id, teacherId: teacher.id, subject: teacher.subject, task: `Səhifə ${int(5, 180)}, çalışma ${int(1, 12)}`, dueAt: day(future(7)) })))),
      schoolEvents: table(6, () => ({ title: pick(['Valideyn iclası', 'Novruz şənliyi', 'Bilik yarışı', 'İdman günü', 'Muzeyə gəzinti']), startsAt: future(90), place: pick(['akt zalı', 'həyət', 'idman zalı']) })),
    }),
    elearning: (s) => ({
      lessons: flat(s.courses.flatMap((course) => Array.from({ length: course.lessons }, (_, i) => ({ courseId: course.id, position: i + 1, title: `${course.title}: dərs ${i + 1}`, minutes: int(5, 45), free: i === 0 })))),
      payments: each(s.enrolments.filter(({ paid }) => paid > 0), (item) => ({ enrolmentId: item.id, amount: item.paid, currency: 'AZN', method: method(), paidAt: item.enrolledAt })),
      certificates: each(s.enrolments.filter(({ certificate }) => certificate), (item) => ({ enrolmentId: item.id, learnerId: item.learnerId, courseId: item.courseId, score: item.score, issuedAt: day(item.lastSeenAt) })),
    }),
    library: (s, size) => ({
      reservations: table(size, () => ({ bookId: pick(s.books).id, readerId: pick(s.readers).id, status: pick(['növbədə', 'hazırdır', 'götürülüb', 'ləğv edilib']), createdAt: past(30) })),
      bookReviews: table(size, () => ({ bookId: pick(s.books).id, readerId: pick(s.readers).id, ...stars(['Bir nəfəsə oxudum.', 'Hər kəsə məsləhət görürəm.', 'Dili çox gözəldir.'], ['Sonuna qədər oxuya bilmədim.', 'Gözlədiyim kimi deyildi.']), createdAt: past(300) })),
    }),
    loans: (s, size) => ({
      loanApplications: table(size, () => { const [purpose, min, max] = pick(L.loanPurposes); const status = pick(['təsdiqlənib', 'rədd edilib', 'baxılır']); return { clientId: pick(s.clients).id, purpose, amount: Math.round(int(min, max) / 100) * 100, currency: 'AZN', status, reason: status === 'rədd edilib' ? pick(['gəlir kifayət deyil', 'kredit balı aşağıdır', 'sənəd çatışmır']) : null, createdAt: past(60) } }),
      reminders: each(s.payments.filter(({ lateDays }) => lateDays > 0), (item) => ({ paymentId: item.id, loanId: item.loanId, channel: pick(['SMS', 'e-poçt', 'zəng']), sentAt: after(item.dueAt, 1) })),
    }),
    insurance: (s) => ({
      payments: each(s.policies, (policy) => ({ policyId: policy.id, amount: policy.price, currency: 'AZN', method: method(), paidAt: policy.startsAt })),
      claimDocuments: flat(s.claims.flatMap((claim) => some(['şəkil', 'ərizə', 'həkim arayışı', 'təmir hesabı'], int(1, 3)).map((kind) => ({ claimId: claim.id, kind, accepted: chance(0.85), uploadedAt: claim.happenedAt })))),
    }),
    invoices: (s) => ({
      payments: each(s.invoices.filter(({ paidAt }) => paidAt), (invoice) => ({ invoiceId: invoice.id, amount: invoice.total, currency: 'AZN', method: 'köçürmə', paidAt: invoice.paidAt })),
      reminders: each(s.invoices.filter(({ status }) => status === 'gecikir'), (invoice) => ({ invoiceId: invoice.id, channel: pick(['e-poçt', 'zəng']), sentAt: invoice.dueAt, answered: chance(0.5) })),
    }),
    hr: (s, size) => ({
      attendance: flat(s.employees.flatMap((employee) => Array.from({ length: 5 }, (_, i) => { const came = int(0, 25); return { employeeId: employee.id, date: after(today, i - 7), cameAt: `09:${String(came).padStart(2, '0')}`, leftAt: `18:${String(int(0, 40)).padStart(2, '0')}`, late: came > 10 } }))),
      trainings: table(size, () => ({ employeeId: pick(s.employees).id, title: pick(L.courses).title, hours: int(2, 40), completed: chance(0.7), startedAt: day(past(300)) })),
      openPositions: table(few(size, 10), () => { const department = pick(s.departments); return { departmentId: department.id, title: pick(L.officeDepartments[department.id - 1].roles), salaryFrom: int(6, 20) * 100, currency: 'AZN', applicants: int(0, 60), openedAt: day(past(60)) } }),
    }),
    delivery: (s) => ({
      ratings: each(s.parcels.filter(({ status }) => status === 'çatdırıldı').filter(() => chance(0.6)), (parcel) => ({ parcelId: parcel.id, courierId: parcel.courierId, ...stars(['Vaxtında gətirdi.', 'Nəzakətli kuryer.', 'Çox sürətli!'], ['Gecikdi.', 'Qutu əzilmişdi.']) })),
      payments: each(s.parcels, (parcel) => ({ parcelId: parcel.id, amount: parcel.price, currency: 'AZN', method: method(), paidBy: pick(['göndərən', 'alan']) })),
    }),
    flights: (s) => ({
      crew: flat(s.flights.flatMap((flight) => ['kapitan', 'ikinci pilot', 'bələdçi', 'bələdçi'].map((role) => ({ flightId: flight.id, fullName: name(), role })))),
      baggage: each(s.tickets.filter(({ bagKg }) => bagKg > 0), (ticket) => ({ ticketId: ticket.id, weightKg: Math.round(real(3, ticket.bagKg) * 10) / 10, status: weighted([['təhvil verilib', 9], ['axtarılır', 1]]) })),
    }),
    buses: (s) => ({
      routeStops: flat(s.routes.flatMap((route) => [route.from, ...route.stops, route.to].map((city, i) => ({ routeId: route.id, position: i + 1, city, waitMinutes: i ? pick([5, 10, 15]) : 0 })))),
      tripReviews: each(s.trips.filter(({ status }) => status === 'başa çatıb').filter(() => chance(0.5)), (trip) => ({ tripId: trip.id, author: name(), ...stars(['Rahat yol idi.', 'Vaxtında çatdıq.'], ['Kondisioner işləmirdi.', 'Çox dayandı.']) })),
    }),
    carservice: (s, size) => ({
      bookings: table(size, () => { const car = pick(s.cars); return { customerId: car.customerId, carId: car.id, problem: pick(['Mühərrikdən səs gəlir', 'Əyləc zəifdir', 'Lampa yanır', 'Texniki baxış']), startsAt: future(21), status: pick(['təsdiqlənib', 'gözləyir']) } }),
      jobReviews: each(s.jobs.filter(({ status }) => status === 'hazırdır').filter(() => chance(0.5)), (job) => ({ jobId: job.id, ...stars(['Tez və səliqəli.', 'Qiymət münasibdir.'], ['Problem qalıb.', 'Söz verdikləri vaxtda bitmədi.']), createdAt: job.finishedAt })),
    }),
    hotel: (s) => ({
      payments: each(s.bookings, (stay) => ({ bookingId: stay.id, amount: stay.total, currency: 'AZN', method: method(), status: stay.status === 'gözlənilir' ? 'depozit' : 'ödənilib' })),
      roomServices: flat(s.bookings.filter(({ status }) => status !== 'gözlənilir').flatMap((stay) => some([['minibar', 12], ['camaşırxana', 15], ['transfer', 35], ['nahar otağa', 25], ['spa', 60]], int(0, 2)).map(([kind, price]) => ({ bookingId: stay.id, kind, price, currency: 'AZN' })))),
      cleanings: each(s.rooms, (room) => ({ roomId: room.id, cleaner: name(), status: pick(['təmizdir', 'təmizdir', 'növbədə']), checkedAt: later(today, -int(1, 24)) })),
    }),
    tours: (s) => ({
      tourStops: flat(s.tours.flatMap((tour) => Array.from({ length: tour.days }, (_, i) => ({ tourId: tour.id, day: i + 1, title: i ? pick(['Dağ yürüşü', 'Şəhər gəzintisi', 'Kənd evi və nahar', 'Muzey']) : `${tour.city}: toplanış`, startsAt: pick(['08:00', '09:00', '10:00']) })))),
      questions: each(s.tours, (tour) => ({ tourId: tour.id, author: name(), text: pick(['Uşaqla gəlmək olar?', 'Nahar daxildir?', 'Haradan yola düşürük?']), answered: chance(0.8), createdAt: past(20) })),
    }),
    beauty: (s) => ({
      workingHours: flat(s.masters.flatMap((master) => some(weekdays, 5).map((weekday) => ({ masterId: master.id, weekday, opens: pick(['10:00', '11:00']), closes: pick(['19:00', '20:00']) })))),
      visitReviews: each(s.visits.filter(({ status }) => status === 'gəldi').filter(() => chance(0.4)), (visit) => ({ visitId: visit.id, masterId: visit.masterId, ...stars(['Çox razı qaldım.', 'Əli yüngüldür.', 'Yenə gələcəyəm.'], ['İstədiyim kimi alınmadı.', 'Növbəni çox gözlədim.']) })),
    }),
    wedding: (s) => ({
      expenses: flat(s.weddings.flatMap((event) => [['musiqi', 800, 4000], ['bəzək', 500, 5000], ['foto və video', 400, 3000], ['tort', 100, 700], ['paltar', 300, 4000]].map(([kind, min, max]) => ({ weddingId: event.id, kind, amount: Math.round(int(min, max) / 10) * 10, currency: 'AZN' })))),
      weddingTasks: flat(s.weddings.flatMap((event) => ['Zalı seçmək', 'Dəvətnamələri göndərmək', 'Menyunu təsdiqləmək', 'Musiqiçilərlə danışmaq', 'Masaları bölüşdürmək'].map((title) => ({ weddingId: event.id, title, done: chance(0.8) })))),
    }),
    cinema: (s, size) => ({
      filmReviews: table(size, () => ({ filmId: pick(s.films).id, author: name(), ...stars(['Əla film!', 'Sonu gözlənilməz idi.', 'Aktyorlar çox yaxşıdır.'], ['Darıxdırıcı idi.', 'Çox uzundur.']), createdAt: past(30) })),
      snackSales: table(size * 2, () => { const [item, price] = pick([['popkorn', 5], ['böyük popkorn', 7], ['kola', 3], ['su', 1.5], ['naços', 6]]); const quantity = int(1, 3); return { screeningId: pick(s.screenings).id, item, quantity, price, total: money(price * quantity), currency: 'AZN' } }),
    }),
    museum: (s, size) => ({
      exhibitions: table(6, () => { const startsAt = day(past(120)); return { hallId: pick(s.halls).id, title: pick(['İpək yolu', 'Xalça naxışları', 'Köhnə Bakı', 'Muğam alətləri', 'Qobustan izləri']), curator: name(), startsAt, endsAt: after(startsAt, int(30, 200)) } }),
      feedback: table(size, () => ({ visitId: pick(s.visits).id, ...stars(['Çox maraqlı idi.', 'Bələdçi əla danışdı.'], ['Yazılar kiçikdir.', 'Çox adam var idi.']) })),
    }),
    football: (s) => ({
      cautions: flat(s.matches.flatMap((match) => Array.from({ length: int(0, 4) }, () => { const player = pick(s.players.slice((pick([match.homeTeamId, match.awayTeamId]) - 1) * 16).slice(0, 16)); return { matchId: match.id, teamId: player.teamId, playerId: player.id, color: chance(0.93) ? 'sarı' : 'qırmızı', minute: int(1, 90) } }))),
      transfers: table(s.teams.length, () => { const player = pick(s.players); const from = pick(s.teams.filter(({ id }) => id !== player.teamId)); return { playerId: player.id, fromTeamId: from.id, toTeamId: player.teamId, fee: int(0, 200) * 1000, currency: 'AZN', date: day(past(700)) } }),
    }),
    games: (s) => ({
      achievements: flat(s.players.flatMap((player) => some(['İlk qələbə', '10 duel', 'Qala fatehi', 'Gecə döyüşçüsü', 'Xəzinə ovçusu'], int(0, 4)).map((title) => ({ playerId: player.id, title, earnedAt: past(200) })))),
      friendships: flat(s.players.flatMap((player) => some(s.players, int(0, Math.min(4, s.players.length))).filter(({ id }) => id > player.id).map((friend) => ({ playerId: player.id, friendPlayerId: friend.id })))),
    }),
    social: (s, size) => ({
      directMessages: table(s.users.length > 1 ? size * 4 : 0, () => { const [from, to] = some(s.users, 2); return { senderUserId: from.id, receiverUserId: to.id, text: az.message().text, read: chance(0.8), sentAt: past(60) } }),
      stories: table(size, () => ({ userId: pick(s.users).id, kind: pick(['şəkil', 'video']), views: int(0, 400), createdAt: later(today, -int(1, 24)) })),
    }),
    support: (s) => ({
      helpArticles: each(L.issues, (issue) => ({ title: issue.subject, category: issue.category, answer: issue.answer, views: int(10, 5000), helpful: int(0, 300) })),
      attachments: each(s.tickets.filter(() => chance(0.3)), (ticket) => ({ ticketId: ticket.id, name: pick(['ekran.png', 'səhv.jpg', 'qəbz.pdf', 'video.mp4']), sizeKb: int(20, 9000), uploadedAt: ticket.createdAt })),
    }),
    projects: (s) => ({
      milestones: flat(s.projects.flatMap((project) => ['Dizayn', 'İlk versiya', 'Test', 'Təhvil'].map((title, i) => ({ projectId: project.id, title, dueAt: after(project.startedAt, (i + 1) * 20), done: after(project.startedAt, (i + 1) * 20) < day(today.toISOString()) })))),
      taskComments: each(s.tasks.filter(() => chance(0.6)), (task) => ({ taskId: task.id, memberId: pick(s.members).id, text: pick(['Baxıram.', 'Bunu sabah bitirərəm.', 'Dizayn lazımdır.', 'Yoxladım, işləyir.', 'Təkrar açıram, səhv qalıb.']), createdAt: later(task.createdAt, int(1, 200)) })),
    }),
    analytics: (s) => ({
      events: flat(s.sessions.flatMap((session) => Array.from({ length: int(0, 3) }, () => ({ sessionId: session.id, name: pick(['klik', 'forma göndərildi', 'video baxıldı', 'səbətə atıldı', 'axtarış']), at: later(session.startedAt, session.seconds / 3600 * real(0, 1)) })))),
      campaigns: table(5, () => { const clicks = int(50, 5000); const cost = money(clicks * real(0.05, 0.6)); return { name: pick(['Novruz endirimi', 'Yay kampaniyası', 'Yeni istifadəçi', 'Geri qayıt']), source: pick(['Instagram', 'Facebook', 'axtarış reklamı', 'e-poçt']), clicks, cost, costPerClick: money(cost / clicks), currency: 'AZN' } }),
    }),
    smarthome: (s, size) => ({
      alerts: table(size, () => { const at = past(30); const resolved = chance(0.8); return { deviceId: pick(s.devices).id, text: pick(['Batareya azdır', 'Cihaz əlaqədə deyil', 'Dəyər normadan yüksəkdir', 'Hərəkət aşkarlandı']), resolved, createdAt: at, resolvedAt: resolved ? later(at, real(0.1, 20)) : null } }),
      automations: flat(s.homes.flatMap((home) => some(['Gecə işıqları söndür', 'Səhər istiliyi aç', 'Evdən çıxanda qapını kilidlə', 'Su sızanda xəbər ver'], int(1, 3)).map((title) => ({ homeId: home.id, title, enabled: chance(0.85), runs: int(0, 400) })))),
    }),
    telecom: (s, size) => ({
      topUps: table(size * 3, () => ({ subscriberId: pick(s.subscribers).id, amount: pick([1, 2, 5, 5, 10, 20]), currency: 'AZN', channel: pick(['tətbiq', 'terminal', 'bank', 'mağaza']), createdAt: past(180) })),
      supportCalls: table(size, () => ({ subscriberId: pick(s.subscribers).id, reason: pick(['internet zəifdir', 'tarif dəyişmək', 'balans sualı', 'rouminq']), minutes: int(1, 25), solved: chance(0.85), createdAt: past(120) })),
    }),
    utilities: (s, size) => ({
      payments: each(s.bills.filter(({ paid }) => paid), (bill) => ({ billId: bill.id, amount: bill.total, currency: 'AZN', method: pick(['tətbiq', 'terminal', 'bank', 'poçt']), paidAt: after(`${bill.month}-01`, int(28, 31)) })),
      outages: table(few(size, 5), () => { const startsAt = past(120); return { householdId: pick(s.households).id, service: pick(L.utilities)[0], planned: chance(0.6), startsAt, endsAt: later(startsAt, int(1, 12)) } }),
    }),
    appeals: (s) => ({
      statusChanges: flat(s.appeals.flatMap((appeal) => [['yeni', appeal.createdAt], ...(appeal.status === 'yeni' ? [] : [['icradadır', later(appeal.createdAt, 5)]]), ...(appeal.closedAt ? [[appeal.status, appeal.closedAt]] : [])].map(([status, changedAt]) => ({ appealId: appeal.id, status, changedAt })))),
      votes: pairs(s.appeals, s.citizens, 'appealId', 'citizenId', 5, (appeal) => ({ createdAt: later(appeal.createdAt, int(1, 400)) })),
    }),
    surveys: (s) => { const sums = new Map(); for (const { questionId, score } of s.answers) { const own = sums.get(questionId) ?? [0, 0]; sums.set(questionId, [own[0] + score, own[1] + 1]) } return {
      results: each(s.questions, (question) => { const [total, count] = sums.get(question.id) ?? [0, 0]; return { questionId: question.id, surveyId: question.surveyId, answerCount: count, averageScore: count ? money(total / count) : null } }),
      invitations: pairs(s.surveys, s.respondents, 'surveyId', 'respondentId', 30, () => ({ channel: pick(['e-poçt', 'SMS', 'keçid']), opened: chance(0.6), sentAt: past(100) })),
    } },
    charity: (s) => ({
      volunteers: table(s.campaigns.length * 5, () => ({ campaignId: pick(s.campaigns).id, fullName: name(), hours: int(2, 60), task: pick(['paylama', 'sürücü', 'foto', 'qeydiyyat', 'qablaşdırma']) })),
      expenses: each(s.campaigns.filter(({ raised }) => raised > 0), (campaign) => ({ campaignId: campaign.id, purpose: pick(['ərzaq', 'dərman', 'geyim', 'nəqliyyat']), amount: money(campaign.raised * real(0.2, 0.95)), currency: 'AZN', spentAt: day(past(30)) })),
    }),
    airquality: (s) => ({
      alerts: each(s.measurements.filter(({ level }) => level === 'zərərli'), (item) => ({ stationId: item.stationId, measurementId: item.id, date: item.date, text: 'Açıq havada qalma müddətini azaldın.' })),
      maintenance: each(s.stations, (station) => ({ stationId: station.id, ...kindOfWork() })),
    }),
    farm: (s) => ({
      equipment: flat(s.farms.flatMap((farm) => some(['traktor', 'kombayn', 'toxumsəpən', 'su nasosu', 'yük maşını'], int(1, 3)).map((kind) => ({ farmId: farm.id, kind, year: int(1995, 2025), working: chance(0.88) })))),
      sales: each(s.harvests.filter(({ tonnes }) => tonnes > 0), (harvest) => { const tonnes = Math.round(harvest.tonnes * real(0.5, 1) * 10) / 10; return { harvestId: harvest.id, buyer: pick(['yerli bazar', 'emal zavodu', 'topdansatış', 'ixrac']), tonnes, income: money(tonnes * harvest.pricePerTonne), currency: 'AZN' } }),
    }),
    factory: (s) => ({
      shipments: each(s.batches.filter(({ approved }) => approved), (batch) => ({ batchId: batch.id, customer: az.company().name, quantity: Math.floor(batch.good * real(0.5, 1)), shippedAt: later(batch.date, int(24, 200)) })),
      maintenance: flat(s.lines.flatMap((line) => Array.from({ length: 3 }, () => ({ lineId: line.id, ...kindOfWork() })))),
    }),
    construction: (s) => ({
      inspections: flat(s.sites.flatMap((site) => some(['əməyin mühafizəsi', 'yanğın təhlükəsizliyi', 'beton keyfiyyəti', 'elektrik'], 2).map((topic) => ({ siteId: site.id, topic, passed: chance(0.85), inspector: name(), inspectedAt: day(past(120)) })))),
      equipment: flat(s.sites.flatMap((site) => some(['qüllə kranı', 'ekskavator', 'beton nasosu', 'generator', 'lift'], int(1, 3)).map((kind) => ({ siteId: site.id, kind, rented: chance(0.6), dailyCost: int(5, 60) * 10, currency: 'AZN' })))),
    }),
    energy: (s) => ({
      forecasts: flat(s.plants.flatMap((plant) => Array.from({ length: 7 }, (_, i) => ({ plantId: plant.id, date: after(today, i + 1), megawattHours: plant.status === 'təmirdə' ? 0 : Math.round(plant.last60DaysMwh / 60 * real(0.7, 1.3) * 10) / 10 })))),
      maintenance: each(s.plants, (plant) => ({ plantId: plant.id, ...kindOfWork() })),
    }),
  }
}

export const defaultPassword = 'Test1234!'

// The first five accounts are the same in every topic, so a tester can remember them.
const fixed = [
  ['admin@example.com', 'admin', true, false], ['manager@example.com', 'manager', true, false], ['user@example.com', 'user', true, false],
  ['blocked@example.com', 'user', true, true], ['unverified@example.com', 'user', false, false],
]
const staff = new Set(['doctors', 'teachers', 'trainers', 'agents', 'drivers', 'couriers', 'mechanics', 'guides', 'masters', 'members', 'employees', 'workers', 'authors'])

// Accounts for the login form of the app under test. They are made up: every email is on example.com, which nobody can receive.
export function createAccounts(az, tables, password, size) {
  const { chance, pick, int, past } = az
  const accounts = fixed.map(([email, role, emailVerified, blocked]) => ({ email, username: email.split('@')[0], password, role, emailVerified, blocked, fullName: az.review().author, linkedTable: null, linkedRecord: null, createdAt: past(700) }))
  for (const [title, records] of Object.entries(tables)) {
    if (!records[0] || !('email' in records[0]) || !('fullName' in records[0] || 'username' in records[0])) continue
    for (const { id, email, fullName, username } of records) {
      if (email) accounts.push({ email, username: username ?? email.split('@')[0], password, role: staff.has(title) && !(title === 'members' && 'plan' in records[0]) ? 'staff' : 'user', emailVerified: chance(0.92), blocked: chance(0.03), fullName: fullName ?? az.review().author, linkedTable: title, linkedRecord: id, createdAt: past(700) })
    }
  }
  // Some topics, such as a cinema or a courier service, have no customers with an email. Their users exist only here.
  if (!accounts.slice(fixed.length).some(({ role }) => role === 'user')) {
    for (const { email, username, fullName } of az.many('person', size)) accounts.push({ email, username, password, role: 'user', emailVerified: chance(0.92), blocked: chance(0.03), fullName, linkedTable: null, linkedRecord: null, createdAt: past(700) })
  }
  // A username must lead to one account.
  const taken = new Set()
  for (const account of accounts) { if (taken.has(account.username)) account.username = account.email.split('@')[0]; taken.add(account.username) }
  const rows = accounts.map((account, i) => ({ id: i + 1, ...account }))
  const signIns = []
  for (const account of rows) for (let i = int(0, 2); i > 0; i--) signIns.push({ id: signIns.length + 1, accountId: account.id, success: !account.blocked && account.emailVerified && chance(0.9), device: pick(['telefon', 'telefon', 'kompüter', 'planşet']), browser: pick(['Chrome', 'Chrome', 'Safari', 'Edge', 'Firefox']), at: past(30) })
  return { accounts: rows, signIns, loginTests: createLoginTests(password) }
}

// What to type into the login and sign-up forms, and what a good app should answer.
export function createLoginTests(password = defaultPassword) {
  return [
    ['login', 'admin@example.com', password, 'success', 'The administrator', 'Administrator'],
    ['login', 'user@example.com', password, 'success', 'An ordinary user, who must not see admin pages', 'Adi istifadəçi, admin səhifələrini görməməlidir'],
    ['login', 'USER@Example.com', password, 'success', 'Capital letters in the email', 'E-poçtda böyük hərflər'],
    ['login', '  user@example.com ', password, 'success', 'Spaces around the email, as after copying', 'E-poçtun ətrafında boşluq, köçürəndə belə olur'],
    ['login', 'user@example.com', `${password}x`, 'wrong-login', 'Wrong password', 'Səhv parol'],
    ['login', 'user@example.com', ` ${password}`, 'wrong-login', 'A space in front of the password must not be removed', 'Parolun əvvəlindəki boşluq silinməməlidir'],
    ['login', 'nobody@example.com', password, 'wrong-login', 'Unknown email. The message must be the same as for a wrong password', 'Tanınmayan e-poçt. Mesaj səhv paroldakı ilə eyni olmalıdır'],
    ['login', 'blocked@example.com', password, 'blocked', 'A blocked account', 'Bloklanmış hesab'],
    ['login', 'unverified@example.com', password, 'verify-email', 'The email is not confirmed yet', 'E-poçt hələ təsdiqlənməyib'],
    ['login', '', password, 'invalid', 'Empty email', 'E-poçt boşdur'],
    ['login', 'user@example.com', '', 'invalid', 'Empty password', 'Parol boşdur'],
    ['login', "' OR '1'='1", password, 'invalid', 'SQL typed into the form must be treated as plain text', 'Formaya yazılan SQL adi mətn sayılmalıdır'],
    ['signup', 'new.user@example.com', password, 'success', 'A new account', 'Yeni hesab'],
    ['signup', 'user@example.com', password, 'already-exists', 'The email is taken', 'Bu e-poçt artıq var'],
    ['signup', 'new.user', password, 'invalid', 'Not an email', 'E-poçt deyil'],
    ['signup', 'new.user2@example.com', '123', 'weak-password', 'Too short', 'Çox qısadır'],
    ['signup', 'new.user3@example.com', 'Şifrə1234!', 'success', 'Azerbaijani letters in the password', 'Parolda Azərbaycan hərfləri'],
    ['signup', 'şəki@example.com', password, 'invalid', 'Azerbaijani letters in the email. Most apps refuse them', 'E-poçtda Azərbaycan hərfləri. Çox tətbiq qəbul etmir'],
  ].map(([form, email, secret, expected, why, whyAz], i) => ({ id: i + 1, form, email, password: secret, expected, why, whyAz }))
}
