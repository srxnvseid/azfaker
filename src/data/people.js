import { list, rows } from './list.js'

export const maleNames = list(`
Abbas | Adil | Anar | Araz | Arif | Asif | Aqil | Aqşin | Atilla | Ayaz | Aydın | Azad | Azər | Babək | Bəhruz | Bəxtiyar | Cavad | Cavid | Ceyhun | Cəfər | Cəlal | Cəmil
Daşqın | Elbrus | Elçin | Eldar | Eldəniz | Elgün | Elman | Elmir | Elnur | Elşad | Elşən | Eltun | Elvin | Emil | Emin | Eyvaz | Əhməd | Əkbər | Əkrəm | Əli | Əlibala | Əsgər
Faiq | Famil | Faiz | Fərhad | Fərid | Fəxri | Fikrət | Fuad | Füzuli | Habil | Hafiz | Hikmət | Həmid | Həsən | Hüseyn | İbrahim | İdris | İlham | İlkin | İlqar | İlyas | İsa | İslam | İsmayıl
Kamal | Kamil | Kamran | Kənan | Kərim | Mahir | Maqsud | Mehdi | Məhəmməd | Məmməd | Mirzə | Murad | Musa | Mübariz | Mustafa | Natiq | Nazim | Nadir | Nicat | Nihad | Nurlan
Orxan | Oqtay | Ömər | Pərviz | Polad | Qabil | Qəzənfər | Qorxmaz | Ramil | Ramin | Rasim | Rauf | Rəşad | Rəsul | Rövşən | Ruslan | Rüfət | Rüstəm | Sabir | Samir | Sahib | Sənan | Səlim | Səməd
Şahin | Şamil | Tahir | Taleh | Tamerlan | Teymur | Tofiq | Toğrul | Tural | Turan | Turqut | Ülvi | Üzeyir | Vaqif | Vasif | Vəli | Vüqar | Vüsal | Xalid | Xəyal | Yaşar | Yusif | Zahid | Zaur | Ziya
`)

export const femaleNames = list(`
Afaq | Aidə | Almaz | Arzu | Aybəniz | Ayan | Aydan | Aygül | Aygün | Aylin | Aynur | Ayşən | Aysel | Aysu | Aytac | Aytən | Bahar | Banu | Bənövşə | Cəmilə | Ceyran | Çiçək
Dilarə | Dilbər | Dürdanə | Elmira | Elnarə | Elnurə | Esmira | Əsmər | Əzizə | Fatimə | Fəridə | Fidan | Firuzə | Flora | Günay | Günel | Gülər | Gülnar | Gülnarə | Gülşən | Gülay | Gövhər
Həcər | Hicran | Humay | Hüsniyyə | Xalidə | Xanım | Xatirə | Xədicə | İlahə | İnci | İradə | Jalə | Kəmalə | Könül | Ləman | Lalə | Leyla | Lətifə | Lamiyə
Mədinə | Məhbubə | Məlahət | Mehriban | Mələk | Məryəm | Mətanət | Minarə | Nailə | Nərgiz | Nərmin | Nəzakət | Nigar | Nuray | Nuranə | Nübar | Pərvanə | Pərvin | Pəri | Qumru
Ramilə | Rəna | Rəvan | Röya | Rübabə | Ruqiyyə | Sara | Samirə | Sevda | Sevinc | Sevil | Səbinə | Səidə | Solmaz | Sona | Sürəyya | Şəbnəm | Şəfəq | Şəhla | Şəlalə
Tamilla | Tərlan | Turanə | Tünzalə | Ulduz | Ülkər | Ülviyyə | Vəfa | Vüsalə | Yeganə | Zeynəb | Zəhra | Zərifə | Zöhrə | Zümrüd
`)

// Male form. "-ov" and "-yev" names take "a" for women; the others never change.
export const surnames = list(`
Abbasov | Abdullayev | Ağayev | Axundov | Allahverdiyev | Atakişiyev | Babayev | Bağırov | Baxşəliyev | Bayramov | Behbudov | Cabbarov | Cavadov | Cəfərov | Cəlilov | Dadaşov | Dəmirov
Əhmədov | Ələkbərov | Ələsgərov | Əliyev | Əmirov | Əsədov | Əsgərov | Əzimov | Eyvazov | Fərəcov | Fərzəliyev | Fətullayev | Hacıyev | Həbibov | Həmidov | Həsənov | Heydərov | Hüseynov
İbadov | İbrahimov | İmanov | İsayev | İsgəndərov | İsmayılov | Kazımov | Kərimov | Qafarov | Qarayev | Qasımov | Qəmbərov | Qocayev | Qurbanov | Quliyev | Mahmudov | Manafov | Məhərrəmov | Məmmədov | Məlikov | Məsimov
Mirzəyev | Muradov | Musayev | Mustafayev | Mütəllimov | Nağıyev | Namazov | Nəbiyev | Nəcəfov | Nəsirov | Novruzov | Nuriyev | Orucov | Osmanov | Paşayev | Pənahov | Rəcəbov | Rəhimov | Rəsulov | Rüstəmov
Sadıqov | Salmanov | Seyidov | Səfərov | Səlimov | Süleymanov | Şahbazov | Şərifov | Şirinov | Şükürov | Tağıyev | Tahirov | Talıbov | Vəliyev | Verdiyev | Xəlilov | Xudiyev | Yusifov | Yaqubov | Zamanov | Zeynalov
Ağazadə | Axundzadə | Bayramlı | Cəfərli | Cavadzadə | Əhmədli | Əlizadə | Həsənli | Həsənzadə | Hüseynli | Hüseynzadə | İbrahimli | İsmayıllı | Kərimli | Qasımlı | Quluzadə | Məmmədli | Məmmədzadə | Mirzəzadə | Muradlı | Rzazadə | Səfərli | Sultanlı | Vəlizadə | Yusifli | Yusifzadə
`)

// Job | sector | lowest salary | highest salary | needs a degree
export const jobs = rows(`
Proqramçı | İnformasiya texnologiyaları | 1200 | 6000 | 1
Frontend proqramçı | İnformasiya texnologiyaları | 1000 | 4500 | 1
Mobil proqramçı | İnformasiya texnologiyaları | 1200 | 5000 | 1
Test mühəndisi | İnformasiya texnologiyaları | 900 | 3000 | 1
Sistem inzibatçısı | İnformasiya texnologiyaları | 800 | 2500 | 1
Məlumat analitiki | İnformasiya texnologiyaları | 1000 | 3800 | 1
UX/UI dizayner | Dizayn və media | 900 | 3500 | 1
Qrafik dizayner | Dizayn və media | 600 | 2000 | 0
Fotoqraf | Dizayn və media | 500 | 2000 | 0
Jurnalist | Dizayn və media | 500 | 1600 | 1
Tərcüməçi | Dizayn və media | 500 | 1800 | 1
Həkim-terapevt | Səhiyyə | 700 | 2500 | 1
Stomatoloq | Səhiyyə | 900 | 4000 | 1
Tibb bacısı | Səhiyyə | 450 | 1000 | 0
Əczaçı | Səhiyyə | 500 | 1300 | 1
Psixoloq | Səhiyyə | 600 | 2200 | 1
Riyaziyyat müəllimi | Təhsil | 500 | 1500 | 1
Azərbaycan dili müəllimi | Təhsil | 500 | 1500 | 1
İngilis dili müəllimi | Təhsil | 600 | 2000 | 1
Tərbiyəçi | Təhsil | 400 | 800 | 0
Mühasib | Maliyyə | 600 | 2500 | 1
Baş mühasib | Maliyyə | 1200 | 4000 | 1
Kredit mütəxəssisi | Maliyyə | 700 | 2000 | 1
Kassir | Maliyyə | 400 | 800 | 0
Hüquqşünas | Hüquq | 800 | 4000 | 1
Notariat köməkçisi | Hüquq | 500 | 1100 | 1
İnşaat mühəndisi | Tikinti | 900 | 3000 | 1
Memar | Tikinti | 900 | 3500 | 1
Usta | Tikinti | 600 | 2000 | 0
Elektrik | Tikinti | 500 | 1600 | 0
Santexnik | Tikinti | 500 | 1600 | 0
Qaynaqçı | Sənaye | 600 | 1900 | 0
Neft-qaz mühəndisi | Sənaye | 1500 | 6000 | 1
Operator | Sənaye | 500 | 1300 | 0
Sürücü | Nəqliyyat və logistika | 500 | 1400 | 0
Kuryer | Nəqliyyat və logistika | 450 | 1200 | 0
Anbardar | Nəqliyyat və logistika | 450 | 1000 | 0
Logistika mütəxəssisi | Nəqliyyat və logistika | 800 | 2500 | 1
Satış məsləhətçisi | Ticarət | 400 | 1000 | 0
Mağaza müdiri | Ticarət | 800 | 2200 | 0
Marketinq mütəxəssisi | Ticarət | 700 | 2800 | 1
Satış meneceri | Ticarət | 600 | 2500 | 0
Aşpaz | Turizm və iaşə | 600 | 2200 | 0
Ofisiant | Turizm və iaşə | 400 | 900 | 0
Barista | Turizm və iaşə | 400 | 900 | 0
Bələdçi | Turizm və iaşə | 500 | 1700 | 1
Otel inzibatçısı | Turizm və iaşə | 500 | 1200 | 0
Bərbər | Xidmət | 500 | 1800 | 0
Dərzi | Xidmət | 400 | 1100 | 0
Mühafizəçi | Xidmət | 400 | 800 | 0
Aqronom | Kənd təsərrüfatı | 600 | 1600 | 1
Baytar | Kənd təsərrüfatı | 500 | 1500 | 1
Fermer | Kənd təsərrüfatı | 400 | 2000 | 0
Enerji mühəndisi | Energetika | 900 | 3500 | 1
Yarımstansiya növbətçisi | Energetika | 600 | 1400 | 0
Günəş paneli quraşdırıcısı | Energetika | 700 | 1800 | 0
Şəbəkə mühəndisi | Telekommunikasiya | 1000 | 3500 | 1
Zəng mərkəzi operatoru | Telekommunikasiya | 450 | 1000 | 0
Fiber-optik quraşdırıcı | Telekommunikasiya | 600 | 1500 | 0
Sığorta agenti | Sığorta | 500 | 2200 | 0
Aktuari | Sığorta | 1300 | 4500 | 1
İdman məşqçisi | İdman | 500 | 2500 | 0
Fizioterapevt | İdman | 700 | 2200 | 1
Aktyor | Mədəniyyət və incəsənət | 450 | 2200 | 1
Musiqiçi | Mədəniyyət və incəsənət | 450 | 2000 | 0
Muzey əməkdaşı | Mədəniyyət və incəsənət | 400 | 1000 | 1
Kitabxanaçı | Mədəniyyət və incəsənət | 400 | 900 | 1
Ekoloq | Ekologiya | 700 | 2200 | 1
Meşəbəyi | Ekologiya | 400 | 900 | 0
Rieltor | Daşınmaz əmlak | 400 | 3000 | 0
Əmlak qiymətləndiricisi | Daşınmaz əmlak | 700 | 2300 | 1
Avtomexanik | Avtomobil | 600 | 2200 | 0
Avtoelektrik | Avtomobil | 600 | 2000 | 0
Çörəkçi | Qida sənayesi | 450 | 1200 | 0
Qida texnoloqu | Qida sənayesi | 800 | 2400 | 1
`).map(([title, sector, min, max, degree]) => ({ title, sector, min: +min, max: +max, degree: degree === '1' }))

export const universities = list(`
Bakı Dövlət Universiteti | Azərbaycan Texniki Universiteti | Azərbaycan Dövlət Neft və Sənaye Universiteti | Azərbaycan Dövlət İqtisad Universiteti | Azərbaycan Tibb Universiteti
ADA Universiteti | Bakı Ali Neft Məktəbi | Bakı Mühəndislik Universiteti | Xəzər Universiteti | Azərbaycan Dillər Universiteti | Azərbaycan Dövlət Pedaqoji Universiteti
Azərbaycan Memarlıq və İnşaat Universiteti | Gəncə Dövlət Universiteti | Sumqayıt Dövlət Universiteti | Naxçıvan Dövlət Universiteti | Lənkəran Dövlət Universiteti | Mingəçevir Dövlət Universiteti | Qarabağ Universiteti
`)

// Faculty | its programmes, separated by commas
export const faculties = rows(`
Mühəndislik | Kompüter mühəndisliyi, Mexanika mühəndisliyi, Elektrik mühəndisliyi, İnşaat mühəndisliyi
İnformasiya texnologiyaları | Kompüter elmləri, İnformasiya təhlükəsizliyi, İnformasiya texnologiyaları
İqtisadiyyat | Maliyyə, Mühasibat, Marketinq, Biznesin idarə edilməsi
Hüquq | Hüquqşünaslıq
Humanitar elmlər | Filologiya, Tarix, Tərcümə, Jurnalistika
Təbiət elmləri | Biologiya, Kimya, Fizika, Ekologiya
Pedaqogika | İbtidai sinif müəllimliyi, Riyaziyyat müəllimliyi, Psixologiya
`).map(([name, programmes]) => ({ name, programmes: programmes.split(', ') }))

export const subjects = list(`
Riyazi analiz | Xətti cəbr | Fizika | Proqramlaşdırmanın əsasları | Verilənlər bazası | Azərbaycan tarixi | Azərbaycan dili və nitq mədəniyyəti | Xarici dil
Ehtimal nəzəriyyəsi və statistika | Mikroiqtisadiyyat | Fəlsəfə | Mülki müdafiə | Mühəndis qrafikası | Əməliyyat sistemləri | Kompüter şəbəkələri | Psixologiyanın əsasları
`)

export const hobbies = list(`
şahmat | nərd | futbol | voleybol | üzgüçülük | gəzinti | dağ yürüyüşü | velosiped sürmək | mütaliə | fotoqrafiya | rəsm | musiqi | tar ifaçılığı | rəqs | mətbəx | bağçılıq
balıq ovu | səyahət | kino | kompüter oyunları | proqramlaşdırma | yoqa | qaçış | güləş | tikiş | xalçaçılıq | kolleksiya toplamaq | könüllülük
`)

export const languages = list('rus | ingilis | türk | alman | fransız | ərəb | fars | ispan')
export const bloodTypes = [['O+', 32], ['A+', 32], ['B+', 16], ['AB+', 7], ['O-', 4], ['A-', 5], ['B-', 3], ['AB-', 1]]
export const zodiac = [[20, 'Oğlaq'], [19, 'Dolça'], [21, 'Balıqlar'], [20, 'Qoç'], [21, 'Buğa'], [21, 'Əkizlər'], [23, 'Xərçəng'], [23, 'Şir'], [23, 'Qız'], [23, 'Tərəzi'], [22, 'Əqrəb'], [22, 'Oxatan']]
