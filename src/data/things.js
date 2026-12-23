import { list, rows } from './list.js'

// Category | product | lowest price | highest price | unit
export const products = rows(`
Elektronika | Simsiz qulaqlıq | 25 | 320 | ədəd
Elektronika | Smartfon 128 GB | 280 | 1900 | ədəd
Elektronika | Noutbuk 15.6" | 750 | 3600 | ədəd
Elektronika | Televizor 55" | 650 | 2800 | ədəd
Elektronika | Ağıllı saat | 60 | 900 | ədəd
Elektronika | Powerbank 20000 mAh | 25 | 110 | ədəd
Elektronika | Simsiz siçan | 12 | 120 | ədəd
Elektronika | Mexaniki klaviatura | 60 | 380 | ədəd
Elektronika | Bluetooth dinamik | 30 | 450 | ədəd
Məişət texnikası | Paltaryuyan maşın 8 kq | 550 | 1900 | ədəd
Məişət texnikası | Soyuducu No Frost | 750 | 3200 | ədəd
Məişət texnikası | Tozsoran | 120 | 950 | ədəd
Məişət texnikası | Elektrik çaydan | 25 | 140 | ədəd
Məişət texnikası | Mikrodalğalı soba | 110 | 480 | ədəd
Məişət texnikası | Kondisioner 12000 BTU | 600 | 1900 | ədəd
Məişət texnikası | Ütü | 35 | 260 | ədəd
Geyim | Pambıq köynək | 15 | 70 | ədəd
Geyim | Cins şalvar | 35 | 150 | ədəd
Geyim | Qış gödəkçəsi | 80 | 420 | ədəd
Geyim | Yun şərf | 15 | 90 | ədəd
Geyim | Yay donu | 30 | 180 | ədəd
Geyim | Kişi kostyumu | 150 | 700 | dəst
Ayaqqabı | İdman ayaqqabısı | 45 | 320 | cüt
Ayaqqabı | Dəri çəkmə | 90 | 380 | cüt
Ayaqqabı | Yay sandalı | 25 | 130 | cüt
Ev və mebel | Yazı masası | 120 | 650 | ədəd
Ev və mebel | Künc divan | 700 | 3200 | ədəd
Ev və mebel | Yataq dəsti | 45 | 260 | dəst
Ev və mebel | Kitab rəfi | 70 | 380 | ədəd
Ev və mebel | Stolüstü lampa | 20 | 140 | ədəd
Ev və mebel | Əl toxunması xalça 2x3 m | 900 | 6500 | ədəd
Mətbəx | Armudu stəkan dəsti | 12 | 85 | dəst
Mətbəx | Mis samovar | 180 | 1200 | ədəd
Mətbəx | Qazan dəsti | 60 | 420 | dəst
Mətbəx | Aşsüzən | 8 | 35 | ədəd
Mətbəx | Bıçaq dəsti | 25 | 190 | dəst
Ərzaq | Çörək | 0.6 | 1.5 | ədəd
Ərzaq | Süd 3.2% 1 l | 2 | 3.6 | ədəd
Ərzaq | Motal pendiri | 14 | 26 | kq
Ərzaq | Kərə yağı | 14 | 28 | kq
Ərzaq | Toyuq yumurtası | 1.8 | 3.5 | 10 ədəd
Ərzaq | Qara çay 250 q | 3 | 12 | qutu
Ərzaq | Dağ balı | 18 | 60 | kq
Ərzaq | Mal əti | 15 | 24 | kq
Ərzaq | Düyü | 2.5 | 8 | kq
Ərzaq | Göyçay narı | 2 | 6 | kq
Ərzaq | Quba alması | 1 | 3.5 | kq
Ərzaq | Lənkəran limonu | 2.5 | 7 | kq
Ərzaq | Zirə pomidoru | 2 | 9 | kq
Ərzaq | Şəki halvası | 9 | 22 | kq
Ərzaq | Fındıq ləpəsi | 14 | 28 | kq
Gözəllik | Əl kremi | 4 | 35 | ədəd
Gözəllik | Şampun 400 ml | 5 | 32 | ədəd
Gözəllik | Ətir 50 ml | 40 | 380 | ədəd
Gözəllik | Gülab | 4 | 15 | ədəd
Uşaq | Konstruktor dəsti | 20 | 240 | dəst
Uşaq | Yumşaq ayı | 12 | 80 | ədəd
Uşaq | Uşaq arabası | 180 | 1300 | ədəd
Uşaq | Məktəb çantası | 25 | 130 | ədəd
İdman | Futbol topu | 15 | 140 | ədəd
İdman | Yoqa döşəyi | 18 | 90 | ədəd
İdman | Dağ velosipedi | 280 | 1900 | ədəd
İdman | Hantel dəsti | 35 | 260 | dəst
Kitab | Azərbaycan nağılları | 6 | 25 | ədəd
Kitab | Kitabi-Dədə Qorqud | 8 | 35 | ədəd
Kitab | İngilis dili dərsliyi | 12 | 55 | ədəd
Kitab | Yemək kitabı | 12 | 48 | ədəd
Avtomobil | Qış təkəri R16 | 90 | 320 | ədəd
Avtomobil | Mühərrik yağı 4 l | 28 | 120 | ədəd
Avtomobil | Videoqeydiyyatçı | 45 | 380 | ədəd
Heyvanlar | Quru pişik yemi 2 kq | 14 | 60 | ədəd
Heyvanlar | İt xaltası | 6 | 40 | ədəd
`).map(([category, name, min, max, unit]) => ({ category, name, min: +min, max: +max, unit }))

export const colors = rows(`
ağ | white | #ffffff
qara | black | #111111
boz | grey | #808080
gümüşü | silver | #c0c0c0
qırmızı | red | #d32f2f
tünd qırmızı | burgundy | #7b1e2b
narıncı | orange | #f57c00
sarı | yellow | #fbc02d
yaşıl | green | #388e3c
zeytuni | olive | #708238
firuzəyi | turquoise | #30b5a7
mavi | light blue | #4fa3e0
göy | blue | #1f4fbf
bənövşəyi | purple | #7e57c2
çəhrayı | pink | #ec6f9e
qəhvəyi | brown | #6d4c41
bej | beige | #e8dcc4
`).map(([name, en, hex]) => ({ name, en, hex }))

// Category | service | lowest price | highest price | how it is charged
export const services = rows(`
Təmir | Mənzil təmiri | 12 | 60 | kvadratmetr
Təmir | Divar kağızının çəkilməsi | 2 | 6 | kvadratmetr
Təmir | Laminat döşənməsi | 3 | 8 | kvadratmetr
Santexnik | Kran və unitaz təmiri | 15 | 60 | iş
Santexnik | Boru sızmasının aradan qaldırılması | 20 | 120 | iş
Santexnik | Kombi quraşdırılması | 80 | 250 | iş
Elektrik | Rozetka və açar quraşdırılması | 5 | 15 | ədəd
Elektrik | Elektrik xəttinin çəkilməsi | 80 | 600 | iş
Elektrik | Çilçıraq asılması | 15 | 50 | iş
Təmizlik | Mənzil təmizliyi | 40 | 180 | iş
Təmizlik | Xalça yuyulması | 2 | 5 | kvadratmetr
Təmizlik | Divan və kreslo yuyulması | 25 | 90 | iş
Məişət texnikası təmiri | Paltaryuyan təmiri | 20 | 130 | iş
Məişət texnikası təmiri | Soyuducu təmiri | 25 | 160 | iş
Məişət texnikası təmiri | Kondisioner təmizlənməsi | 25 | 60 | iş
Daşınma | Ev köçürülməsi | 50 | 300 | iş
Daşınma | Yük daşınması | 25 | 150 | iş
Repetitor | Riyaziyyat dərsi | 8 | 30 | saat
Repetitor | İngilis dili dərsi | 8 | 35 | saat
Repetitor | Proqramlaşdırma dərsi | 12 | 45 | saat
Repetitor | Məktəbə hazırlıq | 6 | 20 | saat
Gözəllik | Saç kəsimi | 8 | 45 | iş
Gözəllik | Toy makiyajı | 60 | 300 | iş
Gözəllik | Manikür | 12 | 40 | iş
Foto və video | Toy çəkilişi | 250 | 1500 | iş
Foto və video | Məhsul fotosessiyası | 40 | 250 | iş
İT xidmətləri | Kompüter təmiri | 15 | 90 | iş
İT xidmətləri | Veb sayt hazırlanması | 300 | 3500 | iş
İT xidmətləri | Loqo dizaynı | 40 | 350 | iş
Bağ və həyət | Ağacların budanması | 20 | 120 | iş
Bağ və həyət | Qazon salınması | 4 | 12 | kvadratmetr
Tədbir | Uşaq ad günü animatoru | 60 | 220 | iş
Tədbir | Milli musiqi qrupu | 200 | 1200 | iş
`).map(([category, name, min, max, per]) => ({ category, name, min: +min, max: +max, per }))

// Make | model | body | engine sizes | first year | last year | price when new in this list (AZN)
export const cars = rows(`
Toyota | Prius | hetçbek | 1.5, 1.8 | 2008 | 2023 | 38000
Toyota | Corolla | sedan | 1.6, 1.8 | 2005 | 2024 | 40000
Toyota | Land Cruiser Prado | yolsuzluq | 2.7, 4.0 | 2006 | 2023 | 98000
Hyundai | Elantra | sedan | 1.6, 1.8, 2.0 | 2008 | 2024 | 38000
Hyundai | Tucson | yolsuzluq | 1.6, 2.0 | 2010 | 2024 | 56000
Kia | Rio | sedan | 1.4, 1.6 | 2008 | 2022 | 29000
Kia | Sportage | yolsuzluq | 1.6, 2.0 | 2010 | 2024 | 57000
Mercedes-Benz | C 180 | sedan | 1.6, 1.8 | 2003 | 2021 | 62000
Mercedes-Benz | E 220 | sedan | 2.0, 2.2 | 2002 | 2022 | 92000
BMW | 320 | sedan | 2.0 | 2003 | 2022 | 72000
BMW | X5 | yolsuzluq | 3.0 | 2004 | 2022 | 125000
Chevrolet | Cruze | sedan | 1.4, 1.8 | 2009 | 2019 | 25000
Chevrolet | Malibu | sedan | 1.5, 2.0 | 2013 | 2022 | 38000
Ford | Transit | furqon | 2.2, 2.4 | 2006 | 2022 | 52000
Nissan | Qashqai | yolsuzluq | 1.6, 2.0 | 2008 | 2022 | 45000
Opel | Astra | hetçbek | 1.4, 1.6 | 2002 | 2019 | 26000
Volkswagen | Passat | sedan | 1.8, 2.0 | 2003 | 2021 | 45000
LADA (VAZ) | 2107 | sedan | 1.5, 1.6 | 1990 | 2012 | 9000
LADA (VAZ) | Niva | yolsuzluq | 1.7 | 1998 | 2023 | 24000
Khazar | SD | sedan | 1.6, 1.8 | 2018 | 2022 | 22000
`).map(([make, model, body, engines, from, to, price]) => ({ make, model, body, engines: engines.split(', ').map(Number), from: +from, to: +to, price: +price }))

// Dish | group | ingredients | lowest price | highest price | minutes to cook
export const dishes = rows(`
Şah plov | Plov | düyü, quzu əti, kişmiş, ərik qurusu, zəfəran, lavaş | 12 | 35 | 180
Səbzi plov | Plov | düyü, quzu əti, ispanaq, keşniş, şüyüd | 9 | 20 | 150
Yarpaq dolması | Dolma | quzu əti, üzüm yarpağı, düyü, nanə, qatıq | 7 | 16 | 90
Badımcan dolması | Dolma | badımcan, pomidor, bibər, mal əti, reyhan | 7 | 15 | 90
Kələm dolması | Dolma | kələm, mal əti, düyü, şabalıd | 6 | 14 | 100
Lülə kabab | Kabab | quzu əti, soğan, sumax, lavaş | 6 | 14 | 30
Tikə kabab | Kabab | quzu əti, soğan, pomidor, bibər | 9 | 20 | 40
Toyuq kababı | Kabab | toyuq əti, soğan, zəfəran | 7 | 14 | 35
Piti | Şorba | qoyun əti, noxud, şabalıd, quyruq, zəfəran | 6 | 13 | 480
Küftə bozbaş | Şorba | mal əti, noxud, kartof, albuxara | 5 | 12 | 90
Dovğa | Şorba | qatıq, düyü, ispanaq, nanə, keşniş | 3 | 8 | 45
Düşbərə | Xəmir yeməyi | un, quzu əti, soğan, nanə, sirkə | 5 | 12 | 80
Göy qutabı | Xəmir yeməyi | un, ispanaq, kəvər, keşniş, sumax | 1 | 3 | 25
Ət qutabı | Xəmir yeməyi | un, quzu əti, soğan, nar | 1.5 | 4 | 30
Xəngəl | Xəmir yeməyi | un, qatıq, sarımsaq, soğan, qurut | 5 | 12 | 60
Gürzə | Xəmir yeməyi | un, quzu əti, soğan, qatıq | 6 | 13 | 80
Balıq ləvəngi | Balıq | kütüm, qoz, soğan, lavaşana | 14 | 35 | 90
Toyuq ləvəngi | Toyuq | toyuq, qoz, soğan, lavaşana | 13 | 28 | 120
Cız-bız | İsti yemək | quzu içalatı, kartof, soğan | 7 | 15 | 60
Pomidor-yumurta | Səhər yeməyi | pomidor, yumurta, kərə yağı | 3 | 8 | 15
Çoban salatı | Salat | pomidor, xiyar, soğan, reyhan, bibər | 3 | 8 | 10
Paxlava | Şirniyyat | un, qoz, bal, zəfəran, hil | 2 | 6 | 120
Şəkərbura | Şirniyyat | un, badam, şəkər, hil | 1.5 | 4 | 90
Şor qoğalı | Şirniyyat | un, zirə, razyana, kərə yağı | 1 | 3 | 80
Limonlu çay | İçki | qara çay, limon, mürəbbə | 2 | 7 | 10
Ayran | İçki | qatıq, su, nanə | 1 | 3 | 5
Feyxoa şərbəti | İçki | feyxoa, şəkər, su | 2 | 5 | 10
`).map(([name, group, ingredients, min, max, minutes]) => ({ name, group, ingredients: ingredients.split(', '), min: +min, max: +max, minutes: +minutes }))

export const companyWords = list('Xəzər | Qafqaz | Araz | Kəpəz | Şahdağ | Göyəzən | Buta | Nərgiz | Çinar | Ulduz | Günəş | Zirvə | Körpü | Ümid | Səma | Dalğa | Mərmər | Zəfəran | Laləzar | Alov | Sərhəd | Etibar | Novruz | Bərəkət | Üfüq | Yelkən | Qızılquş | Dürr')
export const sectorWords = {
  'İnformasiya texnologiyaları': ['Texnologiya', 'Soft', 'Rəqəmsal'],
  'Dizayn və media': ['Media', 'Studiya'],
  'Səhiyyə': ['Klinika', 'Med'],
  'Təhsil': ['Tədris Mərkəzi', 'Akademiya'],
  'Maliyyə': ['Maliyyə', 'Audit'],
  'Hüquq': ['Hüquq', 'Konsaltinq'],
  'Tikinti': ['İnşaat', 'Tikinti'],
  'Sənaye': ['Sənaye', 'İstehsalat'],
  'Nəqliyyat və logistika': ['Logistika', 'Trans'],
  'Ticarət': ['Ticarət', 'Market'],
  'Turizm və iaşə': ['Turizm', 'Restoran'],
  'Xidmət': ['Servis', 'Xidmət'],
  'Kənd təsərrüfatı': ['Aqro', 'Aqrar'],
  'Energetika': ['Enerji', 'Elektrik'],
  'Telekommunikasiya': ['Telekom', 'Net'],
  'Sığorta': ['Sığorta'],
  'İdman': ['İdman Klubu', 'Fitnes'],
  'Mədəniyyət və incəsənət': ['Sənət Evi', 'Qalereya'],
  'Ekologiya': ['Eko', 'Yaşıl'],
  'Daşınmaz əmlak': ['Əmlak', 'Evlər'],
  'Avtomobil': ['Avto', 'Motors'],
  'Qida sənayesi': ['Qida', 'Çörək Evi'],
}
export const slogans = list('Etibar bizimlə başlayır | Keyfiyyət hər addımda | Sizin üçün, sizinlə | Vaxtında və səliqəli | Yaxşı iş görünür | Hər gün bir addım irəli | Sadə, sürətli, etibarlı | Söz verdik, etdik')

// Speciality | complaints
export const specialities = rows(`
Terapevt | qızdırma, ümumi zəiflik, baş ağrısı, öskürək
Pediatr | uşaqda qızdırma, boğaz ağrısı, planlı müayinə
Kardioloq | sinədə ağrı, yüksək təzyiq, ürəkdöyünmə
Stomatoloq | diş ağrısı, diş daşının təmizlənməsi, plomb düşməsi
Nevroloq | miqren, yuxusuzluq, bel ağrısı
Dermatoloq | dəridə səpgi, qaşınma, saç tökülməsi
Oftalmoloq | görmənin zəifləməsi, gözdə qızartı, eynək seçimi
LOR | qulaq ağrısı, burun tutulması, boğazda qıcıq
Ortoped | diz ağrısı, burxulma, qamət pozulması
Endokrinoloq | qalxanabənzər vəz müayinəsi, çəki dəyişikliyi, şəkər səviyyəsi
`).map(([name, complaints]) => ({ name, complaints: complaints.split(', ') }))

// Event | category | venue | lowest ticket price | highest ticket price
export const events = rows(`
Muğam axşamı | Konsert | Filarmoniya | 10 | 60
Caz gecəsi | Konsert | Caz klubu | 15 | 70
Arşın mal alan | Teatr | Musiqili Teatr | 8 | 40
Uşaq kukla tamaşası | Teatr | Kukla Teatrı | 5 | 15
Müasir rəsm sərgisi | Sərgi | Rəsm Qalereyası | 0 | 10
Xalça sənəti sərgisi | Sərgi | Xalça Muzeyi | 5 | 12
Startap görüşü | Texnologiya | İnnovasiya Mərkəzi | 0 | 20
Süni intellekt seminarı | Texnologiya | Konfrans zalı | 0 | 80
Nar festivalı | Festival | Şəhər parkı | 0 | 5
Novruz şənliyi | Festival | Mərkəzi meydan | 0 | 0
Yarımmarafon | İdman | Dənizkənarı bulvar | 10 | 50
Şahmat turniri | İdman | Şahmat Məktəbi | 0 | 20
Kitab yarmarkası | Kitab | Ekspo Mərkəzi | 0 | 5
Şeir gecəsi | Kitab | Kitabxana | 0 | 10
`).map(([title, category, venue, min, max]) => ({ title, category, venue, min: +min, max: +max }))

// Transaction | direction | lowest amount | highest amount | who is on the other side: a sector, "şəxs" (a person) or empty (any company)
export const transactions = rows(`
Ərzaq alış-verişi | out | 3 | 180 | Ticarət
Kafe və restoran | out | 4 | 140 | Turizm və iaşə
Taksi | out | 2 | 35 | Nəqliyyat və logistika
Yanacaq | out | 15 | 110 | Ticarət
Kommunal ödəniş | out | 8 | 160 | Xidmət
Mobil balans | out | 1 | 30 | İnformasiya texnologiyaları
İnternet ödənişi | out | 15 | 60 | İnformasiya texnologiyaları
Aptek | out | 3 | 120 | Səhiyyə
Geyim | out | 20 | 420 | Ticarət
Ev kirayəsi | out | 250 | 1200 | şəxs
Bankomatdan nağd pul | out | 10 | 500 | Maliyyə
Əmək haqqı | in | 400 | 5000 | 
Köçürmə qəbulu | in | 5 | 800 | şəxs
Geri ödəniş | in | 5 | 200 | Ticarət
Təqaüd | in | 110 | 300 | Təhsil
`).map(([category, direction, min, max, sector]) => ({ category, direction, min: +min, max: +max, sector }))
