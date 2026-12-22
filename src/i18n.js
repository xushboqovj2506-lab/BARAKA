import { EXTRA_ROWS } from './i18n.extra.js';

// Only finished languages are offered. The kk, tg, tk, ky and ps texts below are kept:
// complete EXTRA_ROWS for one of them, have a speaker check it, then add it here.
const LANGUAGES = [
  { code: 'uz', label: 'O‘zbekcha' },
  { code: 'ru', label: 'Русский' },
  { code: 'en', label: 'English' }
];

const ROWS = [
  ...EXTRA_ROWS,
  [
    "Katalog",
    "Каталог",
    "Catalog",
    "Каталог",
    "Феҳрист",
    "Katalog",
    "Каталог",
    "کتلاگ"
  ],
  [
    "Xarita",
    "Карта",
    "Map",
    "Карта",
    "Харита",
    "Karta",
    "Карта",
    "نقشه"
  ],
  [
    "Aksiyalar",
    "Акции",
    "Offers",
    "Акциялар",
    "Пешниҳодҳо",
    "Kampaniýalar",
    "Акциялар",
    "وړاندیزونه"
  ],
  [
    "Loyiha haqida",
    "О проекте",
    "About",
    "Жоба туралы",
    "Дар бораи лоиҳа",
    "Taslama barada",
    "Долбоор жөнүндө",
    "د پروژې په اړه"
  ],
  [
    "Kabinet",
    "Кабинет",
    "Dashboard",
    "Кабинет",
    "Панел",
    "Şahsy otag",
    "Кабинет",
    "ډشبورډ"
  ],
  [
    "Chiqish",
    "Выйти",
    "Sign out",
    "Шығу",
    "Баромадан",
    "Çykyş",
    "Чыгуу",
    "وتل"
  ],
  [
    "Kirish",
    "Войти",
    "Sign in",
    "Кіру",
    "Ворид шудан",
    "Girmek",
    "Кирүү",
    "ننوتل"
  ],
  [
    "Ro‘yxatdan o‘tish",
    "Регистрация",
    "Sign up",
    "Тіркелу",
    "Сабти ном",
    "Hasaba alyş",
    "Катталуу",
    "راجستر"
  ],
  [
    "Biznes kabineti",
    "Бизнес-кабинет",
    "Business dashboard",
    "Бизнес кабинеті",
    "Панели тиҷорат",
    "Biznes otagy",
    "Бизнес кабинети",
    "د سوداګرۍ ډشبورډ"
  ],
  [
    "Buyurtmalarim",
    "Мои заказы",
    "My bookings",
    "Менің тапсырыстарым",
    "Фармоишҳои ман",
    "Sargytlarym",
    "Буйрутмаларым",
    "زما سپارښتنې"
  ],
  [
    "TERMIZ AVTO XIZMATLARI",
    "АВТОУСЛУГИ ТЕРМЕЗА",
    "TERMIZ AUTO SERVICES",
    "ТЕРМЕЗ АВТОҚЫЗМЕТТЕРІ",
    "ХИЗМАТРАСОНИҲОИ АВТОМОБИЛИИ ТЕРМЕЗ",
    "TERMIZ AWTO HYZMATLARY",
    "ТЕРМЕЗ АВТОКЫЗМАТТАРЫ",
    "د ترمذ موټرو خدمتونه"
  ],
  [
    "Avto olam",
    "Автомир",
    "Auto world",
    "Авто әлемі",
    "Олами мошин",
    "Awto dünýäsi",
    "Авто дүйнөсү",
    "د موټرو نړۍ"
  ],
  [
    "yangi o‘lchamda.",
    "в новом измерении.",
    "in a new dimension.",
    "жаңа өлшемде.",
    "дар андозаи нав.",
    "täze ölçegde.",
    "жаңы өлчөмдө.",
    "په نوې کچه."
  ],
  [
    "Yoqilg‘i, servis, avtoyuvish va ehtiyot qismlar. Termizdagi avtomobil xizmatlarini bitta zamonaviy makonda toping.",
    "Топливо, автосервис, автомойки и запчасти. Находите автосервисы Термеза в одном современном пространстве.",
    "Fuel, repair shops, car washes and spare parts. Find Termiz auto services in one modern place.",
    "Жанармай, автосервис, көлік жуу және қосалқы бөлшектер. Термездегі автоқызметтерді бір заманауи жерден табыңыз.",
    "Сӯзишворӣ, таъмиргоҳ, мошиншӯйӣ ва қисмҳои эҳтиётӣ. Хизматрасониҳои автомобилии Термезро дар як макони муосир пайдо кунед.",
    "Ýangyç, awtoservis, awtoýuwalga we ätiýaçlyk şaýlary. Termizdäki awtohyzmatlary bir döwrebap ýerde tapyň.",
    "Күйүүчү май, унаа оңдоо, унаа жуу жана тетиктер. Термездеги авто кызматтарды бир заманбап жерден табыңыз.",
    "تېل، د موټرو ترمیم، موټر مینځل او پرزې. د ترمذ موټري خدمتونه په یوه عصري ځای کې ومومئ."
  ],
  [
    "Katalogga sho‘ng‘ish",
    "Перейти в каталог",
    "Explore catalog",
    "Каталогқа өту",
    "Ба каталог гузаштан",
    "Kataloga geçmek",
    "Каталогго өтүү",
    "کتلاګ وګورئ"
  ],
  [
    "Yo‘lda yordam kerakmi?",
    "Нужна помощь в дороге?",
    "Need roadside help?",
    "Жолда көмек керек пе?",
    "Дар роҳ ёрӣ лозим аст?",
    "Ýolda kömek gerekmi?",
    "Жолдо жардам керекпи?",
    "په لاره کې مرستې ته اړتیا لرئ؟"
  ],
  [
    "Avto yo‘nalish",
    "Автонаправления",
    "Auto categories",
    "Авто бағыттары",
    "Самтҳои автомобилӣ",
    "Awto ugurlar",
    "Авто багыттар",
    "د موټرو برخې"
  ],
  [
    "Termiz shahri",
    "Город Термез",
    "Termiz city",
    "Термез қаласы",
    "Шаҳри Термез",
    "Termiz şäheri",
    "Термез шаары",
    "د ترمذ ښار"
  ],
  [
    "Yagona platforma",
    "Единая платформа",
    "One platform",
    "Бірыңғай платформа",
    "Платформаи ягона",
    "Ýeke platforma",
    "Бирдиктүү платформа",
    "یوه پلاتفورم"
  ],
  [
    "Qulay qidiruv",
    "Удобный поиск",
    "Easy search",
    "Ыңғайлы іздеу",
    "Ҷустуҷӯи қулай",
    "Amatly gözleg",
    "Ыңгайлуу издөө",
    "اسانه لټون"
  ],
  [
    "XIZMATLAR",
    "УСЛУГИ",
    "SERVICES",
    "ҚЫЗМЕТТЕР",
    "ХИЗМАТРАСОНИҲО",
    "HYZMATLAR",
    "КЫЗМАТТАР",
    "خدمتونه"
  ],
  [
    "Avtoservis",
    "Автосервис",
    "Auto repair",
    "Автосервис",
    "Автосервис",
    "Awtoservis",
    "Автосервис",
    "د موټرو ترمیم"
  ],
  [
    "Yaqin nuqtalar",
    "Ближайшие точки",
    "Nearby locations",
    "Жақын нүктелер",
    "Нуқтаҳои наздик",
    "Ýakyn nokatlar",
    "Жакын жерлер",
    "نږدې ځایونه"
  ],
  [
    "MANZIL",
    "АДРЕС",
    "LOCATION",
    "МЕКЕНЖАЙ",
    "СУРOҒА",
    "SALGY",
    "ДАРЕК",
    "پته"
  ],
  [
    "Yoqilg‘i",
    "Топливо",
    "Fuel",
    "Жанармай",
    "Сӯзишворӣ",
    "Ýangyç",
    "Күйүүчү май",
    "تېل"
  ],
  [
    "Servis",
    "Сервис",
    "Service",
    "Сервис",
    "Хизматрасонӣ",
    "Hyzmat",
    "Кызмат",
    "خدمت"
  ],
  [
    "Avtoyuvish",
    "Автомойка",
    "Car wash",
    "Көлік жуу",
    "Мошиншӯйӣ",
    "Awtoulag ýuwuş",
    "Унаа жуучу жай",
    "موټر مینځل"
  ],
  [
    "Ehtiyot qismlar",
    "Запчасти",
    "Spare parts",
    "Қосалқы бөлшектер",
    "Қисмҳои эҳтиётӣ",
    "Ätiýaçlyk şaýlary",
    "Запастык тетиктер",
    "پرزې"
  ],
  [
    "Yo‘l yordami",
    "Помощь на дороге",
    "Roadside assistance",
    "Жол көмегі",
    "Ёрии роҳ",
    "Ýol kömegi",
    "Жол жардамы",
    "د سړک غاړې مرسته"
  ],
  [
    "BARAKA KATALOGI",
    "КАТАЛОГ BARAKA",
    "BARAKA CATALOG",
    "BARAKA КАТАЛОГЫ",
    "ФЕҲРИСТИ BARAKA",
    "BARAKA KATALOGY",
    "BARAKA КАТАЛОГУ",
    "د باراکا کتلاګ"
  ],
  [
    "Kerakli joy yoki mahsulotni toping",
    "Найдите нужное место или товар",
    "Find a place or product",
    "Қажетті орын не тауарды табыңыз",
    "Ҷой ё маҳсулоти лозимаро пайдо кунед",
    "Gerekli ýeri ýa-da harydy tapyň",
    "Керектүү жерди же товарды табыңыз",
    "اړین ځای یا توکی ومومئ"
  ],
  [
    "Xizmat / mahsulot qo‘shish",
    "Добавить услугу / товар",
    "Add service / product",
    "Қызмет / тауар қосу",
    "Илова кардани хизмат / маҳсулот",
    "Hyzmat / haryt goşmak",
    "Кызмат / товар кошуу",
    "خدمت / محصول زیاتول"
  ],
  [
    "Biznesingizni qo‘shing",
    "Добавьте свой бизнес",
    "Add your business",
    "Бизнесіңізді қосыңыз",
    "Тиҷорати худро илова кунед",
    "Biznesiňizi goşuň",
    "Бизнесиңизди кошуңуз",
    "خپل کاروبار ورزیات کړئ"
  ],
  [
    "Nomi bo‘yicha",
    "По названию",
    "By name",
    "Атауы бойынша",
    "Аз рӯи ном",
    "Ady boýunça",
    "Аты боюнча",
    "د نوم له مخې"
  ],
  [
    "Narxi: arzondan",
    "По возрастанию цены",
    "Price: low to high",
    "Бағасы: арзандан",
    "Нарх: аз арзон ба гарон",
    "Bahasy: arzandan",
    "Баасы: арзандан",
    "بیه: له ارزانه څخه"
  ],
  [
    "Reyting bo‘yicha",
    "По рейтингу",
    "By rating",
    "Рейтинг бойынша",
    "Аз рӯи рейтинг",
    "Reýting boýunça",
    "Рейтинг боюнча",
    "د نمرې له مخې"
  ],
  [
    "Eng yaqini",
    "Ближайшие",
    "Nearest",
    "Ең жақын",
    "Наздиктарин",
    "Iň ýakyny",
    "Эң жакыны",
    "تر ټولو نږدې"
  ],
  [
    "Sevimlilar",
    "Избранное",
    "Favorites",
    "Таңдаулылар",
    "Маҳбубҳо",
    "Halanlarym",
    "Тандалмалар",
    "خوښې"
  ],
  [
    "Yaqinimdagilar",
    "Рядом со мной",
    "Near me",
    "Жанымдағылар",
    "Наздики ман",
    "Ýanymda",
    "Жанымдагылар",
    "ما ته نږدې"
  ],
  [
    "Tasdiqlangan",
    "Подтверждено",
    "Verified",
    "Расталған",
    "Тасдиқшуда",
    "Tassyklanan",
    "Ырасталган",
    "تایید شوی"
  ],
  [
    "Tekshiruvda",
    "На проверке",
    "Under review",
    "Тексерілуде",
    "Дар ҳоли санҷиш",
    "Barlagda",
    "Текшерүүдө",
    "تر څېړنې لاندې"
  ],
  [
    "Mos natija topilmadi. Filtrni o‘zgartiring yoki boshqa so‘z bilan qidiring.",
    "Подходящих результатов нет. Измените фильтр или попробуйте другое слово.",
    "No matching results. Change the filters or try another search term.",
    "Сәйкес нәтиже табылмады. Сүзгіні өзгертіңіз немесе басқа сөзбен іздеңіз.",
    "Натиҷаи мувофиқ ёфт нашуд. Филтрро тағйир диҳед ё калимаи дигарро ҷустуҷӯ кунед.",
    "Laýyk netije tapylmady. Süzgüji üýtgediň ýa-da başga söz bilen gözläň.",
    "Дал келген жыйынтык табылган жок. Чыпканы өзгөртүңүз же башка сөз издеңиз.",
    "مناسبې پایلې ونه موندل شوې. فلټر بدل کړئ یا بله کلمه ولټوئ."
  ],
  [
    "Termiz xaritasi",
    "Карта Термеза",
    "Termiz map",
    "Термез картасы",
    "Харитаи Термез",
    "Termiz kartasy",
    "Термез картасы",
    "د ترمذ نقشه"
  ],
  [
    "Nuqtalar demo yoki biznes kiritgan ma’lumotlardan iborat",
    "Точки основаны на демо-данных или данных бизнеса",
    "Locations use demo or business-submitted data",
    "Нүктелер демо немесе бизнес енгізген деректерден тұрады",
    "Нуқтаҳо аз маълумоти демо ё тиҷорат иборатанд",
    "Nokatlar demo ýa-da biznesiň girizen maglumatlaryndan ybarat",
    "Чекиттер демо же бизнес киргизген маалыматтардан турат",
    "ځایونه د ډیمو یا د کاروبار له خوا ورکړل شویو معلوماتو څخه دي"
  ],
  [
    "Sizning joylashuvingiz",
    "Ваше местоположение",
    "Your location",
    "Сіздің орналасқан жеріңіз",
    "Ҷойгиршавии шумо",
    "Ýerleşýän ýeriňiz",
    "Сиздин жайгашкан жериңиз",
    "ستاسو ځای"
  ],
  [
    "Yopish",
    "Закрыть",
    "Close",
    "Жабу",
    "Пӯшидан",
    "Ýapmak",
    "Жабуу",
    "تړل"
  ],
  [
    "Narxlarni solishtirish",
    "Сравнение цен",
    "Compare prices",
    "Бағаларды салыстыру",
    "Муқоисаи нархҳо",
    "Bahalary deňeşdirmek",
    "Бааларды салыштыруу",
    "بیې پرتله کړئ"
  ],
  [
    "Yoqilg‘i va mahsulot narxlarini taqqoslang.",
    "Сравнивайте цены на топливо и товары.",
    "Compare fuel and product prices.",
    "Жанармай мен тауар бағаларын салыстырыңыз.",
    "Нархҳои сӯзишворӣ ва маҳсулотро муқоиса кунед.",
    "Ýangyjyň we harytlaryň bahalaryny deňeşdiriň.",
    "Күйүүчү май жана товар бааларын салыштырыңыз.",
    "د تېلو او محصولاتو بیې پرتله کړئ."
  ],
  [
    "Oldindan band qilish",
    "Предварительная запись",
    "Book in advance",
    "Алдын ала жазылу",
    "Пешакӣ банд кардан",
    "Öňünden ýazylmak",
    "Алдын ала жазылуу",
    "مخکې له مخکې بک کول"
  ],
  [
    "Servisga tashrif bo‘yicha so‘rov yuboring.",
    "Отправьте запрос на посещение сервиса.",
    "Send a service appointment request.",
    "Сервиске бару туралы өтінім жіберіңіз.",
    "Дархост барои ташриф ба сервис фиристед.",
    "Servise barmak üçin ýüz tutuň.",
    "Сервиске баруу өтүнүчүн жөнөтүңүз.",
    "د ترمیم مرکز ته د تګ غوښتنه واستوئ."
  ],
  [
    "Tekshiruv tizimi",
    "Система модерации",
    "Moderation system",
    "Тексеру жүйесі",
    "Низоми санҷиш",
    "Barlag ulgamy",
    "Текшерүү тутуму",
    "د ارزونې سیسټم"
  ],
  [
    "Biznes va mijoz fikrlarini moderatsiya qilish.",
    "Модерация бизнеса и отзывов клиентов.",
    "Moderate businesses and customer reviews.",
    "Бизнес пен клиент пікірлерін тексеру.",
    "Санҷиши тиҷорат ва андешаҳои муштариён.",
    "Biznesleri we müşderi synlaryny barlamak.",
    "Бизнес жана кардар пикирлерин көзөмөлдөө.",
    "د کاروبارونو او د پېرودونکو نظرونو ارزونه."
  ],
  [
    "Jonli holat",
    "Текущий статус",
    "Live status",
    "Нақты уақыттағы күй",
    "Ҳолати ҷорӣ",
    "Häzirki ýagdaý",
    "Учурдагы абал",
    "اوسنی حالت"
  ],
  [
    "Yoqilg‘i va mahsulot mavjudligini yangilash.",
    "Обновляйте наличие топлива и товаров.",
    "Update fuel and product availability.",
    "Жанармай мен тауардың бар-жоғын жаңартыңыз.",
    "Мавҷудияти сӯзишворӣ ва маҳсулотро нав кунед.",
    "Ýangyjyň we harytlaryň bardygyny täzeläň.",
    "Күйүүчү майдын жана товарлардын бар экенин жаңыртыңыз.",
    "د تېلو او توکو شتون تازه کړئ."
  ],
  [
    "Aksiyalar va sodiqlik imkoniyatlari",
    "Акции и бонусная программа",
    "Offers and loyalty benefits",
    "Акциялар және адалдық мүмкіндіктері",
    "Пешниҳодҳо ва имтиёзҳои вафодорӣ",
    "Kampaniýalar we wepalylyk mümkinçilikleri",
    "Акциялар жана лоялдуулук мүмкүнчүлүктөрү",
    "وړاندیزونه او د وفادارۍ امتیازات"
  ],
  [
    "Bizneslar promo-kod va chegirmalarni joylaydi. Xaridorlar band qilish so‘rovlari orqali demo bonus ballar to‘playdi.",
    "Бизнес размещает промокоды и скидки. Покупатели получают демо-баллы за запросы на запись.",
    "Businesses post promo codes and discounts. Customers earn demo points through booking requests.",
    "Бизнес промокодтар мен жеңілдіктерді жариялайды. Сатып алушылар жазылу сұраулары арқылы демо ұпай жинайды.",
    "Тиҷорат рамзҳои тахфиф ва имтиёзҳоро ҷой медиҳад. Харидорон тавассути дархости бандкунӣ холҳои демо мегиранд.",
    "Biznesler promo-kodlary we arzanladyşlary ýerleşdirýär. Alyjylar ýazylmak arkaly demo ballary toplaýar.",
    "Бизнес промокоддорду жана арзандатууларды жайгаштырат. Кардарлар жазылуу аркылуу демо упай топтойт.",
    "کاروبارونه پرومو کوډونه او تخفیفونه خپروي. پېرودونکي د بک کولو له لارې ډیمو نمرې ترلاسه کوي."
  ],
  [
    "Demo hisobingizdagi bonuslar",
    "Бонусы вашего демо-счёта",
    "Bonuses in your demo account",
    "Демо шотыңыздағы бонустар",
    "Имтиёзҳои ҳисоби демо",
    "Demo hasabyňyzdaky bonuslar",
    "Демо эсебиңиздеги бонустар",
    "ستاسو د ډیمو حساب بونسونه"
  ],
  [
    "Promo-kodni tekshiring",
    "Проверить промокод",
    "Check promo code",
    "Промокодты тексеру",
    "Санҷидани рамзи тахфиф",
    "Promo-kody barlaň",
    "Промокодду текшерүү",
    "پرومو کوډ وګورئ"
  ],
  [
    "Tekshirish",
    "Проверить",
    "Check",
    "Тексеру",
    "Санҷидан",
    "Barlamak",
    "Текшерүү",
    "کتل"
  ],
  [
    "Promo-kodlar bizneslar tomonidan kiritiladi. Chegirma shartini do‘kon bilan tasdiqlang.",
    "Промокоды добавляют сами компании. Уточняйте условия скидки в магазине.",
    "Promo codes are added by businesses. Confirm discount terms with the store.",
    "Промокодтарды бизнес енгізеді. Жеңілдік шарттарын дүкеннен нақтылаңыз.",
    "Рамзҳои тахфифро худи тиҷорат ворид мекунад. Шартҳои тахфифро аз мағоза тасдиқ кунед.",
    "Promo-kodlary biznesler girizýär. Arzanladyş şertlerini dükandan anyklaň.",
    "Промокоддорду бизнес киргизет. Арзандатуу шарттарын дүкөндөн тактаңыз.",
    "پرومو کوډونه کاروبارونه زیاتوي. د تخفیف شرطونه له پلورنځي سره تایید کړئ."
  ],
  [
    "YO‘LDA QOLIB KETDINGIZMI?",
    "ЗАСТРЯЛИ В ДОРОГЕ?",
    "STRANDED ON THE ROAD?",
    "ЖОЛДА ҚАЛДЫҢЫЗ БА?",
    "ДАР РОҲ МОНДЕД?",
    "ÝOLDA GALDYŇYZMY?",
    "ЖОЛДО КАЛДЫҢЫЗБЫ?",
    "په لاره کې بند پاتې یاست؟"
  ],
  [
    "Yo‘l-transport yordamini toping",
    "Найдите помощь на дороге",
    "Find roadside assistance",
    "Жол көмегін табыңыз",
    "Ёрии роҳро пайдо кунед",
    "Ýol kömegini tapyň",
    "Жол жардамын табыңыз",
    "د سړک غاړې مرسته ومومئ"
  ],
  [
    "Evakuator, shina ta’miri, akkumulyator va mobil usta xizmatlariga so‘rov tayyorlash.",
    "Запросите эвакуатор, ремонт шин, помощь с аккумулятором или выезд мастера.",
    "Request a tow truck, tire repair, battery help or a mobile mechanic.",
    "Эвакуатор, шина жөндеу, аккумулятор көмегі немесе мобильді шебер шақыру.",
    "Дархости эвакуатор, таъмири шина, ёрии аккумулятор ё устои сайёр фиристед.",
    "Ewakuator, teker bejergisi, akkumulýator kömegi ýa-da ykjam ussa çagyryň.",
    "Эвакуатор, дөңгөлөк оңдоо, аккумулятор же көчмө уста чакыруу.",
    "د ټوینګ، ټایر ترمیم، بیټرۍ یا ګرځنده مستري مرسته وغواړئ."
  ],
  [
    "Yordam so‘rash",
    "Запросить помощь",
    "Request help",
    "Көмек сұрау",
    "Дархости ёрӣ",
    "Kömek soramak",
    "Жардам суроо",
    "د مرستې غوښتنه"
  ],
  [
    "Xizmat iste’molchisi",
    "Клиент услуги",
    "Service customer",
    "Қызмет тұтынушысы",
    "Истеъмолкунандаи хизмат",
    "Hyzmat alyjy",
    "Кызмат керектөөчү",
    "د خدمت پېرودونکی"
  ],
  [
    "Qidiradi, narxlarni solishtiradi, sevimlilarga qo‘shadi, band qiladi va baholaydi.",
    "Ищет, сравнивает цены, добавляет в избранное, записывается и оставляет отзывы.",
    "Searches, compares prices, saves favorites, books and reviews.",
    "Іздейді, бағаларды салыстырады, таңдаулыларға қосады, жазылады және бағалайды.",
    "Ҷустуҷӯ мекунад, нархҳоро муқоиса мекунад, ба маҳбубҳо илова карда, банд мекунад ва баҳо медиҳад.",
    "Gözleýär, bahalary deňeşdirýär, halanlaryna goşýar, ýazylýar we baha berýär.",
    "Издейт, бааларды салыштырат, тандалмаларга кошот, жазылат жана баа берет.",
    "لټون کوي، بیې پرتله کوي، خوښې ته یې زیاتوي، بک کوي او نظر ورکوي."
  ],
  [
    "Xizmat taqdim etuvchi",
    "Поставщик услуг",
    "Service provider",
    "Қызмет көрсетуші",
    "Пешниҳодкунандаи хизмат",
    "Hyzmat üpjün ediji",
    "Кызмат көрсөтүүчү",
    "د خدمت وړاندې کوونکی"
  ],
  [
    "Filiallar, ish vaqti, narx, mavjudlik va xizmatlarini biznes kabinetidan boshqaradi.",
    "Управляет филиалами, графиком, ценами, наличием и услугами через бизнес-кабинет.",
    "Manages branches, hours, prices, availability and services from the business dashboard.",
    "Филиалдарды, жұмыс уақытын, бағаны, қолжетімділікті және қызметтерді бизнес кабинетінен басқарады.",
    "Филиалҳо, вақти корӣ, нарх, мавҷудият ва хизматҳоро аз панели тиҷорат идора мекунад.",
    "Şahamçalary, iş wagtyny, bahalary we hyzmatlary biznes otagyndan dolandyrýar.",
    "Филиалдарды, иш убактысын, бааны жана кызматтарды бизнес кабинетинен башкарат.",
    "د سوداګرۍ له ډشبورډ څخه څانګې، کاري ساعتونه، بیې او خدمتونه اداره کوي."
  ],
  [
    "Avto ehtiyot qismlar do‘koni",
    "Магазин автозапчастей",
    "Auto parts store",
    "Авто бөлшектер дүкені",
    "Мағозаи қисмҳои эҳтиётии мошин",
    "Awto ätiýaçlyk şaýlary dükany",
    "Авто тетиктер дүкөнү",
    "د موټرو پرزو پلورنځی"
  ],
  [
    "Mahsulot, brend, mos avtomobil, zaxira va narxlarni katalogga joylaydi.",
    "Размещает товары, бренды, совместимость, остатки и цены в каталоге.",
    "Lists products, brands, vehicle compatibility, stock and prices in the catalog.",
    "Тауарларды, брендтерді, үйлесімді көліктерді, қорды және бағаларды каталогқа енгізеді.",
    "Маҳсулот, бренд, мутобиқат, захира ва нархҳоро ба феҳрист мегузорад.",
    "Harytlary, brendleri, laýyk ulaglary, ätiýaçlygy we bahalary kataloga girizýär.",
    "Товарларды, бренддерди, шайкеш унааларды, кампаны жана бааларды каталогго киргизет.",
    "محصولات، برانډونه، د موټرو مطابقت، زېرمه او بیې په کتلاګ کې ثبتوي."
  ],
  [
    "BARAKA HAQIDA",
    "О BARAKA",
    "ABOUT BARAKA",
    "BARAKA ТУРАЛЫ",
    "ДАР БОРАИ BARAKA",
    "BARAKA BARADA",
    "BARAKA ЖӨНҮНДӨ",
    "د باراکا په اړه"
  ],
  [
    "Haydovchi va avtomobil biznesi",
    "Водители и автобизнес",
    "Drivers and automotive businesses",
    "Жүргізушілер мен авто бизнес",
    "Ронандагон ва тиҷорати автомобилӣ",
    "Sürüjiler we awto biznes",
    "Айдоочулар жана авто бизнес",
    "چلوونکي او د موټرو کاروبار"
  ],
  [
    "uchun bitta platforma.",
    "единая платформа.",
    "one platform.",
    "үшін бір платформа.",
    "як платформа.",
    "üçin bir platforma.",
    "үчүн бир платформа.",
    "لپاره یوه پلاتفورم."
  ],
  [
    "Dastlabki demo versiya.",
    "Первая демо-версия.",
    "Initial demo version.",
    "Алғашқы демо нұсқа.",
    "Нусхаи ибтидоии демо.",
    "Ilkinji demo wersiýasy.",
    "Алгачкы демо версия.",
    "لومړنۍ ډیمو نسخه."
  ],
  [
    "Moderator paneli",
    "Панель модератора",
    "Moderator panel",
    "Модератор панелі",
    "Панели модератор",
    "Moderator paneli",
    "Модератор панели",
    "د مدیر پینل"
  ],
  [
    "Demo yozuvlar real narx yoki tasdiqlangan biznes deb qabul qilinmasin.",
    "Демо-записи не являются реальными ценами или подтверждёнными компаниями.",
    "Demo listings are not real prices or verified businesses.",
    "Демо жазбаларды нақты баға немесе расталған бизнес деп қабылдамаңыз.",
    "Сабтҳои демо нархҳои воқеӣ ё тиҷорати тасдиқшуда нестанд.",
    "Demo ýazgylary hakyky baha ýa-da tassyklanan biznes hökmünde kabul etmäň.",
    "Демо жазууларды чыныгы баа же ырасталган бизнес деп эсептебеңиз.",
    "ډیمو معلومات ریښتینې بیې یا تایید شوي کاروبارونه نه دي."
  ],
  [
    "Band qilish",
    "Записаться",
    "Book",
    "Жазылу",
    "Банд кардан",
    "Ýazylmak",
    "Жазылуу",
    "بک کول"
  ],
  [
    "Noto‘g‘ri ma’lumot haqida shikoyat",
    "Пожаловаться на неверные данные",
    "Report incorrect information",
    "Қате ақпарат туралы шағым",
    "Шикоят аз маълумоти нодуруст",
    "Nädogry maglumat barada şikaýat",
    "Туура эмес маалымат боюнча даттануу",
    "د ناسم معلوماتو راپور"
  ],
  [
    "Fikr va baho qoldiring",
    "Оставьте отзыв и оценку",
    "Leave a review and rating",
    "Пікір мен баға қалдырыңыз",
    "Назари худро нависед ва баҳо диҳед",
    "Syn we baha goýuň",
    "Пикир жана баа калтырыңыз",
    "خپل نظر او درجه ولیکئ"
  ],
  [
    "Reyting",
    "Рейтинг",
    "Rating",
    "Рейтинг",
    "Рейтинг",
    "Reýting",
    "Рейтинг",
    "درجه"
  ],
  [
    "5 — A’lo",
    "5 — Отлично",
    "5 — Excellent",
    "5 — Өте жақсы",
    "5 — Аъло",
    "5 — Örän gowy",
    "5 — Абдан жакшы",
    "۵ — غوره"
  ],
  [
    "4 — Yaxshi",
    "4 — Хорошо",
    "4 — Good",
    "4 — Жақсы",
    "4 — Хуб",
    "4 — Gowy",
    "4 — Жакшы",
    "۴ — ښه"
  ],
  [
    "3 — O‘rtacha",
    "3 — Средне",
    "3 — Average",
    "3 — Орташа",
    "3 — Миёна",
    "3 — Ortaça",
    "3 — Орточо",
    "۳ — منځنی"
  ],
  [
    "2 — Yomon",
    "2 — Плохо",
    "2 — Poor",
    "2 — Нашар",
    "2 — Бад",
    "2 — Erbet",
    "2 — Жаман",
    "۲ — خراب"
  ],
  [
    "1 — Juda yomon",
    "1 — Очень плохо",
    "1 — Very poor",
    "1 — Өте нашар",
    "1 — Хеле бад",
    "1 — Örän erbet",
    "1 — Абдан жаман",
    "۱ — ډېر خراب"
  ],
  [
    "Baholashni yuborish",
    "Отправить оценку",
    "Submit rating",
    "Бағаны жіберу",
    "Фиристодани баҳо",
    "Bahany ibermek",
    "Бааны жөнөтүү",
    "درجه واستوئ"
  ],
  [
    "So‘nggi fikrlar",
    "Последние отзывы",
    "Recent reviews",
    "Соңғы пікірлер",
    "Назари охирин",
    "Soňky synlar",
    "Акыркы пикирлер",
    "وروستي نظرونه"
  ],
  [
    "Hozircha tasdiqlangan fikr yo‘q.",
    "Пока нет подтверждённых отзывов.",
    "No verified reviews yet.",
    "Әзірге расталған пікір жоқ.",
    "Ҳоло назари тасдиқшуда нест.",
    "Häzirlikçe tassyklanan syn ýok.",
    "Азырынча ырасталган пикир жок.",
    "تر اوسه تایید شوي نظرونه نشته."
  ],
  [
    "FOYDALANUVCHI KABINETI",
    "ЛИЧНЫЙ КАБИНЕТ",
    "USER ACCOUNT",
    "ПАЙДАЛАНУШЫ КАБИНЕТІ",
    "КАБИНЕТИ ИСТИФОДАБАРАНДА",
    "ULANYJY OTAGY",
    "КОЛДОНУУЧУ КАБИНЕТИ",
    "د کارن حساب"
  ],
  [
    "SMS tasdiqlash kodi",
    "Код подтверждения SMS",
    "SMS verification code",
    "SMS растау коды",
    "Рамзи тасдиқи SMS",
    "SMS tassyklama kody",
    "SMS ырастоо коду",
    "د SMS تایید کوډ"
  ],
  [
    "Ro‘yxatdan o‘tishga qaytish",
    "Вернуться к регистрации",
    "Back to registration",
    "Тіркелуге оралу",
    "Бозгашт ба сабти ном",
    "Hasaba alyşa dolanmak",
    "Каттоого кайтуу",
    "بېرته راجستر ته"
  ],
  [
    "Foydalanuvchi turi",
    "Тип пользователя",
    "User type",
    "Пайдаланушы түрі",
    "Навъи истифодабаранда",
    "Ulanyjy görnüşi",
    "Колдонуучунун түрү",
    "د کارن ډول"
  ],
  [
    "Biznes / xizmat taqdim etuvchi",
    "Бизнес / поставщик услуг",
    "Business / service provider",
    "Бизнес / қызмет көрсетуші",
    "Тиҷорат / пешниҳодкунандаи хизмат",
    "Biznes / hyzmat üpjün ediji",
    "Бизнес / кызмат көрсөтүүчү",
    "سوداګري / د خدمت وړاندې کوونکی"
  ],
  [
    "Xizmat iste’molchisi",
    "Клиент услуги",
    "Service customer",
    "Қызмет тұтынушысы",
    "Истеъмолкунандаи хизмат",
    "Hyzmat alyjy",
    "Кызмат керектөөчү",
    "د خدمت پېرودونکی"
  ],
  [
    "Ism va familiya",
    "Имя и фамилия",
    "Full name",
    "Аты-жөні",
    "Ном ва насаб",
    "Ady we familiýasy",
    "Аты-жөнү",
    "بشپړ نوم"
  ],
  [
    "Biznes yoki do‘kon nomi",
    "Название бизнеса или магазина",
    "Business or store name",
    "Бизнес немесе дүкен атауы",
    "Номи тиҷорат ё мағоза",
    "Biznesiň ýa-da dükanyň ady",
    "Бизнес же дүкөндүн аталышы",
    "د کاروبار یا پلورنځي نوم"
  ],
  [
    "Asosiy manzil",
    "Основной адрес",
    "Main address",
    "Негізгі мекенжай",
    "Суроғаи асосӣ",
    "Esasy salgy",
    "Негизги дарек",
    "اصلي پته"
  ],
  [
    "Biznes yo‘nalishi",
    "Направление бизнеса",
    "Business category",
    "Бизнес бағыты",
    "Самти тиҷорат",
    "Biznes ugry",
    "Бизнес багыты",
    "د کاروبار برخه"
  ],
  [
    "AYOQSH",
    "АЗС",
    "Gas station",
    "ЖҚС",
    "НФС",
    "Ýangyç bekedi",
    "Май куюучу жай",
    "د تېلو سټېشن"
  ],
  [
    "Ehtiyot qismlar / aksessuarlar do‘koni",
    "Магазин запчастей / аксессуаров",
    "Parts / accessories store",
    "Қосалқы бөлшектер / аксессуарлар дүкені",
    "Мағозаи қисмҳо / лавозимот",
    "Ätiýaçlyk şaýlar / esbaplar dükany",
    "Тетиктер / аксессуарлар дүкөнү",
    "د پرزو / لوازمو پلورنځی"
  ],
  [
    "Telefon raqami",
    "Номер телефона",
    "Phone number",
    "Телефон нөмірі",
    "Рақами телефон",
    "Telefon belgisi",
    "Телефон номери",
    "د تلیفون شمېره"
  ],
  [
    "Parol",
    "Пароль",
    "Password",
    "Құпиясөз",
    "Гузарвожа",
    "Açar sözi",
    "Сырсөз",
    "پټنوم"
  ],
  [
    "Parolni takrorlang",
    "Повторите пароль",
    "Confirm password",
    "Құпиясөзді қайталаңыз",
    "Гузарвожаро такрор кунед",
    "Açar sözüni gaýtalaň",
    "Сырсөздү кайталаңыз",
    "پټنوم بیا ولیکئ"
  ],
  [
    "BIZNES KABINETI",
    "БИЗНЕС-КАБИНЕТ",
    "BUSINESS DASHBOARD",
    "БИЗНЕС КАБИНЕТІ",
    "КАБИНЕТИ ТИҶОРАТ",
    "BIZNES OTAGY",
    "БИЗНЕС КАБИНЕТИ",
    "د سوداګرۍ ډشبورډ"
  ],
  [
    "Xizmat / mahsulot",
    "Услуга / товар",
    "Service / product",
    "Қызмет / тауар",
    "Хизмат / маҳсулот",
    "Hyzmat / haryt",
    "Кызмат / товар",
    "خدمت / محصول"
  ],
  [
    "Band qilish so‘rovi",
    "Запрос на запись",
    "Booking request",
    "Жазылу сұрауы",
    "Дархости бандкунӣ",
    "Ýazylmak üçin ýüz tutma",
    "Жазылуу өтүнүчү",
    "د بک کولو غوښتنه"
  ],
  [
    "Mijoz fikri",
    "Отзыв клиента",
    "Customer review",
    "Клиент пікірі",
    "Назари муштарӣ",
    "Müşderi syny",
    "Кардардын пикири",
    "د پېرودونکي نظر"
  ],
  [
    "Mening filiallarim va katalogim",
    "Мои филиалы и каталог",
    "My branches and catalog",
    "Менің филиалдарым мен каталогым",
    "Филиалҳо ва феҳристи ман",
    "Şahamçalarym we katalogym",
    "Менин филиалдарым жана каталогум",
    "زما څانګې او کتلاګ"
  ],
  [
    "Har bir manzilni alohida filial, mahsulot yoki xizmat sifatida kiriting.",
    "Добавляйте каждый адрес как отдельный филиал, товар или услугу.",
    "Add each address as a separate branch, product or service.",
    "Әр мекенжайды жеке филиал, тауар немесе қызмет ретінде енгізіңіз.",
    "Ҳар суроғаро ҳамчун филиал, маҳсулот ё хизмат алоҳида ворид кунед.",
    "Her salgyny aýratyn şahamça, haryt ýa-da hyzmat hökmünde giriziň.",
    "Ар бир даректи өзүнчө филиал, товар же кызмат катары киргизиңиз.",
    "هره پته د جلا څانګې، محصول یا خدمت په توګه ثبت کړئ."
  ],
  [
    "Yangi yozuv",
    "Новая запись",
    "New listing",
    "Жаңа жазба",
    "Сабти нав",
    "Täze ýazgy",
    "Жаңы жазуу",
    "نوې ثبتونه"
  ],
  [
    "Hali yozuv qo‘shilmagan",
    "Записей пока нет",
    "No listings yet",
    "Әзірге жазба жоқ",
    "Ҳоло сабт илова нашудааст",
    "Heniz ýazgy goşulmady",
    "Азырынча жазуу кошулган жок",
    "تر اوسه څه نه دي ثبت شوي"
  ],
  [
    "Birinchi filial, xizmat yoki mahsulotingizni qo‘shing.",
    "Добавьте первый филиал, услугу или товар.",
    "Add your first branch, service or product.",
    "Алғашқы филиалыңызды, қызметіңізді немесе тауарыңызды қосыңыз.",
    "Филиал, хизмат ё маҳсулоти аввалини худро илова кунед.",
    "Ilkinji şahamçaňyzy, hyzmatyňyzy ýa-da harydyňyzy goşuň.",
    "Биринчи филиалыңызды, кызматыңызды же товарыңызды кошуңуз.",
    "خپله لومړۍ څانګه، خدمت یا محصول زیات کړئ."
  ],
  [
    "Kelgan band qilish so‘rovlari",
    "Входящие запросы на запись",
    "Incoming booking requests",
    "Келген жазылу сұраулары",
    "Дархостҳои воридшудаи бандкунӣ",
    "Gelen ýazylma ýüz tutmalary",
    "Келген жазылуу өтүнүчтөрү",
    "د بک کولو راغلې غوښتنې"
  ],
  [
    "Demo so‘rovlar faqat ushbu brauzerda saqlanadi.",
    "Демо-запросы сохраняются только в этом браузере.",
    "Demo requests are saved only in this browser.",
    "Демо сұраулар тек осы браузерде сақталады.",
    "Дархостҳои демо танҳо дар ин браузер нигоҳ дошта мешаванд.",
    "Demo ýüz tutmalar diňe şu brauzerde saklanýar.",
    "Демо өтүнүчтөрү ушул браузерде гана сакталат.",
    "ډیمو غوښتنې یوازې په همدې براوزر کې ساتل کېږي."
  ],
  [
    "Hozircha so‘rov yo‘q.",
    "Запросов пока нет.",
    "No requests yet.",
    "Әзірге сұрау жоқ.",
    "Ҳоло дархост нест.",
    "Häzirlikçe ýüz tutma ýok.",
    "Азырынча өтүнүч жок.",
    "تر اوسه غوښتنې نشته."
  ],
  [
    "Tasdiqlash",
    "Подтвердить",
    "Confirm",
    "Растау",
    "Тасдиқ кардан",
    "Tassyklamak",
    "Ырастоо",
    "تاییدول"
  ],
  [
    "Bekor qilish",
    "Отменить",
    "Cancel",
    "Болдырмау",
    "Бекор кардан",
    "Ýatyrmak",
    "Жокко чыгаруу",
    "لغوه کول"
  ],
  [
    "Bajarildi",
    "Выполнено",
    "Completed",
    "Орындалды",
    "Иҷро шуд",
    "Ýerine ýetirildi",
    "Аткарылды",
    "بشپړ شو"
  ],
  [
    "Kabinetni yopish",
    "Закрыть кабинет",
    "Close dashboard",
    "Кабинетті жабу",
    "Пӯшидани кабинет",
    "Otagy ýapmak",
    "Кабинетти жабуу",
    "ډشبورډ بند کړئ"
  ],
  [
    "Yo‘nalish",
    "Категория",
    "Category",
    "Бағыт",
    "Самт",
    "Ugur",
    "Багыт",
    "کټګوري"
  ],
  [
    "AYOQSH / yoqilg‘i",
    "АЗС / топливо",
    "Gas station / fuel",
    "ЖҚС / жанармай",
    "НФС / сӯзишворӣ",
    "Ýangyç bekedi / ýangyç",
    "Май куюучу жай / күйүүчү май",
    "د تېلو سټېشن / تېل"
  ],
  [
    "Avto ehtiyot qismlar do‘koni / mahsulot",
    "Магазин автозапчастей / товар",
    "Auto parts store / product",
    "Авто бөлшектер дүкені / тауар",
    "Мағозаи қисмҳои мошин / маҳсулот",
    "Awto ätiýaçlyk şaýlar dükany / haryt",
    "Авто тетиктер дүкөнү / товар",
    "د موټرو پرزو پلورنځی / محصول"
  ],
  [
    "Narxi",
    "Цена",
    "Price",
    "Бағасы",
    "Нарх",
    "Bahasy",
    "Баасы",
    "بیه"
  ],
  [
    "Narx birligi",
    "Единица цены",
    "Price unit",
    "Баға бірлігі",
    "Воҳиди нарх",
    "Bahanyň birligi",
    "Баа бирдиги",
    "د بیې واحد"
  ],
  [
    "so‘m / xizmat",
    "сум / услуга",
    "UZS / service",
    "сум / қызмет",
    "сӯм / хизмат",
    "som / hyzmat",
    "сом / кызмат",
    "سوم / خدمت"
  ],
  [
    "so‘m / litr",
    "сум / литр",
    "UZS / litre",
    "сум / литр",
    "сӯм / литр",
    "som / litr",
    "сом / литр",
    "سوم / لیټر"
  ],
  [
    "so‘m / dona",
    "сум / штука",
    "UZS / item",
    "сум / дана",
    "сӯм / дона",
    "som / sany",
    "сом / даана",
    "سوم / ټوټه"
  ],
  [
    "so‘m / komplekt",
    "сум / комплект",
    "UZS / set",
    "сум / жиынтық",
    "сӯм / маҷмӯа",
    "som / toplum",
    "сом / комплект",
    "سوم / سیټ"
  ],
  [
    "so‘m",
    "сум",
    "UZS",
    "сум",
    "сӯм",
    "som",
    "сом",
    "سوم"
  ],
  [
    "Filial nomi",
    "Название филиала",
    "Branch name",
    "Филиал атауы",
    "Номи филиал",
    "Şahamçanyň ady",
    "Филиалдын аталышы",
    "د څانګې نوم"
  ],
  [
    "Ish vaqti",
    "Часы работы",
    "Opening hours",
    "Жұмыс уақыты",
    "Соатҳои корӣ",
    "Iş wagty",
    "Иш убактысы",
    "کاري ساعتونه"
  ],
  [
    "Manzil",
    "Адрес",
    "Address",
    "Мекенжай",
    "Суроға",
    "Salgy",
    "Дарек",
    "پته"
  ],
  [
    "Aloqa telefoni",
    "Контактный телефон",
    "Contact phone",
    "Байланыс телефоны",
    "Телефони тамос",
    "Habarlaşmak üçin telefon",
    "Байланыш телефону",
    "د اړیکې تلیفون"
  ],
  [
    "Yoqilg‘i holati (AYOQSH uchun)",
    "Наличие топлива (для АЗС)",
    "Fuel status (for gas stations)",
    "Жанармай күйі (ЖҚС үшін)",
    "Ҳолати сӯзишворӣ (барои НФС)",
    "Ýangyjyň ýagdaýy (beket üçin)",
    "Күйүүчү май абалы (май куюучу жай)",
    "د تېلو حالت (د تېلو سټېشن لپاره)"
  ],
  [
    "Yoqilg‘i turi",
    "Тип топлива",
    "Fuel type",
    "Жанармай түрі",
    "Навъи сӯзишворӣ",
    "Ýangyjyň görnüşi",
    "Күйүүчү май түрү",
    "د تېلو ډول"
  ],
  [
    "Mavjudlik",
    "Наличие",
    "Availability",
    "Қолжетімділік",
    "Мавҷудият",
    "Elýeterlilik",
    "Жеткиликтүүлүк",
    "شتون"
  ],
  [
    "Mavjud",
    "В наличии",
    "Available",
    "Бар",
    "Мавҷуд",
    "Bar",
    "Бар",
    "شته"
  ],
  [
    "Kam qoldi",
    "Осталось мало",
    "Low stock",
    "Аз қалды",
    "Кам мондааст",
    "Az galdy",
    "Аз калды",
    "لږ پاتې دي"
  ],
  [
    "Mavjud emas",
    "Нет в наличии",
    "Unavailable",
    "Жоқ",
    "Мавҷуд нест",
    "Ýok",
    "Жок",
    "نشته"
  ],
  [
    "Mahsulot tafsilotlari (ehtiyot qismlar do‘koni uchun)",
    "Данные товара (для магазина запчастей)",
    "Product details (for parts store)",
    "Тауар мәліметтері (қосалқы бөлшек дүкені)",
    "Тафсилоти маҳсулот (барои мағозаи қисмҳо)",
    "Haryt maglumatlary (ätiýaçlyk şaýlar dükany üçin)",
    "Товар маалыматы (тетиктер дүкөнү үчүн)",
    "د محصول جزئیات (د پرزو پلورنځي لپاره)"
  ],
  [
    "Mahsulot guruhi",
    "Группа товара",
    "Product group",
    "Тауар тобы",
    "Гурӯҳи маҳсулот",
    "Haryt topary",
    "Товар тобу",
    "د محصول ډله"
  ],
  [
    "Brend",
    "Бренд",
    "Brand",
    "Бренд",
    "Бренд",
    "Brend",
    "Бренд",
    "برانډ"
  ],
  [
    "Artikul / SKU",
    "Артикул / SKU",
    "Item code / SKU",
    "Артикул / SKU",
    "Рамзи маҳсулот / SKU",
    "Haryt kody / SKU",
    "Артикул / SKU",
    "د توکي کوډ / SKU"
  ],
  [
    "Qaysi avtomobillarga mos",
    "Для каких автомобилей подходит",
    "Vehicle compatibility",
    "Қай көліктерге сәйкес",
    "Барои кадом мошинҳо мувофиқ аст",
    "Haýsy awtoulaglara laýyk",
    "Кайсы унааларга туура келет",
    "له کومو موټرو سره سمون لري"
  ],
  [
    "Ombordagi holati",
    "Наличие на складе",
    "Stock status",
    "Қоймадағы күйі",
    "Ҳолати захира",
    "Ammardaky ýagdaýy",
    "Кампадагы абалы",
    "د زېرمتون حالت"
  ],
  [
    "Tugagan",
    "Закончился",
    "Out of stock",
    "Таусылды",
    "Тамом шуд",
    "Gutardy",
    "Түгөндү",
    "خلاص شوی"
  ],
  [
    "Taxminiy navbat (daq.)",
    "Примерная очередь (мин.)",
    "Estimated wait (min.)",
    "Шамамен күту (мин.)",
    "Навбати тахминӣ (дақ.)",
    "Takmynan nobat (min.)",
    "Болжолдуу кезек (мүн.)",
    "اټکلي انتظار (دقیقې)"
  ],
  [
    "Promo-kod",
    "Промокод",
    "Promo code",
    "Промокод",
    "Рамзи тахфиф",
    "Promo-kod",
    "Промокод",
    "پرومو کوډ"
  ],
  [
    "Mahsulot / xizmat fotosurati (ixtiyoriy)",
    "Фото товара / услуги (необязательно)",
    "Product / service photo (optional)",
    "Тауар / қызмет фотосы (міндетті емес)",
    "Акси маҳсулот / хизмат (ихтиёрӣ)",
    "Haryt / hyzmat suraty (islege görä)",
    "Товар / кызмат сүрөтү (милдеттүү эмес)",
    "د محصول / خدمت انځور (اختیاري)"
  ],
  [
    "Yoki qurilmadan rasm yuklang (JPG, PNG, WEBP; 5 MB gacha)",
    "Или загрузите фото с устройства (JPG, PNG, WEBP; до 5 МБ)",
    "Or upload an image (JPG, PNG, WEBP; up to 5 MB)",
    "Немесе құрылғыдан сурет жүктеңіз (JPG, PNG, WEBP; 5 МБ дейін)",
    "Ё аз дастгоҳ акс бор кунед (JPG, PNG, WEBP; то 5 МБ)",
    "Ýa-da enjamdan surat ýükläň (JPG, PNG, WEBP; 5 MB çenli)",
    "Же түзмөктөн сүрөт жүктөңүз (JPG, PNG, WEBP; 5 МБ чейин)",
    "یا له وسیلې څخه انځور پورته کړئ (JPG, PNG, WEBP؛ تر ۵ MB پورې)"
  ],
  [
    "Aksiya / chegirma tavsifi",
    "Описание акции / скидки",
    "Offer / discount details",
    "Акция / жеңілдік сипаттамасы",
    "Тавсифи тахфиф",
    "Kampaniýa / arzanladyş beýany",
    "Акция / арзандатуу сүрөттөмөсү",
    "د وړاندیز / تخفیف تفصیل"
  ],
  [
    "Qo‘shimcha ma’lumot",
    "Дополнительная информация",
    "Additional information",
    "Қосымша ақпарат",
    "Маълумоти иловагӣ",
    "Goşmaça maglumat",
    "Кошумча маалымат",
    "اضافي معلومات"
  ],
  [
    "Yangi ma’lumot moderatsiya kutilayotgan yozuv sifatida saqlanadi. Bu hozircha faqat shu brauzerdagi demo katalog.",
    "Новые данные сохраняются как запись, ожидающая модерации. Пока это только демо-каталог в этом браузере.",
    "New information is saved as a listing pending moderation. This is currently a demo catalog in this browser only.",
    "Жаңа ақпарат модерацияны күтіп тұрған жазба ретінде сақталады. Әзірге бұл тек осы браузердегі демо каталог.",
    "Маълумоти нав ҳамчун сабти мунтазири санҷиш нигоҳ дошта мешавад. Ҳоло ин танҳо феҳристи демо дар ҳамин браузер аст.",
    "Täze maglumat moderasiýa garaşýan ýazgy hökmünde saklanýar. Häzirlikçe bu diňe şu brauzerdäki demo katalog.",
    "Жаңы маалымат модерацияны күткөн жазуу катары сакталат. Азырынча бул ушул браузердеги демо каталог.",
    "نوي معلومات د ارزونې په تمه ثبتېږي. دا اوس یوازې په همدې براوزر کې ډیمو کتلاګ دی."
  ],
  [
    "Saqlash",
    "Сохранить",
    "Save",
    "Сақтау",
    "Захира кардан",
    "Ýatda saklamak",
    "Сактоо",
    "خوندي کول"
  ],
  [
    "MIJOZ KABINETI",
    "КАБИНЕТ КЛИЕНТА",
    "CUSTOMER DASHBOARD",
    "КЛИЕНТ КАБИНЕТІ",
    "КАБИНЕТИ МУШТАРӢ",
    "MÜŞDERI OTAGY",
    "КАРДАР КАБИНЕТИ",
    "د پېرودونکي ډشبورډ"
  ],
  [
    "Servis va boshqa xizmatlar bo‘yicha yuborgan so‘rovlaringiz va holatlari.",
    "Ваши запросы на сервис и другие услуги и их статусы.",
    "Your service and other booking requests and their status.",
    "Сервис пен басқа қызметтерге жіберген сұрауларыңыз және олардың күйі.",
    "Дархостҳои шумо барои хизматрасонӣ ва ҳолати онҳо.",
    "Servis we beýleki hyzmatlar boýunça ýüz tutmalaryňyz we ýagdaýlary.",
    "Сервис жана башка кызматтар боюнча өтүнүчтөрүңүз жана алардын абалы.",
    "ستاسو د خدمتونو غوښتنې او حالتونه."
  ],
  [
    "Hali buyurtma yo‘q",
    "Заказов пока нет",
    "No bookings yet",
    "Әзірге тапсырыс жоқ",
    "Ҳоло фармоиш нест",
    "Heniz sargyt ýok",
    "Азырынча буйрутма жок",
    "تر اوسه سپارښتنې نشته"
  ],
  [
    "Katalogdan xizmat tanlab, oldindan band qilishingiz mumkin.",
    "Вы можете выбрать услугу в каталоге и записаться заранее.",
    "Choose a service in the catalog and book in advance.",
    "Каталогтан қызмет таңдап, алдын ала жазыла аласыз.",
    "Шумо метавонед аз феҳрист хизмат интихоб карда, пешакӣ банд кунед.",
    "Katalogdan hyzmat saýlap, öňünden ýazylıp bilersiňiz.",
    "Каталогдон кызмат тандап, алдын ала жазыла аласыз.",
    "تاسو کولی شئ له کتلاګ څخه خدمت وټاکئ او مخکې بک یې کړئ."
  ],
  [
    "Buyurtmani bekor qilish",
    "Отменить заказ",
    "Cancel booking",
    "Тапсырысты болдырмау",
    "Бекор кардани фармоиш",
    "Sargydy ýatyrmak",
    "Буйрутманы жокко чыгаруу",
    "سپارښتنه لغوه کړئ"
  ],
  [
    "OLDINDAN BAND QILISH",
    "ПРЕДВАРИТЕЛЬНАЯ ЗАПИСЬ",
    "BOOK IN ADVANCE",
    "АЛДЫН АЛА ЖАЗЫЛУ",
    "БАНДКУНИИ ПЕШАКӢ",
    "ÖŇÜNDEN ÝAZYLYŞ",
    "АЛДЫН АЛА ЖАЗЫЛУУ",
    "مخکې له مخکې بک کول"
  ],
  [
    "Qulay vaqtni kiriting. Demo so‘rov hozircha faqat ushbu brauzerda saqlanadi.",
    "Выберите удобное время. Демо-запрос пока сохраняется только в этом браузере.",
    "Choose a convenient time. The demo request is currently saved only in this browser.",
    "Өзіңізге ыңғайлы уақытты таңдаңыз. Демо сұрау әзірге тек осы браузерде сақталады.",
    "Вақти мувофиқро интихоб кунед. Дархости демо ҳоло танҳо дар ҳамин браузер нигоҳ дошта мешавад.",
    "Amatly wagty saýlaň. Demo ýüz tutma häzirlikçe diňe şu brauzerde saklanýar.",
    "Ыңгайлуу убакытты тандаңыз. Демо өтүнүчү азырынча ушул браузерде гана сакталат.",
    "مناسب وخت وټاکئ. ډیمو غوښتنه اوس یوازې په همدې براوزر کې ساتل کېږي."
  ],
  [
    "Istalgan sana va vaqt",
    "Желаемая дата и время",
    "Preferred date and time",
    "Қалаған күн мен уақыт",
    "Сана ва вақти дилхоҳ",
    "Islendik sene we wagt",
    "Каалаган күн жана убакыт",
    "غوښتل شوې نېټه او وخت"
  ],
  [
    "Izoh",
    "Комментарий",
    "Note",
    "Ескерту",
    "Шарҳ",
    "Bellik",
    "Эскертүү",
    "یادښت"
  ],
  [
    "So‘rov yaratish",
    "Создать запрос",
    "Create request",
    "Сұрау жасау",
    "Эҷоди дархост",
    "Ýüz tutma döretmek",
    "Өтүнүч түзүү",
    "غوښتنه جوړه کړئ"
  ],
  [
    "MODERATSIYA",
    "МОДЕРАЦИЯ",
    "MODERATION",
    "МОДЕРАЦИЯ",
    "САНҶИШ",
    "MODERASIÝA",
    "МОДЕРАЦИЯ",
    "ارزونه"
  ],
  [
    "Shikoyat yuborish",
    "Отправить жалобу",
    "Submit a report",
    "Шағым жіберу",
    "Фиристодани шикоят",
    "Şikaýat ibermek",
    "Даттануу жөнөтүү",
    "راپور واستوئ"
  ],
  [
    "Shikoyat sababi",
    "Причина жалобы",
    "Report reason",
    "Шағым себебі",
    "Сабаби шикоят",
    "Şikaýatyň sebäbi",
    "Даттануунун себеби",
    "د راپور دلیل"
  ],
  [
    "Narx noto‘g‘ri",
    "Неверная цена",
    "Incorrect price",
    "Баға қате",
    "Нархи нодуруст",
    "Baha nädogry",
    "Баасы туура эмес",
    "بیه ناسمه ده"
  ],
  [
    "Manzil yoki telefon noto‘g‘ri",
    "Неверный адрес или телефон",
    "Incorrect address or phone",
    "Мекенжай немесе телефон қате",
    "Суроға ё телефон нодуруст",
    "Salgy ýa-da telefon nädogry",
    "Дарек же телефон туура эмес",
    "پته یا تلیفون ناسم دی"
  ],
  [
    "Xizmat / mahsulot mavjud emas",
    "Услуга / товар отсутствует",
    "Service / product unavailable",
    "Қызмет / тауар жоқ",
    "Хизмат / маҳсулот мавҷуд нест",
    "Hyzmat / haryt ýok",
    "Кызмат / товар жок",
    "خدمت / محصول نشته"
  ],
  [
    "Firibgarlik yoki shubhali e’lon",
    "Мошенничество или подозрительное объявление",
    "Fraud or suspicious listing",
    "Алаяқтық немесе күмәнді хабарландыру",
    "Қаллобӣ ё эълони шубҳанок",
    "Aldaw ýa-da şübheli bildiriş",
    "Алдамчылык же шектүү жарыя",
    "درغلي یا شکمن اعلان"
  ],
  [
    "Boshqa muammo",
    "Другая проблема",
    "Other issue",
    "Басқа мәселе",
    "Мушкилоти дигар",
    "Başga mesele",
    "Башка маселе",
    "بله ستونزه"
  ],
  [
    "Shikoyatni yuborish",
    "Отправить жалобу",
    "Send report",
    "Шағымды жіберу",
    "Фиристодани шикоят",
    "Şikaýaty ibermek",
    "Даттанууну жөнөтүү",
    "راپور ولېږئ"
  ],
  [
    "YO‘LDA TEZKOR YORDAM",
    "ЭКСТРЕННАЯ ПОМОЩЬ В ДОРОГЕ",
    "ROADSIDE EMERGENCY HELP",
    "ЖОЛДАҒЫ ЖЕДЕЛ КӨМЕК",
    "ЁРИИ ФАВРӢ ДАР РОҲ",
    "ÝOLDA TIZ KÖMEK",
    "ЖОЛДО ТЕЗ ЖАРДАМ",
    "په لاره کې بېړنۍ مرسته"
  ],
  [
    "Qanday yordam kerak?",
    "Какая помощь нужна?",
    "What help do you need?",
    "Қандай көмек керек?",
    "Чӣ гуна ёрӣ лозим аст?",
    "Size nähili kömek gerek?",
    "Кандай жардам керек?",
    "څه ډول مرستې ته اړتیا لرئ؟"
  ],
  [
    "So‘rovni to‘ldiring. Hozircha u demo qurilmada qayd etiladi, dispetcherga yuborilmaydi.",
    "Заполните запрос. Пока он сохраняется в демо-режиме и не отправляется диспетчеру.",
    "Fill in the request. It is currently recorded in demo mode and is not sent to a dispatcher.",
    "Сұрауды толтырыңыз. Әзірге ол демо режимінде тіркеледі және диспетчерге жіберілмейді.",
    "Дархостро пур кунед. Ҳоло он дар демо сабт мешавад ва ба диспетчер фиристода намешавад.",
    "Ýüz tutmany dolduryň. Häzirlikçe ol demo görnüşinde ýazylýar we dispetçere iberilmeýär.",
    "Өтүнүчтү толтуруңуз. Азырынча ал демо режимде катталат жана диспетчерге жөнөтүлбөйт.",
    "غوښتنه ډکه کړئ. اوس دا په ډیمو حالت کې ثبتېږي او لېږونکي ته نه استول کېږي."
  ],
  [
    "Yordam turi",
    "Тип помощи",
    "Help type",
    "Көмек түрі",
    "Навъи ёрӣ",
    "Kömegiň görnüşi",
    "Жардам түрү",
    "د مرستې ډول"
  ],
  [
    "Evakuator",
    "Эвакуатор",
    "Tow truck",
    "Эвакуатор",
    "Эвакуатор",
    "Ewakuator",
    "Эвакуатор",
    "ټوینګ موټر"
  ],
  [
    "Shina ta’miri / g‘ildirak almashtirish",
    "Ремонт шин / замена колеса",
    "Tire repair / wheel change",
    "Шина жөндеу / дөңгелек ауыстыру",
    "Таъмири шина / иваз кардани чарх",
    "Şina bejergisi / teker çalyşmak",
    "Дөңгөлөк оңдоо / алмаштыруу",
    "د ټایر ترمیم / څرخ بدلول"
  ],
  [
    "Akkumulyator / tok berish",
    "Аккумулятор / запуск двигателя",
    "Battery / jump start",
    "Аккумулятор / ток беру",
    "Аккумулятор / додани барқ",
    "Akkumulýator / tok bermek",
    "Аккумулятор / ток берүү",
    "بیټرۍ / جمپ سټارټ"
  ],
  [
    "Mobil usta",
    "Выездной мастер",
    "Mobile mechanic",
    "Мобильді шебер",
    "Устои сайёр",
    "Ykjam ussa",
    "Көчмө уста",
    "ګرځنده مستري"
  ],
  [
    "Yoqilg‘i yetkazish",
    "Доставка топлива",
    "Fuel delivery",
    "Жанармай жеткізу",
    "Расонидани сӯзишворӣ",
    "Ýangyç eltip bermek",
    "Күйүүчү май жеткирүү",
    "د تېلو رسول"
  ],
  [
    "Boshqa yordam",
    "Другая помощь",
    "Other assistance",
    "Басқа көмек",
    "Ёрии дигар",
    "Başga kömek",
    "Башка жардам",
    "بله مرسته"
  ],
  [
    "Manzil yoki mo‘ljal",
    "Адрес или ориентир",
    "Address or landmark",
    "Мекенжай немесе бағдар",
    "Суроға ё нишона",
    "Salgy ýa-da nyşan",
    "Дарек же белги",
    "پته یا نښه"
  ],
  [
    "Joylashuvni biriktirish",
    "Прикрепить местоположение",
    "Attach location",
    "Орналасқан жерді қосу",
    "Замима кардани ҷойгиршавӣ",
    "Ýerleşýän ýeri birikdirmek",
    "Жайгашкан жерди тиркөө",
    "ځای ونښلوئ"
  ],
  [
    "Demo so‘rovni qayd etish",
    "Записать демо-запрос",
    "Save demo request",
    "Демо сұрауды тіркеу",
    "Сабти дархости демо",
    "Demo ýüz tutmany ýazmak",
    "Демо өтүнүчтү каттоо",
    "ډیمو غوښتنه ثبت کړئ"
  ],
  [
    "BILDIRISHNOMALAR",
    "УВЕДОМЛЕНИЯ",
    "NOTIFICATIONS",
    "ХАБАРЛАМАЛАР",
    "ОГОҲИҲО",
    "HABARLAR",
    "БИЛДИРҮҮЛӨР",
    "خبرتیاوې"
  ],
  [
    "Yangiliklar va kuzatuvlar",
    "Новости и обновления",
    "Updates and notifications",
    "Жаңалықтар мен бақылаулар",
    "Навгониҳо ва огоҳӣ",
    "Täzelikler we habarnamalar",
    "Жаңылыктар жана билдирүүлөр",
    "تازه خبرونه او خبرتیاوې"
  ],
  [
    "Hozircha bildirishnoma yo‘q.",
    "Уведомлений пока нет.",
    "No notifications yet.",
    "Әзірге хабарлама жоқ.",
    "Ҳоло огоҳӣ нест.",
    "Häzirlikçe habar ýok.",
    "Азырынча билдирүү жок.",
    "تر اوسه خبرتیاوې نشته."
  ],
  [
    "Barchasini o‘qilgan deb belgilash",
    "Отметить все как прочитанное",
    "Mark all as read",
    "Барлығын оқылды деп белгілеу",
    "Ҳамаро хондашуда қайд кардан",
    "Ählisini okalan diýip bellemek",
    "Баарын окулду деп белгилөө",
    "ټول د لوستل شوو په توګه نښه کړئ"
  ],
  [
    "MODERATOR / ADMIN DEMO PANELI",
    "ПАНЕЛЬ МОДЕРАТОРА / АДМИНИСТРАТОРА",
    "MODERATOR / ADMIN DEMO PANEL",
    "МОДЕРАТОР / ӘКІМШІ ДЕМО ПАНЕЛІ",
    "ПАНЕЛИ МОДЕРАТОР / АДМИН",
    "MODERATOR / ADMIN DEMO PANELI",
    "МОДЕРАТОР / АДМИН ДЕМО ПАНЕЛИ",
    "د مدیر / اډمین ډیمو پینل"
  ],
  [
    "Platforma nazorati",
    "Управление платформой",
    "Platform control",
    "Платформаны басқару",
    "Идоракунии платформа",
    "Platforma gözegçiligi",
    "Платформаны башкаруу",
    "د پلاتفورم کنټرول"
  ],
  [
    "Biznes tasdig‘i",
    "Подтверждение бизнеса",
    "Business approval",
    "Бизнесті растау",
    "Тасдиқи тиҷорат",
    "Biznes tassyklamasy",
    "Бизнес ырастоо",
    "د کاروبار تایید"
  ],
  [
    "Yangi e’lon",
    "Новое объявление",
    "New listing",
    "Жаңа хабарландыру",
    "Эълони нав",
    "Täze bildiriş",
    "Жаңы жарыя",
    "نوی اعلان"
  ],
  [
    "Tekshirilmagan fikr",
    "Непроверенный отзыв",
    "Unreviewed review",
    "Тексерілмеген пікір",
    "Назари санҷиданашуда",
    "Barlanmadyk syn",
    "Текшерилбеген пикир",
    "نه ارزول شوی نظر"
  ],
  [
    "Biznes egalarini tasdiqlash",
    "Подтверждение владельцев бизнеса",
    "Approve business owners",
    "Бизнес иелерін растау",
    "Тасдиқи соҳибони тиҷорат",
    "Biznes eýelerini tassyklamak",
    "Бизнес ээлерин ырастоо",
    "د کاروبار خاوندان تایید کړئ"
  ],
  [
    "Faqat tasdiqlangan bizneslarning e’lonlari ommaviy katalogda ko‘rinadi.",
    "В публичном каталоге отображаются объявления только подтверждённых компаний.",
    "Only approved businesses appear in the public catalog.",
    "Жария каталогта тек расталған бизнестердің хабарландырулары көрінеді.",
    "Дар феҳристи умумӣ танҳо эълонҳои тиҷорати тасдиқшуда намоён мешаванд.",
    "Jemgyýetçilik katalogynda diňe tassyklanan biznesleriň bildirişleri görünýär.",
    "Коомдук каталогдо ырасталган бизнестердин жарыялары гана көрүнөт.",
    "یوازې د تایید شوو کاروبارونو اعلانونه په عامه کتلاګ کې ښکاري."
  ],
  [
    "Kutilayotgan biznes arizasi yo‘q.",
    "Нет ожидающих заявок от бизнеса.",
    "No pending business applications.",
    "Күтілетін бизнес өтінімі жоқ.",
    "Дархости тиҷоратии интизорӣ нест.",
    "Garaşylýan biznes arzasy ýok.",
    "Күтүүдөгү бизнес арызы жок.",
    "د کاروبار په تمه غوښتنلیک نشته."
  ],
  [
    "Rad etish",
    "Отклонить",
    "Reject",
    "Қабылдамау",
    "Рад кардан",
    "Ret etmek",
    "Четке кагуу",
    "ردول"
  ],
  [
    "Biznes va mahsulotlar moderatsiyasi",
    "Модерация бизнеса и товаров",
    "Business and product moderation",
    "Бизнес пен тауарларды модерациялау",
    "Санҷиши тиҷорат ва маҳсулот",
    "Biznes we harytlary moderasiýa etmek",
    "Бизнес жана товарларды модерациялоо",
    "د کاروبار او محصولاتو ارزونه"
  ],
  [
    "Yozuvni tasdiqlang yoki rad eting.",
    "Подтвердите или отклоните запись.",
    "Approve or reject the listing.",
    "Жазбаны растаңыз немесе қабылдамаңыз.",
    "Сабтро тасдиқ ё рад кунед.",
    "Ýazgyny tassyklaň ýa-da ret ediň.",
    "Жазууну ырастаңыз же четке кагыңыз.",
    "ثبت تایید یا رد کړئ."
  ],
  [
    "Yangi yozuvlar yo‘q.",
    "Новых записей нет.",
    "No new listings.",
    "Жаңа жазбалар жоқ.",
    "Сабти нав нест.",
    "Täze ýazgy ýok.",
    "Жаңы жазуулар жок.",
    "نوي ثبتونه نشته."
  ],
  [
    "Mijoz fikrlari",
    "Отзывы клиентов",
    "Customer reviews",
    "Клиент пікірлері",
    "Андешаҳои муштариён",
    "Müşderi synlary",
    "Кардар пикирлери",
    "د پېرودونکو نظرونه"
  ],
  [
    "Tasdiqlangan fikrlar reytingda hisoblanadi.",
    "В рейтинг включаются только подтверждённые отзывы.",
    "Only approved reviews count toward the rating.",
    "Рейтингке тек расталған пікірлер есептеледі.",
    "Ба рейтинг танҳо андешаҳои тасдиқшуда дохил мешаванд.",
    "Reýtinge diňe tassyklanan synlar goşulýar.",
    "Рейтингге ырасталган пикирлер гана кошулат.",
    "یوازې تایید شوي نظرونه په درجه بندۍ کې شمېرل کېږي."
  ],
  [
    "Fikrlar yo‘q.",
    "Отзывов нет.",
    "No reviews.",
    "Пікірлер жоқ.",
    "Андеша нест.",
    "Syn ýok.",
    "Пикирлер жок.",
    "نظرونه نشته."
  ],
  [
    "Yo‘l-yordam murojaatlari",
    "Обращения за помощью на дороге",
    "Roadside assistance requests",
    "Жол көмегі өтінімдері",
    "Дархостҳои ёрии роҳ",
    "Ýol kömegi ýüz tutmalary",
    "Жол жардам өтүнүчтөрү",
    "د سړک غاړې مرستې غوښتنې"
  ],
  [
    "So‘rovlar holatini moderator panelidan boshqaring.",
    "Управляйте статусами запросов в панели модератора.",
    "Manage request statuses from the moderator panel.",
    "Сұраулардың күйін модератор панелінен басқарыңыз.",
    "Ҳолати дархостҳоро аз панели модератор идора кунед.",
    "Ýüz tutmalaryň ýagdaýyny moderator panelinden dolandyryň.",
    "Өтүнүчтөрдүн абалын модератор панелинен башкарыңыз.",
    "د غوښتنو حالت د مدیر له پینل څخه اداره کړئ."
  ],
  [
    "Murojaat yo‘q.",
    "Обращений нет.",
    "No requests.",
    "Өтініш жоқ.",
    "Дархост нест.",
    "Ýüz tutma ýok.",
    "Кайрылуу жок.",
    "غوښتنې نشته."
  ],
  [
    "Yangi",
    "Новый",
    "New",
    "Жаңа",
    "Нав",
    "Täze",
    "Жаңы",
    "نوی"
  ],
  [
    "Qabul qilindi",
    "Принято",
    "Accepted",
    "Қабылданды",
    "Қабул шуд",
    "Kabul edildi",
    "Кабыл алынды",
    "ومنل شو"
  ],
  [
    "Yo‘lda",
    "В пути",
    "On the way",
    "Жолда",
    "Дар роҳ",
    "Ýolda",
    "Жолдо",
    "په لاره کې"
  ],
  [
    "Bekor qilindi",
    "Отменено",
    "Cancelled",
    "Болдырылмады",
    "Бекор шуд",
    "Ýatyryldy",
    "Жокко чыгарылды",
    "لغوه شو"
  ],
  [
    "Foydalanuvchi shikoyatlari",
    "Жалобы пользователей",
    "User reports",
    "Пайдаланушы шағымдары",
    "Шикоятҳои истифодабарандагон",
    "Ulanyjy şikaýatlary",
    "Колдонуучулардын даттануулары",
    "د کاروونکو راپورونه"
  ],
  [
    "Shubhali yoki xato ma’lumotlarni ko‘rib chiqing.",
    "Проверяйте подозрительные или ошибочные сведения.",
    "Review suspicious or incorrect information.",
    "Күмәнді немесе қате ақпаратты қарап шығыңыз.",
    "Маълумоти шубҳанок ё нодурустро баррасӣ кунед.",
    "Şübheli ýa-da nädogry maglumatlary gözden geçiriň.",
    "Шектүү же туура эмес маалыматты карап чыгыңыз.",
    "شکمن یا ناسم معلومات وڅېړئ."
  ],
  [
    "Shikoyatlar yo‘q.",
    "Жалоб нет.",
    "No reports.",
    "Шағымдар жоқ.",
    "Шикоят нест.",
    "Şikaýat ýok.",
    "Даттануулар жок.",
    "راپورونه نشته."
  ],
  [
    "Ko‘rib chiqildi",
    "Рассмотрено",
    "Reviewed",
    "Қаралды",
    "Баррасӣ шуд",
    "Seredildi",
    "Каралды",
    "وکتل شو"
  ],
  [
    "Joylashuv",
    "Местоположение",
    "Location",
    "Орналасқан жер",
    "Ҷойгиршавӣ",
    "Ýerleşýän ýeri",
    "Жайгашкан жер",
    "ځای"
  ],
  [
    "Xaritani bosib aniq nuqtani belgilang.",
    "Нажмите на карту, чтобы отметить точку.",
    "Tap the map to mark an exact point.",
    "Нақты нүктені белгілеу үшін картаны басыңыз.",
    "Барои нишон додани нуқтаи дақиқ харитаро пахш кунед.",
    "Takyk nokady bellemek üçin karta basyň.",
    "Так чекитти белгилөө үчүн картаны басыңыз.",
    "د دقیق ځای نښه کولو لپاره نقشه کېکاږئ."
  ],
  [
    "Hozirgi joylashuv",
    "Текущее местоположение",
    "Current location",
    "Ағымдағы орналасқан жер",
    "Ҷойгиршавии ҷорӣ",
    "Häzirki ýerleşýän ýeri",
    "Учурдагы жайгашкан жер",
    "اوسنی ځای"
  ],
  [
    "Xizmat, mahsulot, do‘kon yoki manzil...",
    "Услуга, товар, магазин или адрес...",
    "Service, product, store or address...",
    "Қызмет, тауар, дүкен немесе мекенжай...",
    "Хизмат, маҳсулот, мағоза ё суроға...",
    "Hyzmat, haryt, dükan ýa-da salgy...",
    "Кызмат, товар, дүкөн же дарек...",
    "خدمت، محصول، پلورنځی یا پته..."
  ],
  [
    "Xizmat, mahsulot yoki manzil qidiring",
    "Найти услугу, товар или адрес",
    "Search services, products or addresses",
    "Қызмет, тауар немесе мекенжай іздеу",
    "Ҷустуҷӯи хизмат, маҳсулот ё суроға",
    "Hyzmat, haryt ýa-da salgy gözläň",
    "Кызмат, товар же дарек издөө",
    "خدمت، محصول یا پته ولټوئ"
  ],
  [
    "Saralash",
    "Сортировка",
    "Sort",
    "Сұрыптау",
    "Мураттабсозӣ",
    "Tertiplemek",
    "Иреттөө",
    "ترتیب"
  ],
  [
    "Menyuni ochish",
    "Открыть меню",
    "Open menu",
    "Мәзірді ашу",
    "Кушодани меню",
    "Menýuny açmak",
    "Менюну ачуу",
    "مینو پرانیزئ"
  ],
  [
    "Bildirishnomalar",
    "Уведомления",
    "Notifications",
    "Хабарламалар",
    "Огоҳӣ",
    "Habarlar",
    "Билдирүүлөр",
    "خبرتیاوې"
  ],
  [
    "Sevimlilarga qo‘shish",
    "Добавить в избранное",
    "Add to favorites",
    "Таңдаулыларға қосу",
    "Илова ба маҳбубҳо",
    "Halanlaryma goş",
    "Тандалмаларга кошуу",
    "خوښې ته زیات کړئ"
  ],
  [
    "Tafsilotlari",
    "Подробности",
    "Details",
    "Толығырақ",
    "Тафсилот",
    "Jikme-jiklikler",
    "Кененирээк",
    "جزئیات"
  ],
  [
    "Oynani yopish",
    "Закрыть окно",
    "Close window",
    "Терезені жабу",
    "Пӯшидани равзана",
    "Penjiräni ýapmak",
    "Терезени жабуу",
    "کړکۍ وتړئ"
  ],
  [
    "Masalan, Ali Valiyev",
    "Например, Иван Иванов",
    "e.g. Alex Smith",
    "Мысалы, Әли Әлиев",
    "Масалан, Али Валӣ",
    "Mysal üçin, Aman Amanow",
    "Мисалы, Али Алиев",
    "لکه احمد خان"
  ],
  [
    "Masalan, Termiz Avto Ehtiyot Qismlari",
    "Например, Автозапчасти Термез",
    "e.g. Termiz Auto Parts",
    "Мысалы, Termiz авто бөлшектері",
    "Масалан, Қисмҳои автомобилии Термез",
    "Mysal üçin, Termiz awto ätiýaçlyk şaýlary",
    "Мисалы, Термез авто тетиктери",
    "لکه د ترمذ د موټرو پرزې"
  ],
  [
    "Ko‘cha, mo‘ljal, Termiz",
    "Улица, ориентир, Термез",
    "Street, landmark, Termiz",
    "Көше, бағдар, Термез",
    "Кӯча, нишона, Термез",
    "Köçe, nyşan, Termiz",
    "Көчө, белги, Термез",
    "کوڅه، نښه، ترمذ"
  ],
  [
    "Tajriba va fikringiz...",
    "Ваш опыт и отзыв...",
    "Your experience and review...",
    "Тәжірибеңіз бен пікіріңіз...",
    "Таҷриба ва назари шумо...",
    "Tejribäňiz we synyňyz...",
    "Тажрыйбаңыз жана пикириңиз...",
    "ستاسو تجربه او نظر..."
  ],
  [
    "Mahsulot tavsifi, shartlar yoki xizmat tafsilotlari...",
    "Описание товара, условия или детали услуги...",
    "Product description, terms or service details...",
    "Тауар сипаттамасы, шарттар немесе қызмет мәліметтері...",
    "Тавсифи маҳсулот, шартҳо ё тафсилоти хизмат...",
    "Harydyň beýany, şertler ýa-da hyzmat jikme-jiklikleri...",
    "Товардын сүрөттөмөсү, шарттар же кызматтын маалыматы...",
    "د محصول تشریح، شرطونه یا د خدمت جزئیات..."
  ],
  [
    "Muammoni qisqacha tushuntiring...",
    "Кратко опишите проблему...",
    "Briefly describe the issue...",
    "Мәселені қысқаша түсіндіріңіз...",
    "Мушкилро мухтасар шарҳ диҳед...",
    "Meseläni gysgaça düşündiriň...",
    "Маселени кыскача түшүндүрүңүз...",
    "ستونزه په لنډ ډول بیان کړئ..."
  ],
  [
    "Avtomobil modeli yoki kerakli xizmat...",
    "Модель автомобиля или нужная услуга...",
    "Vehicle model or required service...",
    "Көлік моделі немесе қажетті қызмет...",
    "Модели мошин ё хизматрасонии лозим...",
    "Awtoulagyň modeli ýa-da gerek hyzmat...",
    "Унаанын модели же керектүү кызмат...",
    "د موټر ماډل یا اړین خدمت..."
  ],
  [
    "Xizmat / shoxobcha / mahsulot nomi",
    "Название услуги / точки / товара",
    "Service / location / product name",
    "Қызмет / нысан / тауар атауы",
    "Номи хизмат / нуқта / маҳсулот",
    "Hyzmat / nokat / haryt ady",
    "Кызмат / жай / товар аталышы",
    "د خدمت / ځای / محصول نوم"
  ],
  [
    "Mahsulot nomi",
    "Название товара",
    "Product name",
    "Тауар атауы",
    "Номи маҳсулот",
    "Harydyň ady",
    "Товардын аталышы",
    "د محصول نوم"
  ],
  [
    "Yozuvni tahrirlash",
    "Редактировать запись",
    "Edit listing",
    "Жазбаны өңдеу",
    "Таҳрири сабт",
    "Ýazgyny redaktirlemek",
    "Жазууну түзөтүү",
    "ثبت سمول"
  ],
  [
    "Yangi xizmat yoki mahsulot",
    "Новая услуга или товар",
    "New service or product",
    "Жаңа қызмет немесе тауар",
    "Хизмат ё маҳсулоти нав",
    "Täze hyzmat ýa-da haryt",
    "Жаңы кызмат же товар",
    "نوی خدمت یا محصول"
  ],
  [
    "Narx: arzondan",
    "Цена: сначала дешёвые",
    "Price: lowest first",
    "Баға: арзандан",
    "Нарх: аз арзон",
    "Baha: arzandan",
    "Баа: арзандан",
    "بیه: تر ټولو ارزانه"
  ],
  [
    "Aloqa telefoni",
    "Контактный телефон",
    "Contact phone",
    "Байланыс телефоны",
    "Телефони тамос",
    "Habarlaşmak üçin telefon",
    "Байланыш телефону",
    "د اړیکې تلیفون"
  ],
  [
    "Hisobingiz tasdiqlandi. Biznes ma’lumotlari tekshiruv holatida.",
    "Ваш аккаунт подтверждён. Данные бизнеса ожидают проверки.",
    "Your account is verified. Business details are under review.",
    "Есептік жазбаңыз расталды. Бизнес деректері тексерілуде.",
    "Ҳисоби шумо тасдиқ шуд. Маълумоти тиҷорат дар ҳоли санҷиш аст.",
    "Hasabyňyz tassyklandy. Biznes maglumatlary barlagda.",
    "Каттоо эсебиңиз ырасталды. Бизнес маалыматы текшерилүүдө.",
    "ستاسو حساب تایید شو. د کاروبار معلومات تر ارزونې لاندې دي."
  ],
  [
    "BARAKA hisobingizga muvaffaqiyatli kirdingiz.",
    "Вы успешно вошли в BARAKA.",
    "You have successfully signed in to BARAKA.",
    "BARAKA жүйесіне сәтті кірдіңіз.",
    "Шумо ба BARAKA бомуваффақият ворид шудед.",
    "BARAKA ulgamyna üstünlikli girdiňiz.",
    "BARAKA системасына ийгиликтүү кирдиңиз.",
    "تاسو په بریالیتوب سره باراکا ته ننوتلئ."
  ],
  [
    "Davom etishdan oldin xavfsizlik tekshiruvini bajaring.",
    "Пройдите проверку безопасности, чтобы продолжить.",
    "Complete the security check to continue.",
    "Жалғастыру үшін қауіпсіздік тексеруінен өтіңіз.",
    "Барои идома санҷиши амниятиро гузаред.",
    "Dowam etmezden ozal howpsuzlyk barlagyndan geçiň.",
    "Улантуу үчүн коопсуздук текшерүүсүнөн өтүңүз.",
    "د دوام لپاره امنیتي ازموینه بشپړه کړئ."
  ],
  [
    "SMS orqali kelgan 6–8 xonali tasdiqlash kodini kiriting.",
    "Введите код подтверждения из 6–8 цифр из SMS.",
    "Enter the 6–8 digit verification code sent by SMS.",
    "SMS арқылы келген 6–8 таңбалы растау кодын енгізіңіз.",
    "Рамзи тасдиқи 6–8 рақамаи SMS-ро ворид кунед.",
    "SMS arkaly gelen 6–8 belgili tassyklama koduny giriziň.",
    "SMS аркылуу келген 6–8 орундуу ырастоо кодун киргизиңиз.",
    "د SMS له لارې راغلی ۶–۸ عددي تایید کوډ ولیکئ."
  ],
  [
    "SMS tasdiqlash faqat Supabase ulanganida ishlaydi.",
    "Подтверждение SMS работает только при подключённом Supabase.",
    "SMS verification works only when Supabase is connected.",
    "SMS растауы Supabase қосылғанда ғана жұмыс істейді.",
    "Тасдиқи SMS танҳо ҳангоми пайваст будани Supabase кор мекунад.",
    "SMS tassyklamasy diňe Supabase birikdirilende işleýär.",
    "SMS ырастоо Supabase туташканда гана иштейт.",
    "د SMS تایید یوازې هغه وخت کار کوي چې Supabase وصل وي."
  ],
  [
    "Bu telefon bilan demo profil mavjud. Kirish bo‘limidan foydalaning.",
    "Для этого номера уже есть демо-профиль. Перейдите ко входу.",
    "A demo profile already exists for this phone. Please sign in.",
    "Бұл телефонда демо профиль бар. Кіру бөлімін пайдаланыңыз.",
    "Барои ин рақам профили демо мавҷуд аст. Ба бахши воридшавӣ гузаред.",
    "Bu telefon üçin demo profil bar. Giriş bölüminden peýdalanyň.",
    "Бул телефон үчүн демо профиль бар. Кирүү бөлүмүн колдонуңуз.",
    "د دې شمېرې لپاره ډیمو حساب شته. د ننوتلو برخه وکاروئ."
  ],
  [
    "Telefon raqamini to‘g‘ri kiriting.",
    "Введите правильный номер телефона.",
    "Enter a valid phone number.",
    "Телефон нөмірін дұрыс енгізіңіз.",
    "Рақами телефонро дуруст ворид кунед.",
    "Dogry telefon belgisini giriziň.",
    "Телефон номерин туура киргизиңиз.",
    "سم د تلیفون شمېره ولیکئ."
  ],
  [
    "Parol kamida 8 ta belgidan iborat bo‘lishi kerak.",
    "Пароль должен содержать не менее 8 символов.",
    "Password must be at least 8 characters.",
    "Құпиясөз кемінде 8 таңбадан тұруы керек.",
    "Гузарвожа бояд ҳадди ақал 8 аломат дошта бошад.",
    "Açar sözi azyndan 8 belgiden ybarat bolmaly.",
    "Сырсөз кеминде 8 белгиден турушу керек.",
    "پټنوم باید لږ تر لږه ۸ توري ولري."
  ],
  [
    "Bu raqam bilan ushbu brauzerda demo profil topilmadi. Avval ro‘yxatdan o‘ting.",
    "В этом браузере не найден демо-профиль для номера. Сначала зарегистрируйтесь.",
    "No demo profile for this number was found in this browser. Please register first.",
    "Бұл нөмірге осы браузерде демо профиль табылмады. Алдымен тіркеліңіз.",
    "Дар ин браузер профили демо барои ин рақам ёфт нашуд. Аввал сабти ном кунед.",
    "Bu belgä degişli demo profil şu brauzerde tapylmady. Ilki hasaba alyň.",
    "Бул номерге демо профиль бул браузерден табылган жок. Адегенде катталыңыз.",
    "په دې براوزر کې د دې شمېرې ډیمو حساب ونه موندل شو. لومړی راجستر شئ."
  ],
  [
    "Demo profilga kirdingiz. Parol serverda tekshirilmaydi.",
    "Вы вошли в демо-профиль. Пароль не проверяется сервером.",
    "You signed in to a demo profile. The password is not verified by a server.",
    "Демо профильге кірдіңіз. Құпиясөз серверде тексерілмейді.",
    "Шумо ба профили демо ворид шудед. Гузарвожа дар сервер санҷида намешавад.",
    "Demo profiline girdiňiz. Açar sözi serwerde barlanmaýar.",
    "Демо профилге кирдиңиз. Сырсөз серверде текшерилбейт.",
    "تاسو ډیمو حساب ته ننوتلئ. پټنوم په سرور کې نه تاییدېږي."
  ],
  [
    "Autentifikatsiya vaqtida noma’lum xato yuz berdi.",
    "Во время аутентификации произошла неизвестная ошибка.",
    "An unknown authentication error occurred.",
    "Аутентификация кезінде белгісіз қате болды.",
    "Ҳангоми тасдиқи шахсият хатои номаълум рух дод.",
    "Ulanyjyny tassyklamakda näbelli ýalňyşlyk ýüze çykdy.",
    "Аутентификация учурунда белгисиз ката кетти.",
    "د ننوتلو پر مهال نامعلومه تېروتنه رامنځته شوه."
  ],
  [
    "Joylashuv olinmadi. Brauzerda ruxsat bering yoki xaritadan tanlang.",
    "Не удалось получить местоположение. Разрешите доступ в браузере или выберите точку на карте.",
    "Location unavailable. Allow access in your browser or choose a point on the map.",
    "Орналасқан жер анықталмады. Браузерде рұқсат беріңіз немесе картадан таңдаңыз.",
    "Ҷойгиршавӣ гирифта нашуд. Дар браузер иҷозат диҳед ё аз харита интихоб кунед.",
    "Ýerleşýän ýeri alyp bolmady. Brauzerde rugsat beriň ýa-da kartadan saýlaň.",
    "Жайгашкан жер алынган жок. Браузерден уруксат бериңиз же картадан тандаңыз.",
    "ځای ترلاسه نه شو. په براوزر کې اجازه ورکړئ یا له نقشې یې وټاکئ."
  ],
  [
    "Yangi xizmat yoki mahsulot qo‘shish uchun biznes sifatida ro‘yxatdan o‘ting.",
    "Чтобы добавить услугу или товар, зарегистрируйтесь как бизнес.",
    "Register as a business to add a service or product.",
    "Қызмет немесе тауар қосу үшін бизнес ретінде тіркеліңіз.",
    "Барои илова кардани хизмат ё маҳсулот ҳамчун тиҷорат сабти ном кунед.",
    "Hyzmat ýa-da haryt goşmak üçin biznes hökmünde hasaba alyň.",
    "Кызмат же товар кошуу үчүн бизнес катары катталыңыз.",
    "د خدمت یا محصول زیاتولو لپاره د کاروبار په توګه راجستر شئ."
  ],
  [
    "Bu amal faqat biznes kabinetidan bajariladi.",
    "Это действие доступно только из бизнес-кабинета.",
    "This action is available only in the business dashboard.",
    "Бұл әрекет тек бизнес кабинетінен орындалады.",
    "Ин амал танҳо аз панели тиҷорат иҷро мешавад.",
    "Bu amal diňe biznes otagyndan ýerine ýetirilýär.",
    "Бул аракет бизнес кабинетинен гана аткарылат.",
    "دا کار یوازې د سوداګرۍ له ډشبورډ څخه ترسره کېږي."
  ],
  [
    "Xaritani bosib filial yoki do‘kon joylashuvini belgilang.",
    "Нажмите на карту и укажите местоположение филиала или магазина.",
    "Tap the map to set the branch or store location.",
    "Картаны басып, филиал немесе дүкен орнын белгілеңіз.",
    "Харитаро пахш карда, ҷойи филиал ё мағозаро муайян кунед.",
    "Karta basyp, şahamçanyň ýa-da dükanyň ýerleşýän ýerini belläň.",
    "Картаны басып, филиалдын же дүкөндүн ордун белгилеңиз.",
    "نقشه کېکاږئ او د څانګې یا پلورنځي ځای وټاکئ."
  ],
  [
    "Navbat vaqti 0–600 daqiqa oralig‘ida bo‘lishi kerak.",
    "Время ожидания должно быть от 0 до 600 минут.",
    "Queue time must be between 0 and 600 minutes.",
    "Күту уақыты 0–600 минут аралығында болуы керек.",
    "Вақти навбат бояд аз 0 то 600 дақиқа бошад.",
    "Nobat wagty 0–600 minudyň arasynda bolmaly.",
    "Кезек убактысы 0–600 мүнөт аралыгында болушу керек.",
    "د کتار وخت باید د ۰ او ۶۰۰ دقیقو ترمنځ وي."
  ],
  [
    "Kompyuter yoki telefondan rasm yuklash uchun Supabase Storage sozlanishi kerak. Demo rejimida HTTPS rasm havolasidan foydalaning.",
    "Для загрузки фото с компьютера или телефона настройте Supabase Storage. В демо-режиме используйте HTTPS-ссылку на изображение.",
    "Configure Supabase Storage to upload images from a computer or phone. In demo mode, use an HTTPS image URL.",
    "Компьютерден немесе телефоннан сурет жүктеу үшін Supabase Storage бапталуы керек. Демо режимінде HTTPS сілтемесін қолданыңыз.",
    "Барои бор кардани акс аз компютер ё телефон Supabase Storage-ро танзим кунед. Дар демо аз пайванди HTTPS истифода баред.",
    "Kompýuterden ýa-da telefondan surat ýüklemek üçin Supabase Storage sazlaň. Demo tertibinde HTTPS surat salgysyny ulanyň.",
    "Компьютерден же телефондон сүрөт жүктөө үчүн Supabase Storage орнотуңуз. Демо режиминде HTTPS шилтемесин колдонуңуз.",
    "له کمپیوټر یا تلیفون څخه د انځور پورته کولو لپاره Supabase Storage تنظیم کړئ. په ډیمو کې د HTTPS لینک وکاروئ."
  ],
  [
    "Band qilish uchun BARAKA hisobiga kiring.",
    "Чтобы записаться, войдите в аккаунт BARAKA.",
    "Sign in to BARAKA to make a booking.",
    "Жазылу үшін BARAKA есептік жазбасына кіріңіз.",
    "Барои банд кардан ба ҳисоби BARAKA ворид шавед.",
    "Ýazylmak üçin BARAKA hasabyňyza giriň.",
    "Жазылуу үчүн BARAKA эсебине кириңиз.",
    "د بک کولو لپاره باراکا حساب ته ننوځئ."
  ],
  [
    "Baholash uchun BARAKA hisobiga kiring.",
    "Чтобы оставить оценку, войдите в аккаунт BARAKA.",
    "Sign in to BARAKA to leave a rating.",
    "Бағалау үшін BARAKA есептік жазбасына кіріңіз.",
    "Барои баҳо додан ба ҳисоби BARAKA ворид шавед.",
    "Baha bermek üçin BARAKA hasabyňyza giriň.",
    "Баалоо үчүн BARAKA эсебине кириңиз.",
    "د درجه ورکولو لپاره باراکا حساب ته ننوځئ."
  ],
  [
    "Demo e’lonlarga haqiqiy sharh qoldirib bo‘lmaydi. Tasdiqlangan biznes e’lonini tanlang.",
    "Нельзя оставить реальный отзыв на демо-объявление. Выберите объявление подтверждённого бизнеса.",
    "Real reviews cannot be left on demo listings. Choose a verified business listing.",
    "Демо хабарландыруға нақты пікір қалдыруға болмайды. Расталған бизнес хабарландыруын таңдаңыз.",
    "Дар эълони демо назари воқеӣ гузоштан мумкин нест. Эълони тиҷорати тасдиқшударо интихоб кунед.",
    "Demo bildirişlere hakyky syn ýazyp bolmaýar. Tassyklanan biznes bildirişini saýlaň.",
    "Демо жарыяларга чыныгы пикир калтырууга болбойт. Ырасталган бизнес жарыясын тандаңыз.",
    "په ډیمو اعلانونو ریښتینی نظر نه شي پرېښودل کېدای. د تایید شوي کاروبار اعلان وټاکئ."
  ],
  [
    "Bu hisob bilan ushbu nuqtani avval baholagansiz.",
    "Вы уже оценивали эту точку с данного аккаунта.",
    "You have already rated this location with this account.",
    "Бұл есептік жазбамен осы орынды бұрын бағалағансыз.",
    "Шумо қаблан ин нуқтаро бо ин ҳисоб баҳо додаед.",
    "Bu hasap bilen bu nokada öň baha berdiňiz.",
    "Бул эсеп менен бул жерге мурда баа бергенсиз.",
    "تاسو له دې حسابه دا ځای مخکې درجه بندي کړی دی."
  ],
  [
    "Fikringiz qabul qilindi. Ommaga chiqishidan oldin moderatsiya qilinadi.",
    "Ваш отзыв принят. Перед публикацией он пройдёт модерацию.",
    "Your review was received. It will be moderated before publication.",
    "Пікіріңіз қабылданды. Жарияланар алдында модерациядан өтеді.",
    "Назари шумо қабул шуд. Пеш аз нашр санҷида мешавад.",
    "Synyňyz kabul edildi. Ýerleşdirilmezden öň moderasiýa ediler.",
    "Пикириңиз кабыл алынды. Жарыяланганга чейин текшерилет.",
    "ستاسو نظر ومنل شو. له خپرېدو مخکې به وارزول شي."
  ],
  [
    "Yo‘l-yordam so‘rovi uchun BARAKA hisobiga kiring.",
    "Чтобы запросить помощь на дороге, войдите в BARAKA.",
    "Sign in to BARAKA to request roadside assistance.",
    "Жол көмегін сұрау үшін BARAKA жүйесіне кіріңіз.",
    "Барои дархости ёрии роҳ ба BARAKA ворид шавед.",
    "Ýol kömegini soramak üçin BARAKA hasabyňyza giriň.",
    "Жол жардамын суроо үчүн BARAKAга кириңиз.",
    "د سړک غاړې مرستې غوښتلو لپاره باراکا ته ننوځئ."
  ],
  [
    "Shikoyat yuborish uchun BARAKA hisobiga kiring.",
    "Чтобы отправить жалобу, войдите в BARAKA.",
    "Sign in to BARAKA to submit a report.",
    "Шағым жіберу үшін BARAKA жүйесіне кіріңіз.",
    "Барои шикоят фиристодан ба BARAKA ворид шавед.",
    "Şikaýat ibermek üçin BARAKA hasabyňyza giriň.",
    "Даттануу жөнөтүү үчүн BARAKAга кириңиз.",
    "د راپور لېږلو لپاره باراکا ته ننوځئ."
  ],
  [
    "Buyurtma topilmadi.",
    "Заказ не найден.",
    "Booking not found.",
    "Тапсырыс табылмады.",
    "Фармоиш ёфт нашуд.",
    "Sargyt tapylmady.",
    "Буйрутма табылган жок.",
    "سپارښتنه ونه موندل شوه."
  ],
  [
    "Buyurtma holati yangilandi.",
    "Статус заказа обновлён.",
    "Booking status updated.",
    "Тапсырыс күйі жаңартылды.",
    "Ҳолати фармоиш нав шуд.",
    "Sargydyň ýagdaýy täzelendi.",
    "Буйрутманын абалы жаңыртылды.",
    "د سپارښتنې حالت تازه شو."
  ],
  [
    "Yopish",
    "Закрыть",
    "Close",
    "Жабу",
    "Пӯшидан",
    "Ýapmak",
    "Жабуу",
    "تړل"
  ],
  [
    "BARAKA BONUS",
    "БОНУСЫ BARAKA",
    "BARAKA BONUS",
    "BARAKA БОНУСТАРЫ",
    "БОНУСҲОИ BARAKA",
    "BARAKA BONUS",
    "BARAKA БОНУСТАРЫ",
    "د باراکا بونسونه"
  ],
  [
    "© 2026 BARAKA. Dastlabki demo versiya.",
    "© 2026 BARAKA. Первая демо-версия.",
    "© 2026 BARAKA. Initial demo version.",
    "© 2026 BARAKA. Алғашқы демо нұсқа.",
    "© 2026 BARAKA. Нусхаи ибтидоии демо.",
    "© 2026 BARAKA. Ilkinji demo wersiýasy.",
    "© 2026 BARAKA. Алгачкы демо версия.",
    "© 2026 BARAKA. لومړنۍ ډیمو نسخه."
  ],
  [
    "Rad etildi",
    "Отклонено",
    "Rejected",
    "Қабылданбады",
    "Рад шуд",
    "Ret edildi",
    "Четке кагылды",
    "رد شو"
  ],
  [
    "Filial",
    "Филиал",
    "Branch",
    "Филиал",
    "Филиал",
    "Şahamça",
    "Филиал",
    "څانګه"
  ],
  [
    "Tasdiqlangan demo yozuv",
    "Подтверждённая демо-запись",
    "Verified demo listing",
    "Расталған демо жазба",
    "Сабти демо тасдиқшуда",
    "Tassyklanan demo ýazgy",
    "Ырасталган демо жазуу",
    "تایید شوی ډیمو ثبت"
  ],
  [
    "Rad etilgan demo yozuv",
    "Отклонённая демо-запись",
    "Rejected demo listing",
    "Қабылданбаған демо жазба",
    "Сабти демо радшуда",
    "Ret edilen demo ýazgy",
    "Четке кагылган демо жазуу",
    "رد شوی ډیمو ثبت"
  ],
  [
    "Moderatsiya kutilmoqda",
    "Ожидает модерации",
    "Pending moderation",
    "Модерация күтілуде",
    "Интизори санҷиш",
    "Moderasiýa garaşýar",
    "Модерация күтүлүүдө",
    "د ارزونې په تمه"
  ],
  [
    "Asosiy navigatsiya",
    "Основная навигация",
    "Main navigation",
    "Негізгі навигация",
    "Паймоиши асосӣ",
    "Esasy nawigasiýa",
    "Негизги навигация",
    "اصلي نیویګیشن"
  ],
  [
    "BARAKA bosh sahifa",
    "Главная страница BARAKA",
    "BARAKA home page",
    "BARAKA басты беті",
    "Саҳифаи асосии BARAKA",
    "BARAKA baş sahypasy",
    "BARAKA башкы бети",
    "د باراکا کورپاڼه"
  ],
  [
    "Xabarni yopish",
    "Закрыть сообщение",
    "Close message",
    "Хабарды жабу",
    "Пӯшидани паём",
    "Habary ýapmak",
    "Билдирүүнү жабуу",
    "پیغام بند کړئ"
  ],
  [
    "Ta natija",
    "результатов",
    "results",
    "нәтиже",
    "натиҷа",
    "netije",
    "жыйынтык",
    "پایلې"
  ],
  [
    " ball",
    " баллов",
    " points",
    " ұпай",
    " хол",
    " bal",
    " упай",
    " نمرې"
  ],
  [
    "daqiqa",
    "минут",
    "minutes",
    "минут",
    "дақиқа",
    "minut",
    "мүнөт",
    "دقیقې"
  ],
  [
    "Muvaffaqiyatli",
    "Успешно",
    "Successful",
    "Сәтті",
    "Муваффақиятнок",
    "Üstünlikli",
    "Ийгиликтүү",
    "بریالی"
  ],
  [
    "Supabase sessiyasini tekshirib bo‘lmadi.",
    "Не удалось проверить сессию Supabase.",
    "Could not verify the Supabase session.",
    "Supabase сессиясын тексеру мүмкін болмады.",
    "Санҷидани сессияи Supabase муяссар нашуд.",
    "Supabase sessiýasyny barlap bolmady.",
    "Supabase сессиясын текшерүү мүмкүн болгон жок.",
    "د Supabase ناسته تایید نه شوه."
  ],
  [
    "BARAKA hisobidan chiqdingiz.",
    "Вы вышли из аккаунта BARAKA.",
    "You have signed out of BARAKA.",
    "BARAKA есептік жазбасынан шықтыңыз.",
    "Шумо аз ҳисоби BARAKA баромадед.",
    "BARAKA hasabyndan çykdyňyz.",
    "BARAKA эсебинен чыктыңыз.",
    "تاسو له باراکا حسابه ووتلئ."
  ],
  [
    "Telefon tasdiqlandi, lekin foydalanuvchi sessiyasi olinmadi.",
    "Телефон подтверждён, но сессию пользователя получить не удалось.",
    "Phone verified, but the user session could not be retrieved.",
    "Телефон расталды, бірақ пайдаланушы сессиясы алынбады.",
    "Телефон тасдиқ шуд, аммо сессияи истифодабаранда гирифта нашуд.",
    "Telefon tassyklandy, ýöne ulanyjy sessiýasyny alyp bolmady.",
    "Телефон ырасталды, бирок колдонуучу сессиясы алынган жок.",
    "تلیفون تایید شو، خو د کارن ناسته ترلاسه نه شوه."
  ],
  [
    "Bildirishnoma serverga yuborilmadi:",
    "Не удалось отправить уведомление на сервер:",
    "Notification could not be sent to the server:",
    "Хабарлама серверге жіберілмеді:",
    "Огоҳӣ ба сервер фиристода нашуд:",
    "Habarnama serwere iberilmedi:",
    "Билдирүү серверге жөнөтүлгөн жок:",
    "خبرتیا سرور ته ونه لېږل شوه:"
  ],
  [
    "Profil ma’lumotlarini yuklashda xato:",
    "Ошибка загрузки данных профиля:",
    "Error loading profile data:",
    "Профиль деректерін жүктеу қатесі:",
    "Хатои бор кардани маълумоти профил:",
    "Profil maglumatlaryny ýüklände ýalňyşlyk:",
    "Профиль маалыматын жүктөөдө ката:",
    "د پروفایل معلوماتو په پورته کولو کې تېروتنه:"
  ],
  [
    "Katalog bazadan yuklanmadi:",
    "Не удалось загрузить каталог из базы:",
    "Could not load the catalog from the database:",
    "Каталог дерекқордан жүктелмеді:",
    "Феҳрист аз пойгоҳи додаҳо бор нашуд:",
    "Katalog maglumatlar bazasyndan ýükläp bolmady:",
    "Каталог базадан жүктөлгөн жок:",
    "کتلاګ له ډیټابېس څخه پورته نه شو:"
  ],
  [
    "Shaxsiy ma’lumotlar yuklanmadi:",
    "Не удалось загрузить личные данные:",
    "Personal data could not be loaded:",
    "Жеке деректер жүктелмеді:",
    "Маълумоти шахсӣ бор карда нашуд:",
    "Şahsy maglumatlar ýükläp bolmady:",
    "Жеке маалыматтар жүктөлгөн жок:",
    "شخصي معلومات پورته نه شول:"
  ],
  [
    "Sharhlarni yuklashda xato:",
    "Ошибка загрузки отзывов:",
    "Error loading reviews:",
    "Пікірлерді жүктеу қатесі:",
    "Хатои бор кардани андешаҳо:",
    "Synlary ýüklände ýalňyşlyk:",
    "Пикирлерди жүктөөдө ката:",
    "د نظرونو په پورته کولو کې تېروتنه:"
  ],
  [
    "Hisobdan chiqishda xato:",
    "Ошибка выхода из аккаунта:",
    "Error signing out:",
    "Шығу кезінде қате:",
    "Хатои баромадан аз ҳисоб:",
    "Hasapdan çykmakda ýalňyşlyk:",
    "Аккаунттан чыгууда ката:",
    "له حسابه د وتلو تېروتنه:"
  ],
  [
    "Tilni tanlang",
    "Выберите язык",
    "Select language",
    "Тілді таңдаңыз",
    "Забони худро интихоб кунед",
    "Dil saýlaň",
    "Тилди тандаңыз",
    "ژبه وټاکئ"
  ]
];

const DICTIONARY = new Map(ROWS.map(([source,...translated]) => [source, Object.fromEntries(['ru','en','kk','tg','tk','ky','ps'].map((code,index)=>[code,translated[index]]))]));
const SOURCE_TEXT = new WeakMap();
const LAST_TEXT = new WeakMap();
const SOURCE_ATTRIBUTES = new WeakMap();
const LAST_ATTRIBUTES = new WeakMap();

function normalize(value) {
  return String(value ?? '').replace(/\s+/g,' ').trim();
}

const REVERSE = Object.fromEntries(['ru','en','kk','tg','tk','ky','ps'].map(code => [code, new Map(ROWS.map(([source,...translated]) => [normalize(translated[['ru','en','kk','tg','tk','ky','ps'].indexOf(code)]), source]).filter(([text]) => text))]));

export { LANGUAGES };

export function readLanguage() {
  try {
    const saved = localStorage.getItem('baraka.language');
    return LANGUAGES.some(item => item.code === saved) ? saved : 'uz';
  } catch { return 'uz'; }
}

export function translateText(value, language='uz') {
  const source = normalize(value);
  if (!source || language==='uz') return value;
  return DICTIONARY.get(source)?.[language] || value;
}

function localizeTextNode(node, language) {
  const current = node.nodeValue;
  let source = SOURCE_TEXT.get(node);
  const last = LAST_TEXT.get(node);
  if (last !== undefined && current !== last) {
    const reverse = REVERSE[language]?.get(normalize(current));
    source = reverse || current;
    SOURCE_TEXT.set(node, source);
  } else if (source === undefined) {
    source = current;
    SOURCE_TEXT.set(node, source);
  }
  if (!source.trim()) { LAST_TEXT.set(node,current); return; }
  const leading = source.match(/^\s*/)?.[0] || '';
  const trailing = source.match(/\s*$/)?.[0] || '';
  const core = source.slice(leading.length, source.length-trailing.length || undefined);
  const translated = leading + translateText(core, language) + trailing;
  if (node.nodeValue !== translated) node.nodeValue = translated;
  LAST_TEXT.set(node, translated);
}

function localizeAttribute(element, attribute, language) {
  const current = element.getAttribute(attribute);
  if (current === null) return;
  let sourceMap = SOURCE_ATTRIBUTES.get(element);
  let lastMap = LAST_ATTRIBUTES.get(element);
  if (!sourceMap) { sourceMap = new Map(); SOURCE_ATTRIBUTES.set(element, sourceMap); }
  if (!lastMap) { lastMap = new Map(); LAST_ATTRIBUTES.set(element, lastMap); }
  let source = sourceMap.get(attribute);
  const last = lastMap.get(attribute);
  if (last !== undefined && current !== last) {
    source = REVERSE[language]?.get(normalize(current)) || current;
    sourceMap.set(attribute, source);
  } else if (source === undefined) {
    source = current;
    sourceMap.set(attribute, source);
  }
  const translated = translateText(source, language);
  if (current !== translated) element.setAttribute(attribute, translated);
  lastMap.set(attribute, translated);
}

export function localizeDom(root, language='uz') {
  if (!root || typeof document === 'undefined') return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    const parent = node.parentElement;
    if (!parent || parent.closest('script,style,svg,.leaflet-container,[data-no-translate]')) continue;
    localizeTextNode(node, language);
  }
  const elements = [root, ...root.querySelectorAll('*')];
  for (const element of elements) {
    if (element.closest?.('svg,.leaflet-container,[data-no-translate]')) continue;
    for (const attribute of ['placeholder','aria-label','title']) localizeAttribute(element, attribute, language);
  }
}
