import { list, rows } from './list.js'

export const sectors = {
  trade: { az: 'Ticarət', en: 'Trade' },
  health: { az: 'Səhiyyə və sağlamlıq', en: 'Health' },
  learning: { az: 'Təhsil', en: 'Education' },
  money: { az: 'Maliyyə və ofis', en: 'Finance and office' },
  transport: { az: 'Nəqliyyat və çatdırılma', en: 'Transport and delivery' },
  leisure: { az: 'Turizm və xidmət', en: 'Tourism and services' },
  culture: { az: 'Mədəniyyət və idman', en: 'Culture and sport' },
  tech: { az: 'Texnologiya', en: 'Technology' },
  society: { az: 'Cəmiyyət və ətraf mühit', en: 'Society and environment' },
  industry: { az: 'Sənaye və kənd təsərrüfatı', en: 'Industry and farming' },
}

// Topic | sector | Azerbaijani name | English name
export const topics = rows(`
marketplace | trade | Xidmət elanları | Service listings
shop | trade | Onlayn mağaza | Online shop
carmarket | trade | Avtomobil bazarı | Car market
realestate | trade | Daşınmaz əmlak | Real estate
warehouse | trade | Anbar | Warehouse
clinic | health | Klinika | Clinic
hospital | health | Xəstəxana | Hospital
pharmacy | health | Aptek | Pharmacy
veterinary | health | Baytarlıq klinikası | Veterinary clinic
fitness | health | İdman zalı | Gym
university | learning | Universitet | University
school | learning | Orta məktəb | School
elearning | learning | Onlayn kurslar | Online courses
library | learning | Kitabxana | Library
finance | money | Şəxsi maliyyə | Personal finance
loans | money | Kreditlər | Loans
insurance | money | Sığorta | Insurance
invoices | money | Hesab-fakturalar | Invoices
hr | money | Kadrlar şöbəsi | Human resources
jobs | money | Vakansiyalar | Job board
taxi | transport | Taksi | Taxi
delivery | transport | Kuryer çatdırılması | Courier delivery
flights | transport | Uçuşlar | Flights
buses | transport | Şəhərlərarası avtobuslar | Intercity buses
carservice | transport | Avtoservis | Car service
restaurant | leisure | Restoran | Restaurant
hotel | leisure | Otel | Hotel
tours | leisure | Turlar | Tours
beauty | leisure | Gözəllik salonu | Beauty salon
wedding | leisure | Toylar | Weddings
cinema | culture | Kinoteatr | Cinema
museum | culture | Muzey | Museum
football | culture | Futbol liqası | Football league
games | culture | Onlayn oyun | Online game
blog | culture | Bloq | Blog
social | tech | Sosial şəbəkə | Social network
support | tech | Müştəri dəstəyi | Customer support
projects | tech | Layihə idarəetməsi | Project management
analytics | tech | Sayt statistikası | Website analytics
smarthome | tech | Ağıllı ev | Smart home
telecom | tech | Mobil operator | Mobile operator
utilities | society | Kommunal xidmətlər | Utilities
appeals | society | Vətəndaş müraciətləri | Citizen appeals
surveys | society | Sorğular | Surveys
charity | society | Xeyriyyə | Charity
airquality | society | Havanın keyfiyyəti | Air quality
farm | industry | Fermer təsərrüfatı | Farms
factory | industry | Zavod | Factory
construction | industry | Tikinti | Construction
energy | industry | Bərpa olunan enerji | Renewable energy
`).map(([name, sector, az, en]) => ({ name, sector, az, en }))

// --- health ---
export const departments = list('Terapiya | Cərrahiyyə | Kardiologiya | Nevrologiya | Pediatriya | Travmatologiya | Reanimasiya | Oftalmologiya | Urologiya | Endokrinologiya | Qastroenterologiya | Pulmonologiya')
export const diagnoses = rows(`
Terapiya | kəskin respirator infeksiya, qrip, qan azlığı
Cərrahiyyə | appendisit, yırtıq, öd kisəsi daşı
Kardiologiya | hipertoniya, aritmiya, stenokardiya
Nevrologiya | miqren, bel radikuliti, sinir sıxılması
Pediatriya | bronxit, angina, su çiçəyi
Travmatologiya | qol sınığı, ayaq burxulması, diz zədəsi
Reanimasiya | ağır pnevmoniya, politravma
Oftalmologiya | katarakta, qlaukoma, konyunktivit
Urologiya | böyrək daşı, sistit
Endokrinologiya | 2-ci tip diabet, hipotireoz
Qastroenterologiya | qastrit, mədə xorası, kolit
Pulmonologiya | bronxial astma, pnevmoniya
`)
// Test | unit | lowest normal | highest normal
export const labTests = rows(`
Hemoqlobin | q/l | 120 | 170
Leykosit | 10⁹/l | 4 | 9
Trombosit | 10⁹/l | 150 | 400
Qlükoza | mmol/l | 3.9 | 5.6
Xolesterin | mmol/l | 3 | 5.2
Kreatinin | mkmol/l | 53 | 106
Ferritin | nq/ml | 20 | 250
D vitamini | nq/ml | 30 | 80
TSH | mBV/l | 0.4 | 4
Dəmir | mkmol/l | 9 | 30
`).map(([name, unit, low, high]) => ({ name, unit, low: +low, high: +high }))
// Medicine | group | form | price from | price to | prescription
export const medicines = rows(`
Parasetamol 500 mq | Ağrıkəsici | tablet | 1 | 4 | 0
İbuprofen 400 mq | Ağrıkəsici | tablet | 2 | 8 | 0
Diklofenak | Ağrıkəsici | gel | 3 | 10 | 0
Amoksisillin 500 mq | Antibiotik | kapsul | 4 | 12 | 1
Azitromisin 500 mq | Antibiotik | tablet | 5 | 18 | 1
Seftriakson 1 q | Antibiotik | iynə | 2 | 7 | 1
Loratadin 10 mq | Allergiya | tablet | 2 | 7 | 0
Setirizin 10 mq | Allergiya | tablet | 2 | 9 | 0
Omeprazol 20 mq | Mədə-bağırsaq | kapsul | 3 | 11 | 0
Aktivləşdirilmiş kömür | Mədə-bağırsaq | tablet | 0.5 | 2 | 0
Loperamid 2 mq | Mədə-bağırsaq | kapsul | 1 | 5 | 0
Metformin 850 mq | Diabet | tablet | 4 | 12 | 1
Amlodipin 5 mq | Təzyiq | tablet | 3 | 10 | 1
Lizinopril 10 mq | Təzyiq | tablet | 3 | 11 | 1
Bisoprolol 5 mq | Ürək | tablet | 4 | 13 | 1
Aspirin 100 mq | Ürək | tablet | 2 | 7 | 0
C vitamini 1000 mq | Vitamin | həll olan tablet | 4 | 14 | 0
D3 vitamini | Vitamin | damcı | 5 | 20 | 0
Maqnezium B6 | Vitamin | tablet | 6 | 19 | 0
Dəmir preparatı | Vitamin | şərbət | 6 | 18 | 0
Ambroksol | Öskürək | şərbət | 3 | 9 | 0
Ksilometazolin | Burun | sprey | 2 | 8 | 0
Dəniz suyu | Burun | sprey | 5 | 16 | 0
Panthenol | Dəri | məlhəm | 5 | 15 | 0
Yod məhlulu | Dəri | məhlul | 1 | 3 | 0
Steril bint | Tibbi ləvazimat | ədəd | 0.5 | 2 | 0
Termometr | Tibbi ləvazimat | ədəd | 4 | 25 | 0
Təzyiqölçən | Tibbi ləvazimat | ədəd | 35 | 150 | 0
`).map(([name, group, form, min, max, rx]) => ({ name, group, form, min: +min, max: +max, prescription: rx === '1' }))
// Animal | breeds | names | weight from | weight to
export const animals = rows(`
pişik | Van, Britaniya qısatüklü, Skotiş-fold, metis | Məstan, Boncuq, Zolaq, Pambıq, Mişa | 2 | 7
it | Qafqaz çoban iti, Labrador, Alman ovçarkası, Haski, metis | Toplan, Alabaş, Reks, Qartal, Bars | 5 | 65
tutuquşu | Dalğalı tutuquşu, Korella | Kuki, Qoşa, Riçi | 0.03 | 0.12
dovşan | Cırtdan dovşan, Boz nəhəng | Ağca, Yumşaq, Pıspıs | 1 | 6
at | Qarabağ atı, Dilboz | Köhlən, Qırat, Dürat, Maral | 320 | 520
`).map(([kind, breeds, names, min, max]) => ({ kind, breeds: breeds.split(', '), names: names.split(', '), min: +min, max: +max }))
export const vetReasons = list('peyvənd | planlı müayinə | iştahsızlıq | qulaq iltihabı | gənə | diş təmizlənməsi | caynaq kəsilməsi | pəncə zədəsi | parazitlərə qarşı dərman | sterilizasiya')
export const workouts = list('Pilates | Yoqa | Kross-fit | Boks | Zumba | Stretçinq | Velotrenajor | Funksional məşq | Üzgüçülük | Güləş')
export const memberships = [['Aylıq', 30, 50], ['3 aylıq', 90, 130], ['6 aylıq', 180, 240], ['İllik', 365, 420]]

// --- education ---
export const schoolSubjects = list('Riyaziyyat | Azərbaycan dili | Ədəbiyyat | İngilis dili | Rus dili | Fizika | Kimya | Biologiya | Coğrafiya | Azərbaycan tarixi | Ümumi tarix | İnformatika | Musiqi | Təsviri incəsənət | Fiziki tərbiyə | Texnologiya')
// Course | category | hours | price
export const courses = rows(`
Python ilə proqramlaşdırma | Proqramlaşdırma | 48 | 180
JavaScript əsasları | Proqramlaşdırma | 40 | 160
Veb səhifə hazırlamaq | Proqramlaşdırma | 30 | 120
SQL və verilənlər bazası | Proqramlaşdırma | 24 | 110
Excel sıfırdan | Ofis | 16 | 60
1C mühasibat | Ofis | 36 | 200
Mühasibatın əsasları | Biznes | 32 | 170
Sosial media marketinqi | Biznes | 20 | 130
Layihə idarəetməsi | Biznes | 28 | 190
Danışıq bacarıqları | Biznes | 12 | 70
Qrafik dizayn | Dizayn | 44 | 210
UX/UI dizayn | Dizayn | 40 | 230
Foto redaktəsi | Dizayn | 18 | 90
İngilis dili A2 | Dillər | 60 | 220
İngilis dili B2 | Dillər | 72 | 280
Alman dili A1 | Dillər | 56 | 240
Rus dili danışıq | Dillər | 48 | 180
DİM riyaziyyat hazırlığı | İmtahan | 80 | 300
IELTS hazırlığı | İmtahan | 50 | 290
Tar dərsləri | Musiqi | 30 | 150
Milli mətbəx kursu | Hobbi | 14 | 80
Fotoqrafiya | Hobbi | 22 | 120
`).map(([title, category, hours, price]) => ({ title, category, hours: +hours, price: +price }))
// Book | author | genre | first year
export const books = rows(`
Koroğlu | Xalq yaradıcılığı | Dastan |
Kitabi-Dədə Qorqud | Xalq yaradıcılığı | Dastan |
Leyli və Məcnun | Məhəmməd Füzuli | Poema | 1536
Yeddi gözəl | Nizami Gəncəvi | Poema | 1197
İskəndərnamə | Nizami Gəncəvi | Poema |
Xosrov və Şirin | Nizami Gəncəvi | Poema |
Hophopnamə | Mirzə Ələkbər Sabir | Satira | 1912
Aldanmış kəvakib | Mirzə Fətəli Axundzadə | Povest | 1857
Danabaş kəndinin əhvalatları | Cəlil Məmmədquluzadə | Povest |
Ölülər | Cəlil Məmmədquluzadə | Pyes | 1909
Poçt qutusu | Cəlil Məmmədquluzadə | Hekayə |
İblis | Hüseyn Cavid | Pyes | 1918
Səyavuş | Hüseyn Cavid | Pyes | 1933
Sevil | Cəfər Cabbarlı | Pyes | 1928
Od gəlini | Cəfər Cabbarlı | Pyes | 1928
Vaqif | Səməd Vurğun | Pyes | 1937
Əli və Nino | Qurban Səid | Roman | 1937
Dəli Kür | İsmayıl Şıxlı | Roman |
Qılınc və qələm | Məmməd Səid Ordubadi | Roman |
Azərbaycan nağılları | Xalq yaradıcılığı | Nağıl |
`).map(([title, author, genre, year]) => ({ title, author, genre, year: year ? +year : null }))

// --- money and office ---
// Insurance | price from | price to | cover from | cover to | what can happen
export const insurances = rows(`
İcbari avtomobil sığortası | 50 | 150 | 5000 | 10000 | yol qəzası, dayanacaqda zədə
Kasko | 400 | 2500 | 15000 | 90000 | yol qəzası, oğurluq, dolu zərəri
Daşınmaz əmlak sığortası | 50 | 400 | 25000 | 150000 | su basması, yanğın, qısaqapanma
Tibbi sığorta | 200 | 1500 | 5000 | 50000 | müayinə, əməliyyat, dərman xərci
Səyahət sığortası | 8 | 90 | 10000 | 50000 | baqajın itməsi, xaricdə müalicə, uçuşun ləğvi
Həyat sığortası | 120 | 1200 | 10000 | 100000 | xəsarət, əmək qabiliyyətinin itirilməsi
`).map(([type, min, max, coverMin, coverMax, causes]) => ({ type, min: +min, max: +max, coverMin: +coverMin, coverMax: +coverMax, causes: causes.split(', ') }))
export const loanPurposes = [['istehlak', 500, 20000, 14, 26], ['avtomobil', 5000, 60000, 12, 20], ['ipoteka', 30000, 150000, 4, 9], ['təhsil', 1000, 12000, 8, 15], ['biznes', 3000, 100000, 12, 22], ['təmir', 1000, 25000, 14, 24]]
export const officeDepartments = rows(`
İnformasiya texnologiyaları | Proqramçı, Sistem inzibatçısı, Test mühəndisi
Maliyyə | Mühasib, Baş mühasib, Maliyyə analitiki
Satış | Satış meneceri, Müştəri meneceri
Marketinq | Marketinq mütəxəssisi, Kontent redaktoru, Dizayner
İnsan resursları | HR meneceri, İşə qəbul mütəxəssisi
Hüquq | Hüquqşünas
Əməliyyat | Əməliyyat meneceri, Koordinator
İnzibati işlər | Ofis meneceri, Katib, Sürücü
`).map(([name, roles]) => ({ name, roles: roles.split(', ') }))
// Work on an invoice | unit | price from | price to
export const invoiceLines = rows(`
Veb saytın hazırlanması | iş | 400 | 4000
Aylıq texniki dəstək | ay | 80 | 600
Məsləhət xidməti | saat | 20 | 120
Kartric doldurulması | ədəd | 8 | 25
Ofis kağızı A4 | qutu | 28 | 45
Ofis stulu | ədəd | 80 | 350
Yükdaşıma | reys | 40 | 300
Təmizlik xidməti | ay | 150 | 900
Reklam bannerinin çapı | kvadratmetr | 6 | 18
Tərcümə | səhifə | 5 | 15
Kondisioner servisi | ədəd | 25 | 70
İçməli su 19 l | ədəd | 2 | 5
`).map(([name, unit, min, max]) => ({ name, unit, min: +min, max: +max }))

// --- transport ---
export const parcelContents = list('sənəd | geyim | elektronika | kitab | kosmetika | ərzaq | oyuncaq | ehtiyat hissəsi | hədiyyə | dərman')
export const airports = [['Bakı', 40.47, 50.05], ['Gəncə', 40.74, 46.32], ['Naxçıvan', 39.19, 45.46], ['Lənkəran', 38.76, 48.81], ['Qəbələ', 40.83, 47.71], ['İstanbul', 41.26, 28.74], ['Ankara', 40.13, 33], ['Tbilisi', 41.67, 44.95], ['Dubay', 25.25, 55.36], ['Astana', 51.02, 71.47], ['Daşkənd', 41.26, 69.28], ['London', 51.47, -0.45], ['Paris', 49.01, 2.55], ['Berlin', 52.37, 13.5], ['Milan', 45.63, 8.72], ['Dehli', 28.56, 77.1]]
export const airlines = list('Buta Test Hava Yolları | Qağayı Test Aviaxətləri | Üfüq Test Hava Yolları')
// Car repair | parts price from | to | labour from | to
export const repairs = rows(`
Yağ və filtr dəyişilməsi | 40 | 140 | 10 | 25
Əyləc bəndlərinin dəyişilməsi | 35 | 180 | 20 | 50
Mühərrik diaqnostikası | 0 | 0 | 15 | 40
Kompüter diaqnostikası | 0 | 0 | 10 | 30
Təkər dəyişilməsi | 0 | 0 | 8 | 25
Razval-sxojdeniye | 0 | 0 | 15 | 35
Akkumulyatorun dəyişilməsi | 110 | 320 | 5 | 15
Kondisionerə qaz vurulması | 20 | 45 | 15 | 30
Qayış dəstinin dəyişilməsi | 80 | 420 | 60 | 200
Amortizatorların dəyişilməsi | 120 | 700 | 50 | 160
Bufer rənglənməsi | 20 | 60 | 70 | 200
Transmissiya yağının dəyişilməsi | 60 | 260 | 20 | 60
`).map(([name, partsMin, partsMax, min, max]) => ({ name, partsMin: +partsMin, partsMax: +partsMax, min: +min, max: +max }))

// --- tourism and services ---
export const roomTypes = [['Tək nəfərlik', 1, 45, 120], ['İki nəfərlik', 2, 60, 170], ['Ailəvi', 4, 95, 260], ['Lüks', 2, 180, 600], ['Dağ mənzərəli', 2, 90, 280]]
// Tour | place | days | price from | to
export const tours = rows(`
Şəki və Kiş kəndi | Şəki | 2 | 90 | 180
Qəbələ: Tufandağ və Nohur gölü | Qəbələ | 1 | 40 | 75
Quba, Qəçrəş və Xınalıq | Quba | 1 | 45 | 85
Lahıc və Şamaxı | İsmayıllı | 1 | 35 | 70
Göygöl və Gəncə | Göygöl | 2 | 95 | 190
Şuşa və Xankəndi | Şuşa | 2 | 110 | 240
Naxçıvan: Əlincə və Ordubad | Naxçıvan | 3 | 220 | 420
Lerik və dağ kəndləri | Lerik | 2 | 85 | 170
Qobustan qayaları və palçıq vulkanları | Bakı | 1 | 25 | 60
Bakı: İçərişəhər piyada turu | Bakı | 1 | 10 | 30
İlisu və Qax | Qax | 2 | 85 | 165
Lənkəran və Astara | Lənkəran | 2 | 80 | 160
`).map(([title, city, days, min, max]) => ({ title, city, days: +days, min: +min, max: +max }))
export const beautyServices = rows(`
Qadın saç kəsimi | Saç | 45 | 15 | 60
Kişi saç kəsimi | Saç | 30 | 8 | 30
Saç boyama | Saç | 120 | 50 | 220
Saç düzümü | Saç | 60 | 25 | 120
Manikür | Dırnaq | 60 | 12 | 40
Pedikür | Dırnaq | 60 | 18 | 50
Gel-lak | Dırnaq | 75 | 20 | 45
Üz təmizləmə | Üz | 70 | 30 | 100
Qaş düzəldilməsi | Üz | 20 | 5 | 15
Gündəlik makiyaj | Makiyaj | 50 | 30 | 80
Gəlin makiyajı | Makiyaj | 120 | 120 | 450
Masaj | Bədən | 60 | 30 | 90
`).map(([name, group, minutes, min, max]) => ({ name, group, minutes: +minutes, min: +min, max: +max }))
export const weddingHalls = list('Nur Şadlıq Sarayı | Zəfəran Sarayı | Dəniz Şadlıq Evi | Gülüstan Bağı | İnci Sarayı | Qızıl Nar Şadlıq Evi')
export const weddingTypes = [['toy', 6], ['nişan', 2], ['xına gecəsi', 2]]

// --- culture and sport ---
export const films = rows(`
Son qatar | dram | 112
Xəzərin sirri | macəra | 126
Nənəmin sandığı | ailə | 98
Gecə növbəsi | triller | 104
Üç dost və bir samovar | komediya | 91
Qayalıqda ev | dram | 118
Robot Qoçaq | cizgi filmi | 84
Buz kimi çay | komediya | 95
Səssiz küçə | dəhşət | 99
Ulduzlara məktub | fantastika | 131
Zirvəyə doqquz addım | sənədli | 76
Nar bağı | melodram | 107
`).map(([title, genre, minutes]) => ({ title, genre, minutes: +minutes }))
export const museumHalls = list('Arxeologiya | Xalçaçılıq | Numizmatika | Milli geyimlər | Musiqi alətləri | Miniatür sənəti | Təbiət tarixi | Müasir incəsənət')
// Kind of exhibit | material | hall
export const exhibits = rows(`
Küp | gil | Arxeologiya
Ox ucluğu | obsidian | Arxeologiya
Bilərzik | tunc | Arxeologiya
Xovlu xalça | yun | Xalçaçılıq
Kilim | yun | Xalçaçılıq
Gümüş sikkə | gümüş | Numizmatika
Mis sikkə | mis | Numizmatika
Çuxa | mahud | Milli geyimlər
Kəlağayı | ipək | Milli geyimlər
Gümüş kəmər | gümüş | Milli geyimlər
Tar | tut ağacı | Musiqi alətləri
Kamança | qoz ağacı | Musiqi alətləri
Balaban | ərik ağacı | Musiqi alətləri
Əlyazma vərəqi | kağız | Miniatür sənəti
Miniatür rəsm | kağız, qızılı boya | Miniatür sənəti
Daşlaşmış balıqqulağı | daş | Təbiət tarixi
Kəpənək kolleksiyası | üzvi | Təbiət tarixi
Yağlı boya tablo | kətan | Müasir incəsənət
Heykəl | mərmər | Müasir incəsənət
`)
export const teamNames = list('Alov | Dalğa | Zirvə | Qartal | Şimşək | Bərq | Tufan | Köhlən | Qala | Mərd | Yelkən | Günəş | Çinar | Polad | Bars | Laçınlar')
export const gameItems = [['Qızıl qılınc', 4.99], ['Sehrli xalça', 7.99], ['Nar sikkəsi x100', 1.99], ['Nar sikkəsi x1000', 14.99], ['Qarabağ atı', 9.99], ['Div maskası', 2.99], ['Mövsüm bileti', 11.99], ['Zirehli çuxa', 5.99]]

// --- technology ---
export const posts = list(`
Bu gün dağa çıxdıq, mənzərə möhtəşəm idi!
Kim yaxşı usta tanıyır? Mətbəxi təmir etdirmək istəyirəm.
Nəhayət ilk proqramımı yazdım.
Səhər çayı, isti çörək, motal pendiri. Başqa nə lazımdır?
Bulvarda axşam gəzintisi.
Yeni kitaba başladım, məsləhət görürəm.
Pişiyimiz itib, görən olsa yazsın.
Həftəsonu üçün plan verin.
İmtahandan keçdim!
Nənəmin paxlavasının yerini heç nə vermir.
Komandamız bu gün qalib gəldi.
Bu mahnını üç gündür dinləyirəm.
Yağışlı hava, isti çay və film.
Satıram: az işlənmiş velosiped, yazın danışaq.
`)
export const comments = list('Əla! | Təbriklər! | Çox gözəl alınıb. | Mən də istəyirəm. | Harada çəkilib? | Qiyməti neçədir? | Haqlısınız. | Tam razı deyiləm. | Uğurlar! | Şəxsi mesaja baxın.')
export const issues = rows(`
Hesaba daxil ola bilmirəm | Hesab | Şifrəni bərpa etmək üçün link göndərdik.
Şifrə bərpası məktubu gəlmir | Hesab | Zəhmət olmasa spam qovluğunu yoxlayın.
Ödəniş iki dəfə tutulub | Ödəniş | İkinci ödəniş geri qaytarıldı.
Kart qəbul olunmur | Ödəniş | Bankınız onlayn ödənişi bağlayıb, onlarla əlaqə saxlayın.
Sifariş gecikir | Çatdırılma | Kuryer bu gün saat 18:00-a qədər gətirəcək.
Səhv məhsul gəlib | Çatdırılma | Məhsulu pulsuz dəyişəcəyik.
Tətbiq açılanda bağlanır | Texniki | Son versiyaya yeniləyin, problem aradan qalxıb.
Bildirişlər gəlmir | Texniki | Telefonun ayarlarında bildirişlərə icazə verin.
Hesabımı silmək istəyirəm | Hesab | Sorğunuz qəbul olundu, 7 günə silinəcək.
Dili dəyişə bilmirəm | Texniki | Ayarlar, sonra Dil bölməsinə keçin.
`).map(([subject, category, answer]) => ({ subject, category, answer }))
export const taskTitles = list('Giriş səhifəsini düzəlt | Axtarışı sürətləndir | Hesabat ixracını əlavə et | Mobil görünüşü yoxla | Tərcümələri tamamla | Ödəniş səhvini araşdır | Bildirişləri sına | Sənədləri yenilə | Yeni loqonu yerləşdir | Ehtiyat nüsxəni qur | İstifadəçi rəylərini topla | Filtrləri sadələşdir')
export const projectNames = list('Mobil tətbiq | Yeni veb sayt | Müştəri kabineti | Anbar sistemi | Hesabat paneli | Ödəniş inteqrasiyası | Daxili portal | Onlayn mağaza')
export const pages = list('/ | /haqqimizda | /mehsullar | /mehsul/42 | /sebet | /odenis | /elaqe | /bloq | /bloq/yeni-il | /giris | /qeydiyyat')
// Device | what it measures | unit | from | to
export const devices = rows(`
Temperatur sensoru | temperatur | °C | 17 | 28
Rütubət sensoru | rütubət | % | 30 | 70
Ağıllı rozetka | güc | Vt | 0 | 2200
Elektrik sayğacı | sərfiyyat | kVt·saat | 0.1 | 3
CO₂ sensoru | CO₂ | ppm | 420 | 1600
İşıq sensoru | işıqlanma | lüks | 0 | 900
`).map(([name, metric, unit, min, max]) => ({ name, metric, unit, min: +min, max: +max }))
export const mobilePlans = [['Başlanğıc', 6, 3, 200], ['Orta', 12, 10, 600], ['Geniş', 20, 25, 1500], ['Limitsiz gecə', 25, 40, 2000], ['Tələbə', 9, 15, 400]]

// --- society ---
// Utility | unit | used in winter | used in summer | price per unit in this list
export const utilities = [['elektrik', 'kVt·saat', 230, 260, 0.084], ['qaz', 'm³', 260, 45, 0.125], ['su', 'm³', 11, 15, 0.7]]
export const civicIssues = rows(`
Yolda çala | Yol
Küçə işığı yanmır | İşıqlandırma
Zibil vaxtında daşınmır | Təmizlik
Su təzyiqi zəifdir | Su təchizatı
Lift işləmir | Mənzil
Damdan su axır | Mənzil
Ağac yıxılıb | Yaşıllıq
Uşaq meydançası sınıqdır | Abadlıq
Qanunsuz dayanacaq | Yol
Gecə səs-küyü | İctimai qayda
Avtobus gecikir | Nəqliyyat
Sahibsiz itlər | Heyvanlar
`).map(([title, category]) => ({ title, category }))
export const surveyTopics = rows(`
Şəhər nəqliyyatı | Avtobusdan nə qədər razısınız?; Metro vaxtında gəlir?; Dayanacaqlar rahatdır?
Onlayn alış-veriş | Çatdırılmadan razısınız?; Qiymətlər münasibdir?; Geri qaytarma asandır?
Uzaqdan təhsil | Dərslər aydındır?; İnternet kifayət edir?; Müəllim suallara cavab verir?
Səhiyyə xidməti | Növbəni tez aldınız?; Həkim diqqətli idi?; Bina təmiz idi?
Parklar və istirahət | Parklar təmizdir?; Oturacaq kifayətdir?; İşıqlandırma yaxşıdır?
İş mühiti | İş yükü normaldır?; Komanda dəstək verir?; Maaş vaxtında ödənilir?
`).map(([title, questions]) => ({ title, questions: questions.split('; ') }))
export const campaigns = list('Kənd məktəbinə kitab | Ahıllara ərzaq yardımı | Uşaqların müalicəsi | Sahibsiz heyvanlara sığınacaq | Tələbə təqaüdü | Ağac əkmə aksiyası | Qış geyimi yardımı | Kompüter sinfi')

// --- industry ---
// Crop | tonnes per hectare from | to | harvest month | price per tonne in this list
export const crops = rows(`
Buğda | 2.5 | 5 | 7 | 420
Arpa | 2 | 4.5 | 6 | 380
Qarğıdalı | 4 | 9 | 9 | 400
Pambıq | 2 | 4 | 10 | 900
Kartof | 12 | 25 | 8 | 500
Pomidor | 25 | 60 | 7 | 700
Üzüm | 6 | 14 | 9 | 900
Alma | 8 | 20 | 9 | 700
Nar | 7 | 16 | 10 | 1100
Fındıq | 0.8 | 2 | 8 | 4200
Çay | 1 | 3 | 6 | 1200
Sitrus | 5 | 12 | 11 | 1300
`).map(([name, min, max, month, price]) => ({ name, min: +min, max: +max, month: +month, price: +price }))
export const livestock = [['inək', 5, 60], ['qoyun', 20, 400], ['keçi', 5, 80], ['toyuq', 30, 900], ['camış', 3, 40], ['arı ailəsi', 5, 120]]
export const factoryGoods = [['Şəkər tozu 1 kq', 'qutu'], ['Pomidor tomatı 700 q', 'banka'], ['Mineral su 0.5 l', 'şüşə'], ['Kərpic', 'ədəd'], ['Pambıq parça', 'metr'], ['Plastik boru', 'metr'], ['Karton qutu', 'ədəd'], ['Makaron 500 q', 'paket']]
export const defectKinds = list('qablaşdırma cırığı | çəki uyğunsuzluğu | etiket səhvi | rəng fərqi | çat | ölçü fərqi | çirklənmə')
export const buildings = [['yaşayış binası', 9, 20], ['məktəb', 2, 4], ['ofis mərkəzi', 6, 25], ['fərdi ev', 1, 3], ['ticarət mərkəzi', 2, 5], ['klinika', 2, 7]]
export const buildStages = list('layihə | bünövrə | karkas | hörgü | dam örtüyü | daxili işlər | fasad | təhvil')
export const materials = rows(`
Sement M400 | kisə | 6 | 10
Armatur 12 mm | ton | 1100 | 1600
Qum | m³ | 12 | 30
Çınqıl | m³ | 15 | 35
Kərpic | ədəd | 0.2 | 0.6
Mişar daşı | ədəd | 0.6 | 1.2
Beton M300 | m³ | 85 | 140
Gips-karton | vərəq | 7 | 13
Kafel | m² | 9 | 45
Boya 10 l | vedrə | 25 | 90
`).map(([name, unit, min, max]) => ({ name, unit, min: +min, max: +max }))
export const buildTrades = list('bənna | betonçu | armaturçu | qaynaqçı | elektrik | santexnik | malyar | kranqurucu | mühəndis | prorab')
// Kind | capacity from | to (MW) | share of the day it works, in winter | in summer
export const powerPlants = [['günəş', 2, 230, 0.1, 0.26], ['külək', 5, 240, 0.38, 0.32], ['su', 1, 400, 0.35, 0.3], ['biokütlə', 1, 40, 0.6, 0.6]]
