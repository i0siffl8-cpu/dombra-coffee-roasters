/* ==========================================================================
   DOMBRA COFFEE ROASTERS — Полная двуязычность RU / EN
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_LANG_KEY = 'dombra_lang_v1';

  const DICT = {
    ru: {
      nav_shop: 'Магазин',
      nav_roaster: 'Обжарка',
      nav_community: 'Комьюнити',
      nav_wholesale: 'Опт',
      nav_catalog_full: 'Каталог',
      btn_sound: 'Звук',
      btn_sound_on: 'Звук: Вкл',
      btn_cart: 'Корзина',

      hero_badge: 'Алматы · Люби кофе, люби людей',
      hero_h1_1: 'Жарим кофе',
      hero_h1_2: 'в своём темпе.',
      hero_lead: 'Независимая обжарочная в Алматы. Малые партии 100% арабики с доставкой домой и в кофейни — а по вторникам и воскресеньям собираем живой English Speaking Club.',
      hero_cta_shop: 'Выбрать кофе',
      hero_cta_club: 'Speaking Club',
      hero_stat_1: '<strong>Электрический ростер</strong> чистый вкус',
      hero_stat_2: '<strong>до 89 SCA</strong> 250 г и 1 кг',
      hero_stat_3: '<strong>Вт и Вс</strong> Speaking Club',
      hero_hint: '✦ Покрутите пачку, чтобы рассмотреть',

      pack_hint: 'Свежая партия · 250 г',
      pack_add: 'В корзину',

      cat_eyebrow: 'Зерно · 250 г и 1 кг',
      cat_title: 'Свежее зерно и дрипы',
      cat_desc: 'Жарим небольшими партиями в Алматы — кофе приезжает свежим, а не пролежавшим месяцы на складе. При желании смелем бесплатно под ваш способ заваривания.',
      matcher_eyebrow: 'Не знаете, что взять?',
      matcher_title: 'Подберём лот<br>за два клика',
      matcher_q1: '1. Как варите дома?',
      matcher_q2: '2. Какой вкус ближе?',
      matcher_brew_filter: 'Воронка / Фильтр',
      matcher_brew_espresso: 'Эспрессо / Машина',
      matcher_brew_turka: 'Турка / Гейзер',
      matcher_brew_drip: 'В кружке (Дрип)',
      matcher_fl_choc: 'Шоколад и карамель',
      matcher_fl_fruit: 'Ягоды и фрукты',
      matcher_fl_flor: 'Цветы и цитрус',
      matcher_reset: 'Сбросить',
      tab_all: 'Все лоты',
      tab_filter: 'Фильтр',
      tab_espresso: 'Эспрессо',
      tab_drip: 'Dombra Drip',
      cat_full_btn: 'Все лоты и рецепты заваривания',

      roaster_eyebrow: 'Как мы жарим',
      roaster_title: 'Чистая электрическая обжарка без дыма',
      roaster_desc: 'Жарим на электрическом ростере Stronghold S7 Pro — без открытого огня и газового привкуса. Так в чашке остаются только природная сладость и чистый вкус зерна.',
      bento_1_title: 'Тройной нагрев без газа',
      bento_1_text: 'Галоген, конвекция и кондукция прогревают зерно равномерно изнутри и снаружи — вкус получается мягким и чистым.',
      bento_2_title: 'Малые партии до 850 г',
      bento_2_text: 'Не жарим тоннами впрок. Каждая маленькая партия попадает в пакет на пике аромата и уезжает к вам свежей.',
      bento_3_title: 'Стабильный вкус',
      bento_3_text: 'Контролируем температуру на каждом этапе — ваш любимый Rhythm Blend или Ethiopia всегда одного вкуса.',
      roast_curve_lbl: 'Температура в ростере',

      drip_eyebrow: 'В горы, офис или самолёт',
      drip_title: 'Кофе в дрипах',
      drip_desc: 'То же самое свежее зерно, уже помолотое и запечатанное в порционных пакетах. Кинули в рюкзак на Шымбулак или взяли в поездку — нужна только кружка и кипяток.',
      drip_s1_t: 'Откройте',
      drip_s1_p: 'Оторвите верх и повесьте пакет на края обычной кружки.',
      drip_s2_t: '3 пролива',
      drip_s2_p: 'Влейте 180 мл горячей воды за 2 минуты без весов и спешки.',
      drip_s3_t: 'Готово',
      drip_s3_p: 'Снимите фильтр — в кружке чистый ароматный фильтр-кофе.',
      drip_cta: 'Взять микс 10 шт · 5 500 ₸',

      b2b_eyebrow: 'Опт для кофеен и офисов',
      b2b_title: 'Партнёрство без суеты',
      b2b_desc: '«Люби кофе, люби людей» — так мы работаем и с бизнесом. Привезём образцы на дегустацию, настроим эспрессо с вашими бариста и будем жарить стабильно каждую неделю.',
      b2b_b1_t: 'Образцы на пробу',
      b2b_b1_p: 'Привезём Rhythm Blend и фильтры на пробу прямо в вашу кофейню.',
      b2b_b2_t: 'Ровная обжарка',
      b2b_b2_p: 'Точность электрического ростера — вкус не плавает от партии к партии.',
      b2b_b3_t: 'Свежие отгрузки',
      b2b_b3_p: 'Жарим под ваш график и доставляем по Алматы и всему Казахстану.',
      b2b_b4_t: 'Помощь с меню',
      b2b_b4_p: 'Подскажем рецепты воронок и сезонных хитов вроде вишнёвого колд-брю.',
      b2b_vol: 'Объём в месяц',
      b2b_pkg: 'Примерно за 1 кг',
      b2b_cups: 'Чашек в месяц',
      b2b_disc: 'Скидка опта',
      b2b_ph_comp: 'Кофейня или офис',
      b2b_submit: 'Запросить образцы на пробу',
      b2b_note: 'Напишем в WhatsApp · Отвечаем быстро',

      comm_eyebrow: 'Марк, Кейси и живые встречи в Алматы',
      comm_title: 'Больше, чем обжарочная',
      comm_desc: 'Своей кофейни у нас сейчас нет, но комьюнити живёт: снимаем честные будни за ростером, собираем музыкальные вечера и каждую неделю проводим English Speaking Club на площадке друзей.',
      reel_1_tag: 'США → Казахстан',
      reel_1_t: 'Привет, мы Марк и Кейси',
      reel_1_p: 'Как мы привезли любовь к спешелти в Алматы и назвали проект в честь домбры.',
      reel_2_tag: 'День в Dombra',
      reel_2_t: 'Один день в обжарочной',
      reel_2_p: 'Обжарка в ростере, настройка помола и живая работа без постановок.',
      reel_3_tag: '#FindYourRhythm',
      reel_3_t: 'Вкус, тепло и один ритм',
      reel_3_p: 'Создаём вкус, делимся теплом и смеёмся вместе — всё часть одного ритма.',
      reel_4_tag: 'Speaking Club',
      reel_4_t: 'Жылы әңгімелер · Тёплые разговоры',
      reel_4_p: 'Хороший кофе, живой английский и новые друзья каждую неделю.',

      club_eyebrow: 'На площадке партнёра',
      club_title: 'English Speaking Club',
      club_lead: 'Никаких школьных упражнений — живые темы, носители языка, настолки, квизы Trivia Night и вкусный кофе.',
      club_where: 'Где встречаемся сейчас',
      club_addr: 'г. Алматы, ул. Кунаева, 163 (ТД «Восход»)',
      club_tue: 'Вторник · Вечер',
      club_tue_note: 'После работы · Разговоры и игры',
      club_sun: 'Воскресенье · День',
      club_sun_note: 'Воскресный клуб · Носители языка',
      club_ph_name: 'Как вас зовут?',
      club_submit: 'Записаться на встречу',
      club_topics_lbl: 'Темы прошлых встреч клуба:',
      club_concert_tag: 'Живая музыка и ритм',
      club_concert_text: 'Акустические вечера, живой звук и тёплый круг друзей — именно так мы понимаем #FindYourRhythm.',

      man_eyebrow: 'Почему Dombra',
      man_p1_t: 'Люби людей',
      man_p1_p: 'Кофе для нас — повод собраться. Честные отношения с фермерами, кофейнями и гостями важнее цифр.',
      man_p2_t: 'Люби кофе',
      man_p2_p: '100% спешелти-арабика из Колумбии, Эфиопии и Никарагуа. Обжариваем малыми партиями и отвечаем за каждую пачку.',
      man_p3_t: 'Ритм, а не спешка',
      man_p3_p: 'Спасибо, что поддерживаете независимый кофе в Алматы. Заварите чашку и поймайте свой темп.',

      foot_desc: 'Независимая обжарочная в Алматы. Зерно 250 г и 1 кг, дрипы, опт и English Speaking Club.',
      foot_col1: 'Разделы',
      foot_col2: 'Связь',
      foot_col3: 'Как работаем',
      foot_online: 'Заказы принимаем онлайн, доставляем по Алматы и РК',
      cart_title: 'Ваш заказ',
      cart_how: 'Как заберёте',
      cart_del_1: 'Курьер Алматы',
      cart_del_2: 'По Казахстану',
      cart_del_3: 'На Speaking Club',
      cart_total: 'Итого',
      cart_checkout: 'Оформить в WhatsApp',
      dock_coffee: 'Кофе',
      dock_club: 'Клуб',
      dock_b2b: 'Опт',
      dock_cart: 'Корзина'
    },

    kk: {
      nav_shop: 'Дүкен',
      nav_roaster: 'Қуыру',
      nav_community: 'Қауымдастық',
      nav_wholesale: 'Көтерме',
      nav_catalog_full: 'Каталог',
      btn_sound: 'Дыбыс',
      btn_sound_on: 'Дыбыс: Қосулы',
      btn_cart: 'Себет',

      hero_badge: 'Алматы · Кофені сүй, адамдарды сүй',
      hero_h1_1: 'Кофені асықпай,',
      hero_h1_2: 'өз ырғағында қуырамыз.',
      hero_lead: 'Алматыдағы тәуелсіз кофе қуыру шеберханасы. Үйге және кофеханаларға арналған 100% арабиканың шағын партиялары — ал сейсенбі мен жексенбіде жанды English Speaking Club өткіземіз.',
      hero_cta_shop: 'Кофе таңдау',
      hero_cta_club: 'Speaking Club',
      hero_stat_1: '<strong>Электрлі ростер</strong> таза дәм',
      hero_stat_2: '<strong>89 SCA дейін</strong> 250 г және 1 кг',
      hero_stat_3: '<strong>Сс және Жс</strong> Speaking Club',
      hero_hint: '✦ Қаптаманы айналдырып қараңыз',

      pack_hint: 'Жаңа партия · 250 г',
      pack_add: 'Себетке',

      cat_eyebrow: 'Дән · 250 г және 1 кг',
      cat_title: 'Жаңа қуырылған дән мен дриптер',
      cat_desc: 'Алматыда шағын партиялармен қуырамыз — кофе қоймада айлап жатпай, балғын күйінде жетеді. Қалауыңыз бойынша жөнелтер алдында тегін тартып береміз.',
      matcher_eyebrow: 'Қайсысын аларыңызды білмейсіз бе?',
      matcher_title: 'Екі басуда<br>дәміңізді табамыз',
      matcher_q1: '1. Үйде қалай дайындайсыз?',
      matcher_q2: '2. Қандай дәм жақын?',
      matcher_brew_filter: 'Воронка / Фильтр',
      matcher_brew_espresso: 'Эспрессо / Кофемашина',
      matcher_brew_turka: 'Турка / Гейзер',
      matcher_brew_drip: 'Саптыаяқта (Дрип)',
      matcher_fl_choc: 'Шоколад пен карамель',
      matcher_fl_fruit: 'Жидек пен жеміс',
      matcher_fl_flor: 'Гүл мен цитрус',
      matcher_reset: 'Тазарту',
      tab_all: 'Барлығы',
      tab_filter: 'Фильтр',
      tab_espresso: 'Эспрессо',
      tab_drip: 'Dombra Drip',
      cat_full_btn: 'Барлық сорттар мен дайындау рецептері',

      roaster_eyebrow: 'Қалай қуырамыз',
      roaster_title: 'Түтінсіз таза электрлі қуыру',
      roaster_desc: 'Ашық отсыз және газ иісінсіз Stronghold S7 Pro электрлі ростерінде қуырамыз. Сондықтан шыныаяқта тек табиғи тәттілік пен дәннің таза дәмі қалады.',
      bento_1_title: 'Газсыз үштік қыздыру',
      bento_1_text: 'Галоген, конвекция және кондукция дәнді ішінен де, сыртынан да біркелкі қуырады — дәмі жұмсақ әрі таза шығады.',
      bento_2_title: '850 г дейінгі шағын партия',
      bento_2_text: 'Тонналап артық қуырмаймыз. Әр шағын партия хош иісінің шыңында қапталып, сізге жаңа күйінде жетеді.',
      bento_3_title: 'Тұрақты дәм',
      bento_3_text: 'Әр кезеңде температураны бақылаймыз — сүйікті Rhythm Blend немесе Ethiopia әр апта сайын бірдей дәмді.',
      roast_curve_lbl: 'Ростердегі температура',

      drip_eyebrow: 'Тауға, кеңсеге немесе жолға',
      drip_title: 'Дрип-пакеттегі кофе',
      drip_desc: 'Дәл сол жаңа қуырылған спешелти дән, тек тартылып, жеке пакеттерге салынған. Шымбұлаққа, сапарға немесе жұмысқа өзіңізбен ала кетіңіз — тек саптыаяқ пен ыстық су керек.',
      drip_s1_t: 'Ашыңыз',
      drip_s1_p: 'Жоғарғы сызығынан жыртып, кез келген саптыаяқтың жиегіне іліңіз.',
      drip_s2_t: '3 рет құйыңыз',
      drip_s2_p: '2 минут ішінде 180 мл ыстық суды асықпай үш бөліп құйыңыз.',
      drip_s3_t: 'Дайын',
      drip_s3_p: 'Фильтрді алыңыз — саптыаяқта таза әрі хош иісті фильтр-кофе.',
      drip_cta: 'Микс 10 дана алу · 5 500 ₸',

      b2b_eyebrow: 'Кофеханалар мен кеңселерге көтерме',
      b2b_title: 'Асығыссыз серіктестік',
      b2b_desc: '«Кофені сүй, адамдарды сүй» — серіктестермен де осы қағидамен жұмыс істейміз. Дәм татуға үлгілер әкеліп, баристаларыңызбен бірге эспрессоны баптап, апта сайын тұрақты жеткіземіз.',
      b2b_b1_t: 'Дәм тату үлгілері',
      b2b_b1_p: 'Rhythm Blend пен моносорттарды өз кофеханаңызға тегін әкеліп көрсетеміз.',
      b2b_b2_t: 'Біркелкі қуыру',
      b2b_b2_p: 'Электрлі ростер дәлдігі — дәм партиядан партияға өзгермейді.',
      b2b_b3_t: 'Балғын жеткізілім',
      b2b_b3_p: 'Кестеңізге сай қуырып, Алматы және бүкіл Қазақстан бойынша жеткіземіз.',
      b2b_b4_t: 'Мәзірмен көмек',
      b2b_b4_p: 'Воронка мен шие колд-брю секілді маусымдық сусындардың рецептерімен бөлісеміз.',
      b2b_vol: 'Айлық көлем',
      b2b_pkg: '1 кг шамамен',
      b2b_cups: 'Айына шыныаяқ',
      b2b_disc: 'Көтерме жеңілдік',
      b2b_ph_comp: 'Кофехана немесе кеңсе',
      b2b_submit: 'Үлгілерді сұрау',
      b2b_note: 'WhatsApp-қа жазамыз · Жылдам жауап береміз',

      comm_eyebrow: 'Марк, Кейси және Алматыдағы кездесулер',
      comm_title: 'Тек обжарочная ғана емес',
      comm_desc: 'Қазір жеке кофеханамыз болмаса да, қауымдастығымыз тірі: ростер жанындағы шынайы сәттерді бөлісеміз, музыкалық кештер мен достарымыздың алаңында апта сайын English Speaking Club өткіземіз.',
      reel_1_tag: 'АҚШ → Қазақстан',
      reel_1_t: 'Сәлем, біз Марк пен Кейсиміз',
      reel_1_p: 'Алматыға спешелти-кофеге деген махаббатты қалай әкелгеніміз және неге Dombra деп атағанымыз туралы.',
      reel_2_tag: 'Dombra-дағы бір күн',
      reel_2_t: 'Шеберханадағы бір күн',
      reel_2_p: 'Ростердегі қуыру, тартуды баптау және жасандылықсыз шынайы жұмыс.',
      reel_3_tag: '#FindYourRhythm',
      reel_3_t: 'Дәм, жылулық және бір ырғақ',
      reel_3_p: 'Дәм жаратамыз, жылулық сыйлаймыз және бірге күлеміз — бәрі бір ырғақтың бөлігі.',
      reel_4_tag: 'Speaking Club',
      reel_4_t: 'Жылы әңгімелер · Дәмді кофе · Жаңа достар',
      reel_4_p: 'Апта сайын тіл тасымалдаушылармен бірге еркін ағылшынша сөйлесу.',

      club_eyebrow: 'Серіктес алаңында',
      club_title: 'English Speaking Club',
      club_lead: 'Ешқандай мектеп жаттығуынсыз — қызықты тақырыптар, тіл тасымалдаушылар, үстел ойындары, Trivia Night және дәмді кофе.',
      club_where: 'Қазір қайда кездесеміз',
      club_addr: 'Алматы қ., Қонаев көш., 163 («Восход» СҮ)',
      club_tue: 'Сейсенбі · Кеш',
      club_tue_note: 'Жұмыстан кейін · Әңгімелер мен ойындар',
      club_sun: 'Жексенбі · Күндіз',
      club_sun_note: 'Жексенбілік клуб · Тіл тасымалдаушылар',
      club_ph_name: 'Атыңыз кім?',
      club_submit: 'Кездесуге жазылу',
      club_topics_lbl: 'Клубта талқылаған тақырыптарымыз:',
      club_concert_tag: 'Жанды музыка мен ырғақ',
      club_concert_text: 'Шамдар астындағы акустикалық кештер мен шынайы достық — біз үшін #FindYourRhythm дәл осы.',

      man_eyebrow: 'Неге Dombra',
      man_p1_t: 'Адамдарды сүй',
      man_p1_p: 'Кофе — бас қосуға себеп. Фермерлермен, кофеханалармен және қонақтармен адал қарым-қатынас бәрінен маңызды.',
      man_p2_t: 'Кофені сүй',
      man_p2_p: 'Колумбия, Эфиопия және Никарагуадан әкелінген 100% спешелти-арабика. Шағын партиямен қуырып, әр қаптамаға жауап береміз.',
      man_p3_t: 'Асығыс емес, ырғақ',
      man_p3_p: 'Алматыдағы тәуелсіз кофені қолдағаныңыз үшін рақмет. Бір шыныаяқ дайындап, өз ырғағыңызды сезініңіз.',

      foot_desc: 'Алматыдағы тәуелсіз кофе қуыру шеберханасы. 250 г және 1 кг дән, дриптер, көтерме сауда және English Speaking Club.',
      foot_col1: 'Бөлімдер',
      foot_col2: 'Байланыс',
      foot_col3: 'Жұмыс форматы',
      foot_online: 'Тапсырыстарды онлайн қабылдаймыз, Алматы мен ҚР бойынша жеткіземіз',
      cart_title: 'Тапсырысыңыз',
      cart_how: 'Алу тәсілі',
      cart_del_1: 'Алматы курьер',
      cart_del_2: 'Қазақстан бойынша',
      cart_del_3: 'Speaking Club-тан',
      cart_total: 'Барлығы',
      cart_checkout: 'WhatsApp арқылы тапсырыс беру',
      dock_coffee: 'Кофе',
      dock_club: 'Клуб',
      dock_b2b: 'Көтерме',
      dock_cart: 'Себет'
    },

    en: {
      nav_shop: 'Shop',
      nav_roaster: 'Roasting',
      nav_community: 'Community',
      nav_wholesale: 'Wholesale',
      nav_catalog_full: 'Catalog',
      btn_sound: 'Sound',
      btn_sound_on: 'Sound: On',
      btn_cart: 'Cart',

      hero_badge: 'Almaty · Love coffee, love people',
      hero_h1_1: 'Small-batch coffee,',
      hero_h1_2: 'roasted unhurried.',
      hero_lead: 'Independent specialty roastery in Almaty. Fresh 250g & 1kg bags of 100% Arabica for home and cafes — plus our weekly English Speaking Club hosted at partner venues.',
      hero_cta_shop: 'Shop Coffee',
      hero_cta_club: 'Speaking Club',
      hero_stat_1: '<strong>Electric roaster</strong> clean taste',
      hero_stat_2: '<strong>up to 89 SCA</strong> 250g & 1kg',
      hero_stat_3: '<strong>Tue & Sun</strong> Speaking Club',
      hero_hint: '✦ Rotate the bag to inspect',

      pack_hint: 'Fresh batch · 250g',
      pack_add: 'Add to Cart',

      cat_eyebrow: 'Whole Bean · 250g & 1kg',
      cat_title: 'Fresh beans & drips',
      cat_desc: 'Roasted in small batches right here in Almaty so your beans arrive vibrant, never shelf-stale. Need it ground for V60, espresso or cezve? Just pick your grind at checkout — free.',
      matcher_eyebrow: 'Not sure where to start?',
      matcher_title: 'Find your cup<br>in two clicks',
      matcher_q1: '1. How do you brew?',
      matcher_q2: '2. What flavor calls you?',
      matcher_brew_filter: 'Pour-Over / Filter',
      matcher_brew_espresso: 'Espresso / Machine',
      matcher_brew_turka: 'Cezve / Moka Pot',
      matcher_brew_drip: 'Mug (Drip Bag)',
      matcher_fl_choc: 'Chocolate & Caramel',
      matcher_fl_fruit: 'Berries & Tropical',
      matcher_fl_flor: 'Floral & Citrus',
      matcher_reset: 'Reset',
      tab_all: 'All Lots',
      tab_filter: 'Filter',
      tab_espresso: 'Espresso',
      tab_drip: 'Dombra Drip',
      cat_full_btn: 'All lots & brew recipes',

      roaster_eyebrow: 'How we roast',
      roaster_title: 'Clean electric roasting, zero smoke',
      roaster_desc: 'We roast in micro-batches on an electric Stronghold S7 Pro roaster — no open gas flame, no smoky aftertaste. Just sweet, transparent flavor in every cup.',
      bento_1_title: 'Triple electric heat',
      bento_1_text: 'Halogen, convection and conduction heat the bean evenly inside and out for remarkable clarity.',
      bento_2_title: 'Small batches up to 850g',
      bento_2_text: 'We never roast tons for storage. Every small batch goes straight into valve bags at peak aroma.',
      bento_3_title: 'Consistent every batch',
      bento_3_text: 'We track temperature every step of the roast so your Rhythm Blend or Ethiopia tastes spot-on every week.',
      roast_curve_lbl: 'Roast temperature',

      drip_eyebrow: 'For mountains, office & flights',
      drip_title: 'Single-serve drips',
      drip_desc: 'Our exact specialty beans, freshly ground and sealed in single-serve drip bags. Toss them in your pack for Shymbulak or your work bag — just add hot water.',
      drip_s1_t: 'Tear open',
      drip_s1_p: 'Open along the top line and hang the paper ears over any mug.',
      drip_s2_t: '3 slow pours',
      drip_s2_p: 'Pour 180 ml of hot water over 2 minutes — no scale needed.',
      drip_s3_t: 'Enjoy',
      drip_s3_p: 'Lift the filter and enjoy clean cafe-grade filter coffee anywhere.',
      drip_cta: 'Get 10-Pack Mix · 5 500 ₸',

      b2b_eyebrow: 'Wholesale for cafes & offices',
      b2b_title: 'Coffee partnerships done right',
      b2b_desc: '“Love coffee, love people” guides our wholesale too. We bring free cupping samples to your bar, dial in espresso with your baristas and deliver fresh roasts every week.',
      b2b_b1_t: 'Free tasting box',
      b2b_b1_p: 'Try Rhythm Blend and single origins on your own equipment first.',
      b2b_b2_t: 'Consistent roast profile',
      b2b_b2_p: 'Electric roaster precision — zero batch-to-batch surprises.',
      b2b_b3_t: 'Roast-to-order delivery',
      b2b_b3_p: 'Fresh weekly dispatch across Almaty and nationwide in Kazakhstan.',
      b2b_b4_t: 'Menu support',
      b2b_b4_p: 'Recipes for V60, espresso and seasonal hits like our Cherry Cold Brew.',
      b2b_vol: 'Monthly volume',
      b2b_pkg: 'Est. per 1 kg',
      b2b_cups: 'Cups / month',
      b2b_disc: 'Wholesale tier',
      b2b_ph_comp: 'Cafe or office name',
      b2b_submit: 'Request free sample box',
      b2b_note: 'Message us on WhatsApp · Fast reply',

      comm_eyebrow: 'Mark, Kaycee & live gatherings in Almaty',
      comm_title: 'More than a roastery',
      comm_desc: 'While we don’t have a brick-and-mortar cafe right now, our community is thriving: honest moments behind the roaster, acoustic evenings and our weekly English Speaking Club with partner cafes.',
      reel_1_tag: 'USA → Kazakhstan',
      reel_1_t: 'Hi, we’re Mark & Kaycee',
      reel_1_p: 'How we brought our love for specialty coffee to Almaty and named it after the dombra.',
      reel_2_tag: 'A day at Dombra',
      reel_2_t: 'Inside the roastery',
      reel_2_p: 'Roasting small batches, dialing in grind and real everyday craft.',
      reel_3_tag: '#FindYourRhythm',
      reel_3_t: 'Flavor, warmth & one rhythm',
      reel_3_p: 'We create flavor, share warmth and laugh together — all part of one rhythm.',
      reel_4_tag: 'Speaking Club',
      reel_4_t: 'Warm talks · Good coffee · New friends',
      reel_4_p: 'Real English conversation with native speakers every week.',

      club_eyebrow: 'Hosted at partner venue',
      club_title: 'English Speaking Club',
      club_lead: 'No textbooks or awkward drills — just thought-provoking topics, native speakers, board games, Trivia Nights and great coffee.',
      club_where: 'Current partner location',
      club_addr: 'Almaty, 163 Kunaev St (Voskhod)',
      club_tue: 'Tuesday · Evening',
      club_tue_note: 'After work · Conversations & games',
      club_sun: 'Sunday · Afternoon',
      club_sun_note: 'Sunday club · Native speakers',
      club_ph_name: 'Your name',
      club_submit: 'Reserve a spot',
      club_topics_lbl: 'Topics we’ve explored together:',
      club_concert_tag: 'Live music & rhythm',
      club_concert_text: 'Acoustic nights under string lights and real friendship — that’s what #FindYourRhythm means to us.',

      man_eyebrow: 'Why Dombra',
      man_p1_t: 'Love people',
      man_p1_p: 'Coffee is our excuse to gather. Sustainable relationships with farmers, cafes and guests come first.',
      man_p2_t: 'Love coffee',
      man_p2_p: '100% ethically sourced specialty Arabica from Colombia, Ethiopia and Nicaragua, roasted small-batch with care.',
      man_p3_t: 'Rhythm over rush',
      man_p3_p: 'Thank you for supporting independent coffee in Almaty. Brew a cup, exhale and find your rhythm.',

      foot_desc: 'Independent specialty roastery in Almaty. 250g & 1kg bags, drips, wholesale & English Speaking Club.',
      foot_col1: 'Explore',
      foot_col2: 'Connect',
      foot_col3: 'How we operate',
      foot_online: 'Online roastery · Delivery across Almaty & Kazakhstan',
      cart_title: 'Your Order',
      cart_how: 'Delivery method',
      cart_del_1: 'Almaty Courier',
      cart_del_2: 'Kazakhstan Ship',
      cart_del_3: 'Speaking Club Pickup',
      cart_total: 'Total',
      cart_checkout: 'Order via WhatsApp',
      dock_coffee: 'Shop',
      dock_club: 'Club',
      dock_b2b: 'Wholesale',
      dock_cart: 'Cart'
    }
  };

  let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || 'ru';
  if (!DICT[currentLang]) currentLang = 'ru';

  function t(key) {
    return (DICT[currentLang] && DICT[currentLang][key]) || DICT.ru[key] || key;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const val = t(key);
      if (val) el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === currentLang);
    });

    window.dispatchEvent(new CustomEvent('dombra:langchange', { detail: { lang: currentLang } }));
  }

  function setLang(lang) {
    if (!DICT[lang] || lang === currentLang) return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_LANG_KEY, lang); } catch (_) {}
    applyTranslations();
  }

  window.DOMBRA_I18N = {
    getLang: () => currentLang,
    setLang,
    t
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => setLang(btn.getAttribute('data-lang-btn')));
    });
    applyTranslations();
  });
})();
