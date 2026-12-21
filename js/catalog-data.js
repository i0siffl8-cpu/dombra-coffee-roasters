/* ==========================================================================
   DOMBRA COFFEE ROASTERS — Реальные лоты (RU + KK + EN) и этапы обжарки
   ========================================================================== */

window.DOMBRA_CONFIG = {
  whatsappPhone: '77022563315',
  phoneDisplay: '+7 702 256 33 15',
  instagramUrl: 'https://www.instagram.com/dombracoffeeroasters/',
  telegramClubUrl: 'https://t.me/dcrspeakingclub',
  threadsUrl: 'https://www.threads.com/@dombracoffeeroasters',
  partnerMapUrl: 'https://2gis.kz/almaty/geo/70000001080319326',
  freeShippingThreshold: 15000
};

window.DOMBRA_ROAST_STAGES = [
  {
    id: 0,
    num: '01',
    temp: 162,
    tag: { ru: '01 · СУШКА', kk: '01 · КЕПТІРУ', en: '01 · DRYING' },
    title: { ru: 'Мягкий прогрев галогеном', kk: 'Галогенмен жұмсақ қыздыру', en: 'Gentle halogen drying' },
    text: {
      ru: 'Засыпаем до 850 г зелёного зерна в электрический ростер. Галоген и конвекция выпаривают влагу изнутри без подгорания.',
      kk: 'Электрлі ростерге 850 г дейін жасыл дән саламыз. Галоген мен конвекция дәнді күйдірмей, ішіндегі артық ылғалды жұмсақ шығарады.',
      en: 'We charge up to 850g of green coffee into our electric roaster. Halogen and convection dry the bean evenly with zero scorching.'
    },
    image: 'assets/brand/real-1.webp',
    imgPos: '78% 45%',
    curveOffset: 760,
    dot: { x: 110, y: 74 }
  },
  {
    id: 1,
    num: '02',
    temp: 186,
    tag: { ru: '02 · СЛАДОСТЬ', kk: '02 · ТӘТТІЛІК', en: '02 · MAILLARD' },
    title: { ru: 'Карамелизация без дыма', kk: 'Түтінсіз карамелизация', en: 'Smoke-free caramelization' },
    text: {
      ru: 'Появляется аромат мёда, тёплого хлеба и какао. Чистый электрический жар сохраняет природную сладость терруара.',
      kk: 'Бал, жаңа піскен нан және какао хош иісі шығады. Таза электр қызуы дәннің табиғи тәттілігін сақтайды.',
      en: 'Aromas of honey, warm toast and cacao emerge. Pure electric heat locks in natural terroir sweetness without gas fumes.'
    },
    image: 'assets/images/coffee-craft.jpg',
    imgPos: '50% 50%',
    curveOffset: 490,
    dot: { x: 245, y: 50 }
  },
  {
    id: 2,
    num: '03',
    temp: 201,
    tag: { ru: '03 · ПЕРВЫЙ КРЭК', kk: '03 · АЛҒАШҚЫ ШЫТЫР', en: '03 · FIRST CRACK' },
    title: { ru: 'Точка ритма — первый крэк', kk: 'Ырғақ сәті — алғашқы шытыр', en: 'First crack — finding rhythm' },
    text: {
      ru: 'Зерно звонко потрескивает. С точностью до 1% регулируем подачу тепла: оставляем сочные ягоды в фильтре или глубину шоколада в эспрессо.',
      kk: 'Дән сыңғырлап жарыла бастайды. Қызуды дәл реттеп, фильтрде жидектің балғындығын, ал эспрессода шоколадтың тереңдігін ашамыз.',
      en: 'The beans crackle open. We fine-tune radiant and air heat to 1% precision — keeping bright fruit for filter or rich cocoa for espresso.'
    },
    image: 'assets/images/espresso-dark.jpg',
    imgPos: '50% 50%',
    curveOffset: 210,
    dot: { x: 385, y: 26 }
  },
  {
    id: 3,
    num: '04',
    temp: 206,
    tag: { ru: '04 · ПРОБА И ПАЧКА', kk: '04 · ДӘМ ТАТУ ЖӘНЕ ҚАПТАУ', en: '04 · CUPPING & BAGGING' },
    title: { ru: 'Охлаждение, проба и клапан', kk: 'Суыту, дәм тату және қаптау', en: 'Cooling, cupping & valve bags' },
    text: {
      ru: 'Быстрое охлаждение, обязательная проба партии и ручная фасовка в фирменные пачки с дегазационным клапаном.',
      kk: 'Жылдам суытамыз, әр партияның дәмін міндетті түрде тексеріп, клапанды фирмалық қаптамаларға қолмен саламыз.',
      en: 'Rapid cooling, mandatory batch cupping and hand-packing into our matte black valve bags.'
    },
    image: 'assets/brand/real-2.webp',
    imgPos: '50% 60%',
    curveOffset: 0,
    dot: { x: 492, y: 16 }
  }
];

window.DOMBRA_PRODUCTS = [
  {
    id: 'ethiopia-natural',
    name: 'Ethiopia Natural',
    origin: { ru: 'ЭФИОПИЯ', kk: 'ЭФИОПИЯ', en: 'ETHIOPIA' },
    region: 'Sidamo Murago',
    category: 'filter',
    categoryLabel: { ru: 'Фильтр / Воронка', kk: 'Фильтр / Воронка', en: 'Filter / Pour-Over' },
    roast: { ru: 'Под фильтр', kk: 'Фильтрге', en: 'Filter Roast' },
    process: { ru: 'Натуральная · 86', kk: 'Табиғи · 86', en: 'Natural · 86 pts' },
    styleNote: {
      ru: 'яркий, ароматный, классический эфиопский фруктово-цветочный профиль',
      kk: 'айқын, хош иісті, классикалық эфиопиялық жеміс-гүл профилі',
      en: 'bright, aromatic, classic Ethiopian fruit & floral profile'
    },
    score: 'SCA 86',
    badge: { ru: 'Хит продаж', kk: 'Хит сорт', en: 'Flagship Lot' },
    packTheme: 'dark',
    color: '#7c3aed',
    chromaA: '#a855f7',
    chromaB: '#38bdf8',
    photo: 'assets/brand/ethiopia-real.webp',
    imgPos: '50% 50%',
    useFullPhoto: true,
    notes: {
      ru: ['Тёмные ягоды', 'Мандарин', 'Лаванда', 'Какао'],
      kk: ['Қара жидектер', 'Мандарин', 'Лаванда', 'Какао'],
      en: ['Dark berries', 'Mandarin', 'Lavender', 'Cacao']
    },
    taste: { acidity: 84, sweetness: 90, body: 66 },
    compass: { x: 74, y: 20 },
    brewMethods: ['filter', 'universal'],
    flavorProfile: 'floral',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 6500, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 22100, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Воронка V60 / Chemex', 'Аэропресс', 'Френч-пресс'],
      kk: ['Дән күйінде', 'Воронка V60 / Chemex', 'Аэропресс', 'Френч-пресс'],
      en: ['Whole Bean', 'Pour-Over V60 / Chemex', 'AeroPress', 'French Press']
    },
    description: {
      ru: 'Яркий, ароматный, классический эфиопский фруктово-цветочный профиль. В чашке — тёмные ягоды, сладкий мандарин, лёгкая лаванда и тёплое послевкусие какао.',
      kk: 'Айқын, хош иісті классикалық эфиопиялық жеміс-гүл профилі. Шыныаяқта қара жидектер, тәтті мандарин, жеңіл лаванда және жұмсақ какао дәмі ашылады.',
      en: 'Bright, aromatic, classic Ethiopian fruit-and-floral cup. Dark berries, sweet mandarin, delicate lavender and a smooth cacao finish.'
    },
    recipe: {
      ru: 'V60: 15 г кофе / 250 мл воды (93°C). 40 мл предсмачивание 35 сек, затем 3 ровных вливания до 2:45.',
      kk: 'V60: 15 г кофе / 250 мл су (93°C). Алдымен 40 мл сумен 35 секунд жібітіп, 2:45-ке дейін 3 рет біркелкі құйыңыз.',
      en: 'V60: 15g coffee / 250ml water (93°C). 40ml bloom for 35s, then 3 steady pours finishing around 2:45.'
    }
  },
  {
    id: 'nicaragua-natural',
    name: 'Nicaragua Limoncillo',
    origin: { ru: 'НИКАРАГУА', kk: 'НИКАРАГУА', en: 'NICARAGUA' },
    region: 'Fincas Mierisch Limoncillo',
    category: 'filter',
    categoryLabel: { ru: 'Фильтр · Микролот 89', kk: 'Фильтр · Микролот 89', en: 'Filter · 89pt Microlot' },
    roast: { ru: 'Под фильтр', kk: 'Фильтрге', en: 'Filter Roast' },
    process: { ru: 'Натуральная · 89', kk: 'Табиғи · 89', en: 'Natural · 89 pts' },
    styleNote: {
      ru: 'тропический, сложный, шелковистый',
      kk: 'тропикалық, терең, жібектей жұмсақ',
      en: 'tropical, complex, silky'
    },
    score: 'SCA 89',
    badge: { ru: 'Редкий · 89 SCA', kk: 'Сирек · 89 SCA', en: 'Rare · 89 SCA' },
    packTheme: 'dark',
    color: '#16a34a',
    chromaA: '#22c55e',
    chromaB: '#f59e0b',
    photo: 'assets/brand/real-2.webp',
    imgPos: '58% 72%',
    useFullPhoto: true,
    notes: {
      ru: ['Ананас', 'Виски', 'Лакрица', 'Карамель'],
      kk: ['Ананас', 'Виски', 'Мия тамыры', 'Карамель'],
      en: ['Pineapple', 'Whiskey', 'Licorice', 'Caramel']
    },
    taste: { acidity: 80, sweetness: 94, body: 84 },
    compass: { x: 64, y: 58 },
    brewMethods: ['filter', 'universal'],
    flavorProfile: 'fruity',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 7000, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 23800, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Воронка V60 / Chemex', 'Аэропресс', 'Френч-пресс'],
      kk: ['Дән күйінде', 'Воронка V60 / Chemex', 'Аэропресс', 'Френч-пресс'],
      en: ['Whole Bean', 'Pour-Over V60 / Chemex', 'AeroPress', 'French Press']
    },
    description: {
      ru: 'Наш самый высокооценённый лот (89 баллов) с фермы Fincas Mierisch. Тропический, сложный и шелковистый: спелый ананас, благородная нотка виски, лакрица и густая карамель.',
      kk: 'Fincas Mierisch фермасынан әкелінген ең жоғары бағаланған лотымыз (89 балл). Піскен ананас, нәзік виски реңкі, мия және қою карамель — терең әрі жібектей.',
      en: 'Our highest-scoring 89pt microlot from legendary Fincas Mierisch. Tropical, complex and silky with ripe pineapple, subtle whiskey depth, licorice and rich caramel.'
    },
    recipe: {
      ru: 'V60 / Kalita: 15 г / 245 мл (92°C). Дайте чашке чуть остыть — тропики раскроются ещё ярче.',
      kk: 'V60 / Kalita: 15 г / 245 мл (92°C). Аздап суытып ішіңіз — тропикалық тәттілік одан сайын ашылады.',
      en: 'V60 / Kalita: 15g / 245ml (92°C). Let it cool slightly to unlock the full tropical sweetness.'
    }
  },
  {
    id: 'colombia-papayo',
    name: 'Colombia Papayo',
    origin: { ru: 'КОЛУМБИЯ', kk: 'КОЛУМБИЯ', en: 'COLOMBIA' },
    region: 'Papayo · Huila',
    category: 'filter',
    categoryLabel: { ru: 'Фильтр / Воронка', kk: 'Фильтр / Воронка', en: 'Filter / Pour-Over' },
    roast: { ru: 'Под фильтр', kk: 'Фильтрге', en: 'Filter Roast' },
    process: { ru: 'Натуральная', kk: 'Табиғи өңдеу', en: 'Natural Process' },
    styleNote: {
      ru: 'сочный, ягодный, сладкий и чистый',
      kk: 'шырынды, жидекті, тәтті әрі таза',
      en: 'juicy, berry-forward, sweet & clean'
    },
    score: { ru: 'Хит V60', kk: 'V60 хиті', en: 'V60 Hit' },
    badge: { ru: 'Сочные ягоды', kk: 'Шырынды жидек', en: 'Juicy Berries' },
    packTheme: 'dark',
    color: '#dc3538',
    chromaA: '#ef4444',
    chromaB: '#fbbf24',
    photo: 'assets/brand/real-5.webp',
    imgPos: '50% 62%',
    useFullPhoto: false,
    notes: {
      ru: ['Малина', 'Мандарин', 'Манго'],
      kk: ['Таңқурай', 'Мандарин', 'Манго'],
      en: ['Raspberry', 'Mandarin', 'Mango']
    },
    taste: { acidity: 86, sweetness: 92, body: 72 },
    compass: { x: 54, y: 27 },
    brewMethods: ['filter'],
    flavorProfile: 'fruity',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 6000, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 20400, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Воронка V60 / Chemex', 'Аэропресс', 'Колд-брю'],
      kk: ['Дән күйінде', 'Воронка V60 / Chemex', 'Аэропресс', 'Колд-брю'],
      en: ['Whole Bean', 'Pour-Over V60 / Chemex', 'AeroPress', 'Cold Brew']
    },
    description: {
      ru: 'Десертная, искристая Колумбия. Пахнет свежей малиной и спелым манго, при остывании выходит сладкий мандарин без резкой кислоты.',
      kk: 'Десерт секілді шырынды Колумбия. Балғын таңқурай мен піскен манго хош иісі бар, суыған сайын тәтті мандарин дәмі білінеді.',
      en: 'Vibrant, dessert-like Colombian natural. Smells of fresh raspberry and ripe mango, cooling into sweet mandarin with zero harsh acidity.'
    },
    recipe: {
      ru: 'V60: 16 г кофе / 250 мл воды (92°C). Отлично работает и в летнем айс-фильтре со льдом.',
      kk: 'V60: 16 г кофе / 250 мл су (92°C). Мұз қосылған айс-фильтр ретінде де өте дәмді.',
      en: 'V60: 16g coffee / 250ml water (92°C). Also shines brewed over ice as Japanese iced filter.'
    }
  },
  {
    id: 'rhythm-blend',
    name: 'Rhythm Blend',
    origin: { ru: 'RHYTHM BLEND', kk: 'RHYTHM BLEND', en: 'RHYTHM BLEND' },
    region: 'Signature Espresso',
    category: 'espresso',
    categoryLabel: { ru: 'Эспрессо / Турка / Молоко', kk: 'Эспрессо / Турка / Сүтпен', en: 'Espresso / Milk / Cezve' },
    roast: { ru: 'Под эспрессо', kk: 'Эспрессоға', en: 'Espresso Roast' },
    process: { ru: 'Натуральная · Бленд', kk: 'Табиғи · Бленд', en: 'Natural · Signature Blend' },
    styleNote: {
      ru: 'плотный, шоколадно-карамельный, сбалансированный',
      kk: 'қою, шоколад-карамельді, үйлесімді',
      en: 'rich, chocolate-caramel, deeply balanced'
    },
    score: { ru: 'Хит дома', kk: 'Үй хиті', en: 'Home Hit' },
    badge: { ru: 'Для молока и дома', kk: 'Сүт пен үйге', en: 'House Favorite' },
    packTheme: 'dark',
    color: '#c87941',
    chromaA: '#f59e0b',
    chromaB: '#ec4899',
    photo: 'assets/images/drip-morning.jpg',
    imgPos: '50% 50%',
    useFullPhoto: false,
    notes: {
      ru: ['Шоколад', 'Карамель', 'Ягоды'],
      kk: ['Шоколад', 'Карамель', 'Жидектер'],
      en: ['Chocolate', 'Caramel', 'Berries']
    },
    taste: { acidity: 44, sweetness: 90, body: 92 },
    compass: { x: 24, y: 76 },
    brewMethods: ['espresso', 'turka', 'universal'],
    flavorProfile: 'chocolate',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 6000, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 20400, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Эспрессо', 'Турка / Джезва', 'Гейзерная', 'Кофемашина'],
      kk: ['Дән күйінде', 'Эспрессо', 'Турка / Джезва', 'Гейзерлі', 'Кофемашина'],
      en: ['Whole Bean', 'Espresso', 'Cezve / Turkish', 'Moka Pot', 'Auto Machine']
    },
    description: {
      ru: 'Наш фирменный бленд на каждый день. Плотный, шоколадно-карамельный, с мягкой ягодной сладостью — не теряется в капучино и отлично варится в турке.',
      kk: 'Күнделікті ішуге арналған фирмалық блендіміз. Қою шоколад пен карамель дәмі, жұмсақ жидек тәттілігі — капучино мен туркада өте жақсы ашылады.',
      en: 'Our everyday signature blend. Velvety chocolate and caramel with a subtle berry sweetness — cuts cleanly through milk and brews wonderfully in a cezve.'
    },
    recipe: {
      ru: 'Эспрессо: 18 г → 36 г за 27–29 сек (93°C). В турке: 9 г на 90 мл прохладной воды.',
      kk: 'Эспрессо: 18 г → 36 г, 27–29 секунд (93°C). Туркада: 90 мл салқын суға 9 г кофе.',
      en: 'Espresso: 18g in → 36g out in 27–29s (93°C). Cezve: 9g per 90ml cool water.'
    }
  },
  {
    id: 'colombia-excelso',
    name: 'Colombia Excelso',
    origin: { ru: 'КОЛУМБИЯ', kk: 'КОЛУМБИЯ', en: 'COLOMBIA' },
    region: 'Excelso · Washed',
    category: 'filter',
    categoryLabel: { ru: 'Фильтр / Универсал', kk: 'Фильтр / Әмбебап', en: 'Filter / Everyday' },
    roast: { ru: 'Светло-средняя', kk: 'Орташа жеңіл', en: 'Light-Medium' },
    process: { ru: 'Мытая', kk: 'Жуылған өңдеу', en: 'Washed Process' },
    styleNote: {
      ru: 'чистый, понятный и сладкий на каждый день',
      kk: 'таза, түсінікті, күнделікті тәтті дәм',
      en: 'clean, approachable everyday sweetness'
    },
    score: { ru: 'Баланс', kk: 'Теңгерім', en: 'Balanced' },
    badge: { ru: 'На каждый день', kk: 'Күнделікті таңдау', en: 'Daily Driver' },
    packTheme: 'dark',
    color: '#e15b2d',
    chromaA: '#fb923c',
    chromaB: '#38bdf8',
    photo: 'assets/images/pourover-chemex.jpg',
    imgPos: '50% 50%',
    useFullPhoto: false,
    notes: {
      ru: ['Красные яблоки', 'Апельсин', 'Шоколад'],
      kk: ['Қызыл алма', 'Апельсин', 'Шоколад'],
      en: ['Red apples', 'Orange', 'Chocolate']
    },
    taste: { acidity: 68, sweetness: 86, body: 78 },
    compass: { x: 40, y: 60 },
    brewMethods: ['filter', 'universal', 'turka'],
    flavorProfile: 'fruity',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 6000, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 20400, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Воронка V60 / Chemex', 'Френч-пресс', 'Гейзерная', 'Турка'],
      kk: ['Дән күйінде', 'Воронка V60 / Chemex', 'Френч-пресс', 'Гейзерлі', 'Турка'],
      en: ['Whole Bean', 'Pour-Over V60 / Chemex', 'French Press', 'Moka Pot', 'Cezve']
    },
    description: {
      ru: 'Чистая, спокойная и сладкая Колумбия, с которой приятно начинать утро. Хрустящее красное яблоко, спелый апельсин и мягкий молочный шоколад.',
      kk: 'Таңды жайлы бастауға арналған таза әрі тәтті Колумбия. Қызыл алма, піскен апельсин және жұмсақ сүтті шоколад үйлесімі.',
      en: 'Clean, balanced washed Colombia made for effortless mornings. Crisp red apple, sweet orange and a comforting chocolate finish.'
    },
    recipe: {
      ru: 'Отлично работает и в воронке (15 г / 250 мл), и во френч-прессе (18 г / 300 мл, 4 минуты).',
      kk: 'Воронкада да (15 г / 250 мл), френч-престе де (18 г / 300 мл, 4 минут) керемет ашылады.',
      en: 'Equally happy in a V60 (15g / 250ml) or a French Press (18g / 300ml, steep 4 min).'
    }
  },
  {
    id: 'ethiopia-espresso',
    name: 'Ethiopia Espresso',
    origin: { ru: 'ЭФИОПИЯ', kk: 'ЭФИОПИЯ', en: 'ETHIOPIA' },
    region: 'Espresso Roast · Natural',
    category: 'espresso',
    categoryLabel: { ru: 'Эспрессо / Флэт-уайт', kk: 'Эспрессо / Флэт-уайт', en: 'Espresso / Flat White' },
    roast: { ru: 'Под эспрессо', kk: 'Эспрессоға', en: 'Espresso Roast' },
    process: { ru: 'Натуральная', kk: 'Табиғи өңдеу', en: 'Natural Process' },
    styleNote: {
      ru: 'сладкий ягодный шот, идеален с молоком',
      kk: 'тәтті жидекті эспрессо, сүтпен ғажап',
      en: 'sweet berry espresso, heavenly with milk'
    },
    score: { ru: 'Ягодный шот', kk: 'Жидекті шот', en: 'Berry Shot' },
    badge: { ru: 'Ягодный эспрессо', kk: 'Жидекті эспрессо', en: 'Berry Espresso' },
    packTheme: 'dark',
    color: '#2563eb',
    chromaA: '#3b82f6',
    chromaB: '#ec4899',
    photo: 'assets/images/portafilter-beans.jpg',
    imgPos: '50% 50%',
    useFullPhoto: false,
    notes: {
      ru: ['Ягоды', 'Мандарин', 'Лаванда', 'Какао'],
      kk: ['Жидектер', 'Мандарин', 'Лаванда', 'Какао'],
      en: ['Berries', 'Mandarin', 'Lavender', 'Cacao']
    },
    taste: { acidity: 72, sweetness: 88, body: 84 },
    compass: { x: 66, y: 74 },
    brewMethods: ['espresso', 'turka'],
    flavorProfile: 'floral',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 6500, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 22100, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Эспрессо', 'Гейзерная', 'Турка / Джезва', 'Кофемашина'],
      kk: ['Дән күйінде', 'Эспрессо', 'Гейзерлі', 'Турка / Джезва', 'Кофемашина'],
      en: ['Whole Bean', 'Espresso', 'Moka Pot', 'Cezve', 'Auto Machine']
    },
    description: {
      ru: 'Та самая ароматная Эфиопия, но обжаренная специально под эспрессо. В чистом виде — сладкий ягодный шот, а в флэт-уайте даёт вкус ягодного мороженого и какао.',
      kk: 'Сол сүйікті хош иісті Эфиопия, тек эспрессоға арнайы қуырылған. Таза күйінде тәтті жидекті шот, ал сүтпен жидекті балмұздақ пен какао дәмін береді.',
      en: 'Our beloved Ethiopian natural tailored for espresso. A syrupy berry shot straight up, and pure berry-cocoa magic in a flat white or iced latte.'
    },
    recipe: {
      ru: 'Эспрессо: 18 г → 38–40 г за 28–31 сек при 93°C.',
      kk: 'Эспрессо: 18 г → 38–40 г, 28–31 секунд (93°C).',
      en: 'Espresso: 18g in → 38–40g out in 28–31s at 93°C.'
    }
  },
  {
    id: 'colombia-pink-bourbon',
    name: 'Colombia Pink Bourbon',
    origin: { ru: 'КОЛУМБИЯ', kk: 'КОЛУМБИЯ', en: 'COLOMBIA' },
    region: 'Pink Bourbon · Washed',
    category: 'filter',
    categoryLabel: { ru: 'Фильтр / V60', kk: 'Фильтр / V60', en: 'Filter / V60' },
    roast: { ru: 'Под фильтр', kk: 'Фильтрге', en: 'Filter Roast' },
    process: { ru: 'Мытая · Pink Bourbon', kk: 'Жуылған · Pink Bourbon', en: 'Washed · Pink Bourbon' },
    styleNote: {
      ru: 'искристый, цитрусово-гранатовый, цветочный',
      kk: 'жарқын, анар мен қызыл апельсин дәмі',
      en: 'sparkling, blood orange & pomegranate clarity'
    },
    score: { ru: 'Сезонный', kk: 'Маусымдық', en: 'Seasonal' },
    badge: { ru: 'Редкий сорт', kk: 'Сирек сорт', en: 'Pink Bourbon' },
    packTheme: 'dark',
    color: '#ec4899',
    chromaA: '#ec4899',
    chromaB: '#38bdf8',
    photo: 'assets/images/pack-studio.jpg',
    imgPos: '50% 50%',
    useFullPhoto: true,
    notes: {
      ru: ['Кровавый апельсин', 'Гранат', 'Красное яблоко'],
      kk: ['Қызыл апельсин', 'Анар', 'Қызыл алма'],
      en: ['Blood orange', 'Pomegranate', 'Red apple']
    },
    taste: { acidity: 88, sweetness: 88, body: 70 },
    compass: { x: 79, y: 36 },
    brewMethods: ['filter'],
    flavorProfile: 'fruity',
    variants: [
      { label: { ru: '250 г', kk: '250 г', en: '250g' }, weightCode: '250G', price: 6500, isLarge: false },
      { label: { ru: '1 кг (−15%)', kk: '1 кг (−15%)', en: '1kg (−15%)' }, weightCode: '1KG', price: 22100, isLarge: true }
    ],
    grinds: {
      ru: ['В зёрнах', 'Воронка V60 / Chemex', 'Аэропресс', 'Колд-брю'],
      kk: ['Дән күйінде', 'Воронка V60 / Chemex', 'Аэропресс', 'Колд-брю'],
      en: ['Whole Bean', 'Pour-Over V60 / Chemex', 'AeroPress', 'Cold Brew']
    },
    description: {
      ru: 'Один из самых любимых сортов в воронке V60. Искристый кровавый апельсин, сочный гранат и свежее красное яблоко.',
      kk: 'V60 воронкасындағы ең сүйікті сорттардың бірі. Қызыл апельсин, шырынды анар және балғын қызыл алма.',
      en: 'A crowd favorite on our V60 bar. Sparkling blood orange, juicy pomegranate and crisp red apple.'
    },
    recipe: {
      ru: 'V60: 15 г / 250 мл (93°C). Прекрасно раскрывается на чистой мягкой воде.',
      kk: 'V60: 15 г / 250 мл (93°C). Жұмсақ таза сумен дәмі ерекше ашылады.',
      en: 'V60: 15g / 250ml (93°C). Brew with soft mineral water to highlight the citrus sparkle.'
    }
  },
  {
    id: 'dombra-drip-mix',
    name: 'Dombra Drip · Mix',
    origin: { ru: 'DOMBRA DRIP', kk: 'DOMBRA DRIP', en: 'DOMBRA DRIP' },
    region: 'Ethiopia · Colombia · Nicaragua',
    category: 'drip',
    categoryLabel: { ru: 'Дрип-пакеты', kk: 'Дрип-пакеттер', en: 'Single-Serve Drips' },
    roast: { ru: 'Под фильтр', kk: 'Фильтрге', en: 'Filter Roast' },
    process: { ru: 'Порционный фильтр · 11.5 г', kk: 'Жеке фильтр · 11.5 г', en: 'Single-serve · 11.5g' },
    styleNote: {
      ru: 'спешелти-фильтр за 2 минуты без кофемашины',
      kk: 'кофемашинасыз 2 минутта дайын фильтр-кофе',
      en: 'specialty pour-over in 2 minutes anywhere'
    },
    score: { ru: '10 / 20 шт', kk: '10 / 20 дана', en: '10 / 20 pcs' },
    badge: { ru: 'В горы и офис', kk: 'Тау мен кеңсеге', en: 'Travel Ready' },
    packTheme: 'light',
    color: '#111111',
    chromaA: '#e0a96d',
    chromaB: '#38bdf8',
    photo: 'assets/images/barista-pour.jpg',
    imgPos: '50% 50%',
    useFullPhoto: false,
    notes: {
      ru: ['Ягоды', 'Цитрус', 'Шоколад'],
      kk: ['Жидек', 'Цитрус', 'Шоколад'],
      en: ['Berries', 'Citrus', 'Chocolate']
    },
    taste: { acidity: 76, sweetness: 88, body: 70 },
    compass: { x: 32, y: 31 },
    brewMethods: ['drip'],
    flavorProfile: 'chocolate',
    variants: [
      { label: { ru: '10 дрипов', kk: '10 дрип', en: '10 Drips' }, weightCode: '10 PCS', price: 5500, isLarge: false },
      { label: { ru: '20 дрипов (−12%)', kk: '20 дрип (−12%)', en: '20 Drips (−12%)' }, weightCode: '20 PCS', price: 9700, isLarge: true }
    ],
    grinds: {
      ru: ['Готовый дрип-помол'],
      kk: ['Дайын дрип-тарту'],
      en: ['Pre-ground in drip bags']
    },
    description: {
      ru: 'Наш фильтр-кофе в одноразовых дрип-пакетах. Нужны только кружка и кипяток — удобно брать на Шымбулак, БАО, в командировку или в офис.',
      kk: 'Бір реттік дрип-пакеттердегі фильтр-кофеміз. Тек саптыаяқ пен ыстық су керек — Шымбұлаққа, сапарға немесе кеңсеге өте ыңғайлы.',
      en: 'Our freshly roasted filter coffee sealed in convenient drip bags. Just add hot water — ideal for Shymbulak hikes, flights or your office desk.'
    },
    recipe: {
      ru: 'Откройте пакет, повесьте на кружку и сделайте 3 спокойных пролива по 60 мл горячей водой.',
      kk: 'Пакетті ашып, саптыаяққа іліңіз де, 60 мл-ден 3 рет асықпай ыстық су құйыңыз.',
      en: 'Tear open, hook onto your mug and make 3 gentle 60ml pours with hot water.'
    }
  }
];
