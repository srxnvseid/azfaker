<img src="docs/logo.svg" width="88" alt="azfaker logo">

# azfaker

Tətbiqləri yoxlamaq üçün həqiqətə oxşar saxta Azərbaycan məlumatları. Mağaza, xəstəxana, məktəb və ya futbol liqası kimi 50 mövzudan seçin, bir-birinə bağlı cədvəlləri JSON, CSV və ya SQL faylı kimi istədiyiniz qovluğa yazın.

[English](README.md) · Azərbaycanca · [Русский](README.ru.md) · [Ətraflı bələdçi](docs/guide.az.md)

![azfaker səhifəsi: solda mövzular, sağda qovluq və format](docs/page.az.jpg)

## Nəyə lazımdır?

Tətbiq hazırlayanda onu yoxlamaq üçün məlumat lazımdır: müştərilər, sifarişlər, ünvanlar, mesajlar. Üç dənə "Test User" real məlumatın çıxaracağı problemləri göstərmir. Real müştəriləri köçürmək isə təhlükəlidir.

azfaker bu məlumatı sizin üçün yaradır. Adlar, şəhərlər, küçələr, qiymətlər və mətnlər Azərbaycana uyğundur və bir-biri ilə uzlaşır. Öz kompüterinizdə işləyir, qeydiyyat istəmir və heç yerə heç nə göndərmir.

Belə hallarda işinizə yarayar:

- real istifadəçilər gələnə qədər test bazasını doldurmaq
- hazır hesablarla qeydiyyatı və girişi yoxlamaq
- səhifənin 10 000 sətirlə necə göründüyünü yoxlamaq
- real insanları göstərmədən nümayiş keçirmək
- axtarışın, formaların və ixracın `ə`, `ş`, `İ/ı` və kiril hərfləri ilə işlədiyini yoxlamaq
- SQL, Excel və ya data analitikasını mənalı məlumatla öyrənmək

## Bir dəqiqəyə başlayın

[Node.js](https://nodejs.org) 18.3 və ya daha yeni versiya və [Git](https://git-scm.com) lazımdır. Sonra üç yoldan birini seçin.

### 1. Səhifə (kod yazmadan)

```sh
npx github:srxnvseid/azfaker serve
```

http://localhost:4321 ünvanını açın və:

1. İstədiyiniz mövzuları işarələyin. **Bax** düyməsi mövzunun ilk sətirlərini göstərir.
2. Qovluğu seçin. Yoxdursa, yaradılacaq.
3. Ölçünü və formatı seçin.
4. **Yarat** düyməsini basın.

Səhifə Azərbaycan və ingilis dillərindədir, sağ yuxarıdakı düymə dili dəyişir. **Bax** pəncərəsində cədvəl və sütun adları da Azərbaycan dilindədir. Fayllarda isə adlar ingiliscə qalır ki, kodda rahat işləsin. Yalnız öz kompüterinizdə işləyir: başqa kompüterlər və saytlar ondan istifadə edə bilməz.

### 2. Əmrlər

```sh
npx github:srxnvseid/azfaker make shop,hospital --size 500 --format csv --excel --out test-data
```

Hər mövzu üçün bir qovluq, hər cədvəl üçün bir fayl alırsınız:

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

### 3. Kod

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
shop.orders[0].customerId   // shop.customers cədvəlindəki qeydə aparır
```

Layihəyə quraşdırandan sonra əmrlər qısalır: `npx azfaker serve`.

## 50 mövzu

Hər mövzu id ilə bağlanmış cədvəllərdir. Hər birində `accounts`, `signIns` və `loginTests` cədvəlləri də var, onlar [Test hesabları](#test-hesabları) bölməsində izah olunur. Əmrlərdə sahənin adını da yazmaq olar: `make health` səhiyyənin beş mövzusunu birdən yazır.

**Ticarət** (`trade`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `marketplace` | Xidmət elanları | `users` `listings` `reviews` `messages` `favourites` `reports` |
| `shop` | Onlayn mağaza | `customers` `products` `orders` `orderItems` `reviews` `cartItems` `favourites` `payments` `coupons` |
| `carmarket` | Avtomobil bazarı | `sellers` `cars` `offers` `favourites` `dailyViews` `inspections` |
| `realestate` | Daşınmaz əmlak | `agents` `clients` `properties` `viewings` `offers` `favourites` |
| `warehouse` | Anbar | `warehouses` `suppliers` `items` `movements` `purchaseOrders` `stockCounts` |

**Səhiyyə və sağlamlıq** (`health`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `clinic` | Klinika | `patients` `doctors` `appointments` `prescriptions` `workingHours` `bills` |
| `hospital` | Xəstəxana | `departments` `doctors` `patients` `admissions` `labResults` `prescriptions` `bills` |
| `pharmacy` | Aptek | `branches` `medicines` `stock` `sales` `suppliers` `deliveries` `shifts` |
| `veterinary` | Baytarlıq klinikası | `owners` `pets` `visits` `vaccinations` `reminders` |
| `fitness` | İdman zalı | `trainers` `members` `classes` `bookings` `payments` `measurements` |

**Təhsil** (`learning`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `university` | Universitet | `students` `courses` `grades` `timetable` `attendance` `assignments` |
| `school` | Orta məktəb | `teachers` `classes` `pupils` `marks` `absences` `timetable` `homework` `schoolEvents` |
| `elearning` | Onlayn kurslar | `teachers` `courses` `learners` `enrolments` `reviews` `lessons` `payments` `certificates` |
| `library` | Kitabxana | `books` `readers` `loans` `reservations` `bookReviews` |

**Maliyyə və ofis** (`money`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `finance` | Şəxsi maliyyə | `customers` `transactions` `budgets` `savingsGoals` |
| `loans` | Kreditlər | `clients` `loans` `payments` `loanApplications` `reminders` |
| `insurance` | Sığorta | `clients` `policies` `claims` `payments` `claimDocuments` |
| `invoices` | Hesab-fakturalar | `companies` `invoices` `invoiceItems` `payments` `reminders` |
| `hr` | Kadrlar şöbəsi | `departments` `employees` `leaves` `payslips` `attendance` `trainings` `openPositions` |
| `jobs` | Vakansiyalar | `companies` `vacancies` `candidates` `applications` `interviews` `savedVacancies` |

**Nəqliyyat və çatdırılma** (`transport`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `taxi` | Taksi | `drivers` `passengers` `trips` `payments` `complaints` |
| `delivery` | Kuryer çatdırılması | `couriers` `parcels` `trackingEvents` `ratings` `payments` |
| `flights` | Uçuşlar | `flights` `passengers` `tickets` `crew` `baggage` |
| `buses` | Şəhərlərarası avtobuslar | `routes` `trips` `tickets` `routeStops` `tripReviews` |
| `carservice` | Avtoservis | `customers` `cars` `mechanics` `jobs` `bookings` `jobReviews` |

**Turizm və xidmət** (`leisure`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `restaurant` | Restoran | `customers` `dishes` `orders` `orderItems` `reservations` `diningTables` `dishReviews` `payments` |
| `hotel` | Otel | `rooms` `guests` `bookings` `reviews` `payments` `roomServices` `cleanings` |
| `tours` | Turlar | `guides` `tours` `travellers` `bookings` `tourStops` `questions` |
| `beauty` | Gözəllik salonu | `services` `masters` `clients` `visits` `workingHours` `visitReviews` |
| `wedding` | Toylar | `weddings` `guests` `gifts` `expenses` `weddingTasks` |

**Mədəniyyət və idman** (`culture`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `cinema` | Kinoteatr | `films` `halls` `screenings` `tickets` `filmReviews` `snackSales` |
| `museum` | Muzey | `halls` `exhibits` `visits` `exhibitions` `feedback` |
| `football` | Futbol liqası | `leagues` `teams` `players` `matches` `goals` `standings` `cautions` `transfers` |
| `games` | Onlayn oyun | `players` `matches` `purchases` `achievements` `friendships` |
| `blog` | Bloq | `authors` `articles` `comments` `likes` `subscribers` |

**Texnologiya** (`tech`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `social` | Sosial şəbəkə | `users` `posts` `comments` `likes` `follows` `directMessages` `stories` |
| `support` | Müştəri dəstəyi | `agents` `customers` `tickets` `replies` `helpArticles` `attachments` |
| `projects` | Layihə idarəetməsi | `members` `projects` `tasks` `timeLogs` `milestones` `taskComments` |
| `analytics` | Sayt statistikası | `visitors` `sessions` `pageViews` `events` `campaigns` |
| `smarthome` | Ağıllı ev | `homes` `devices` `readings` `alerts` `automations` |
| `telecom` | Mobil operator | `plans` `subscribers` `usage` `topUps` `supportCalls` |

**Cəmiyyət və ətraf mühit** (`society`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `utilities` | Kommunal xidmətlər | `households` `bills` `payments` `outages` |
| `appeals` | Vətəndaş müraciətləri | `citizens` `appeals` `answers` `statusChanges` `votes` |
| `surveys` | Sorğular | `surveys` `questions` `respondents` `answers` `results` `invitations` |
| `charity` | Xeyriyyə | `donors` `campaigns` `donations` `volunteers` `expenses` |
| `airquality` | Havanın keyfiyyəti | `stations` `measurements` `alerts` `maintenance` |

**Sənaye və kənd təsərrüfatı** (`industry`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `farm` | Fermer təsərrüfatı | `farms` `fields` `harvests` `animals` `equipment` `sales` |
| `factory` | Zavod | `lines` `workers` `batches` `defects` `shipments` `maintenance` |
| `construction` | Tikinti | `sites` `workers` `purchases` `reports` `inspections` `equipment` |
| `energy` | Bərpa olunan enerji | `plants` `production` `forecasts` `maintenance` |

## Test hesabları

Hər mövzuda giriş və qeydiyyatı yoxlamaq üçün daha üç cədvəl var:

| Cədvəl | İçində nə var |
|---|---|
| `accounts` | İstifadəçilər: `email`, `username`, `password`, `role`, `emailVerified`, `blocked`. `linkedTable` və `linkedRecord` hesabın kimə aid olduğunu göstərir, məsələn, `customers` cədvəlinin 5-ci sətri |
| `loginTests` | Formalara yazmaq üçün 18 nümunə və yaxşı tətbiqin verməli olduğu cavab: səhv parol, bloklanmış istifadəçi, boşluqlar, böyük hərflər, boş sahələr, e-poçt yerinə SQL |
| `signIns` | Əvvəlki girişlər: cihaz, brauzer və vaxt |

İlk beş hesab hər yerdə eynidir, ona görə yadda saxlamaq asandır. Bütün hesabların parolu `Test1234!`

| E-poçt | Nə üçündür |
|---|---|
| `admin@example.com` | Administrator |
| `manager@example.com` | Menecer |
| `user@example.com` | Adi istifadəçi |
| `blocked@example.com` | Daxil ola bilməməlidir |
| `unverified@example.com` | E-poçtunu təsdiqləməyib |

Başqa parol üçün `--password "MyTest#2026"` yazın və ya səhifədə dəyişin.

- **Bu hesablar hələ tətbiqinizdə yoxdur.** Onları bazaya yükləyin və ya qeydiyyat kodunuzla yaradın. [Bələdçi](docs/guide.az.md#test-hesabları) necə edildiyini göstərir.
- E-poçtlar `example.com` ilə bitir, ona görə təsdiq məktubu heç vaxt çatmır. Test bazasında onları təsdiqlənmiş kimi qeyd edin.
- **Heç vaxt işləyən sayta yükləməyin.** Bu parolu hamı oxuya bilər.

## Əmrlər

| Əmr | Nə edir |
|---|---|
| `azfaker serve` | Səhifəni localhost-da açır. `--port 5000` portu dəyişir |
| `azfaker topics` | Bütün mövzu və sahələri göstərir |
| `azfaker make hotel,school --out data` | Bu mövzuları yazır |
| `azfaker make health --out data` | Bütöv sahəni yazır |
| `azfaker make all --size 1000 --out data` | Hamısını yazır |
| `azfaker scene hotel` | Mövzunu fayla yazmır, ekranda göstərir |
| `azfaker list` | 31 ayrı növü göstərir |
| `azfaker person --count 100` | Bir növ qeyd yaradır |

Ən çox lazım olan seçimlər:

| Seçim | Mənası |
|---|---|
| `--size 500` | Əsas qeydlərin sayı. Digər cədvəllər ona görə böyüyür (20) |
| `--format csv` | `json`, `jsonl`, `csv` və ya `sql` (json) |
| `--out data` | Yazılacaq qovluq |
| `--seed 7` | Eyni toxum həmişə eyni məlumatı verir |
| `--set city=Gəncə` | Yalnız bir şəhər |
| `--password abc` | Test hesablarının parolu (Test1234!) |
| `--excel` | Excel-də `ə`, `ş`, `ı` hərflərini düzgün göstərən CSV |
| `--create` | `CREATE TABLE` ilə SQL |
| `--dialect mysql` | `postgres`, `mysql` və ya `sqlite` (postgres) |
| `--force` | Mövcud faylları əvəz edir. Bunsuz heç nə silinmir |

`azfaker --help` hamısını göstərir.

## Nümunələr

**Postgres və ya Supabase test bazasını doldurun**

```sh
npx azfaker make shop --size 100 --seed 7 --format sql --create --out seed
```

`seed/shop.sql` faylını **test** bazasında işə salın. Cədvəllər `shop_customers`, `shop_orders` kimi adlanır, ona görə bir bazaya çox mövzu sığır.

**Excel üçün Gəncədən 100 qadın**

```sh
npx azfaker person --count 100 --set city=Gəncə --set gender=qadın --format csv --excel --out people.csv
```

**Böyük məlumat dəsti**

```sh
npx azfaker make all --size 1000 --format csv --out big
```

Təxminən 15 saniyəyə 900 000 sətir (60 MB) yaradır. Fayllar hissə-hissə yazılır. Hər mövzunun qeydləri hazırlanarkən yaddaşda saxlanılır, ona görə çox böyük ölçülər daha çox yaddaş istəyir.

**Kodda öz formanız**

```js
az.custom({ ad: 'person.fullName', şəhər: 'person.address.city', avto: 'vehicle.title' })
```

## Ayrı növlər

| Qrup | Növlər |
|---|---|
| İnsanlar | `person` `family` `student` |
| Əlaqə və yerlər | `address` `city` `phone` `landline` `email` |
| İş | `company` `job` |
| Satış | `product` `order` `service` `vehicle` `property` `dish` |
| Fəaliyyət | `review` `message` `notification` `article` `event` `appointment` `transaction` `trip` |
| Digər | `weather` `holiday` `color` `sentence` `paragraph` `proverb` `hardText` |

[Bələdçi](docs/guide.az.md) hər növü, sahəni və seçimi izah edir, testlər üçün hazır nümunələr verir.

## Məlumatlar bir-birinə uyğundur

- Qadın soyadı `-ova` ilə bitir, `oğlu` və `qızı` düzgündür, uşaqlar atalarının adını daşıyır.
- Poçt indeksi şəhərə uyğundur. Uşaqların işi yoxdur, köhnə avtomobillər ucuzdur.
- Cəmlər düz gəlir: sifariş məhsullarına, kreditin qalığı ödənişlərinə, turnir cədvəli oyunlara uyğundur.
- Otel otağı bir gecəyə iki dəfə verilmir, anbar qalığı sıfırdan aşağı düşmür.
- Hər bağlantı mövcud qeydə aparır.

## Təhlükəsizlik

- **Rəsmi nömrə yoxdur.** FİN, şəxsiyyət vəsiqəsi, pasport və seriya nömrəsi, VÖEN, bank hesabı, kart, avtomobil nömrəsi və VIN yaradılmır. Uydurma nömrə real insana aid ola bilər.
- **Telefonlarda operator kodundan sonra `000` gəlir.** Forma düzgündür, amma adi abunəçi nömrəsinə oxşamır. Yenə də bu nömrələrə zəng etməyin və mesaj yazmayın.
- **E-poçt və saytlar** `example.com` və `.example` ilə bitir. Bunları heç kim qeydiyyatdan keçirə bilməz.
- İnsan və şirkət adları təsadüfi birləşmələrdir. Real adla üst-üstə düşsə, bu, təsadüfdür.
- Tibb, kredit, vergi və enerji rəqəmləri yalnız təxminidir. Onlara əsasən qərar verməyin.

Yalnız test, nümayiş və öyrənmək üçün istifadə edin. Saxta müştəri, rəy və ya satışı həqiqi kimi göstərməyin.

## Kömək edin

Siyahılar [`src/data`](src/data) qovluğunda adi mətn şəklindədir. Ad, yemək və ya cümlə əlavə edin, `npm test` işlədin və pull request göndərin.

```sh
git clone https://github.com/srxnvseid/azfaker.git
cd azfaker
npm start
npm test
```

Heç nə quraşdırmaq lazım deyil: azfaker başqa paketlərdən asılı deyil.

## Mənbələr

Şəhər adları, koordinatlar və poçt indeksləri [Wikidata](https://www.wikidata.org) saytındandır (CC0). Operator və şəhər kodları [Vikipediya](https://en.wikipedia.org/wiki/Telephone_numbers_in_Azerbaijan) ilə yoxlanılıb. Qiymətlər, maaşlar, adlar və mətnlər əl ilə yazılıb və yalnız təxminidir.

## Lisenziya

[MIT](LICENSE)
