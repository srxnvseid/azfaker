// Azerbaijani names of tables and columns, only for reading them on the page. Files keep the English names.
const read = (text) => Object.fromEntries(text.trim().split(/[|\n]/).map((pair) => pair.split('=').map((part) => part.trim())))

export const tables = read(`
users=İstifadəçilər|listings=Elanlar|reviews=Rəylər|messages=Mesajlar|favourites=Seçilmişlər|reports=Hesabatlar|accounts=Test hesabları|signIns=Girişlər|loginTests=Giriş sınaqları
customers=Müştərilər|products=Məhsullar|orders=Sifarişlər|orderItems=Sifarişin məhsulları|cartItems=Səbət|payments=Ödənişlər|coupons=Kuponlar|sellers=Satıcılar|cars=Avtomobillər|offers=Təkliflər
dailyViews=Gündəlik baxışlar|inspections=Yoxlamalar|agents=Agentlər və operatorlar|clients=Müştərilər|properties=Əmlak|viewings=Baxışlar|warehouses=Anbarlar|suppliers=Tədarükçülər|items=Mallar|movements=Anbar hərəkəti
purchaseOrders=Alış sifarişləri|stockCounts=Sayım|patients=Pasiyentlər|doctors=Həkimlər|appointments=Qəbullar|prescriptions=Reseptlər|workingHours=İş saatları|bills=Hesablar|departments=Şöbələr
admissions=Xəstəxanaya qəbul|labResults=Analiz nəticələri|branches=Filiallar|medicines=Dərmanlar|stock=Qalıq|sales=Satışlar|deliveries=Mal qəbulu|shifts=Növbələr|owners=Sahiblər|pets=Ev heyvanları
visits=Gəlişlər|vaccinations=Peyvəndlər|reminders=Xatırlatmalar|trainers=Məşqçilər|members=Üzvlər|classes=Siniflər və məşqlər|bookings=Rezervlər|measurements=Ölçmələr|students=Tələbələr|courses=Kurslar
grades=Qiymətlər|timetable=Dərs cədvəli|attendance=Davamiyyət|assignments=Tapşırıqlar|teachers=Müəllimlər|pupils=Şagirdlər|marks=Qiymətlər|absences=Qayıblar|homework=Ev tapşırıqları|schoolEvents=Məktəb tədbirləri
learners=Öyrənənlər|enrolments=Kursa yazılanlar|lessons=Dərslər|certificates=Sertifikatlar|books=Kitablar|readers=Oxucular|loans=Kreditlər və verilən kitablar|reservations=Rezervlər|bookReviews=Kitab rəyləri
transactions=Əməliyyatlar|budgets=Büdcələr|savingsGoals=Yığım məqsədləri|loanApplications=Kredit müraciətləri|policies=Sığorta müqavilələri|claims=Sığorta hadisələri|claimDocuments=Hadisə sənədləri|companies=Şirkətlər
invoices=Hesab-fakturalar|invoiceItems=Fakturanın sətirləri|employees=İşçilər|leaves=Məzuniyyətlər|payslips=Maaş vərəqələri|trainings=Təlimlər|openPositions=Boş vəzifələr|vacancies=Vakansiyalar|candidates=Namizədlər
applications=Müraciətlər|interviews=Müsahibələr|savedVacancies=Saxlanan vakansiyalar|drivers=Sürücülər|passengers=Sərnişinlər|trips=Gedişlər|complaints=Şikayətlər|couriers=Kuryerlər|parcels=Bağlamalar
trackingEvents=Bağlamanın yolu|ratings=Qiymətləndirmələr|flights=Uçuşlar|tickets=Biletlər və müraciətlər|crew=Heyət|baggage=Baqaj|routes=Marşrutlar|routeStops=Dayanacaqlar|tripReviews=Gediş rəyləri
mechanics=Ustalar|jobs=Görülən işlər|jobReviews=İş rəyləri|dishes=Yeməklər|diningTables=Masalar|dishReviews=Yemək rəyləri|rooms=Otaqlar|guests=Qonaqlar|roomServices=Otaq xidmətləri|cleanings=Təmizlik
guides=Bələdçilər|tours=Turlar|travellers=Səyahətçilər|tourStops=Turun proqramı|questions=Suallar|services=Xidmətlər|masters=Ustalar|visitReviews=Gəliş rəyləri|weddings=Toylar|gifts=Hədiyyələr|expenses=Xərclər
weddingTasks=Toy hazırlığı|films=Filmlər|halls=Zallar|screenings=Seanslar|filmReviews=Film rəyləri|snackSales=Bufet satışı|exhibits=Eksponatlar|exhibitions=Sərgilər|feedback=Rəylər|leagues=Liqalar|teams=Komandalar
players=Oyunçular|matches=Oyunlar|goals=Qollar|standings=Turnir cədvəli|cautions=Vərəqələr|transfers=Transferlər|purchases=Alışlar|achievements=Nailiyyətlər|friendships=Dostluqlar|authors=Müəlliflər
articles=Məqalələr|comments=Şərhlər|likes=Bəyənmələr|subscribers=Abunəçilər|posts=Paylaşımlar|follows=İzləmələr|directMessages=Şəxsi mesajlar|stories=Hekayələr|replies=Cavablar|helpArticles=Kömək məqalələri
attachments=Əlavə fayllar|projects=Layihələr|tasks=Tapşırıqlar|timeLogs=İş vaxtı|milestones=Mərhələlər|taskComments=Tapşırıq şərhləri|visitors=Ziyarətçilər|sessions=Sessiyalar|pageViews=Səhifə baxışları
events=Hadisələr|campaigns=Kampaniyalar|homes=Evlər|devices=Cihazlar|readings=Göstəricilər|alerts=Xəbərdarlıqlar|automations=Avtomatik qaydalar|plans=Tariflər|usage=İstifadə|topUps=Balans artımı
supportCalls=Dəstəyə zənglər|households=Ev təsərrüfatları|outages=Kəsintilər|citizens=Vətəndaşlar|appeals=Müraciətlər|answers=Cavablar|statusChanges=Status dəyişiklikləri|votes=Səslər|surveys=Sorğular
respondents=Respondentlər|results=Nəticələr|invitations=Dəvətlər|donors=İanəçilər|donations=İanələr|volunteers=Könüllülər|stations=Stansiyalar|maintenance=Texniki xidmət|farms=Təsərrüfatlar|fields=Sahələr
harvests=Məhsul yığımı|animals=Heyvanlar|equipment=Texnika|lines=İstehsal xətləri|workers=İşçilər|batches=Partiyalar|defects=Qüsurlar|shipments=Göndərişlər|sites=Tikinti sahələri|plants=Stansiyalar
production=İstehsal|forecasts=Proqnozlar
`)

// A key that ends with "Id" takes the name of the word before it: "userId" is "İstifadəçi №".
const words = read(`
id=№|firstName=Ad|lastName=Soyad|patronymic=Ata adı|fullName=Ad və soyad|officialName=Rəsmi ad|initials=İnisiallar|cyrillicName=Kirillə ad|asciiName=Latınla ad|gender=Cins|birthDate=Doğum tarixi|age=Yaş
zodiac=Bürc|maritalStatus=Ailə vəziyyəti|children=Uşaq sayı|phone=Telefon|operator=Operator|email=E-poçt|username=İstifadəçi adı|occupation=Məşğuliyyət|job=İş|sector=Sahə|company=Şirkət|salary=Maaş
education=Təhsil|university=Universitet|languages=Dillər|hobbies=Hobbilər|bloodType=Qan qrupu|height=Boy|weight=Çəki|address=Ünvan|registeredAt=Qeydiyyat vaxtı|active=Aktiv|user=İstifadəçi|title=Başlıq
category=Kateqoriya|description=Təsvir|priceType=Qiymət növü|price=Qiymət|currency=Valyuta|per=Nəyə görə|experienceYears=Təcrübə (il)|provider=İcraçı|city=Şəhər|region=Region|comesToYou=Ünvana gəlir
photos=Şəkil sayı|views=Baxış|rating=Reytinq|status=Status|createdAt=Yaranma vaxtı|reviewCount=Rəy sayı|listing=Elan|author=Müəllif|text=Mətn|helpful=Faydalı|verified=Təsdiqlənib|reply=Cavab|sender=Göndərən
receiver=Alan|kind=Növ|read=Oxunub|sentAt=Göndərilmə vaxtı|addedAt=Əlavə vaxtı|reason=Səbəb|password=Parol|role=Rol|emailVerified=E-poçt təsdiqlənib|blocked=Bloklanıb|linkedTable=Bağlı cədvəl
linkedRecord=Bağlı sətir|account=Hesab|success=Uğurlu|device=Cihaz|browser=Brauzer|at=Vaxt|form=Forma|expected=Gözlənilən nəticə|why=Niyə (ingiliscə)|whyAz=Niyə|name=Ad|slug=Link adı|oldPrice=Köhnə qiymət
discount=Endirim|unit=Vahid|color=Rəng|size=Ölçü|stock=Qalıq|warrantyMonths=Zəmanət (ay)|customer=Müştəri|subtotal=Ara cəm|delivery=Çatdırılma|total=Cəmi|payment=Ödəniş|paid=Ödənilib|note=Qeyd
deliveredAt=Çatdırılma vaxtı|order=Sifariş|product=Məhsul|quantity=Say|amount=Məbləğ|method=Üsul|paidAt=Ödəniş vaxtı|code=Kod|discountPercent=Endirim (%)|minTotal=Minimum məbləğ|used=İşlənib
startsAt=Başlama|endsAt=Bitmə|seller=Satıcı|make=Marka|model=Model|year=İl|body=Kuzov və ya mətn|engine=Mühərrik|fuel=Yanacaq|gearbox=Sürətlər qutusu|mileage=Yürüş (km)|owners=Sahib sayı|condition=Vəziyyət
credit=Kredit|barter=Barter|features=Xüsusiyyətlər|car=Avtomobil|buyer=Alıcı|message=Mesaj|date=Tarix|calls=Zənglər|interior=Salon|result=Nəticə|inspectedAt=Yoxlama vaxtı|agent=Agent|deal=Əqd|type=Tip
rooms=Otaq sayı|area=Sahə (m²)|landArea=Torpaq (sot)|floor=Mərtəbə|floors=Mərtəbə sayı|pricePer=Qiymət nəyə görə|repair=Təmir|heating=İstilik|documents=Sənədlər|furnished=Əşyalı|property=Əmlak|client=Müştəri
areaM2=Sahə (m²)|cold=Soyuducu|manager=Rəhbər|warehouse=Anbar|supplier=Tədarükçü|cost=Xərc|minStock=Minimum qalıq|shelf=Rəf|low=Azalıb|item=Mal|stockAfter=Sonrakı qalıq|movedAt=Hərəkət vaxtı
orderedAt=Sifariş vaxtı|counted=Sayılıb|difference=Fərq|countedBy=Sayan|countedAt=Sayım vaxtı|speciality=İxtisas|room=Otaq|patient=Pasiyent|doctor=Həkim|complaint=Şikayət|durationMinutes=Müddət (dəq)
firstVisit=İlk gəliş|appointment=Qəbul|medicine=Dərman|timesPerDay=Gündə neçə dəfə|days=Gün sayı|weekday=Həftənin günü|opens=Açılır|closes=Bağlanır|beds=Çarpayı|phoneExtension=Daxili nömrə|head=Rəhbər
department=Şöbə|allergy=Allergiya|diagnosis=Diaqnoz|urgent=Təcili|admittedAt=Qəbul vaxtı|dischargedAt=Çıxış vaxtı|admission=Xəstəxanaya qəbul|test=Analiz|value=Dəyər|normalLow=Norma (aşağı)
normalHigh=Norma (yuxarı)|flag=Qiymətləndirmə|takenAt=Götürülmə vaxtı|perDay=Günlük|treatment=Müalicə|open24h=24 saat açıq|group=Qrup|prescription=Reseptlə|maker=İstehsalçı|expiresAt=Son istifadə
branch=Filial|prescriptionShown=Resept göstərilib|soldAt=Satış vaxtı|arrivedAt=Gəlmə vaxtı|pharmacist=Əczaçı|owner=Sahib|breed=Cins|weightKg=Çəki (kq)|vaccinated=Peyvəndli|pet=Ev heyvanı|vet=Baytar
visitedAt=Gəliş vaxtı|vaccine=Peyvənd|givenAt=Vurulma tarixi|nextAt=Növbəti tarix|channel=Kanal|sendAt=Göndəriləcək|plan=Tarif|goal=Məqsəd|trainer=Məşqçi|capacity=Yer sayı|class=Sinif|member=Üzv
attended=İştirak edib|bookedAt=Rezerv vaxtı|waistCm=Bel (sm)|measuredAt=Ölçmə vaxtı|faculty=Fakültə|programme=İxtisas|credits=Kredit|teacher=Müəllim|student=Tələbə|course=Kurs|score=Bal|letter=Hərf
passed=Keçib|absences=Qayıb|present=İştirak|maxScore=Maksimum bal|dueAt=Son tarix|subject=Mövzu və ya fənn|grade=Sinif|shift=Növbə|parentPhone=Valideynin telefonu|bus=Avtobus|hobby=Hobbi|pupil=Şagird|mark=Qiymət
lessons=Dərs sayı|lesson=Dərs|task=Tapşırıq|place=Yer|hours=Saat|level=Səviyyə|language=Dil|learner=Öyrənən|lessonsDone=Bitirilən dərs|progress=İrəliləyiş (%)|certificate=Sertifikat|enrolledAt=Yazılma vaxtı
lastSeenAt=Son giriş|position=Sıra və ya mövqe|minutes=Dəqiqə|free=Pulsuz|enrolment=Kursa yazılma|issuedAt=Verilmə tarixi|genre=Janr|pages=Səhifə|copies=Nüsxə|book=Kitab|reader=Oxucu|returnedAt=Qaytarılıb
lateDays=Gecikmə (gün)|fine=Cərimə|direction=İstiqamət|counterparty=Qarşı tərəf|monthlyLimit=Aylıq limit|target=Hədəf|saved=Yığılıb|deadline=Son tarix|monthlyIncome=Aylıq gəlir|purpose=Məqsəd
annualRate=İllik faiz|termMonths=Müddət (ay)|monthlyPayment=Aylıq ödəniş|startedAt=Başlama|balance=Qalıq|loan=Kredit|number=Nömrə|interest=Faiz|principal=Əsas borc|balanceAfter=Sonrakı qalıq
cover=Təminat|policy=Müqavilə|cause=Səbəb|asked=Tələb olunan|happenedAt=Baş vermə vaxtı|claim=Sığorta hadisəsi|accepted=Qəbul olunub|uploadedAt=Yüklənmə vaxtı|net=Xalis|vat=ƏDV|invoice=Hesab-faktura
answered=Cavablanıb|budget=Büdcə|contract=Müqavilə|hiredAt=İşə qəbul|remote=Uzaqdan|vacationDaysLeft=Qalan məzuniyyət|employee=İşçi|month=Ay|base=Əsas maaş|bonus=Mükafat|gross=Hesablanıb
deductions=Tutulmalar|cameAt=Gəlib|leftAt=Gedib|late=Gecikib|completed=Bitirib|salaryFrom=Maaş (ən az)|applicants=Müraciət sayı|openedAt=Açılma vaxtı|brand=Brend|legalForm=Hüquqi forma|slogan=Şüar
founded=Yaranma ili|employees=İşçi sayı|director=Direktor|website=Sayt|workDays=İş günləri|salaryMin=Maaş (ən az)|salaryMax=Maaş (ən çox)|schedule=İş qrafiki|requirements=Tələblər|benefits=Üstünlüklər
postedAt=Yerləşdirilib|vacancy=Vakansiya|candidate=Namizəd|coverLetter=Müraciət məktubu|appliedAt=Müraciət vaxtı|application=Müraciət|interviewer=Müsahibəni aparan|carYear=Avtomobilin ili|carColor=Avtomobilin rəngi
online=Onlayn|driver=Sürücü|passenger=Sərnişin|from=Haradan|to=Haraya|distanceKm=Məsafə (km)|departsAt=Yola düşmə|arrivesAt=Çatma|trip=Gediş|tip=Çaypulu|vehicle=Nəqliyyat|courier=Kuryer
receiverPhone=Alanın telefonu|content=İçindəki|fragile=Kövrək|parcel=Bağlama|paidBy=Ödəyən|airline=Hava yolu|delayMinutes=Gecikmə (dəq)|gate=Çıxış|seats=Yer sayı|basePrice=Əsas qiymət|sold=Satılıb
citizenship=Vətəndaşlıq|miles=Mil|flight=Uçuş|seat=Yer|bagKg=Baqaj (kq)|checkedIn=Qeydiyyatdan keçib|boughtAt=Alış vaxtı|ticket=Bilet və ya müraciət|stops=Dayanacaqlar|route=Marşrut|refunded=Pulu qaytarılıb
waitMinutes=Gözləmə (dəq)|mechanic=Usta|work=İş|parts=Hissələr|labour=Əmək haqqı|warrantyDays=Zəmanət (gün)|finishedAt=Bitmə vaxtı|problem=Problem|ingredients=Tərkibi|cookingMinutes=Bişmə (dəq)
portionGrams=Porsiya (q)|calories=Kalori|spicy=Acı|vegetarian=Vegetarian|available=Mövcuddur|dish=Yemək|guests=Qonaq sayı|table=Masa|zone=Zona|smoking=Siqaret çəkilir|sleeps=Neçə nəfərlik|balcony=Balkon
breakfast=Səhər yeməyi|country=Ölkə|guest=Qonaq|checkIn=Giriş tarixi|checkOut=Çıxış tarixi|nights=Gecə|people=Nəfər|source=Mənbə|booking=Rezerv|cleaner=Təmizlikçi|checkedAt=Yoxlanma vaxtı|guide=Bələdçi
includes=Daxildir|difficulty=Çətinlik|seatsLeft=Qalan yer|tour=Tur|traveller=Səyahətçi|day=Gün|master=Usta|service=Xidmət|visit=Gəliş|bride=Gəlin|groom=Bəy|hall=Zal|pricePerGuest=Qonaq başına qiymət
music=Musiqi|menu=Menyu|wedding=Toy|side=Tərəf|relation=Yaxınlıq|came=Gəlib|done=Bitib|ageLimit=Yaş həddi|format=Format|film=Film|screening=Seans|row=Sıra|material=Material|century=Əsr|foundIn=Tapıldığı yer
heightCm=Hündürlük (sm)|onDisplay=Sərgidədir|curator=Kurator|season=Mövsüm|league=Liqa|coach=Məşqçi|stadium=Stadion|colors=Rənglər|team=Komanda|homeTeam=Ev sahibi|awayTeam=Qonaq komanda
homeGoals=Ev sahibinin qolları|awayGoals=Qonağın qolları|spectators=Tamaşaçı|playedAt=Oyun vaxtı|match=Oyun|player=Oyunçu|minute=Dəqiqə|penalty=Penalti|played=Oyun sayı|won=Qələbə|drawn=Heç-heçə
lost=Məğlubiyyət|scored=Vurulan qol|conceded=Buraxılan qol|points=Xal|fromTeam=Əvvəlki komanda|toTeam=Yeni komanda|fee=Transfer haqqı|coins=Sikkə|hero=Qəhrəman|banned=Qadağan olunub|mode=Rejim|map=Xəritə
firstPlayer=Birinci oyunçu|secondPlayer=İkinci oyunçu|winnerPlayer=Qalib|durationSeconds=Müddət (san)|earnedAt=Qazanma vaxtı|friendPlayer=Dost|tags=Etiketlər|summary=Qısa məzmun|readingMinutes=Oxuma (dəq)
publishedAt=Dərc vaxtı|article=Məqalə|likes=Bəyənmə|confirmed=Təsdiqlənib|bio=Haqqında|private=Gizli|joinedAt=Qoşulma vaxtı|followers=İzləyici|photo=Şəkil|likeCount=Bəyənmə sayı|commentCount=Şərh sayı
post=Paylaşım|followerUser=İzləyən|followedUser=İzlənən|senderUser=Göndərən|receiverUser=Alan|priority=Vaciblik|firstReplyMinutes=İlk cavab (dəq)|solvedAt=Həll vaxtı|answer=Cavab|sizeKb=Ölçü (KB)
leadMember=Layihə rəhbəri|project=Layihə|estimateHours=Təxmini saat|labels=Etiketlər|doneAt=Bitmə vaxtı|spentHours=Sərf olunan saat|loggedAt=Qeyd vaxtı|firstSeenAt=İlk gəliş|visitor=Ziyarətçi|seconds=Saniyə
pageCount=Səhifə sayı|bounced=Dərhal çıxıb|converted=Hədəfə çatıb|session=Sessiya|page=Səhifə|secondsOnPage=Səhifədə (san)|viewedAt=Baxış vaxtı|clicks=Klik|costPerClick=Klikin qiyməti|residents=Sakin sayı
home=Ev|metric=Göstərici|battery=Batareya (%)|installedAt=Quraşdırılıb|resolved=Həll olunub|resolvedAt=Həll vaxtı|enabled=Aktivdir|runs=İşləmə sayı|gigabytes=Giqabayt|prepaid=Öncədən ödənişli
subscriber=Abunəçi|sms=SMS|extraGigabytes=Əlavə giqabayt|solved=Həll olunub|household=Ev təsərrüfatı|previousReading=Əvvəlki göstərici|currentReading=Cari göstərici|unitPrice=Vahidin qiyməti|bill=Hesab
planned=Planlı|citizen=Vətəndaş|latitude=Enlik|longitude=Uzunluq|supporters=Dəstəkləyən|closedAt=Bağlanma vaxtı|appeal=Müraciət|office=Qurum|changedAt=Dəyişmə vaxtı|anonymous=Anonim|survey=Sorğu
scale=Şkala|question=Sual|respondent=Respondent|answerCount=Cavab sayı|averageScore=Orta bal|opened=Açılıb|monthly=Aylıq|volunteers=Könüllü sayı|raised=Toplanıb|donationCount=İanə sayı|reached=Hədəfə çatıb
campaign=Kampaniya|donor=İanəçi|spentAt=Xərclənmə tarixi|district=Rayon|station=Stansiya|pm25=PM2.5|pm10=PM10|no2=NO₂|o3=O₃|measurement=Ölçmə|technician=Texnik|farmer=Fermer|workers=İşçi sayı|farm=Təsərrüfat
crop=Bitki|hectares=Hektar|irrigation=Suvarma|soil=Torpaq|field=Sahə|tonnes=Ton|pricePerTonne=Tonun qiyməti|income=Gəlir|count=Say|vaccinatedAt=Peyvənd tarixi|working=İşləyir|harvest=Məhsul yığımı
perHour=Saatda|builtIn=Quraşdırılma ili|line=İstehsal xətti|made=İstehsal olunub|defective=Qüsurlu|good=Yararlı|defectRate=Qüsur (%)|approved=Təsdiqlənib|batch=Partiya|shippedAt=Göndərilmə vaxtı
contractor=Podratçı|stage=Mərhələ|site=Tikinti sahəsi|trade=Peşə|dailyPay=Gündəlik haqq|safetyTraining=Təhlükəsizlik təlimi|workersPresent=İşdə olan|weather=Hava|incident=Hadisə|topic=Mövzu
inspector=Yoxlayan|rented=İcarə|dailyCost=Günlük xərc|capacityMw=Güc (MVt)|startedIn=İşə düşmə ili|last60DaysMwh=Son 60 gün (MVt·saat)|plant=Stansiya|megawattHours=MVt·saat|loadPercent=Yüklənmə (%)
`)

export const columnLabel = (key) => words[key] ?? (key.endsWith('Id') && words[key.slice(0, -2)] ? `${words[key.slice(0, -2)]} №` : undefined)
