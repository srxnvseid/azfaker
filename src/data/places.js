import { list, rows } from './list.js'

// City | English | Russian | economic region | postcode | area code | latitude | longitude
// Names, postcodes and coordinates: Wikidata (CC0), read on 2026-12-24. Ucar, Şamaxı and Zaqatala postcodes
// are not on Wikidata; they follow the postcodes of their villages and neighbours.
export const cities = rows(`
Bakı | Baku | Баку | Bakı | 1000 | 12 | 40.367 | 49.835
Sumqayıt | Sumgait | Сумгаит | Abşeron-Xızı | 5000 | 18 | 40.596 | 49.670
Xırdalan | Khirdalan | Хырдалан | Abşeron-Xızı | 0100 | 12 | 40.449 | 49.756
Gəncə | Ganja | Гянджа | Gəncə-Daşkəsən | 2000 | 22 | 40.683 | 46.361
Naftalan | Naftalan | Нафталан | Gəncə-Daşkəsən | 4600 | 22 | 40.506 | 46.819
Daşkəsən | Dashkasan | Дашкесан | Gəncə-Daşkəsən | 1600 | 22 | 40.521 | 46.081
Goranboy | Goranboy | Геранбой | Gəncə-Daşkəsən | 2200 | 22 | 40.610 | 46.787
Göygöl | Goygol | Гёйгёль | Gəncə-Daşkəsən | 2500 | 22 | 40.590 | 46.324
Samux | Samukh | Самух | Gəncə-Daşkəsən | 5100 | 22 | 40.764 | 46.408
Şəki | Shaki | Шеки | Şəki-Zaqatala | 5500 | 24 | 41.192 | 47.171
Balakən | Balakan | Белоканы | Şəki-Zaqatala | 0800 | 24 | 41.719 | 46.416
Qax | Qakh | Гах | Şəki-Zaqatala | 3400 | 24 | 41.419 | 46.918
Qəbələ | Qabala | Габала | Şəki-Zaqatala | 3600 | 24 | 40.981 | 47.846
Oğuz | Oghuz | Огуз | Şəki-Zaqatala | 4800 | 24 | 41.071 | 47.465
Zaqatala | Zagatala | Загатала | Şəki-Zaqatala | 6200 | 24 | 41.634 | 46.643
Lənkəran | Lankaran | Ленкорань | Lənkəran-Astara | 4200 | 25 | 38.754 | 48.851
Astara | Astara | Астара | Lənkəran-Astara | 0700 | 25 | 38.440 | 48.875
Cəlilabad | Jalilabad | Джалилабад | Lənkəran-Astara | 1500 | 25 | 39.204 | 48.496
Lerik | Lerik | Лерик | Lənkəran-Astara | 4300 | 25 | 38.775 | 48.415
Masallı | Masally | Масаллы | Lənkəran-Astara | 4400 | 25 | 39.032 | 48.672
Yardımlı | Yardimli | Ярдымлы | Lənkəran-Astara | 6500 | 25 | 38.908 | 48.241
Xaçmaz | Khachmaz | Хачмаз | Quba-Xaçmaz | 2700 | 23 | 41.468 | 48.803
Quba | Guba | Губа | Quba-Xaçmaz | 4000 | 23 | 41.365 | 48.526
Qusar | Qusar | Гусар | Quba-Xaçmaz | 3800 | 23 | 41.422 | 48.421
Siyəzən | Siyazan | Сиазань | Quba-Xaçmaz | 5300 | 23 | 41.078 | 49.106
Şabran | Shabran | Шабран | Quba-Xaçmaz | 1700 | 23 | 41.238 | 48.937
Mingəçevir | Mingachevir | Мингечевир | Mərkəzi Aran | 4500 | 24 | 40.764 | 47.060
Yevlax | Yevlakh | Евлах | Mərkəzi Aran | 6600 | 22 | 40.617 | 47.150
Ağdaş | Agdash | Агдаш | Mərkəzi Aran | 0300 | 20 | 40.650 | 47.483
Göyçay | Goychay | Гёйчай | Mərkəzi Aran | 2300 | 20 | 40.655 | 47.729
Kürdəmir | Kurdamir | Кюрдамир | Mərkəzi Aran | 3300 | 20 | 40.338 | 48.161
Ucar | Ujar | Уджар | Mərkəzi Aran | 6100 | 20 | 40.518 | 47.654
Zərdab | Zardab | Зардаб | Mərkəzi Aran | 6300 | 20 | 40.211 | 47.711
Xankəndi | Khankendi | Ханкенди | Qarabağ | 2600 | 26 | 39.815 | 46.752
Ağcabədi | Aghjabadi | Агджабеди | Qarabağ | 0400 | 21 | 40.049 | 47.450
Ağdam | Aghdam | Агдам | Qarabağ | 0200 | 26 | 39.983 | 46.917
Bərdə | Barda | Барда | Qarabağ | 0900 | 20 | 40.383 | 47.119
Füzuli | Fuzuli | Физули | Qarabağ | 1900 | 26 | 39.600 | 47.143
Xocalı | Khojaly | Ходжалы | Qarabağ | 2600 | 26 | 39.913 | 46.790
Xocavənd | Khojavend | Ходжавенд | Qarabağ | 2800 | 26 | 39.795 | 47.113
Şuşa | Shusha | Шуша | Qarabağ | 5800 | 26 | 39.760 | 46.750
Tərtər | Tartar | Тертер | Qarabağ | 5900 | 22 | 40.335 | 46.930
Cəbrayıl | Jabrayil | Джебраил | Şərqi Zəngəzur | 1400 | 26 | 39.400 | 47.026
Kəlbəcər | Kalbajar | Кельбаджар | Şərqi Zəngəzur | 3200 | 26 | 40.107 | 46.038
Qubadlı | Gubadly | Губадлы | Şərqi Zəngəzur | 3900 | 26 | 39.344 | 46.580
Laçın | Lachin | Лачын | Şərqi Zəngəzur | 4100 | 26 | 39.641 | 46.547
Zəngilan | Zangilan | Зангелан | Şərqi Zəngəzur | 6400 | 26 | 39.066 | 46.697
Şamaxı | Shamakhi | Шемаха | Dağlıq Şirvan | 5600 | 20 | 40.634 | 48.639
Ağsu | Aghsu | Ахсу | Dağlıq Şirvan | 0600 | 20 | 40.571 | 48.393
İsmayıllı | Ismayilli | Исмаиллы | Dağlıq Şirvan | 3100 | 20 | 40.784 | 48.144
Qobustan | Gobustan | Гобустан | Dağlıq Şirvan | 3700 | 20 | 40.533 | 48.933
Naxçıvan | Nakhchivan | Нахичевань | Naxçıvan | 7000 | 36 | 39.209 | 45.412
Babək | Babek | Бабек | Naxçıvan | 6700 | 36 | 39.152 | 45.442
Culfa | Julfa | Джульфа | Naxçıvan | 7200 | 36 | 38.956 | 45.631
Ordubad | Ordubad | Ордубад | Naxçıvan | 6900 | 36 | 38.905 | 46.023
Şahbuz | Shahbuz | Шахбуз | Naxçıvan | 7100 | 36 | 39.407 | 45.573
Şərur | Sharur | Шарур | Naxçıvan | 6800 | 36 | 39.551 | 44.992
Sədərək | Sadarak | Садарак | Naxçıvan | 7300 | 36 | 39.718 | 44.883
Qazax | Gazakh | Газах | Qazax-Tovuz | 3500 | 22 | 41.093 | 45.366
Ağstafa | Aghstafa | Агстафа | Qazax-Tovuz | 0500 | 22 | 41.117 | 45.450
Gədəbəy | Gadabay | Кедабек | Qazax-Tovuz | 2100 | 22 | 40.566 | 45.816
Şəmkir | Shamkir | Шамкир | Qazax-Tovuz | 5700 | 22 | 40.830 | 46.019
Tovuz | Tovuz | Товуз | Qazax-Tovuz | 6000 | 22 | 40.992 | 45.617
Beyləqan | Beylagan | Бейлаган | Mil-Muğan | 1200 | 21 | 39.769 | 47.616
İmişli | Imishli | Имишли | Mil-Muğan | 3000 | 21 | 39.870 | 48.060
Saatlı | Saatly | Саатлы | Mil-Muğan | 4900 | 21 | 39.931 | 48.370
Sabirabad | Sabirabad | Сабирабад | Mil-Muğan | 5400 | 21 | 40.005 | 48.472
Şirvan | Shirvan | Ширван | Şirvan-Salyan | 1800 | 21 | 39.932 | 48.920
Biləsuvar | Bilasuvar | Билясувар | Şirvan-Salyan | 1300 | 25 | 39.455 | 48.546
Hacıqabul | Hajigabul | Аджигабул | Şirvan-Salyan | 2400 | 21 | 40.038 | 48.935
Neftçala | Neftchala | Нефтечала | Şirvan-Salyan | 4700 | 21 | 39.379 | 49.249
Salyan | Salyan | Сальян | Şirvan-Salyan | 5200 | 21 | 39.596 | 48.985
`).map(([name, en, ru, region, postcode, areaCode, latitude, longitude]) => ({ name, en, ru, region, postcode: `AZ${postcode}`, areaCode, latitude: +latitude, longitude: +longitude }))

// How often a big city is picked. Every other city counts as 1.
export const cityWeights = { Bakı: 60, Sumqayıt: 14, Gəncə: 12, Xırdalan: 6, Mingəçevir: 4, Lənkəran: 3, Şəki: 3, Naxçıvan: 3, Şirvan: 3, Yevlax: 2, Xankəndi: 2 }

// Baku district | metro stations | settlements
export const bakuDistricts = rows(`
Səbail | İçərişəhər, Sahil | Bayıl, Badamdar
Nəsimi | 28 May, Cəfər Cabbarlı, Nizami, Memar Əcəmi | 1-ci mikrorayon, 3-cü mikrorayon
Yasamal | Elmlər Akademiyası, İnşaatçılar, 20 Yanvar | Yeni Yasamal
Nərimanov | Gənclik, Nəriman Nərimanov, Ulduz | Böyükşor
Nizami | Qara Qarayev, Neftçilər, Xalqlar Dostluğu | Keşlə, 8-ci kilometr
Xətai | Şah İsmayıl Xətai, Əhmədli, Həzi Aslanov | Əhmədli, Ağ şəhər
Binəqədi | Azadlıq prospekti, Dərnəgül, Avtovağzal | Rəsulzadə, Biləcəri, 28 May qəsəbəsi
Sabunçu | Koroğlu | Bakıxanov, Zabrat, Ramana, Maştağa
Suraxanı | | Qaraçuxur, Hövsan, Əmircan, Yeni Günəşli
Xəzər | | Mərdəkan, Buzovna, Şüvəlan, Bilgəh
Qaradağ | | Lökbatan, Sahil, Ələt
Pirallahı | | Pirallahı
`).map(([name, metro, areas]) => ({ name, metro: metro ? metro.split(', ') : [], areas: areas.split(', ') }))

export const streets = list(`
Nizami küçəsi | Nəsimi küçəsi | Füzuli küçəsi | Xaqani küçəsi | Səməd Vurğun küçəsi | Üzeyir Hacıbəyli küçəsi | Azadlıq prospekti | İstiqlaliyyət küçəsi | Cəfər Cabbarlı küçəsi | Mirzə Ələkbər Sabir küçəsi
Koroğlu küçəsi | Dədə Qorqud küçəsi | Babək prospekti | Şah İsmayıl Xətai prospekti | Hüseyn Cavid prospekti | Bülbül prospekti | Rəşid Behbudov küçəsi | Qara Qarayev prospekti | Zərdabi küçəsi | Məhəmməd Füzuli küçəsi
Natəvan küçəsi | Molla Pənah Vaqif küçəsi | Aşıq Ələsgər küçəsi | Vaqif prospekti | 28 May küçəsi | 20 Yanvar küçəsi | Zəfər küçəsi | Bahar küçəsi | Gənclər küçəsi | Dostluq küçəsi
Məktəb küçəsi | Çinar küçəsi | Nar küçəsi | Bulaq küçəsi | Günəş küçəsi | Dağlı küçəsi | Neftçilər prospekti | Müstəqillik küçəsi | Tofiq Quliyev küçəsi | Mikayıl Müşfiq küçəsi
`)

export const landmarks = list('mərkəzi bazar | xəstəxana | məktəb | park | poçt | avtovağzal | stadion | mədəniyyət evi | aptek | universitet')

// Operator | codes. Source: Wikipedia, "Telephone numbers in Azerbaijan", read on 2026-12-24.
export const operators = [['Azercell', ['50', '51', '10'], 45], ['Bakcell', ['55', '99'], 30], ['Nar', ['70', '77'], 22], ['Naxtel', ['60'], 3]]

// Fixed-date public holidays. Ramazan and Qurban move every year, so they are not here.
export const holidays = rows(`
01-01 | Yeni il bayramı | New Year | 1
01-02 | Yeni il bayramı | New Year | 1
01-20 | Ümumxalq Hüzn Günü | Day of Nationwide Sorrow | 1
03-08 | Qadınlar günü | Women's Day | 1
03-20 | Novruz bayramı | Novruz | 1
03-21 | Novruz bayramı | Novruz | 1
03-22 | Novruz bayramı | Novruz | 1
03-23 | Novruz bayramı | Novruz | 1
03-24 | Novruz bayramı | Novruz | 1
05-09 | Faşizm üzərində qələbə günü | Victory Day over Fascism | 1
05-28 | Müstəqillik Günü | Independence Day | 1
06-15 | Azərbaycan xalqının Milli Qurtuluş günü | National Salvation Day | 1
06-26 | Azərbaycan Respublikasının Silahlı Qüvvələri günü | Armed Forces Day | 1
09-27 | Anım Günü | Day of Remembrance | 0
10-18 | Müstəqilliyin Bərpası Günü | Restoration of Independence Day | 0
11-08 | Zəfər Günü | Victory Day | 1
11-09 | Dövlət Bayrağı günü | State Flag Day | 1
12-31 | Dünya azərbaycanlılarının həmrəyliyi günü | Solidarity Day of World Azerbaijanis | 1
`).map(([date, name, en, off]) => ({ date, name, en, dayOff: off === '1' }))

export const months = list('yanvar | fevral | mart | aprel | may | iyun | iyul | avqust | sentyabr | oktyabr | noyabr | dekabr')
export const weekdays = list('bazar | bazar ertəsi | çərşənbə axşamı | çərşənbə | cümə axşamı | cümə | şənbə')
