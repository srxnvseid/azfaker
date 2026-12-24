<img src="docs/logo.svg" width="88" alt="azfaker logo">

# azfaker

Realistic fake Azerbaijani data for testing apps. Choose from 50 topics, such as a shop, a hospital, a school or a football league, and get linked tables as JSON, CSV or SQL files in the folder you want.

[Azərbaycanca](README.md) · English · [Русский](README.ru.md) · [Full walkthrough](docs/guide.en.md)

![The azfaker page: topics on the left, folder and format on the right](docs/page.jpg)

## What is it for?

When you build an app, you need data to test it with: customers, orders, addresses, messages. Three rows of "Test User" do not show the problems that real data will. Copying real customers is not safe.

azfaker makes that data for you. The names, cities, streets, prices and texts are Azerbaijani, and the details agree with each other. It runs on your own computer, needs no account and sends nothing anywhere.

Use it to:

- fill a test database before you have real users
- test sign-up and login with ready accounts
- see how a page looks with 10,000 rows
- show a demo without showing real people
- check that search, forms and exports handle `ə`, `ş`, `İ/ı` and Cyrillic
- practise SQL, Excel or data analysis on data that makes sense

## Start in one minute

You need [Node.js](https://nodejs.org) 18.3 or newer and [Git](https://git-scm.com). Then choose one of three ways.

### 1. The page (no code)

```sh
npx github:srxnvseid/azfaker serve
```

Open http://localhost:4321 and:

1. Tick the topics you want. **Look** shows the first rows of a topic.
2. Choose the folder. It is created if it does not exist.
3. Choose the size and the format.
4. Press **Generate**.

The page is in Azerbaijani and English; the button at the top right switches. In Azerbaijani, **Look** also translates the table and column names. The files keep the English names, so they work in code. It works only on your own computer: other computers and other websites cannot use it.

### 2. Commands

```sh
npx github:srxnvseid/azfaker make shop,hospital --size 500 --format csv --excel --out test-data
```

You get one folder for each topic and one file for each table:

```
test-data/
  shop/
    customers.csv
    products.csv
    orders.csv
    orderItems.csv
    reviews.csv
    payments.csv
    accounts.csv
    ...
  hospital/
    departments.csv
    doctors.csv
    ...
```

### 3. Code

```sh
npm install --save-dev github:srxnvseid/azfaker
```

```js
import { createFaker } from 'azfaker'

const az = createFaker({ seed: 7 })
const person = az.person()

person.officialName   // 'Bayramova İlahə Arif qızı'
person.phone          // '+994 50 000 32 60'
person.address.full   // 'Bakı şəhəri, Nizami rayonu, Xaqani küçəsi 101B, mənzil 58, AZ1000'

const shop = az.scene('shop', { size: 50 })
shop.orders[0].customerId   // leads to a record in shop.customers
```

After installing it in a project, the commands get shorter: `npx azfaker serve`.

## The 50 topics

Each topic is a set of tables linked by id. Every topic also has `accounts`, `signIns` and `loginTests`, explained in [Test logins](#test-logins). The sector name works in commands too: `make health` saves all five health topics.

**Trade** (`trade`)

| Topic | What it is | Tables |
|---|---|---|
| `marketplace` | Service listings | `users` `listings` `reviews` `messages` `favourites` `reports` |
| `shop` | Online shop | `customers` `products` `orders` `orderItems` `reviews` `cartItems` `favourites` `payments` `coupons` |
| `carmarket` | Car market | `sellers` `cars` `offers` `favourites` `dailyViews` `inspections` |
| `realestate` | Real estate | `agents` `clients` `properties` `viewings` `offers` `favourites` |
| `warehouse` | Warehouse | `warehouses` `suppliers` `items` `movements` `purchaseOrders` `stockCounts` |

**Health** (`health`)

| Topic | What it is | Tables |
|---|---|---|
| `clinic` | Clinic | `patients` `doctors` `appointments` `prescriptions` `workingHours` `bills` |
| `hospital` | Hospital | `departments` `doctors` `patients` `admissions` `labResults` `prescriptions` `bills` |
| `pharmacy` | Pharmacy | `branches` `medicines` `stock` `sales` `suppliers` `deliveries` `shifts` |
| `veterinary` | Veterinary clinic | `owners` `pets` `visits` `vaccinations` `reminders` |
| `fitness` | Gym | `trainers` `members` `classes` `bookings` `payments` `measurements` |

**Education** (`learning`)

| Topic | What it is | Tables |
|---|---|---|
| `university` | University | `students` `courses` `grades` `timetable` `attendance` `assignments` |
| `school` | School | `teachers` `classes` `pupils` `marks` `absences` `timetable` `homework` `schoolEvents` |
| `elearning` | Online courses | `teachers` `courses` `learners` `enrolments` `reviews` `lessons` `payments` `certificates` |
| `library` | Library | `books` `readers` `loans` `reservations` `bookReviews` |

**Finance and office** (`money`)

| Topic | What it is | Tables |
|---|---|---|
| `finance` | Personal finance | `customers` `transactions` `budgets` `savingsGoals` |
| `loans` | Loans | `clients` `loans` `payments` `loanApplications` `reminders` |
| `insurance` | Insurance | `clients` `policies` `claims` `payments` `claimDocuments` |
| `invoices` | Invoices | `companies` `invoices` `invoiceItems` `payments` `reminders` |
| `hr` | Human resources | `departments` `employees` `leaves` `payslips` `attendance` `trainings` `openPositions` |
| `jobs` | Job board | `companies` `vacancies` `candidates` `applications` `interviews` `savedVacancies` |

**Transport and delivery** (`transport`)

| Topic | What it is | Tables |
|---|---|---|
| `taxi` | Taxi | `drivers` `passengers` `trips` `payments` `complaints` |
| `delivery` | Courier delivery | `couriers` `parcels` `trackingEvents` `ratings` `payments` |
| `flights` | Flights | `flights` `passengers` `tickets` `crew` `baggage` |
| `buses` | Intercity buses | `routes` `trips` `tickets` `routeStops` `tripReviews` |
| `carservice` | Car service | `customers` `cars` `mechanics` `jobs` `bookings` `jobReviews` |

**Tourism and services** (`leisure`)

| Topic | What it is | Tables |
|---|---|---|
| `restaurant` | Restaurant | `customers` `dishes` `orders` `orderItems` `reservations` `diningTables` `dishReviews` `payments` |
| `hotel` | Hotel | `rooms` `guests` `bookings` `reviews` `payments` `roomServices` `cleanings` |
| `tours` | Tours | `guides` `tours` `travellers` `bookings` `tourStops` `questions` |
| `beauty` | Beauty salon | `services` `masters` `clients` `visits` `workingHours` `visitReviews` |
| `wedding` | Weddings | `weddings` `guests` `gifts` `expenses` `weddingTasks` |

**Culture and sport** (`culture`)

| Topic | What it is | Tables |
|---|---|---|
| `cinema` | Cinema | `films` `halls` `screenings` `tickets` `filmReviews` `snackSales` |
| `museum` | Museum | `halls` `exhibits` `visits` `exhibitions` `feedback` |
| `football` | Football league | `leagues` `teams` `players` `matches` `goals` `standings` `cautions` `transfers` |
| `games` | Online game | `players` `matches` `purchases` `achievements` `friendships` |
| `blog` | Blog | `authors` `articles` `comments` `likes` `subscribers` |

**Technology** (`tech`)

| Topic | What it is | Tables |
|---|---|---|
| `social` | Social network | `users` `posts` `comments` `likes` `follows` `directMessages` `stories` |
| `support` | Customer support | `agents` `customers` `tickets` `replies` `helpArticles` `attachments` |
| `projects` | Project management | `members` `projects` `tasks` `timeLogs` `milestones` `taskComments` |
| `analytics` | Website analytics | `visitors` `sessions` `pageViews` `events` `campaigns` |
| `smarthome` | Smart home | `homes` `devices` `readings` `alerts` `automations` |
| `telecom` | Mobile operator | `plans` `subscribers` `usage` `topUps` `supportCalls` |

**Society and environment** (`society`)

| Topic | What it is | Tables |
|---|---|---|
| `utilities` | Utilities | `households` `bills` `payments` `outages` |
| `appeals` | Citizen appeals | `citizens` `appeals` `answers` `statusChanges` `votes` |
| `surveys` | Surveys | `surveys` `questions` `respondents` `answers` `results` `invitations` |
| `charity` | Charity | `donors` `campaigns` `donations` `volunteers` `expenses` |
| `airquality` | Air quality | `stations` `measurements` `alerts` `maintenance` |

**Industry and farming** (`industry`)

| Topic | What it is | Tables |
|---|---|---|
| `farm` | Farms | `farms` `fields` `harvests` `animals` `equipment` `sales` |
| `factory` | Factory | `lines` `workers` `batches` `defects` `shipments` `maintenance` |
| `construction` | Construction | `sites` `workers` `purchases` `reports` `inspections` `equipment` |
| `energy` | Renewable energy | `plants` `production` `forecasts` `maintenance` |

## Test logins

Every topic also has three tables for testing sign-in and sign-up:

| Table | What is in it |
|---|---|
| `accounts` | Users with `email`, `username`, `password`, `role`, `emailVerified` and `blocked`. `linkedTable` and `linkedRecord` show whose account it is, for example row 5 of `customers` |
| `loginTests` | 18 things to type into your forms, and the answer a good app gives: wrong password, blocked user, spaces, capital letters, empty fields, SQL in the email |
| `signIns` | Past sign-ins with device, browser and time |

The first five accounts are the same everywhere, so they are easy to remember. The password of every account is `Test1234!`

| Email | What it is for |
|---|---|
| `admin@example.com` | Administrator |
| `manager@example.com` | Manager |
| `user@example.com` | Ordinary user |
| `blocked@example.com` | Must not get in |
| `unverified@example.com` | Has not confirmed the email |

Choose another password with `--password "MyTest#2026"`, or on the page.

- **These accounts do not exist in your app yet.** Load them into its database, or create them through your sign-up code. [The walkthrough](docs/guide.en.md#test-logins) shows how.
- Emails end in `example.com`, so confirmation letters never arrive. Mark them as confirmed in your test database.
- **Never load them into a live site.** Everyone can read this password.

## Commands

| Command | What it does |
|---|---|
| `azfaker serve` | Opens the page on localhost. `--port 5000` changes the port |
| `azfaker topics` | Shows every topic and sector |
| `azfaker make hotel,school --out data` | Saves these topics |
| `azfaker make health --out data` | Saves a whole sector |
| `azfaker make all --size 1000 --out data` | Saves everything |
| `azfaker scene hotel` | Prints one topic instead of saving it |
| `azfaker list` | Shows the 31 single types |
| `azfaker person --count 100` | Makes one kind of record |

The options you will use most:

| Option | Meaning |
|---|---|
| `--size 500` | How many main records. The other tables grow with it (20) |
| `--format csv` | `json`, `jsonl`, `csv` or `sql` (json) |
| `--out data` | The folder to save in |
| `--seed 7` | The same seed gives the same data every time |
| `--set city=Gəncə` | Only one city |
| `--password abc` | Password of the test logins (Test1234!) |
| `--excel` | CSV that shows `ə`, `ş`, `ı` correctly in Excel |
| `--create` | SQL with `CREATE TABLE` |
| `--dialect mysql` | `postgres`, `mysql` or `sqlite` (postgres) |
| `--force` | Replace files that already exist. Without it, nothing is overwritten |

`azfaker --help` shows them all.

## Examples

**Fill a Postgres or Supabase test database**

```sh
npx azfaker make shop --size 100 --seed 7 --format sql --create --out seed
```

Run `seed/shop.sql` in your **test** database. The tables are called `shop_customers`, `shop_orders` and so on, so many topics fit in one database.

**100 women from Gəncə, for Excel**

```sh
npx azfaker person --count 100 --set city=Gəncə --set gender=qadın --format csv --excel --out people.csv
```

**A big dataset**

```sh
npx azfaker make all --size 1000 --format csv --out big
```

This makes about 900,000 rows (60 MB) in about 15 seconds. Files are written piece by piece. The records of one topic are kept in memory while it is made, so very big sizes need more memory.

**Your own shape, in code**

```js
az.custom({ ad: 'person.fullName', şəhər: 'person.address.city', avto: 'vehicle.title' })
```

## Single types

| Group | Types |
|---|---|
| People | `person` `family` `student` |
| Contacts and places | `address` `city` `phone` `landline` `email` |
| Work | `company` `job` |
| Selling | `product` `order` `service` `vehicle` `property` `dish` |
| Activity | `review` `message` `notification` `article` `event` `appointment` `transaction` `trip` |
| Other | `weather` `holiday` `color` `sentence` `paragraph` `proverb` `hardText` |

[The walkthrough](docs/guide.en.md) explains every type, field and option, and has recipes for tests and mock APIs.

## The details agree

- `-ov` becomes `-ova` for women, `oğlu` and `qızı` match, and children carry their father's name.
- The postcode belongs to the city. Children have no job, and older cars are cheaper.
- Totals add up: an order equals its items, a loan balance equals its payments, and a league table equals its matches.
- A hotel room is never booked twice for one night, and warehouse stock never falls below zero.
- Every link leads to a record that exists.

## Safe by design

- **No official numbers.** There is no FIN, ID card, passport or serial number, VÖEN, bank account, card, car plate or VIN. A made-up one could belong to a real person.
- **Phone numbers have `000` after the operator code**, so they have the right shape without looking like an ordinary subscriber's number. Even so, never call or message them.
- **Emails and websites** use `example.com` and `.example`, which nobody can register.
- People and companies are random combinations. A match with a real one is a coincidence.
- Medical, loan, tax and energy numbers are only roughly realistic. Do not base decisions on them.

Use it for testing, demos and learning. Do not use it to pretend that fake customers, reviews or sales are real.

## Help improve it

The lists are in [`src/data`](src/data), as plain text. Add a name, a dish or a sentence, run `npm test`, and open a pull request.

```sh
git clone https://github.com/srxnvseid/azfaker.git
cd azfaker
npm start
npm test
```

There is nothing to install: azfaker has no dependencies.

## Sources

City names, coordinates and postcodes come from [Wikidata](https://www.wikidata.org) (CC0). Operator and area codes were checked against [Wikipedia](https://en.wikipedia.org/wiki/Telephone_numbers_in_Azerbaijan). Prices, salaries, names and texts are written by hand and are only roughly realistic.

## License

[MIT](LICENSE)
