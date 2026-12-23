import { list } from './list.js'

export const sentences = list(`
Bu gün hava günəşlidir, amma axşama doğru külək güclənəcək.
Sabah saat onda görüşək, sənədləri də özünüzlə gətirin.
Uşaqlar həyətdə oynayır, nənə isə eyvanda çay dəmləyir.
Yeni kitabxana universitetin yanında açılıb.
Bazar günü bütün ailə süfrə başına yığışdı.
Qatar gecikdiyi üçün görüşə vaxtında çata bilmədik.
Ustanın işi səliqəlidir, qiyməti də münasibdir.
Dağ yolunda duman olduğuna görə sürəti azaltmaq lazımdır.
Müştəri xidməti sorğuya iyirmi dəqiqə ərzində cavab verdi.
Bağda nar ağacları çiçək açıb.
Layihənin ilk mərhələsi vaxtından əvvəl başa çatdı.
Çayın yanında mürəbbə də olsa, yaxşı olar.
Köhnə şəhərin dar küçələri turistləri cəlb edir.
Kompüteri yenidən başlatdıqdan sonra problem aradan qalxdı.
Qonşumuz hər səhər işə velosipedlə gedir.
Məktəblilər muzeydə qədim xalçalarla tanış oldular.
Sifarişiniz qəbul olundu və bu gün göndəriləcək.
Qışda dağ kəndlərinə gedən yollar bəzən bağlanır.
Müəllim mövzunu sadə nümunələrlə izah etdi.
Dəniz sakit idi, qağayılar sahilə yaxın uçurdu.
Yağışdan sonra küçələr tərtəmiz görünürdü.
Tədbirə qeydiyyat cümə gününə qədər davam edir.
Bişmiş çörəyin qoxusu bütün məhəlləyə yayılmışdı.
Komanda səhvi tapdı və həmin gün düzəltdi.
`)

export const reviews = {
  5: list('Çox razı qaldım, hamıya tövsiyə edirəm. | Hər şey vaxtında və səliqəli oldu, təşəkkür edirəm! | Gözlədiyimdən də yaxşı çıxdı. | İkinci dəfədir müraciət edirəm, yenə əla. | Keyfiyyət yüksəkdir, qiymət də münasibdir.'),
  4: list('Ümumilikdə yaxşıdır, bir az gecikmə oldu. | Yaxşıdır, amma qiymət bir az aşağı ola bilərdi. | Razıyam, kiçik çatışmazlıqları saymasaq. | Keyfiyyət yaxşıdır, qablaşdırma orta səviyyədədir.'),
  3: list('Orta səviyyədədir, nə yaxşı, nə pis. | İş görüldü, amma iki dəfə xatırlatmalı oldum. | Qiymətinə görə normaldır. | Şəkildəkindən bir az fərqlidir.'),
  2: list('Gözlədiyim kimi olmadı. | Çox gecikdi, xəbərdarlıq da etmədilər. | Keyfiyyət zəifdir, bir də almaram. | Zənglərə çətinliklə cavab verirlər.'),
  1: list('Heç razı qalmadım. | Vaxtında gəlmədilər və üzr də istəmədilər. | Məhsul zədəli çatdı. | Pulum geri qaytarılmadı, tövsiyə etmirəm.'),
}
export const reviewTitles = { 5: 'Əla', 4: 'Yaxşı', 3: 'Orta', 2: 'Zəif', 1: 'Pis' }
export const replies = list('Rəyiniz üçün təşəkkür edirik! | Sizi yenidən görməyə şad olarıq. | Narahatlığa görə üzr istəyirik, sizinlə əlaqə saxlayacağıq. | Qeydinizi nəzərə alacağıq.')

export const messages = {
  sual: list('Salam, elan hələ aktualdır? | Salam, qiymətdə endirim mümkündür? | Bu həftə sonu gələ bilərsiniz? | Çatdırılma var? | Salam, ünvanı yaza bilərsiniz? | Neçə günə hazır olar?'),
  cavab: list('Bəli, aktualdır. | Salam, sabah saat 11-də uyğundur? | Bir az endirim edə bilərik. | Ünvanı indi göndərirəm. | Çatdırılma şəhər daxilində pulsuzdur. | Üç günə hazır olar.'),
  təşəkkür: list('Çox sağ olun! | Təşəkkür edirəm, gözləyirəm. | Əliniz var olsun, hər şey əladır. | Oldu, sağ olun.'),
  şikayət: list('Hələ də cavab gözləyirəm. | Sifariş səhv gəlib, nə etməliyəm? | Usta gəlmədi, xahiş edirəm əlaqə saxlayın.'),
}

export const notifications = list(`
Sifarişiniz yoldadır.
Yeni mesajınız var.
Ödəniş uğurla tamamlandı.
Şifrəniz dəyişdirildi. Bunu siz etməmisinizsə, bizə yazın.
Elanınız təsdiqləndi və yayımlandı.
Sabah saat 10:00-a növbəniz var.
Abunəliyiniz üç gün sonra bitir.
Profilinizə yeni rəy yazıldı.
Seçilmişlərdəki məhsulun qiyməti düşüb.
Hesabınıza yeni cihazdan daxil olundu.
`)

export const articles = [
  ['Evdə çay süfrəsini necə hazırlamalı', 'Mətbəx', ['çay', 'süfrə', 'ənənə']],
  ['Kiçik biznes üçün beş sadə hesabat', 'Biznes', ['hesabat', 'maliyyə', 'sahibkarlıq']],
  ['Şəkidə iki günlük gəzinti planı', 'Səyahət', ['Şəki', 'gəzinti', 'turizm']],
  ['Proqramlaşdırmanı sıfırdan necə öyrənməli', 'Texnologiya', ['kod', 'təhsil', 'karyera']],
  ['Qışda bitkilərə necə qulluq etməli', 'Bağçılıq', ['bitki', 'qış', 'qulluq']],
  ['Təmir büdcəsini necə planlaşdırmalı', 'Ev', ['təmir', 'büdcə', 'plan']],
  ['Uşaqla kitab oxumağın faydası', 'Ailə', ['uşaq', 'kitab', 'ailə']],
  ['Telefonun batareyasını necə qorumalı', 'Texnologiya', ['telefon', 'batareya', 'məsləhət']],
  ['Quba dağlarında yürüyüşə hazırlıq', 'Səyahət', ['Quba', 'yürüyüş', 'dağ']],
  ['İş müsahibəsinə necə hazırlaşmalı', 'Karyera', ['müsahibə', 'iş', 'CV']],
]

export const proverbs = list(`
Dost dosta tən gərək, tən olmasa, gen gərək.
Damcı-damcı göl olar.
Tələsən təndirə düşər.
Yüz ölç, bir biç.
Ağac bar verəndə başını aşağı əyər.
Bağa baxarsan bağ olar, baxmazsan dağ olar.
Su axar, çuxurunu tapar.
Sən saydığını say, gör fələk nə sayır.
Ağıllı düşünənə kimi dəli vurdu çayı keçdi.
El bir olsa, dağ oynadar yerindən.
İşləməyən dişləməz.
Səbr acıdır, meyvəsi şirindir.
`)

// What often breaks forms, search and exports. [case, value, why it is here]
export const hardTexts = [
  ['dotted-i', 'İsmayıl İLKİN işıqlı ILIQ', 'İ/i and I/ı are four different letters'],
  ['all-special-letters', 'ƏĞIİÖŞÜÇ əğıiöşüç', 'every Azerbaijani letter outside plain Latin'],
  ['no-diacritics', 'Menzil axtariram, tecili lazimdir', 'how many people really type'],
  ['cyrillic', 'Сәлам, мән Бакыдан јазырам', 'the old Azerbaijani Cyrillic alphabet'],
  ['mixed-alphabet', 'Bаkı şəhəri', 'the first "а" is Cyrillic, so a search for "Bakı" misses it'],
  ['decomposed', 'Şəki çayçısı'.normalize('NFD'), 'looks the same, but letters and marks are separate characters'],
  ['long-word', 'müvəffəqiyyətsizləşdiriləbiləcəklərimizdən', 'one very long word, which breaks narrow layouts'],
  ['long-text', 'Uzun başlıq '.repeat(30).trim(), 'over 300 characters'],
  ['extra-spaces', '  Günel   Quliyeva  ', 'spaces before, after and in the middle'],
  ['non-breaking-space', 'Nizami\u00a0küçəsi\u00a045', 'looks like a space, but is a different character'],
  ['invisible', 'Rəş\u200bad', 'a zero-width space inside the name'],
  ['apostrophe', "Məs'ud Cür'ətli", 'a quote mark, which breaks unsafe SQL'],
  ['quotes', '"Nar" kafesi, «Buta» zalı', 'three kinds of quotes, which break weak CSV exports'],
  ['comma-and-newline', 'Bakı, Nizami küç. 5\nmənzil 12', 'a comma and a line break in one CSV cell'],
  ['formula', '=1+1', 'a spreadsheet may run it as a formula'],
  ['html', '<b>Salam</b> & sağ olun', 'must be shown as text, not as HTML'],
  ['emoji', 'Təşəkkürlər 👨‍👩‍👧 🇦🇿', 'one visible emoji made of several characters'],
  ['one-letter', 'Ə', 'the shortest possible name'],
  ['empty', '', 'an empty value'],
]
