export const SITE_URL = 'https://my-khorezm.uz';
export const SITE_NAME = 'my-khorezm.uz';
export const DEFAULT_OG_IMAGE = '/images/khiva-hero.jpg';

const COMMON_KEYWORDS = {
  uz: "my-khorezm, my-khorezm.uz, Xorazm, Xorazm viloyati, Xiva, Urganch",
  ru: "my-khorezm, my-khorezm.uz, Хорезм, Хорезмская область, Хива, Ургенч",
  en: "my-khorezm, my-khorezm.uz, Khorezm, Xorazm, Khiva, Urgench, Uzbekistan",
};

export const STATIC_ROUTES_SEO = {
  '/': {
    priority: '1.0',
    changefreq: 'daily',
    image: '/images/khiva-hero.jpg',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "my-khorezm.uz — Xorazm viloyati raqamli ensiklopediyasi | Tarix, Tumanlar, Turizm",
        description: "Xorazm viloyati haqida to'liq raqamli ensiklopediya: Xorazm tarixi, Xiva va Urganch, barcha 13 ta shahar va tuman, Ichan-Qal'a, turizm, geografiya, iqtisodiyot, madaniyat va interaktiv xarita.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm tarixi, Xorazm tumanlari, Ichan-Qal'a, Xorazmshohlar, Lazgi, milliy taomlar, turizm`,
        breadcrumb: "Bosh sahifa",
      },
      ru: {
        title: "my-khorezm.uz — Цифровая энциклопедия Хорезма | История, Районы, Туризм",
        description: "Полная цифровая энциклопедия Хорезмской области: история Хорезма, Хива и Ургенч, все 13 городов и районов, Ичан-Кала, туризм, география, экономика, культура и интерактивная карта.",
        keywords: `${COMMON_KEYWORDS.ru}, история Хорезма, районы Хорезма, Ичан-Кала, Хорезмшахи, Лазги, туризм`,
        breadcrumb: "Главная",
      },
      en: {
        title: "my-khorezm.uz — Digital Encyclopedia of Khorezm | History, Districts, Tourism",
        description: "Comprehensive digital encyclopedia of Xorazm (Khorezm) Region: ancient Khorezm history, Khiva & Urgench, all 13 districts, Itchan Kala, tourism, geography, economy, culture, and interactive map.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm history, Khorezm districts, Itchan Kala, Lazgi, Central Asia tourism`,
        breadcrumb: "Home",
      },
    },
  },
  '/geografiya': {
    priority: '0.9',
    changefreq: 'weekly',
    image: '/images/amudarya-oasis.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm geografiyasi va tabiati — Amudaryo, iqlim va relyef | my-khorezm.uz",
        description: "Xorazm viloyatining geografik joylashuvi, 6 050 km² maydoni, Amudaryo havzasi, Qizilqum cho'li, iqlimi, tuproq turlari, flora va faunasi hamda tabiiy resurslari.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm geografiyasi, Amudaryo, Xorazm iqlimi, Qizilqum, Xorazm tabiati`,
        breadcrumb: "Geografiya va tabiat",
      },
      ru: {
        title: "География и природа Хорезма — Амударья, климат и рельеф | my-khorezm.uz",
        description: "Географическое положение Хорезмской области, площадь 6 050 км², река Амударья, пустыня Кызылкум, климат, почвы, флора и фауна.",
        keywords: `${COMMON_KEYWORDS.ru}, география Хорезма, Амударья, климат Хорезма, природа`,
        breadcrumb: "География и природа",
      },
      en: {
        title: "Geography & Nature of Khorezm — Amu Darya, Climate & Relief | my-khorezm.uz",
        description: "Geographical profile of Khorezm Region (6,050 km²), Amu Darya oasis, Kyzylkum desert, climate statistics, soils, flora, fauna, and natural resources.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm geography, Amu Darya, climate, Kyzylkum`,
        breadcrumb: "Geography & Nature",
      },
    },
  },
  '/geografiya/iqlim': {
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/solar-khorezm.jpg',
    parentPath: '/geografiya',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm iqlimi — harorat, yog'ingarchilik va ob-havo statistikasi | my-khorezm.uz",
        description: "Xorazm viloyatining keskin kontinental iqlimi: oylik o'rtacha harorat, yog'ingarchilik miqdori, quyoshli kunlar soni (280–300 kun) va fasllar tavsifi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm iqlimi, Urganch ob-havo, yog'ingarchilik, quyoshli kunlar`,
        breadcrumb: "Iqlim",
      },
      ru: {
        title: "Климат Хорезма — температура, осадки и сезоны | my-khorezm.uz",
        description: "Резко континентальный климат Хорезмской области: среднемесячные температуры, осадки и 280–300 солнечных дней в году.",
        keywords: `${COMMON_KEYWORDS.ru}, климат Хорезма, погода Ургенч, осадки`,
        breadcrumb: "Климат",
      },
      en: {
        title: "Climate of Khorezm — Temperature, Precipitation & Seasons | my-khorezm.uz",
        description: "Continental climate profile of Khorezm Region: monthly temperatures, rainfall averages, wind patterns, and 280–300 sunny days per year.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm climate, Urgench weather, precipitation`,
        breadcrumb: "Climate",
      },
    },
  },
  '/geografiya/suv-resurslari': {
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/amudarya-oasis.jpg',
    parentPath: '/geografiya',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm suv resurslari — Amudaryo, Tuyamo'yin va kanallar | my-khorezm.uz",
        description: "Amudaryo daryosi, Shovot, Polvon, G'azovot, Toshsaqa magistral kanallari, Tuyamo'yin suv ombori va Xorazm irrigatsiya tizimi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm suv resurslari, Amudaryo, Shovot kanali, Polvon kanali, Tuyamo'yin`,
        breadcrumb: "Suv resurslari",
      },
      ru: {
        title: "Водные ресурсы Хорезма — Амударья, Туямуюн и каналы | my-khorezm.uz",
        description: "Водная система Хорезма: река Амударья, магистральные каналы Шават, Палван, Газават, Ташсака и Туямуюнское водохранилище.",
        keywords: `${COMMON_KEYWORDS.ru}, водные ресурсы Хорезма, Амударья, оросительные каналы`,
        breadcrumb: "Водные ресурсы",
      },
      en: {
        title: "Water Resources of Khorezm — Amu Darya & Irrigation Canals | my-khorezm.uz",
        description: "Hydrology of Khorezm oasis: the Amu Darya River, major irrigation canals (Shovot, Palvan, Toshsaqa), lakes, and Tuyamuyun reservoir.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm water resources, Amu Darya irrigation, canals`,
        breadcrumb: "Water Resources",
      },
    },
  },
  '/geografiya/tuproq': {
    priority: '0.7',
    changefreq: 'monthly',
    image: '/images/soil-oasis.jpg',
    parentPath: '/geografiya',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm tuproq turlari — allyuvial, o'tloqi va qumli tuproqlar | my-khorezm.uz",
        description: "Xorazm vohasining sug'oriladigan o'tloqi-allyuvial, botqoq-o'tloqi, taqirli va qumli cho'l tuproqlari hamda melioratsiya holati.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm tuproqlari, allyuvial tuproq, melioratsiya, voha`,
        breadcrumb: "Tuproq turlari",
      },
      ru: {
        title: "Почвы Хорезма — аллювиальные, луговые и песчаные почвы | my-khorezm.uz",
        description: "Типы почв Хорезмского оазиса: орошаемые лугово-аллювиальные, такырные и пустынные песчаные почвы, мелиорация.",
        keywords: `${COMMON_KEYWORDS.ru}, почвы Хорезма, аллювиальные почвы, оазис`,
        breadcrumb: "Почвы",
      },
      en: {
        title: "Soil Types of Khorezm — Oasis Alluvial & Desert Soils | my-khorezm.uz",
        description: "Soil distribution in Khorezm Region: irrigated meadow-alluvial oasis soils, sandy desert soils, and salinity management.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm soils, alluvial soil, agriculture`,
        breadcrumb: "Soil Types",
      },
    },
  },
  '/geografiya/flora-fauna': {
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/flora-gazelle.jpg',
    parentPath: '/geografiya',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm flora va faunasi — to'qayzorlar, jayron va noyob turlar | my-khorezm.uz",
        description: "Xorazm viloyati o'simlik va hayvonot dunyosi: Qizilqum cho'li, Amudaryo to'qayzorlari, Quyi Amudaryo biosfera rezervati, jayron va Qizil kitob turlari.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm florasi, Xorazm faunasi, to'qayzor, jayron, Qizil kitob`,
        breadcrumb: "Flora va fauna",
      },
      ru: {
        title: "Флора и фауна Хорезма — тугайные леса, джейран и заповедники | my-khorezm.uz",
        description: "Растительный и животный мир Хорезма: тугаи Амударьи, Нижне-Амударьинский биосферный резерват, джейраны и редкие виды Красной книги.",
        keywords: `${COMMON_KEYWORDS.ru}, флора Хорезма, фауна, тугай, Красная книга`,
        breadcrumb: "Флора и фауна",
      },
      en: {
        title: "Flora & Fauna of Khorezm — Tugai Forests & Desert Wildlife | my-khorezm.uz",
        description: "Biodiversity of Khorezm Region: Amu Darya tugai gallery forests, Lower Amu Darya Biosphere Reserve, goitered gazelles, and protected species.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm wildlife, tugai forest, Lower Amudarya Reserve`,
        breadcrumb: "Flora & Fauna",
      },
    },
  },
  '/tarix': {
    priority: '0.95',
    changefreq: 'weekly',
    image: '/images/ancient-fortress.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm tarixi — Avesto, Xorazmshohlar va Xiva xonligi | my-khorezm.uz",
        description: "Xorazmning 2500 yildan ortiq boy tarixi: Avesto va Ko'zaliqir, Qadimgi Xorazm qal'alari (Tuproqqal'a, Ayazqal'a), Anushteginiy Xorazmshohlar imperiyasi va Xiva xonligi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm tarixi, Qadimgi Xorazm, Xorazmshohlar, Xiva xonligi, Tuproqqal'a, Ayazqal'a, Avesto, Jaloliddin Manguberdi`,
        breadcrumb: "Tarix",
      },
      ru: {
        title: "История Хорезма — Авеста, Хорезмшахи и Хивинское ханство | my-khorezm.uz",
        description: "Более 2500 лет истории Хорезма: древние крепости Топрак-Кала и Аяз-Кала, великая империя Хорезмшахов-Ануштегинидов, Хивинское ханство и XX–XXI века.",
        keywords: `${COMMON_KEYWORDS.ru}, история Хорезма, Древний Хорезм, Хорезмшахи, Хивинское ханство`,
        breadcrumb: "История",
      },
      en: {
        title: "History of Khorezm — Ancient Oasis, Khorezmshahs & Khiva Khanate | my-khorezm.uz",
        description: "Over 2,500 years of Khorezm civilization: Avesta roots, Toprak-Kala & Ayaz-Kala fortresses, Khorezmshah Empire, and the Khanate of Khiva.",
        keywords: `${COMMON_KEYWORDS.en}, history of Khorezm, Ancient Khorezm, Khorezmshah Empire, Khanate of Khiva`,
        breadcrumb: "History",
      },
    },
  },
  '/tarix/qadimgi-xorazm': {
    priority: '0.85',
    changefreq: 'monthly',
    image: '/images/koy-krylgan.jpg',
    parentPath: '/tarix',
    schemaType: 'Article',
    meta: {
      uz: {
        title: "Qadimgi Xorazm sivilizatsiyasi — Tuproqqal'a, Ayazqal'a, Qo'yqirilgan qal'a | my-khorezm.uz",
        description: "Miloddan avvalgi VIII asrdan IV asrgacha Qadimgi Xorazm davlatchiligi, Afrig'iylar sulolasi, Xorazm yozuvi, Tuproqqal'a, Qo'yqirilgan qal'a va Ko'zaliqir.",
        keywords: `${COMMON_KEYWORDS.uz}, Qadimgi Xorazm, Tuproqqal'a, Qo'yqirilgan qal'a, Ayazqal'a, Afrig'iylar, Avesto`,
        breadcrumb: "Qadimgi Xorazm",
      },
      ru: {
        title: "Древний Хорезм — Топрак-Кала, Кой-Крылган-Кала, Аяз-Кала | my-khorezm.uz",
        description: "Древнехорезмийская цивилизация: династия Афригидов, хорезмийская письменность, крепости Топрак-Кала, Кой-Крылган-Кала и Аяз-Кала.",
        keywords: `${COMMON_KEYWORDS.ru}, Древний Хорезм, Топрак-Кала, Кой-Крылган-Кала, Афригиды`,
        breadcrumb: "Древний Хорезм",
      },
      en: {
        title: "Ancient Khorezm — Toprak-Kala, Koy-Krylgan-Kala & Ayaz-Kala | my-khorezm.uz",
        description: "Explore Ancient Khorezm civilization: Afrighid dynasty, early Khorezmian script, Toprak-Kala palace, Koy-Krylgan-Kala observatory, and Ellikkala fortresses.",
        keywords: `${COMMON_KEYWORDS.en}, Ancient Khorezm, Toprak-Kala, Koy-Krylgan-Kala, Afrighids`,
        breadcrumb: "Ancient Khorezm",
      },
    },
  },
  '/tarix/xorazmshohlar': {
    priority: '0.85',
    changefreq: 'monthly',
    image: '/images/jaloliddin-monument.jpg',
    parentPath: '/tarix',
    schemaType: 'Article',
    meta: {
      uz: {
        title: "Xorazmshohlar davlati (1077–1231) — Anushteginiylar va Jaloliddin Manguberdi | my-khorezm.uz",
        description: "Anushteginiy Xorazmshohlar imperiyasi tarixi: Qutbiddin Muhammad, Otsiz, Takash, Alouddin Muhammad II va buyuk sarkarda Jaloliddin Manguberdi jasorati.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazmshohlar, Anushteginiylar, Jaloliddin Manguberdi, Gurganj, Ko'hna Urganch`,
        breadcrumb: "Xorazmshohlar",
      },
      ru: {
        title: "Государство Хорезмшахов (1077–1231) — Ануштегиниды и Джалаладдин Мангуберди | my-khorezm.uz",
        description: "История великой империи Хорезмшахов-Ануштегинидов: Атсыз, Текеш, Мухаммад II и героическое сопротивление Джалаладдина Мангуберди.",
        keywords: `${COMMON_KEYWORDS.ru}, Хорезмшахи, Ануштегиниды, Джалаладдин Мангуберди, Гургандж`,
        breadcrumb: "Хорезмшахи",
      },
      en: {
        title: "Khorezmshah Empire (1077–1231) — Anushteginids & Jaloliddin Manguberdi | my-khorezm.uz",
        description: "History of the Anushteginid Khorezmshah Empire, medieval Gurganj center of science, and Jaloliddin Manguberdi's defense against the Mongol invasion.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezmshah Empire, Anushteginids, Jaloliddin Manguberdi, Gurganj`,
        breadcrumb: "Khorezmshahs",
      },
    },
  },
  '/tarix/xiva-xonligi': {
    priority: '0.85',
    changefreq: 'monthly',
    image: '/images/kunya-ark.jpg',
    parentPath: '/tarix',
    schemaType: 'Article',
    meta: {
      uz: {
        title: "Xiva xonligi (1511–1920) — Shayboniylar, Qo'ng'irotlar va madaniy uyg'onish | my-khorezm.uz",
        description: "Xiva xonligi tarixi: Elbarsxon, Abulg'ozi Bahodirxon, Muhammad Rahimxon II (Feruz), Isfandiyorxon, Ichan-Qal'a me'morchiligi va Xiva bosmaxonasi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xiva xonligi, Abulg'ozi Bahodirxon, Feruz, Qo'ng'irotlar sulolasi, Xiva`,
        breadcrumb: "Xiva xonligi",
      },
      ru: {
        title: "Хивинское ханство (1511–1920) — Кунграты, Феруз и архитектура | my-khorezm.uz",
        description: "История Хивинского ханства от Шейбанидов до Кунгратов: Абулгази Бахадур-хан, Мухаммад Рахим-хан II (Феруз) и расцвет зодчества Ичан-Калы.",
        keywords: `${COMMON_KEYWORDS.ru}, Хивинское ханство, Абулгази, Феруз, Кунграты`,
        breadcrumb: "Хивинское ханство",
      },
      en: {
        title: "Khanate of Khiva (1511–1920) — Dynasty, Culture & Architecture | my-khorezm.uz",
        description: "History of the Khanate of Khiva: Arabshahid & Qonghirat dynasties, Abulghazi Bahadur, Muhammad Rahim Khan II (Feruz), and Khivan architectural heritage.",
        keywords: `${COMMON_KEYWORDS.en}, Khanate of Khiva, Abulghazi, Feruz, Khiva history`,
        breadcrumb: "Khanate of Khiva",
      },
    },
  },
  '/tarix/xorazm-tarixi': {
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/nurullaboy.jpg',
    parentPath: '/tarix',
    schemaType: 'Article',
    meta: {
      uz: {
        title: "Xorazm tarixi xronologiyasi (mil. avv. VIII asr – bugungi kun) | my-khorezm.uz",
        description: "Xorazm tarixining barcha muhim sanalari va davrlari: Qadimgi Xorazm, Xorazmshohlar, Xiva xonligi, Xorazm XSR (1920), 1938-yil viloyat tashkil topishi va Mustaqillik davri.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm xronologiyasi, Xorazm XSR, 1938 Xorazm viloyati, muhim sanalar`,
        breadcrumb: "Tarix xronologiyasi",
      },
      ru: {
        title: "Хронология истории Хорезма — ключевые даты и эпохи | my-khorezm.uz",
        description: "Полная историческая хронология Хорезма от VIII века до н.э. и Хорезмской НСР (1920) до образования Хорезмской области (1938) и наших дней.",
        keywords: `${COMMON_KEYWORDS.ru}, хронология Хорезма, Хорезмская НСР, ключевые даты`,
        breadcrumb: "Хронология",
      },
      en: {
        title: "Khorezm Historical Timeline — Key Dates Across 2,500+ Years | my-khorezm.uz",
        description: "Chronological timeline of Khorezm from 8th century BCE Avestan records through the Khorezmshahs, Khiva Khanate, 1938 Oblast founding, and modern era.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm timeline, Khorezm dates, historical chronology`,
        breadcrumb: "Timeline",
      },
    },
  },
  '/tumanlar': {
    priority: '0.95',
    changefreq: 'weekly',
    image: '/images/urgench-modern.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm viloyati tumanlari va shaharlari — 13 ta hudud ma'lumotlari | my-khorezm.uz",
        description: "Xorazm viloyatidagi 2 ta shahar va 11 ta tuman: Urganch, Xiva, Bog'ot, Gurlan, Hazorasp, Xonqa, Qo'shko'pir, Shovot, Yangiariq, Yangibozor, Tuproqqal'a aholisi, maydoni va tarixi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm tumanlari, Urganch tumani, Bog'ot, Gurlan, Hazorasp, Xonqa, Qo'shko'pir, Shovot, Yangiariq, Yangibozor, Tuproqqal'a`,
        breadcrumb: "Tumanlar va shaharlar",
      },
      ru: {
        title: "Города и районы Хорезмской области — все 13 территорий | my-khorezm.uz",
        description: "Все 2 города и 11 районов Хорезма: Ургенч, Хива, Багат, Гурлен, Хазарасп, Ханка, Кошкупыр, Шават, Янгиарык, Янгибазар и Тупраккала — население и статистика.",
        keywords: `${COMMON_KEYWORDS.ru}, районы Хорезма, Багат, Гурлен, Хазарасп, Шават, Тупраккала`,
        breadcrumb: "Районы и города",
      },
      en: {
        title: "Districts & Cities of Khorezm Region — All 13 Municipalities | my-khorezm.uz",
        description: "Complete directory of all 2 cities and 11 districts of Xorazm: Urgench, Khiva, Bogot, Gurlan, Hazorasp, Xonqa, Qoshkopir, Shovot, Yangiariq, Yangibozor, and Tuproqqala.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm districts, Bogot, Gurlan, Hazorasp, Shovot, Tuproqqala`,
        breadcrumb: "Districts & Cities",
      },
    },
  },
  '/turizm': {
    priority: '0.95',
    changefreq: 'weekly',
    image: '/images/khiva-hero.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm turizmi — Ichan-Qal'a, Xiva yodgorliklari va sayohat yo'nalishlari | my-khorezm.uz",
        description: "Xorazm va Xivada sayohat: Ichan-Qal'a, Kalta Minor, Ko'hna Ark, Toshhovli, Pahlavon Mahmud maqbarasi, Juma masjidi, Arda Xiva hamda sayyohlik marshrutlari.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm turizmi, Xiva diqqatga sazovor joylari, Ichan-Qal'a, Kalta Minor, Arda Xiva`,
        breadcrumb: "Turizm va sayohat",
      },
      ru: {
        title: "Туризм в Хорезме — Ичан-Кала, памятники Хивы и маршруты | my-khorezm.uz",
        description: "Путешествие по Хорезму и Хиве: Ичан-Кала, Кальта-Минор, Куня-Арк, Таш-Хаули, Арда Хива, древние крепости и готовые туристические маршруты.",
        keywords: `${COMMON_KEYWORDS.ru}, туризм в Хорезме, достопримечательности Хивы, Ичан-Кала, Кальта-Минор`,
        breadcrumb: "Туризм",
      },
      en: {
        title: "Tourism in Khorezm — Itchan Kala, Khiva Monuments & Travel Guide | my-khorezm.uz",
        description: "Discover Khorezm & Khiva highlights: Itchan Kala UNESCO site, Kalta Minor, Kunya Ark, Toshhovli Palace, Juma Mosque, Arda Khiva, and travel itineraries.",
        keywords: `${COMMON_KEYWORDS.en}, Khiva tourism, Itchan Kala UNESCO, Kalta Minor, Khorezm travel guide`,
        breadcrumb: "Tourism",
      },
    },
  },
  '/shaxslar': {
    priority: '0.9',
    changefreq: 'weekly',
    image: '/images/portrait-xorazmiy.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazmning buyuk allomalari va mashhur shaxslari | my-khorezm.uz",
        description: "Xorazm zaminidan yetishib chiqqan buyuk mutafakkirlar va qahramonlar: Muhammad al-Xorazmiy, Abu Rayhon Beruniy, Najmiddin Kubro, Pahlavon Mahmud, Munis, Ogahiy va Jaloliddin Manguberdi.",
        keywords: `${COMMON_KEYWORDS.uz}, Muhammad al-Xorazmiy, Abu Rayhon Beruniy, Najmiddin Kubro, Pahlavon Mahmud, Ogahiy, Munis Xorazmiy, Jaloliddin Manguberdi`,
        breadcrumb: "Mashhur shaxslar",
      },
      ru: {
        title: "Великие учёные и личности Хорезма | my-khorezm.uz",
        description: "Выдающиеся деятели Хорезма: Аль-Хорезми, Абу Райхан Беруни, Наджмиддин Кубро, Пахлаван Махмуд, Мунис, Агахи и Джалаладдин Мангуберди.",
        keywords: `${COMMON_KEYWORDS.ru}, Аль-Хорезми, Беруни, Пахлаван Махмуд, Джалаладдин Мангуберди`,
        breadcrumb: "Знаменитые личности",
      },
      en: {
        title: "Famous Scholars & Historical Figures of Khorezm | my-khorezm.uz",
        description: "Biographies of great scholars and heroes from Khorezm: Muhammad al-Khwarizmi, Abu Rayhan al-Biruni, Najm al-Din Kubra, Pahlavan Mahmud, Agahi, and Jaloliddin Manguberdi.",
        keywords: `${COMMON_KEYWORDS.en}, Al-Khwarizmi, Al-Biruni, Pahlavan Mahmud, Jaloliddin Manguberdi`,
        breadcrumb: "Famous Personalities",
      },
    },
  },
  '/madaniyat': {
    priority: '0.9',
    changefreq: 'weekly',
    image: '/images/lazgi-dance.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm madaniyati — Lazgi, Maqom, hunarmandchilik va urf-odatlar | my-khorezm.uz",
        description: "UNESCO merosi Xorazm Lazgi raqsi, Xorazm Shashmaqomi va suvo'ra, yog'och o'ymakorligi, kulolchilik, gilamdo'zlik va boy madaniy an'analar.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm madaniyati, Lazgi, Xorazm maqomi, Xorazm hunarmandchiligi, Xorazm shevasi`,
        breadcrumb: "Madaniyat",
      },
      ru: {
        title: "Культура Хорезма — Лазги, Маком, ремёсла и традиции | my-khorezm.uz",
        description: "Культурное наследие Хорезма: танец Лазги (ЮНЕСКО), Хорезмский маком, резьба по дереву, гончарное искусство, ковроделие и традиции.",
        keywords: `${COMMON_KEYWORDS.ru}, культура Хорезма, Лазги, маком, ремёсла`,
        breadcrumb: "Культура",
      },
      en: {
        title: "Culture of Khorezm — Lazgi Dance, Maqom & Traditional Crafts | my-khorezm.uz",
        description: "Explore Khorezm's living heritage: UNESCO-listed Lazgi dance, Khorezm Maqom classical music, Khivan woodcarving, ceramics, and folk traditions.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm culture, Lazgi dance, Maqom, woodcarving`,
        breadcrumb: "Culture",
      },
    },
  },
  '/madaniyat/lugat': {
    priority: '0.8',
    changefreq: 'monthly',
    image: '/images/khorezm-crafts.jpg',
    parentPath: '/madaniyat',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm shevasi lug'ati — o'g'uz lahjasi so'zlari va ma'nolari | my-khorezm.uz",
        description: "Xorazm shevasidagi o'ziga xos so'zlar, iboralar va ularning adabiy o'zbek tilidagi ma'nolari jamlangan interaktiv qidiruv lug'ati.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm shevasi, Xorazm lug'ati, o'g'uz lahjasi, Xorazm so'zlari`,
        breadcrumb: "Xorazm shevasi lug'ati",
      },
      ru: {
        title: "Словарь хорезмского диалекта — слова и выражения | my-khorezm.uz",
        description: "Интерактивный словарь уникальных слов огузского диалекта Хорезма с переводом и пояснениями.",
        keywords: `${COMMON_KEYWORDS.ru}, хорезмский диалект, словарь Хорезма`,
        breadcrumb: "Словарь диалекта",
      },
      en: {
        title: "Khorezmian Dialect Dictionary — Words & Meanings | my-khorezm.uz",
        description: "Searchable dictionary of distinctive Oghuz-Turkic Khorezmian dialect vocabulary and everyday cultural expressions.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezmian dialect, Khorezm dictionary, Oghuz dialect`,
        breadcrumb: "Dialect Dictionary",
      },
    },
  },
  '/taomlar': {
    priority: '0.85',
    changefreq: 'weekly',
    image: '/images/shivit-oshi.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm milliy taomlari — Shivit oshi, Tuxum barak, Xorazm palovi | my-khorezm.uz",
        description: "Xorazm oshxonasining mashhur taomlari va tayyorlash retseptlari: shivit oshi, tuxum barak, xorazm palovi, gumma, moshxurda va xorazm noni.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm taomlari, shivit oshi, tuxum barak, xorazm palovi, xorazm oshxonasi`,
        breadcrumb: "Milliy taomlar",
      },
      ru: {
        title: "Национальная кухня Хорезма — Шивит оши, Тухум барак, Хорезмский плов | my-khorezm.uz",
        description: "Рецепты и секреты хорезмской кухни: шивит оши, тухум барак, хорезмский плов, гумма, машхурда и хорезмская лепёшка.",
        keywords: `${COMMON_KEYWORDS.ru}, кухня Хорезма, шивит оши, тухум барак, хорезмский плов`,
        breadcrumb: "Национальная кухня",
      },
      en: {
        title: "Traditional Cuisine of Khorezm — Shivit Oshi, Tukhum Barak & Recipes | my-khorezm.uz",
        description: "Discover authentic Khorezmian dishes and step-by-step recipes: green Shivit Oshi noodles, Tukhum Barak dumplings, Khorezm Plov, and tandyr bread.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm cuisine, Shivit Oshi, Tukhum Barak, Khorezm plov`,
        breadcrumb: "Cuisine",
      },
    },
  },
  '/iqtisodiyot': {
    priority: '0.85',
    changefreq: 'weekly',
    image: '/images/modern-office.jpg',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm iqtisodiyoti — sanoat, qishloq xo'jaligi, energetika va investitsiyalar | my-khorezm.uz",
        description: "Xorazm viloyati iqtisodiyoti ko'rsatkichlari: yalpi hududiy mahsulot, Tuproqqal'a avtomobilsozlik va quyosh elektr stansiyasi, Hazorasp EIZ, to'qimachilik va turizm.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm iqtisodiyoti, Hazorasp EIZ, Sarimoy quyosh stansiyasi, sanoat, eksport`,
        breadcrumb: "Iqtisodiyot",
      },
      ru: {
        title: "Экономика Хорезма — промышленность, сельское хозяйство и инвестиции | my-khorezm.uz",
        description: "Экономические показатели Хорезмской области: ВРП, СЭЗ Хазарасп, автомобилестроение в Тупраккале, солнечная энергетика и текстиль.",
        keywords: `${COMMON_KEYWORDS.ru}, экономика Хорезма, СЭЗ Хазарасп, промышленность`,
        breadcrumb: "Экономика",
      },
      en: {
        title: "Economy of Khorezm — Industry, Agriculture, Solar Energy & Trade | my-khorezm.uz",
        description: "Economic overview of Khorezm Region: GRP growth, Hazorasp Free Economic Zone, automotive manufacturing, solar power, textiles, and agritech.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm economy, Hazorasp FEZ, solar power Uzbekistan`,
        breadcrumb: "Economy",
      },
    },
  },
  '/ekologiya': {
    priority: '0.8',
    changefreq: 'weekly',
    image: '/images/aral-crisis.jpg',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm ekologiyasi — Orolbo'yi muammolari, yashil makon va suv tejash | my-khorezm.uz",
        description: "Xorazm viloyatining ekologik holati: Orol dengizi ta'siri, sho'rlanishga qarshi kurash, tomchilatib sug'orish, «Yashil makon» va havo sifati (AQI).",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm ekologiyasi, Orolbo'yi, Yashil makon, havo sifati Urganch`,
        breadcrumb: "Ekologiya",
      },
      ru: {
        title: "Экология Хорезма — Приаралье, озеленение и качество воздуха | my-khorezm.uz",
        description: "Экологическая повестка Хорезма: влияние Аральского кризиса, водосбережение, проект «Яшил макон» и мониторинг качества воздуха.",
        keywords: `${COMMON_KEYWORDS.ru}, экология Хорезма, Приаралье, качество воздуха Ургенч`,
        breadcrumb: "Экология",
      },
      en: {
        title: "Ecology of Khorezm — Aral Sea Region, Greening & Air Quality | my-khorezm.uz",
        description: "Environmental profile of Khorezm Region: Aral Sea impacts, water-saving irrigation, afforestation initiatives, and Urgench AQI monitoring.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm ecology, Aral Sea region, sustainability`,
        breadcrumb: "Ecology",
      },
    },
  },
  '/ilm-fan': {
    priority: '0.9',
    changefreq: 'weekly',
    image: '/images/university-urdu.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm universitetlari va ilm-fan — UrDU, Al-Xorazmiy, UrDPI, Ma'mun, RANCH | my-khorezm.uz",
        description: "Xorazmdagi barcha 8 ta oliy ta'lim muassasasi (UrDU, Al-Xorazmiy universiteti, Urganch davlat pedagogika instituti, Urganch tibbiyot instituti, Ma'mun, RANCH, UrIU, Xoreografiya akademiyasi), fakultetlar va statistika.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm universitetlari, UrDU, Al-Xorazmiy universiteti, UrDPI, Ma'mun universiteti, RANCH universiteti, UrIU, stat.edu.uz`,
        breadcrumb: "Ilm-fan va ta'lim",
      },
      ru: {
        title: "Университеты и наука Хорезма — УрГУ, Аль-Хорезми, Мамун, РАНЧ | my-khorezm.uz",
        description: "Полная база 8 вузов Хорезмской области: УрГУ, Университет Аль-Хорезми, УрГПИ, мединститут, Мамун, УрИУ и РАНЧ — студенты, направления и паспорта.",
        keywords: `${COMMON_KEYWORDS.ru}, университеты Хорезма, УрГУ, Аль-Хорезми, Мамун`,
        breadcrumb: "Наука и образование",
      },
      en: {
        title: "Universities & Science in Khorezm — UrSU, Al-Khwarizmi, Mamun, RANCH | my-khorezm.uz",
        description: "Directory of all 8 higher education institutions in Khorezm Region: student statistics, faculties, bachelor/master/PhD programs, and official data.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm universities, UrSU, Al-Khwarizmi University, Mamun University`,
        breadcrumb: "Education & Science",
      },
    },
  },
  '/yangiliklar': {
    priority: '0.9',
    changefreq: 'daily',
    image: '/images/khiva-hero.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm yangiliklari va maqolalari — so'nggi voqealar va tahlillar | my-khorezm.uz",
        description: "Xorazm viloyatining so'nggi yangiliklari, turizm, iqtisodiyot, madaniyat, ekologiya va ta'lim sohasidagi muhim voqealar va tahliliy maqolalar.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm yangiliklari, Urganch yangiliklari, Xiva festivallari`,
        breadcrumb: "Yangiliklar",
      },
      ru: {
        title: "Новости и статьи Хорезма — события и обзоры | my-khorezm.uz",
        description: "Актуальные новости и аналитические статьи Хорезмской области: туризм, экономика, культура, экология и образование.",
        keywords: `${COMMON_KEYWORDS.ru}, новости Хорезма, новости Ургенча`,
        breadcrumb: "Новости",
      },
      en: {
        title: "Khorezm News & Articles — Latest Stories & Regional Updates | my-khorezm.uz",
        description: "Latest news and feature articles from Khorezm Region covering tourism, infrastructure, clean energy, festivals, and education.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm news, Khiva news, Urgench updates`,
        breadcrumb: "News",
      },
    },
  },
  '/media': {
    priority: '0.85',
    changefreq: 'weekly',
    image: '/images/islam-khoja.jpg',
    schemaType: 'CollectionPage',
    meta: {
      uz: {
        title: "Xorazm media galereyasi — fotolar, videolar va 360° panoramalar | my-khorezm.uz",
        description: "Xiva Ichan-Qal'a, Urganch, Amudaryo, Qadimgi Xorazm qal'alari va Lazgi raqsidan yuqori sifatli fotosuratlar, video lavhalar va 360° panoramalar.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm rasmlari, Xiva fotogalereya, Xorazm videolar`,
        breadcrumb: "Media galereya",
      },
      ru: {
        title: "Медиагалерея Хорезма — фото, видео и 360° панорамы | my-khorezm.uz",
        description: "Фотографии, видео и 360° панорамы Хивы, Ичан-Калы, Ургенча, крепостей Древнего Хорезма и танца Лазги.",
        keywords: `${COMMON_KEYWORDS.ru}, фото Хорезма, видео Хива, медиагалерея`,
        breadcrumb: "Медиа",
      },
      en: {
        title: "Khorezm Media Gallery — Photos, Videos & 360° Panoramas | my-khorezm.uz",
        description: "Visual gallery of Khiva, Urgench, Amu Darya oasis, ancient desert fortresses, and Lazgi performances.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm photos, Khiva gallery, Uzbekistan media`,
        breadcrumb: "Media",
      },
    },
  },
  '/media/teleradio': {
    priority: '0.75',
    changefreq: 'monthly',
    image: '/images/urgench-modern.jpg',
    parentPath: '/media',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm TV va Radio — Xorazm MTRK, jonli efir va FM radiolar | my-khorezm.uz",
        description: "Xorazm MTRK telekanali, O'zbekiston telekanallari jonli efiri va mahalliy FM radiostansiyalarini onlayn tomosha qiling va tinglang.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm TV, Xorazm MTRK, Xorazm radio, jonli efir`,
        breadcrumb: "TV va Radio",
      },
      ru: {
        title: "ТВ и Радио Хорезма — прямой эфир и FM-станции | my-khorezm.uz",
        description: "Онлайн-трансляция телеканала Хорезм МТРК, республиканских телеканалов и региональных FM-радиостанций.",
        keywords: `${COMMON_KEYWORDS.ru}, Хорезм ТВ, Хорезм радио, прямой эфир`,
        breadcrumb: "ТВ и Радио",
      },
      en: {
        title: "Khorezm TV & Radio — Live Broadcasts & Local FM Stations | my-khorezm.uz",
        description: "Watch regional Khorezm TV and listen to local FM radio stations live online.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm TV, Khorezm radio live`,
        breadcrumb: "TV & Radio",
      },
    },
  },
  '/xarita': {
    priority: '0.9',
    changefreq: 'weekly',
    image: '/images/khiva-hero.jpg',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm viloyati interaktiv xaritasi — tumanlar, shaharlar va yodgorliklar | my-khorezm.uz",
        description: "Xorazm viloyatining zamonaviy interaktiv GIS xaritasi: Urganch, Xiva, barcha 11 ta tuman chegaralari, tarixiy qal'alar, muzeylar va universitetlar joylashuvi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm xaritasi, Xiva xaritasi, Urganch xaritasi, Xorazm tumanlari xaritasi`,
        breadcrumb: "Interaktiv xarita",
      },
      ru: {
        title: "Интерактивная карта Хорезмской области — районы и памятники | my-khorezm.uz",
        description: "Подробная интерактивная ГИС-карта Хорезма: границы всех 13 городов и районов, достопримечательности Хивы, древние крепости и вузы.",
        keywords: `${COMMON_KEYWORDS.ru}, карта Хорезма, карта Хивы, карта Ургенча`,
        breadcrumb: "Карта",
      },
      en: {
        title: "Interactive Map of Khorezm Region — Districts, Monuments & GIS | my-khorezm.uz",
        description: "Explore an interactive GIS map of Xorazm Region showing all 13 districts and cities, UNESCO sites in Khiva, ancient fortresses, and landmarks.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm map, Khiva map, Urgench map`,
        breadcrumb: "Interactive Map",
      },
    },
  },
  '/ai-yordamchi': {
    priority: '0.7',
    changefreq: 'monthly',
    image: '/images/portrait-xorazmiy.jpg',
    schemaType: 'WebPage',
    meta: {
      uz: {
        title: "Xorazm bilimdoni — AI yordamchi | my-khorezm.uz",
        description: "Xorazm tarixi, tumanlari, turizmi, taomlari va madaniyati bo'yicha tezkor savol-javob beruvchi aqlli yordamchi.",
        keywords: `${COMMON_KEYWORDS.uz}, Xorazm AI yordamchi, savol-javob`,
        breadcrumb: "AI yordamchi",
      },
      ru: {
        title: "Знаток Хорезма — ИИ-помощник | my-khorezm.uz",
        description: "Умный помощник с быстрыми ответами об истории, районах, туризме и культуре Хорезма.",
        keywords: `${COMMON_KEYWORDS.ru}, ИИ-помощник Хорезм`,
        breadcrumb: "ИИ-помощник",
      },
      en: {
        title: "Khorezm AI Assistant — Instant Regional Q&A | my-khorezm.uz",
        description: "Interactive AI assistant answering questions about Khorezm history, districts, landmarks, and local culture.",
        keywords: `${COMMON_KEYWORDS.en}, Khorezm AI assistant`,
        breadcrumb: "AI Assistant",
      },
    },
  },
  '/qidiruv': {
    priority: '0.3',
    changefreq: 'monthly',
    noindex: true,
    image: '/images/khiva-hero.jpg',
    schemaType: 'SearchResultsPage',
    meta: {
      uz: {
        title: "Sayt bo'ylab qidiruv — my-khorezm.uz",
        description: "Xorazm viloyati tumanlari, tarixi, obidalari, shaxslari va maqolalari bo'yicha tezkor qidiruv.",
        keywords: `${COMMON_KEYWORDS.uz}, qidiruv`,
        breadcrumb: "Qidiruv",
      },
      ru: {
        title: "Поиск по сайту — my-khorezm.uz",
        description: "Поиск по районам, истории, памятникам, личностям и статьям Хорезма.",
        keywords: `${COMMON_KEYWORDS.ru}, поиск`,
        breadcrumb: "Поиск",
      },
      en: {
        title: "Search — my-khorezm.uz",
        description: "Search across Khorezm districts, history, monuments, personalities, and articles.",
        keywords: `${COMMON_KEYWORDS.en}, search`,
        breadcrumb: "Search",
      },
    },
  },
};

export const ROUTE_CANONICAL_ALIASES = {
  '/lugat': '/madaniyat/lugat',
  '/map': '/xarita',
};

export function resolveStaticRouteSeo(pathname, language = 'uz') {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const canonicalPath = ROUTE_CANONICAL_ALIASES[normalized] || normalized;
  const entry = STATIC_ROUTES_SEO[canonicalPath];
  if (!entry) return null;

  const langMeta = entry.meta[language] || entry.meta.uz;
  const parentEntry = entry.parentPath ? STATIC_ROUTES_SEO[entry.parentPath] : null;
  const parentMeta = parentEntry ? (parentEntry.meta[language] || parentEntry.meta.uz) : null;
  const homeMeta = STATIC_ROUTES_SEO['/'].meta[language] || STATIC_ROUTES_SEO['/'].meta.uz;

  const breadcrumbs =
    canonicalPath === '/'
      ? [{ name: homeMeta.breadcrumb, url: `${SITE_URL}/` }]
      : [
          { name: homeMeta.breadcrumb, url: `${SITE_URL}/` },
          ...(parentMeta ? [{ name: parentMeta.breadcrumb, url: `${SITE_URL}${entry.parentPath}` }] : []),
          { name: langMeta.breadcrumb, url: `${SITE_URL}${canonicalPath}` },
        ];

  return {
    canonicalPath,
    title: langMeta.title,
    description: langMeta.description,
    keywords: langMeta.keywords,
    image: entry.image || DEFAULT_OG_IMAGE,
    noindex: Boolean(entry.noindex),
    schemaType: entry.schemaType || 'WebPage',
    breadcrumbs,
  };
}
