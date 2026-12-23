# azfaker

Tətbiqləri yoxlamaq üçün həqiqətə oxşar saxta Azərbaycan məlumatları. Mağaza, xəstəxana, məktəb və ya futbol liqası kimi 50 mövzudan seçin, bir-birinə bağlı cədvəlləri JSON, CSV və ya SQL faylı kimi istədiyiniz qovluğa yazın.

[English](README.md) · [Ətraflı bələdçi](docs/guide.az.md)

![azfaker səhifəsi: solda mövzular, sağda qovluq və format](docs/page.jpg)

## Nəyə lazımdır?

Tətbiq hazırlayanda onu yoxlamaq üçün məlumat lazımdır: müştərilər, sifarişlər, ünvanlar, mesajlar. Üç dənə "Test User" real məlumatın çıxaracağı problemləri göstərmir. Real müştəriləri köçürmək isə təhlükəlidir.

azfaker bu məlumatı sizin üçün yaradır. Adlar, şəhərlər, küçələr, qiymətlər və mətnlər Azərbaycana uyğundur və bir-biri ilə uzlaşır. Öz kompüterinizdə işləyir, qeydiyyat istəmir və heç yerə heç nə göndərmir.

Belə hallarda işinizə yarayar:

- real istifadəçilər gələnə qədər test bazasını doldurmaq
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

Səhifə Azərbaycan və ingilis dillərindədir. Yalnız öz kompüterinizdə işləyir: başqa kompüterlər və saytlar ondan istifadə edə bilməz.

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

Hər mövzu id ilə bağlanmış cədvəllərdir. Əmrlərdə sahənin adını da yazmaq olar: `make health` səhiyyənin beş mövzusunu birdən yazır.

**Ticarət** (`trade`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `marketplace` | Xidmət elanları | `users` `listings` `reviews` `messages` |
| `shop` | Onlayn mağaza | `customers` `products` `orders` `orderItems` `reviews` |
| `carmarket` | Avtomobil bazarı | `sellers` `cars` `offers` |
| `realestate` | Daşınmaz əmlak | `agents` `clients` `properties` `viewings` |
| `warehouse` | Anbar | `warehouses` `suppliers` `items` `movements` |

**Səhiyyə və sağlamlıq** (`health`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `clinic` | Klinika | `patients` `doctors` `appointments` |
| `hospital` | Xəstəxana | `departments` `doctors` `patients` `admissions` `labResults` |
| `pharmacy` | Aptek | `branches` `medicines` `stock` `sales` |
| `veterinary` | Baytarlıq klinikası | `owners` `pets` `visits` |
| `fitness` | İdman zalı | `trainers` `members` `classes` `bookings` |

**Təhsil** (`learning`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `university` | Universitet | `students` `courses` `grades` |
| `school` | Orta məktəb | `teachers` `classes` `pupils` `marks` `absences` |
| `elearning` | Onlayn kurslar | `teachers` `courses` `learners` `enrolments` `reviews` |
| `library` | Kitabxana | `books` `readers` `loans` |

**Maliyyə və ofis** (`money`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `finance` | Şəxsi maliyyə | `customers` `transactions` |
| `loans` | Kreditlər | `clients` `loans` `payments` |
| `insurance` | Sığorta | `clients` `policies` `claims` |
| `invoices` | Hesab-fakturalar | `companies` `invoices` `invoiceItems` |
| `hr` | Kadrlar şöbəsi | `departments` `employees` `leaves` `payslips` |
| `jobs` | Vakansiyalar | `companies` `vacancies` `candidates` `applications` |

**Nəqliyyat və çatdırılma** (`transport`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `taxi` | Taksi | `drivers` `passengers` `trips` |
| `delivery` | Kuryer çatdırılması | `couriers` `parcels` `trackingEvents` |
| `flights` | Uçuşlar | `flights` `passengers` `tickets` |
| `buses` | Şəhərlərarası avtobuslar | `routes` `trips` `tickets` |
| `carservice` | Avtoservis | `customers` `cars` `mechanics` `jobs` |

**Turizm və xidmət** (`leisure`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `restaurant` | Restoran | `customers` `dishes` `orders` `orderItems` `reservations` |
| `hotel` | Otel | `rooms` `guests` `bookings` `reviews` |
| `tours` | Turlar | `guides` `tours` `travellers` `bookings` |
| `beauty` | Gözəllik salonu | `services` `masters` `clients` `visits` |
| `wedding` | Toylar | `weddings` `guests` `gifts` |

**Mədəniyyət və idman** (`culture`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `cinema` | Kinoteatr | `films` `halls` `screenings` `tickets` |
| `museum` | Muzey | `halls` `exhibits` `visits` |
| `football` | Futbol liqası | `leagues` `teams` `players` `matches` `goals` `standings` |
| `games` | Onlayn oyun | `players` `matches` `purchases` |
| `blog` | Bloq | `authors` `articles` `comments` |

**Texnologiya** (`tech`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `social` | Sosial şəbəkə | `users` `posts` `comments` `likes` `follows` |
| `support` | Müştəri dəstəyi | `agents` `customers` `tickets` `replies` |
| `projects` | Layihə idarəetməsi | `members` `projects` `tasks` `timeLogs` |
| `analytics` | Sayt statistikası | `visitors` `sessions` `pageViews` |
| `smarthome` | Ağıllı ev | `homes` `devices` `readings` |
| `telecom` | Mobil operator | `plans` `subscribers` `usage` |

**Cəmiyyət və ətraf mühit** (`society`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `utilities` | Kommunal xidmətlər | `households` `bills` |
| `appeals` | Vətəndaş müraciətləri | `citizens` `appeals` `answers` |
| `surveys` | Sorğular | `surveys` `questions` `respondents` `answers` |
| `charity` | Xeyriyyə | `donors` `campaigns` `donations` |
| `airquality` | Havanın keyfiyyəti | `stations` `measurements` |

**Sənaye və kənd təsərrüfatı** (`industry`)

| Mövzu | Nədir | Cədvəllər |
|---|---|---|
| `farm` | Fermer təsərrüfatı | `farms` `fields` `harvests` `animals` |
| `factory` | Zavod | `lines` `workers` `batches` `defects` |
| `construction` | Tikinti | `sites` `workers` `purchases` `reports` |
| `energy` | Bərpa olunan enerji | `plants` `production` |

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

Təxminən 10 saniyəyə 550 000 sətir (41 MB) yaradır. Fayllar hissə-hissə yazılır. Hər mövzunun qeydləri hazırlanarkən yaddaşda saxlanılır, ona görə çox böyük ölçülər daha çox yaddaş istəyir.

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
