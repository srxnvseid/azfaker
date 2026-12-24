export type Gender = 'kişi' | 'qadın'
export interface Place { /** Azerbaijani, English or Russian name. "gence" works too. */ city?: string; /** Economic region, for example "Qarabağ" */ region?: string }

export interface Address {
  country: string; region: string; city: string; cityEn: string; cityRu: string
  district: string | null; area: string | null; metro: string | null
  street: string; building: string; entrance: number | null; floor: number | null; apartment: number | null
  postcode: string; latitude: number; longitude: number; landmark: string; full: string
}
export interface City { name: string; en: string; ru: string; region: string; postcode: string; areaCode: string; latitude: number; longitude: number }
export interface Phone { number: string; national: string; e164: string; digits: string; kind: 'mobil' | 'şəhər'; operator: string | null }
export interface Person {
  firstName: string; lastName: string; patronymic: string; fullName: string; officialName: string; initials: string; cyrillicName: string; asciiName: string
  gender: Gender; birthDate: string; age: number; zodiac: string; maritalStatus: string; children: number
  phone: string | null; operator: string | null; email: string | null; username: string | null
  occupation: string; job: string | null; sector: string | null; company: string | null; salary: number | null
  education: string | null; university: string | null; languages: string[]; hobbies: string[]
  bloodType: string; height: number | null; weight: number | null
  address: Address; registeredAt: string | null; active: boolean
}
export interface PersonOptions extends Place { gender?: Gender | 'male' | 'female'; minAge?: number; maxAge?: number; /** Male form, for example "Əliyev" */ surname?: string; fatherName?: string; maritalStatus?: string; children?: number; home?: Address }
export interface Family { surname: string; address: Address; members: (Person & { role: 'ata' | 'ana' | 'oğul' | 'qız' })[] }
export interface Student extends Person { faculty: string; programme: string; year: number; group: string; grades: { subject: string; score: number }[]; average: number; scholarship: boolean }
export interface Company { name: string; brand: string; legalForm: string; sector: string; slogan: string; founded: number; employees: number; director: string; phone: string; email: string; website: string; opens: string; closes: string; workDays: string; address: Address }
export interface Product { name: string; slug: string; category: string; description: string; price: number; oldPrice: number | null; discount: number; currency: 'AZN'; unit: string; color: string | null; size: string | null; stock: number; rating: number; reviewCount: number; warrantyMonths: number; addedAt: string }
export interface OrderItem { name: string; unit: string; price: number; quantity: number; total: number }
export interface Order { customer: { fullName: string; phone: string; email: string }; items: OrderItem[]; status: string; subtotal: number; delivery: number; total: number; currency: 'AZN'; payment: string; paid: boolean; note: string | null; createdAt: string; deliveredAt: string | null; address: string }
export interface HardText { case: string; value: string; why: string }
/** Records whose fields are listed in docs/guide.en.md */
export type Row = Record<string, any>

export interface Types {
  person(options?: PersonOptions): Person
  family(options?: Place & { children?: number; surname?: string }): Family
  student(options?: PersonOptions): Student
  address(options?: Place): Address
  city(options?: Place): City
  phone(options?: { operator?: string }): Phone
  landline(options?: Place): Phone
  email(options?: { name?: string }): string
  company(options?: Place & { sector?: string }): Company
  job(options?: Place & { sector?: string }): Row
  product(options?: { category?: string }): Product
  order(options?: Place & { category?: string }): Order
  service(options?: Place & { category?: string }): Row
  vehicle(options?: Place & { make?: string }): Row
  property(options?: Place & { deal?: 'satış' | 'kirayə' }): Row
  review(options?: { rating?: 1 | 2 | 3 | 4 | 5 }): Row
  message(options?: { kind?: string }): Row
  notification(): Row
  article(): Row
  event(options?: Place & { category?: string }): Row
  appointment(options?: Place & { speciality?: string }): Row
  transaction(): Row
  dish(options?: { group?: string }): Row
  trip(options?: { from?: string; to?: string }): Row
  weather(options?: Place & { date?: string }): Row
  holiday(options?: { year?: number }): Row
  sentence(): string
  paragraph(options?: { sentences?: number }): string
  proverb(): string
  color(): { name: string; en: string; hex: string }
  hardText(options?: { case?: string }): HardText
}
export type SceneName =
  | 'marketplace' | 'shop' | 'carmarket' | 'realestate' | 'warehouse' | 'clinic' | 'hospital' | 'pharmacy' | 'veterinary' | 'fitness'
  | 'university' | 'school' | 'elearning' | 'library' | 'finance' | 'loans' | 'insurance' | 'invoices' | 'hr' | 'jobs'
  | 'taxi' | 'delivery' | 'flights' | 'buses' | 'carservice' | 'restaurant' | 'hotel' | 'tours' | 'beauty' | 'wedding'
  | 'cinema' | 'museum' | 'football' | 'games' | 'blog' | 'social' | 'support' | 'projects' | 'analytics' | 'smarthome' | 'telecom'
  | 'utilities' | 'appeals' | 'surveys' | 'charity' | 'airquality' | 'farm' | 'factory' | 'construction' | 'energy'
export interface Topic { name: SceneName; sector: string; az: string; en: string; sectorAz: string; sectorEn: string }
type Result<K extends keyof Types> = ReturnType<Types[K]>
type Listed<T> = T extends object ? T & { id: number } : T

export interface Faker extends Types {
  make<K extends keyof Types>(type: K, options?: Parameters<Types[K]>[0]): Result<K>
  many<K extends keyof Types>(type: K, count: number, options?: Parameters<Types[K]>[0]): Listed<Result<K>>[]
  /** Values are paths such as "person.fullName", or functions. Paths with the same start use the same record. */
  custom(shape: Record<string, string | number | boolean | null | ((faker: Faker) => unknown)>): Row
  scene(name: SceneName, options?: Place & { size?: number; /** For every row of the accounts table. Default: Test1234! */ password?: string }): Record<string, Row[]>
  types: (keyof Types)[]
  scenes: SceneName[]
  topics: Topic[]
  pick<T>(items: readonly T[]): T
  some<T>(items: readonly T[], count: number): T[]
  /** true with this probability, from 0 to 1 */
  chance(probability: number): boolean
  int(min: number, max: number): number
  past(days?: number): string
  future(days?: number): string
}

export interface FakerOptions {
  /** The same seed always gives the same data */
  seed?: string | number
  /** What "today" is. With a seed, the default is 2026-01-01 */
  now?: string | number | Date
  /** Numbers that look fully real. They may belong to someone: never call or message them */
  realisticPhones?: boolean
}
export function createFaker(options?: FakerOptions): Faker
declare const faker: Faker
export default faker

export interface CsvOptions { separator?: string; /** Lets Excel read ə, ş, ı correctly */ bom?: boolean }
export interface SqlOptions { table?: string; dialect?: 'postgres' | 'mysql' | 'sqlite'; create?: boolean; /** Goes in front of every table name */ prefix?: string }
/** The password of every test account: Test1234! */
export const defaultPassword: string
export function toCSV(records: object | object[], options?: CsvOptions): string
export function toSQL(data: object[] | Record<string, object[]>, options?: SqlOptions): string
export function toJSONL(records: object[]): string
/** The same as the functions above, but in pieces, for very big files */
export function csvChunks(records: object | object[], options?: CsvOptions): Generator<string>
export function sqlChunks(data: object[] | Record<string, object[]>, options?: SqlOptions): Generator<string>
export function jsonChunks(records: object[]): Generator<string>
export function jsonlChunks(records: object[]): Generator<string>
export function flatten(record: object): Row
export function formatDate(value: string | number | Date): string
export function upper(text: string): string
export function lower(text: string): string
export function toAscii(text: string): string
export function toCyrillic(text: string): string
export function slugify(text: string): string
/** Every list the generators use: cities, maleNames, products, dishes and more */
export const data: Record<string, any>
