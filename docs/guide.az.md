# azfaker bələdçisi

[English](guide.md) · [README-ə qayıt](../README.az.md)

Əvvəlcə 1–4-cü addımları oxuyun. Təxminən on dəqiqə çəkir və çox vaxt kifayət edir. Qalanına lazım olanda baxarsınız.

1. [Quraşdırın və bir insan yaradın](#1-quraşdırın-və-bir-insan-yaradın)
2. [Çoxlu qeyd yaradın](#2-çoxlu-qeyd-yaradın)
3. [Hər dəfə eyni məlumatı alın](#3-hər-dəfə-eyni-məlumatı-alın)
4. [Nə alacağınızı seçin](#4-nə-alacağınızı-seçin)
5. [Bütün növlər](#5-bütün-növlər)
6. [Öz formanız](#6-öz-formanız)
7. [Mövzular: bağlı cədvəllər](#7-mövzular-bağlı-cədvəllər)
8. [JSON, CSV və ya SQL kimi saxlayın](#8-json-csv-və-ya-sql-kimi-saxlayın)
9. [Səhifə və əmrlər](#9-səhifə-və-əmrlər)
10. [Çətin mətnlərlə səhv tapın](#10-çətin-mətnlərlə-səhv-tapın)
11. [Hazır nümunələr](#11-hazır-nümunələr)
12. [Mətn köməkçiləri və siyahılar](#12-mətn-köməkçiləri-və-siyahılar)
13. [Suallar və cavablar](#13-suallar-və-cavablar)

## 1. Quraşdırın və bir insan yaradın

```sh
npm install --save-dev github:srxnvseid/azfaker
```

`try.mjs` faylı yaradın:

```js
import { createFaker } from 'azfaker'

const az = createFaker()
console.log(az.person())
```

`node try.mjs` ilə işə salın. Təxminən 35 məlumatı olan bir insan alacaqsınız: ad, doğum tarixi, iş, maaş, hobbi, ünvan və s. Yenidən işə salsanız, başqa insan çıxacaq.

Məlumatlar bir-birinə bağlıdır. Uşağın işi olmur, tələbənin universiteti olur, həkim isə yalnız ali təhsilli insan ola bilər.

## 2. Çoxlu qeyd yaradın

```js
const people = az.many('person', 100)
const cars = az.many('vehicle', 20)
```

`many` hər qeydə 1-dən başlayan `id` əlavə edir. `sentence` kimi mətn verən növlər id-siz mətn siyahısı qaytarır.

Bir `createFaker` daxilində e-poçtlar təkrarlanmır. Telefonlar böyük siyahılarda təkrarlana bilər, çünki cəmi 80 000 təhlükəsiz mobil nömrə var.

## 3. Hər dəfə eyni məlumatı alın

Təsadüfi məlumat testləri də təsadüfi pozur. Toxum (`seed`) versəniz, eyni kod həmişə eyni məlumatı yaradır:

```js
const a = createFaker({ seed: 7 }).person()
const b = createFaker({ seed: 7 }).person()
a.fullName === b.fullName   // true
```

- Toxum rəqəm və ya `'checkout-test'` kimi mətn ola bilər.
- Ardıcıllıq vacibdir. Ortaya yeni çağırış əlavə etsəniz, ondan sonrakı hər şey dəyişir. Hər testə ayrıca `createFaker` verin.
- Toxum olanda "bu gün" həmişə 1 yanvar 2026-dır, ona görə yaşlar gələn il dəyişmir. Öz tarixinizi `now` ilə verin:

```js
createFaker({ seed: 7, now: '2027-06-01' })
```

- azfaker-in yeni versiyasında siyahılar uzansa, eyni toxum başqa nəticə verə bilər.

## 4. Nə alacağınızı seçin

Növlərin çoxunun seçimləri var. `many` onları sonda qəbul edir:

```js
az.person({ gender: 'qadın', minAge: 20, maxAge: 30, city: 'Gəncə' })
az.many('product', 50, { category: 'Ərzaq' })
```

Seçimlərdə Azərbaycan hərfləri məcburi deyil. `gence`, `Ganja` və `Гянджа` eyni şəhərdir, `erzaq` da Ərzaq deməkdir.

Səhv yazsanız, düzgün variantları göstərən mesaj çıxır:

```js
try {
  az.person({ city: 'Paris' })
} catch (error) {
  console.log(error.message)   // Unknown city "Paris". Use: Bakı, Sumqayıt, …
}
```

`city` və `region` aşağıda "yer" yazılan bütün növlərdə işləyir. Regionlar 14 iqtisadi rayondur, məsələn, `Qarabağ` və ya `Lənkəran-Astara`. Həyatda olduğu kimi, böyük şəhərlər daha tez-tez çıxır.

## 5. Bütün növlər

Tarix və saatlar ISO formatında, UTC ilə verilir. Bakı vaxtı 4 saat irəlidir. Qiymətlər manatladır. Qiyməti olan qeydlərdə `currency: 'AZN'` da olur.

### İnsanlar

| Növ | Seçimlər | Nə verir |
|---|---|---|
| `person` | yer, `gender`, `minAge`, `maxAge`, `surname`, `fatherName`, `maritalStatus`, `children`, `home` | Bir insan |
| `family` | yer, `children` (0–10), `surname` | `surname`, `address`, `members`. Hər üzvün `role` sahəsi var: ata, ana, oğul, qız |
| `student` | `person` ilə eyni | İnsan və əlavə olaraq `faculty`, `programme`, `year`, `group`, `grades`, `average`, `scholarship` |

İnsanın sahələri:

| Qrup | Sahələr |
|---|---|
| Ad | `firstName` `lastName` `patronymic` `fullName` `officialName` `initials` `cyrillicName` `asciiName` |
| Həyat | `gender` `birthDate` `age` `zodiac` `maritalStatus` `children` |
| Əlaqə | `phone` `operator` `email` `username` |
| İş və təhsil | `occupation` `job` `sector` `company` `salary` `education` `university` |
| Şəxsi | `languages` `hobbies` `bloodType` `height` `weight` |
| Yer | `address` (sahələri növbəti cədvəldədir) |
| Hesab | `registeredAt` `active` |

`null` "aid deyil" deməkdir. Məsələn, 13 yaşdan kiçik uşağın telefonu və e-poçtu olmur. Uşaqların da çıxması üçün `minAge: 0` yazın.

`surname` seçimini kişi formasında yazın: `Əliyev`. Qadınlar üçün `Əliyeva` özü yaranır.

### Əlaqə və yerlər

| Növ | Seçimlər | Nə verir |
|---|---|---|
| `address` | yer | `country` `region` `city` `cityEn` `cityRu` `district` `area` `metro` `street` `building` `entrance` `floor` `apartment` `postcode` `latitude` `longitude` `landmark` `full` |
| `city` | yer | 72 şəhərdən biri: `name` `en` `ru` `region` `postcode` `areaCode` `latitude` `longitude` |
| `phone` | `operator`: Azercell, Bakcell, Nar, Naxtel | `number` `national` `e164` `digits` `kind` `operator` |
| `landline` | yer | `phone` ilə eyni, amma şəhərin kodu ilə |
| `email` | `name` | Mətn, məsələn, `nigar.quliyeva@example.com` |

`district`, `area` və `metro` yalnız Bakı üçün doldurulur. Koordinatlar şəhər mərkəzindən təxminən 1 km ətrafdadır, yəni küçəyə uyğun gəlmir.

### İş

| Növ | Seçimlər | Nə verir |
|---|---|---|
| `company` | yer, `sector` | `name` `brand` `legalForm` `sector` `slogan` `founded` `employees` `director` `phone` `email` `website` `opens` `closes` `workDays` `address` |
| `job` | yer, `sector` | `title` `sector` `company` `city` `salaryMin` `salaryMax` `schedule` `experienceYears` `education` `languages` `requirements` `benefits` `postedAt` `deadline` |

Sahələr: İnformasiya texnologiyaları, Dizayn və media, Səhiyyə, Təhsil, Maliyyə, Hüquq, Tikinti, Sənaye, Nəqliyyat və logistika, Ticarət, Turizm və iaşə, Xidmət, Kənd təsərrüfatı, Energetika, Telekommunikasiya, Sığorta, İdman, Mədəniyyət və incəsənət, Ekologiya, Daşınmaz əmlak, Avtomobil, Qida sənayesi.

### Satış

| Növ | Seçimlər | Nə verir |
|---|---|---|
| `product` | `category` | `name` `slug` `category` `description` `price` `oldPrice` `discount` `unit` `color` `size` `stock` `rating` `reviewCount` `warrantyMonths` `addedAt` |
| `order` | yer, `category` | `customer` `items` `status` `subtotal` `delivery` `total` `payment` `paid` `note` `createdAt` `deliveredAt` `address`. Cəm həmişə düz çıxır |
| `service` | yer, `category` | Usta və ya mütəxəssis elanı: `title` `category` `description` `priceType` `price` `per` `experienceYears` `provider` `city` `region` `comesToYou` `photos` `views` `rating` `status` `createdAt` |
| `vehicle` | yer, `make` | `title` `make` `model` `year` `body` `color` `engine` `fuel` `gearbox` `mileage` `owners` `price` `condition` `credit` `barter` `features` `city` `createdAt`. Köhnə maşın daha ucuzdur |
| `property` | yer, `deal`: satış, kirayə | `title` `deal` `type` `rooms` `area` `landArea` `floor` `floors` `price` `pricePer` `repair` `heating` `documents` `furnished` `features` `address` `createdAt` |
| `dish` | `group` | `name` `slug` `group` `ingredients` `price` `cookingMinutes` `portionGrams` `calories` `spicy` `vegetarian` `available` |

- Məhsul kateqoriyaları: Elektronika, Məişət texnikası, Geyim, Ayaqqabı, Ev və mebel, Mətbəx, Ərzaq, Gözəllik, Uşaq, İdman, Kitab, Avtomobil, Heyvanlar.
- Xidmət kateqoriyaları: Təmir, Santexnik, Elektrik, Təmizlik, Məişət texnikası təmiri, Daşınma, Repetitor, Gözəllik, Foto və video, İT xidmətləri, Bağ və həyət, Tədbir.
- Yemək qrupları: Plov, Dolma, Kabab, Şorba, Xəmir yeməyi, Balıq, Toyuq, İsti yemək, Səhər yeməyi, Salat, Şirniyyat, İçki.

### Fəaliyyət

| Növ | Seçimlər | Nə verir |
|---|---|---|
| `review` | `rating` 1–5 | `rating` `title` `text` `author` `helpful` `verified` `reply` `createdAt`. Mətn qiymətə uyğundur |
| `message` | `kind`: sual, cavab, təşəkkür, şikayət | `kind` `from` `text` `read` `sentAt` |
| `notification` | – | `text` `channel` `read` `sentAt` |
| `article` | – | `title` `slug` `category` `tags` `summary` `body` `author` `readingMinutes` `views` `publishedAt`. Mətn doldurma üçündür, başlığa uyğun deyil |
| `event` | yer, `category` | `title` `category` `venue` `city` `startsAt` `durationMinutes` `price` `free` `capacity` `sold` `ageLimit` |
| `appointment` | yer, `speciality` | `patient` `doctor` `speciality` `complaint` `status` `room` `price` `startsAt` `durationMinutes` `firstVisit` |
| `transaction` | – | `category` `direction` `amount` `method` `counterparty` `status` `createdAt` |
| `trip` | `from`, `to` (şəhərlər) | `from` `to` `distanceKm` `durationMinutes` `price` `class` `driver` `passenger` `rating` `status` `departsAt` `arrivesAt`. Məsafə təxminidir |

### Digər

| Növ | Seçimlər | Nə verir |
|---|---|---|
| `weather` | yer, `date` | `city` `date` `high` `low` `sky` `humidity` `windKmh` `windDirection`. Fəslə uyğundur, amma real hava deyil |
| `holiday` | `year` | `date` `name` `en` `dayOff` `weekday`. Ramazan və Qurban yoxdur, çünki tarixləri hər il dəyişir |
| `color` | – | `name` `en` `hex` |
| `sentence`, `proverb` | – | Mətn |
| `paragraph` | `sentences` | Mətn |
| `hardText` | `case` | `case` `value` `why`. [10-cu addıma](#10-çətin-mətnlərlə-səhv-tapın) baxın |

## 6. Öz formanız

Sizin cədvəldə sahə adları, yəqin ki, başqadır. Solda öz adınızı, sağda məlumatın haradan gəldiyini yazın:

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

Eyni növlə başlayan yollar eyni qeyddən götürülür. Burada ad, şəhər və telefon bir insana aiddir.

Çoxlu sətir üçün:

```js
const rows = Array.from({ length: 50 }, () => az.custom({ ad: 'person.fullName', iş: 'person.job' }))
```

Funksiyalarınız üçün kiçik köməkçilər:

| Köməkçi | Nəticə |
|---|---|
| `int(1, 6)` | 1-dən 6-ya qədər tam ədəd |
| `pick(list)` | Bir element |
| `some(list, 3)` | Üç fərqli element |
| `chance(0.2)` | Təxminən 20% hallarda `true` |
| `past(30)`, `future(30)` | Son və ya növbəti 30 gündə bir vaxt |

`Math.random()` yerinə bunlardan istifadə edin. Əks halda toxum məlumatı təkrarlaya bilməz.

## 7. Mövzular: bağlı cədvəllər

Tətbiqə bir-birinə bağlı qeydlər lazımdır. Mövzu bir neçə cədvəli birdən verir. Kodda onun adı `scene`-dir:

```js
const shop = az.scene('shop', { size: 50 })

const order = shop.orders[0]
const customer = shop.customers.find((person) => person.id === order.customerId)
const lines = shop.orderItems.filter((item) => item.orderId === order.id)
```

10 sahədə 50 mövzu var. [README](../README.az.md#50-mövzu) hər birini cədvəlləri ilə göstərir. Kodda `az.topics` siyahını Azərbaycan və ingilis adları ilə, `az.scenes` isə yalnız adları verir.

- `size` əsas insanların və ya qeydlərin sayıdır (standart 20). Digər cədvəllər ona görə böyüyür. 50 ölçülü mağazada 50 müştəri, 100 məhsul və 100 sifariş olur.
- `city` və `region` burada da işləyir: `az.scene('clinic', { city: 'Şəki' })`.
- Bağlantılar `Id` ilə bitir və hər biri mövcud qeydə aparır.
- Elan və məhsulların reytinqi öz rəylərindən hesablanır. Rəyi olmayanda `null` olur.
- Heç kim öz elanına rəy yazmır və yalnız çatdırılmış məhsula rəy yazılır.
- Bəzi cədvəllərin uzunluğu sabitdir. Məsələn, `cinema` mövzusunda 12 film, `pharmacy` mövzusunda 28 dərman var.
- `football` tez böyüyür: hər 16 komanda bir liqadır və hər cütlük iki dəfə oynayır. 100 komanda təxminən 1 450 oyun deməkdir.

### Test hesabları

Hər mövzuda `accounts`, `signIns` və `loginTests` cədvəlləri də var. İlk beş hesab həmişə `admin@`, `manager@`, `user@`, `blocked@` və `unverified@example.com` olur. Parol `Test1234!` və ya sizin seçdiyinizdir: `az.scene('shop', { password: 'MyTest#2026' })`.

Ən yaxşı yol onları tətbiqinizin qeydiyyat kodu ilə yaratmaqdır, çünki o, parolu düzgün saxlayır:

```js
const { accounts, loginTests } = az.scene('shop', { size: 20 })

const signUp = async ({ email, password, fullName }) => {}   // öz qeydiyyat funksiyanız
for (const account of accounts) await signUp(account)

for (const { form, email, password, expected, why } of loginTests) {
  // bunları formaya yazın və cavabı "expected" ilə tutuşdurun
}
```

`expected` bunlardan biridir: `success`, `wrong-login`, `invalid`, `blocked`, `verify-email`, `already-exists`, `weak-password`. Tətbiqiniz başqa sözlər işlədə bilər, əsas odur ki, eyni işi görsün.

`accounts` cədvəlini SQL kimi yükləsəniz, `password` sütunu adi mətn olur. Hash saxlanılana qədər giriş forması onu qəbul etməyəcək, çünki real tətbiqlər parolu açıq saxlamır. bcrypt işlədən tətbiq üçün Postgres-də:

```sql
create extension if not exists pgcrypto;
update shop_accounts set password = crypt(password, gen_salt('bf'));
```

Supabase-də istifadəçilər ayrıca `auth` cədvəllərindədir. Onları **test** layihəsində, öz kompüterinizdəki skriptlə yaradın: `supabase.auth.admin.createUser({ email, password, email_confirm: true })`.

> **Bu hesabları heç vaxt işləyən sayta yükləməyin.** Parolu hamı oxuya bilər.

## 8. JSON, CSV və ya SQL kimi saxlayın

```js
import { writeFileSync } from 'node:fs'
import { toCSV, toSQL } from 'azfaker'

writeFileSync('people.json', JSON.stringify(az.many('person', 100), null, 2))
writeFileSync('people.csv', toCSV(az.many('person', 100), { bom: true }))
writeFileSync('shop.sql', toSQL(az.scene('shop'), { create: true }))
```

| Funksiya | Seçim | Mənası |
|---|---|---|
| `toCSV` | `bom: true` | Excel ə, ş, ı hərflərini düzgün göstərir |
| | `separator: ';'` | Rus və ya Azərbaycan ayarlı Excel üçün |
| `toSQL` | `table: 'people'` | Tək siyahı üçün cədvəl adı |
| | `create: true` | `CREATE TABLE` əlavə edir |
| | `dialect` | `postgres` (standart), `mysql` və ya `sqlite` |
| | `prefix: 'shop_'` | Hər cədvəl adının əvvəlinə yazılır |
| `toJSONL` | – | Hər sətirdə bir qeyd: BigQuery, DuckDB və ya pandas üçün |

Çox böyük fayllar üçün `csvChunks`, `sqlChunks`, `jsonChunks` və ya `jsonlChunks` işlədin. Seçimləri eynidir, mətni hissə-hissə verir:

```js
import { createWriteStream } from 'node:fs'
import { Readable } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { csvChunks } from 'azfaker'

await pipeline(Readable.from(csvChunks(az.many('product', 5000))), createWriteStream('products.csv'))
```

İç-içə sahələr düz sıraya çevrilir. `address.city` CSV-də elə qalır, SQL-də `address_city` olur. `createdAt` isə `created_at` olur.

`CREATE TABLE` testə tez başlamaq üçündür. Xarici açar (foreign key) və indeks yaratmır. Cədvəlləriniz artıq varsa, `create` yazmayın və sütunlara uyğunlaşdırmaq üçün `custom` işlədin.

> **SQL faylını yalnız test bazasına yükləyin.** İşə salmazdan əvvəl qoşulma ünvanını yoxlayın.

## 9. Səhifə və əmrlər

### Səhifə

```sh
npx azfaker serve
```

http://localhost:4321 ünvanını açın. Port məşğuldursa, azfaker növbəti boş portu götürür və ünvanı yazır. Dayandırmaq üçün Ctrl+C basın.

| Ayar | Mənası |
|---|---|
| Qovluq | Faylların yazılacağı yer. **Seç** düyməsi kompüterinizdəki qovluqları göstərir |
| Ölçü | Əsas qeydlərin sayı, ən çoxu 20 000. Daha çoxu üçün əmrlərdən istifadə edin |
| Format | CSV, JSON, JSON Lines və ya SQL |
| Şəhər | Yalnız bir şəhərin insanları və yerləri. Şəhəri olmayan mövzulara təsir etmir |
| Toxum | Eyni toxum eyni faylları verir |
| Parol | [Test hesabları](#test-hesabları) üçündür. Real parolunuzu yazmayın |
| Mövcud faylları əvəz et | Heç nə təsadüfən itməsin deyə əvvəlcədən söndürülüb |

Səhifə fayl yaza bilir, ona görə başqalarına bağlıdır. Yalnız öz kompüterinizdə işləyir və hər sorğu yalnız açıq səhifənin bildiyi gizli açarı tələb edir.

### Əmrlər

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

`make` hər cədvəl üçün ayrı fayl yazır: `data/hotel/rooms.csv` və s. SQL-də hər mövzu bir fayldır (`data/hotel.sql`), cədvəlləri isə `hotel_rooms`, `hotel_guests` kimi adlanır.

| Açar | Mənası |
|---|---|
| `-n`, `--count` | Neçə qeyd (10) |
| `--size` | Mövzunun ölçüsü (20) |
| `-f`, `--format` | `json`, `jsonl`, `csv`, `sql` |
| `--fields` | Növün yalnız bu sahələri qalsın |
| `--set ad=dəyər` | [5-ci addımdakı](#5-bütün-növlər) seçim. Bir neçə dəfə yazmaq olar |
| `-s`, `--seed` | Təkrarlanan məlumat |
| `-o`, `--out` | `make` üçün qovluq, növ üçün fayl |
| `--force` | Mövcud faylları əvəz et |
| `--create`, `--dialect`, `--table` | 8-ci addımdakı SQL ayarları |
| `--excel` | Excel-də düzgün açılan CSV |
| `--password` | Test hesablarının parolu (Test1234!) |
| `--port` | Səhifənin portu (4321) |

Windows PowerShell-də `>` yox, `--out` işlədin, çünki `>` Azərbaycan hərflərini poza bilər.

## 10. Çətin mətnlərlə səhv tapın

Tətbiqlərin çoxu "Test User" ilə işləyir, real mətnlə pozulur. `hardText` məhz həmin mətnləri verir:

```js
import { data } from 'azfaker'

for (const [name, value, why] of data.hardTexts) {
  console.log(name, JSON.stringify(value), why)
}
```

| Nəyi yoxlayırsınız | Hallar | Necə olmalıdır |
|---|---|---|
| Axtarış | `no-diacritics`, `cyrillic`, `mixed-alphabet`, `decomposed`, `dotted-i` | `seki` yazanda `Şəki` tapılsın |
| Formalar | `extra-spaces`, `one-letter`, `empty`, `invisible`, `non-breaking-space` | Mətn təmizlənsin və ya səhv izah olunsun |
| Görünüş | `long-word`, `long-text`, `emoji` | Səhifə yana sürüşməsin |
| Təhlükəsizlik | `html`, `apostrophe` | Mətn olduğu kimi görünsün, heç vaxt icra olunmasın |
| İxrac | `quotes`, `comma-and-newline`, `formula` | Geri yükləyəndə eyni mətn alınsın |

Hamısını yoxlayan test:

```js
import assert from 'node:assert/strict'

const save = (name) => name.trim()          // öz funksiyanız

for (const [name, value] of data.hardTexts) {
  assert.doesNotThrow(() => save(value), name)
}
```

## 11. Hazır nümunələr

**Postgres və ya Supabase test bazasını doldurmaq**

```sh
npx azfaker make marketplace --size 100 --seed 7 --format sql --create --out seed
```

`seed/marketplace.sql` faylını **test** layihənizin SQL redaktoruna yapışdırın və ya `psql "$TEST_DATABASE_URL" -f seed/marketplace.sql` ilə işə salın.

**Qeydiyyat forması üçün test**

```js
import { test } from 'node:test'

test('Azərbaycan adlarını qəbul edir', () => {
  const az = createFaker({ seed: 'signup' })
  for (const person of az.many('person', 200)) {
    assert.match(person.fullName, /^[\p{L} -]+$/u)   // öz yoxlamanız
  }
})
```

**Sadə saxta API**

```js
import { createServer } from 'node:http'

const listings = createFaker({ seed: 7 }).many('service', 200)
const server = createServer((request, response) => {
  response.setHeader('content-type', 'application/json; charset=utf-8')
  response.end(JSON.stringify(listings))
})
// server.listen(3000)
```

**3 yaxşı və 2 pis rəyi olan səhifə**

```js
const reviews = [5, 5, 4, 2, 1].map((rating) => az.review({ rating }))
```

**Lənkərandan böyük ailə**

```js
az.family({ city: 'Lənkəran', children: 5, surname: 'Əliyev' })
```

**Veb səhifədə, quraşdırmadan**

`src` qovluğunu səhifənizin yanına kopyalayın:

```html
<script type="module">
  import { createFaker } from './src/index.js'
  document.body.textContent = createFaker().person().fullName
</script>
```

## 12. Mətn köməkçiləri və siyahılar

```js
import { formatDate, lower, slugify, toAscii, toCyrillic, upper } from 'azfaker'

upper('işıq')               // 'İŞIQ'
lower('IŞIQ')               // 'ışıq'
toAscii('Şəki')             // 'Seki'
slugify('Göy qurşağı!')     // 'goy-qursagi'
toCyrillic('Salam')         // 'Салам'
formatDate('2026-03-20')    // '20 mart 2026'
```

Bütün siyahılar `data` içindədir, məsələn, `data.cities`, `data.dishes`, `data.holidays`, `data.maleNames`.

## 13. Suallar və cavablar

| Problem | Cavab |
|---|---|
| Excel `ə` yerinə `É™` göstərir | `--excel`, kodda isə `bom: true` işlədin |
| Excel-də hər şey bir sütundadır | Kodda `separator: ';'` işlədin |
| Forma telefon nömrələrini qəbul etmir | Bəzi formalar operator kodundan sonra `000` qəbul etmir. `createFaker({ realisticPhones: true })` və ya `--realistic-phones` işlədin. Bu nömrələr real insanlara aid ola bilər, ona görə əvvəlcə SMS və zəngləri söndürün |
| Eyni toxum başqa nəticə verir | Çağırışların ardıcıllığı, seçimlər və ya azfaker versiyası dəyişib |
| FİN, kart nömrəsi və ya VÖEN lazımdır | azfaker bunları yaratmır. Ödənişlər üçün ödəniş provayderinizin test kartlarından istifadə edin |
| `require` lazımdır | azfaker ES moduludur. `import`, köhnə fayllarda isə `await import('azfaker')` işlədin |
| Şifrə və ya token üçün təhlükəsizdirmi? | Xeyr. Buradakı təsadüfi ədədləri təxmin etmək olar |
