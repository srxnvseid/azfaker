<img src="docs/logo.svg" width="88" alt="azfaker logo">

# azfaker

Правдоподобные вымышленные азербайджанские данные для тестирования приложений. Выберите из 50 тем, например магазин, больницу, школу или футбольную лигу, и получите связанные таблицы в файлах JSON, CSV или SQL в нужной вам папке.

[Azərbaycanca](README.md) · [English](README.en.md) · Русский · [Подробное руководство](docs/guide.en.md) (на английском)

![Страница azfaker: слева темы, справа папка и формат](docs/page.jpg)

## Для чего это нужно?

Когда вы создаёте приложение, его нужно на чём-то проверять: клиенты, заказы, адреса, сообщения. Три строки с «Test User» не покажут проблем, которые возникнут с настоящими данными. А копировать настоящих клиентов небезопасно.

azfaker создаёт такие данные за вас. Имена, города, улицы, цены и тексты — азербайджанские, и все детали согласованы между собой. Он работает на вашем компьютере, не требует регистрации и ничего никуда не отправляет.

С ним можно:

- заполнить тестовую базу, пока нет настоящих пользователей
- проверить регистрацию и вход на готовых аккаунтах
- посмотреть, как выглядит страница с 10 000 строк
- провести демонстрацию, не показывая настоящих людей
- проверить, что поиск, формы и экспорт справляются с `ə`, `ş`, `İ/ı` и кириллицей
- учиться SQL, Excel или анализу данных на осмысленных данных

## Начните за одну минуту

Нужны [Node.js](https://nodejs.org) 18.3 или новее и [Git](https://git-scm.com). Затем выберите один из трёх способов.

### 1. Страница (без кода)

```sh
npx github:srxnvseid/azfaker serve
```

Откройте http://localhost:4321 и:

1. Отметьте нужные темы. Кнопка **Look** показывает первые строки темы.
2. Выберите папку. Если её нет, она будет создана.
3. Выберите размер и формат.
4. Нажмите **Generate**.

Страница доступна на азербайджанском и английском, язык переключается кнопкой справа вверху. На азербайджанском **Look** (**Bax**) переводит и названия таблиц и столбцов. В файлах названия остаются английскими, чтобы с ними было удобно работать в коде. Страница работает только на вашем компьютере: другие компьютеры и сайты не могут ею пользоваться.

### 2. Команды

```sh
npx github:srxnvseid/azfaker make shop,hospital --size 500 --format csv --excel --out test-data
```

Вы получите папку для каждой темы и файл для каждой таблицы:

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

### 3. Код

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
shop.orders[0].customerId   // ведёт к записи в shop.customers
```

После установки в проект команды становятся короче: `npx azfaker serve`.

## 50 тем

Каждая тема — это набор таблиц, связанных по id. В каждой теме есть также `accounts`, `signIns` и `loginTests`, о них — в разделе [Тестовые аккаунты](#тестовые-аккаунты). В командах можно писать и название раздела: `make health` сохранит все пять тем о здоровье.

**Торговля** (`trade`)

| Тема | Что это | Таблицы |
|---|---|---|
| `marketplace` | Объявления об услугах | `users` `listings` `reviews` `messages` `favourites` `reports` |
| `shop` | Интернет-магазин | `customers` `products` `orders` `orderItems` `reviews` `cartItems` `favourites` `payments` `coupons` |
| `carmarket` | Авторынок | `sellers` `cars` `offers` `favourites` `dailyViews` `inspections` |
| `realestate` | Недвижимость | `agents` `clients` `properties` `viewings` `offers` `favourites` |
| `warehouse` | Склад | `warehouses` `suppliers` `items` `movements` `purchaseOrders` `stockCounts` |

**Здоровье** (`health`)

| Тема | Что это | Таблицы |
|---|---|---|
| `clinic` | Клиника | `patients` `doctors` `appointments` `prescriptions` `workingHours` `bills` |
| `hospital` | Больница | `departments` `doctors` `patients` `admissions` `labResults` `prescriptions` `bills` |
| `pharmacy` | Аптека | `branches` `medicines` `stock` `sales` `suppliers` `deliveries` `shifts` |
| `veterinary` | Ветеринарная клиника | `owners` `pets` `visits` `vaccinations` `reminders` |
| `fitness` | Спортзал | `trainers` `members` `classes` `bookings` `payments` `measurements` |

**Образование** (`learning`)

| Тема | Что это | Таблицы |
|---|---|---|
| `university` | Университет | `students` `courses` `grades` `timetable` `attendance` `assignments` |
| `school` | Школа | `teachers` `classes` `pupils` `marks` `absences` `timetable` `homework` `schoolEvents` |
| `elearning` | Онлайн-курсы | `teachers` `courses` `learners` `enrolments` `reviews` `lessons` `payments` `certificates` |
| `library` | Библиотека | `books` `readers` `loans` `reservations` `bookReviews` |

**Финансы и офис** (`money`)

| Тема | Что это | Таблицы |
|---|---|---|
| `finance` | Личные финансы | `customers` `transactions` `budgets` `savingsGoals` |
| `loans` | Кредиты | `clients` `loans` `payments` `loanApplications` `reminders` |
| `insurance` | Страхование | `clients` `policies` `claims` `payments` `claimDocuments` |
| `invoices` | Счета на оплату | `companies` `invoices` `invoiceItems` `payments` `reminders` |
| `hr` | Отдел кадров | `departments` `employees` `leaves` `payslips` `attendance` `trainings` `openPositions` |
| `jobs` | Вакансии | `companies` `vacancies` `candidates` `applications` `interviews` `savedVacancies` |

**Транспорт и доставка** (`transport`)

| Тема | Что это | Таблицы |
|---|---|---|
| `taxi` | Такси | `drivers` `passengers` `trips` `payments` `complaints` |
| `delivery` | Курьерская доставка | `couriers` `parcels` `trackingEvents` `ratings` `payments` |
| `flights` | Авиарейсы | `flights` `passengers` `tickets` `crew` `baggage` |
| `buses` | Междугородние автобусы | `routes` `trips` `tickets` `routeStops` `tripReviews` |
| `carservice` | Автосервис | `customers` `cars` `mechanics` `jobs` `bookings` `jobReviews` |

**Туризм и услуги** (`leisure`)

| Тема | Что это | Таблицы |
|---|---|---|
| `restaurant` | Ресторан | `customers` `dishes` `orders` `orderItems` `reservations` `diningTables` `dishReviews` `payments` |
| `hotel` | Гостиница | `rooms` `guests` `bookings` `reviews` `payments` `roomServices` `cleanings` |
| `tours` | Туры | `guides` `tours` `travellers` `bookings` `tourStops` `questions` |
| `beauty` | Салон красоты | `services` `masters` `clients` `visits` `workingHours` `visitReviews` |
| `wedding` | Свадьбы | `weddings` `guests` `gifts` `expenses` `weddingTasks` |

**Культура и спорт** (`culture`)

| Тема | Что это | Таблицы |
|---|---|---|
| `cinema` | Кинотеатр | `films` `halls` `screenings` `tickets` `filmReviews` `snackSales` |
| `museum` | Музей | `halls` `exhibits` `visits` `exhibitions` `feedback` |
| `football` | Футбольная лига | `leagues` `teams` `players` `matches` `goals` `standings` `cautions` `transfers` |
| `games` | Онлайн-игра | `players` `matches` `purchases` `achievements` `friendships` |
| `blog` | Блог | `authors` `articles` `comments` `likes` `subscribers` |

**Технологии** (`tech`)

| Тема | Что это | Таблицы |
|---|---|---|
| `social` | Социальная сеть | `users` `posts` `comments` `likes` `follows` `directMessages` `stories` |
| `support` | Поддержка клиентов | `agents` `customers` `tickets` `replies` `helpArticles` `attachments` |
| `projects` | Управление проектами | `members` `projects` `tasks` `timeLogs` `milestones` `taskComments` |
| `analytics` | Статистика сайта | `visitors` `sessions` `pageViews` `events` `campaigns` |
| `smarthome` | Умный дом | `homes` `devices` `readings` `alerts` `automations` |
| `telecom` | Мобильный оператор | `plans` `subscribers` `usage` `topUps` `supportCalls` |

**Общество и окружающая среда** (`society`)

| Тема | Что это | Таблицы |
|---|---|---|
| `utilities` | Коммунальные услуги | `households` `bills` `payments` `outages` |
| `appeals` | Обращения граждан | `citizens` `appeals` `answers` `statusChanges` `votes` |
| `surveys` | Опросы | `surveys` `questions` `respondents` `answers` `results` `invitations` |
| `charity` | Благотворительность | `donors` `campaigns` `donations` `volunteers` `expenses` |
| `airquality` | Качество воздуха | `stations` `measurements` `alerts` `maintenance` |

**Промышленность и сельское хозяйство** (`industry`)

| Тема | Что это | Таблицы |
|---|---|---|
| `farm` | Фермы | `farms` `fields` `harvests` `animals` `equipment` `sales` |
| `factory` | Завод | `lines` `workers` `batches` `defects` `shipments` `maintenance` |
| `construction` | Строительство | `sites` `workers` `purchases` `reports` `inspections` `equipment` |
| `energy` | Возобновляемая энергия | `plants` `production` `forecasts` `maintenance` |

## Тестовые аккаунты

В каждой теме есть ещё три таблицы для проверки входа и регистрации:

| Таблица | Что в ней |
|---|---|
| `accounts` | Пользователи с полями `email`, `username`, `password`, `role`, `emailVerified` и `blocked`. `linkedTable` и `linkedRecord` показывают, чей это аккаунт, например строка 5 таблицы `customers` |
| `loginTests` | 18 примеров, которые можно ввести в ваши формы, и ответ, который должно дать хорошее приложение: неверный пароль, заблокированный пользователь, пробелы, заглавные буквы, пустые поля, SQL вместо почты |
| `signIns` | Прошлые входы: устройство, браузер и время |

Первые пять аккаунтов везде одинаковы, поэтому их легко запомнить. Пароль у всех аккаунтов: `Test1234!`

| Почта | Для чего |
|---|---|
| `admin@example.com` | Администратор |
| `manager@example.com` | Менеджер |
| `user@example.com` | Обычный пользователь |
| `blocked@example.com` | Не должен войти |
| `unverified@example.com` | Не подтвердил почту |

Другой пароль можно задать через `--password "MyTest#2026"` или на странице.

- **В вашем приложении этих аккаунтов ещё нет.** Загрузите их в базу или создайте через свой код регистрации. Как это сделать, показано в [руководстве](docs/guide.en.md#test-logins).
- Адреса заканчиваются на `example.com`, поэтому письма с подтверждением никогда не дойдут. Отметьте адреса как подтверждённые в тестовой базе.
- **Никогда не загружайте их на работающий сайт.** Этот пароль может прочитать кто угодно.

## Команды

| Команда | Что делает |
|---|---|
| `azfaker serve` | Открывает страницу на localhost. `--port 5000` меняет порт |
| `azfaker topics` | Показывает все темы и разделы |
| `azfaker make hotel,school --out data` | Сохраняет эти темы |
| `azfaker make health --out data` | Сохраняет целый раздел |
| `azfaker make all --size 1000 --out data` | Сохраняет всё |
| `azfaker scene hotel` | Выводит тему на экран, а не в файл |
| `azfaker list` | Показывает 31 отдельный тип |
| `azfaker person --count 100` | Создаёт записи одного типа |

Самые нужные параметры (в скобках — значение по умолчанию):

| Параметр | Значение |
|---|---|
| `--size 500` | Сколько основных записей. Остальные таблицы растут вместе с ними (20) |
| `--format csv` | `json`, `jsonl`, `csv` или `sql` (json) |
| `--out data` | Папка для сохранения |
| `--seed 7` | Одно и то же число всегда даёт одни и те же данные |
| `--set city=Gəncə` | Только один город |
| `--password abc` | Пароль тестовых аккаунтов (Test1234!) |
| `--excel` | CSV, в котором Excel правильно показывает `ə`, `ş`, `ı` |
| `--create` | SQL с `CREATE TABLE` |
| `--dialect mysql` | `postgres`, `mysql` или `sqlite` (postgres) |
| `--force` | Заменяет существующие файлы. Без него ничего не перезаписывается |

`azfaker --help` показывает их все.

## Примеры

**Заполнить тестовую базу Postgres или Supabase**

```sh
npx azfaker make shop --size 100 --seed 7 --format sql --create --out seed
```

Выполните `seed/shop.sql` в **тестовой** базе. Таблицы называются `shop_customers`, `shop_orders` и так далее, поэтому в одну базу помещается много тем.

**100 женщин из Гянджи для Excel**

```sh
npx azfaker person --count 100 --set city=Gəncə --set gender=qadın --format csv --excel --out people.csv
```

**Большой набор данных**

```sh
npx azfaker make all --size 1000 --format csv --out big
```

Получится около 900 000 строк (60 МБ) примерно за 15 секунд. Файлы записываются по частям. Записи одной темы держатся в памяти, пока она создаётся, поэтому для очень больших размеров нужно больше памяти.

**Своя структура в коде**

```js
az.custom({ ad: 'person.fullName', şəhər: 'person.address.city', avto: 'vehicle.title' })
```

## Отдельные типы

| Группа | Типы |
|---|---|
| Люди | `person` `family` `student` |
| Контакты и места | `address` `city` `phone` `landline` `email` |
| Работа | `company` `job` |
| Продажи | `product` `order` `service` `vehicle` `property` `dish` |
| Действия | `review` `message` `notification` `article` `event` `appointment` `transaction` `trip` |
| Другое | `weather` `holiday` `color` `sentence` `paragraph` `proverb` `hardText` |

[Руководство](docs/guide.en.md) объясняет каждый тип, поле и параметр и содержит готовые примеры для тестов и имитации API.

## Детали согласованы

- У женщин `-ov` превращается в `-ova`, `oğlu` и `qızı` стоят правильно, а дети носят имя отца.
- Почтовый индекс соответствует городу. У детей нет работы, а старые машины дешевле.
- Суммы сходятся: заказ равен своим товарам, остаток кредита — платежам, а турнирная таблица — матчам.
- Номер в гостинице не бронируется дважды на одну ночь, а остаток на складе не опускается ниже нуля.
- Каждая ссылка ведёт к существующей записи.

## Безопасность

- **Никаких официальных номеров.** Нет FIN (персонального кода), номеров удостоверений, паспортов и серий, VÖEN (налогового номера), банковских счетов, карт, автомобильных номеров и VIN. Выдуманный номер может принадлежать настоящему человеку.
- **В телефонах после кода оператора идёт `000`,** поэтому формат правильный, но на номер обычного абонента они не похожи. Всё равно никогда не звоните и не пишите на них.
- **Почта и сайты** используют `example.com` и `.example`, которые никто не может зарегистрировать.
- Люди и компании — случайные сочетания. Совпадение с настоящими случайно.
- Медицинские, кредитные, налоговые и энергетические цифры лишь приблизительны. Не принимайте по ним решений.

Используйте для тестов, демонстраций и учёбы. Не выдавайте вымышленных клиентов, отзывы или продажи за настоящие.

## Помогите улучшить

Списки лежат в [`src/data`](src/data) обычным текстом. Добавьте имя, блюдо или предложение, запустите `npm test` и отправьте pull request.

```sh
git clone https://github.com/srxnvseid/azfaker.git
cd azfaker
npm start
npm test
```

Устанавливать ничего не нужно: у azfaker нет зависимостей.

## Источники

Названия городов, координаты и почтовые индексы взяты из [Wikidata](https://www.wikidata.org) (CC0). Коды операторов и городов сверены с [Википедией](https://en.wikipedia.org/wiki/Telephone_numbers_in_Azerbaijan). Цены, зарплаты, имена и тексты написаны вручную и лишь приблизительны.

## Лицензия

[MIT](LICENSE)
