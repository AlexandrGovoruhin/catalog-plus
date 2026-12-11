/* ===== Каталог: категории и демо-данные ===== */

const CATEGORIES = [
  {
    id: 'shops', name: 'Магазины', icon: 'shopping-bag', color: '#7c5cff',
    children: [
      { id: 'appliances', name: 'Бытовая техника', icon: 'tv', color: '#7c5cff', desc: 'Стиральные машины, холодильники, кухонная техника и всё для дома' },
      { id: 'electronics', name: 'Электроника', icon: 'laptop', color: '#4f7bff', desc: 'Смартфоны, ноутбуки, телевизоры и гаджеты' },
      { id: 'homegoods', name: 'Товары для дома', icon: 'home', color: '#16a37b', desc: 'Мебель, декор, посуда и товары повседневного спроса' },
      { id: 'fashion', name: 'Одежда и обувь', icon: 'shirt', color: '#ec4899', desc: 'Магазины одежды, обуви и аксессуаров' }
    ]
  },
  {
    id: 'services', name: 'Услуги', icon: 'wrench', color: '#f5a524',
    children: [
      { id: 'repair', name: 'Ремонт', icon: 'tool', color: '#f5a524', desc: 'Ремонт техники, квартир, авто и другое' },
      { id: 'delivery', name: 'Доставка', icon: 'truck', color: '#16a37b', desc: 'Курьерская доставка, доставка еды и грузоперевозки' },
      { id: 'beauty', name: 'Красота и здоровье', icon: 'heart', color: '#ec4899', desc: 'Салоны, клиники, фитнес и SPA' },
      { id: 'education', name: 'Образование', icon: 'book', color: '#4f7bff', desc: 'Курсы, школы, репетиторы и детские центры' }
    ]
  },
  {
    id: 'auto', name: 'Авто', icon: 'car', color: '#06b6d4',
    children: [
      { id: 'autoservice', name: 'Автосервис', icon: 'tool', color: '#06b6d4', desc: 'Техническое обслуживание и ремонт автомобилей' },
      { id: 'autoparts', name: 'Автозапчасти', icon: 'package', color: '#4f7bff', desc: 'Магазины запчастей и автотоваров' }
    ]
  },
  {
    id: 'realty', name: 'Недвижимость', icon: 'key', color: '#e25656',
    children: [
      { id: 'realtysale', name: 'Покупка и продажа', icon: 'building', color: '#e25656', desc: 'Агентства недвижимости и застройщики' },
      { id: 'realtyrent', name: 'Аренда', icon: 'home', color: '#f5a524', desc: 'Аренда квартир, домов и коммерческих помещений' }
    ]
  }
];

function findCategory(id) {
  for (const parent of CATEGORIES) {
    const child = parent.children.find(c => c.id === id);
    if (child) return { parent, cat: child };
    if (parent.id === id) return { parent, cat: null };
  }
  return null;
}
function categoryName(id) {
  const f = findCategory(id);
  if (!f) return 'Каталог';
  return f.cat ? f.cat.name : f.parent.name;
}

const r = (author, rating, date, text) => ({ id: 'r' + Math.random().toString(36).slice(2, 8), author, rating, date, text });

const SEED_LISTINGS = [
  {
    id: 'dns', name: 'ДНС', category: 'appliances', type: 'store', source: 'admin',
    tagline: 'Бытовая техника и электроника по выгодным ценам', color: '#ef4444', logoText: 'ДНС',
    description: 'Одна из крупнейших сетей магазинов бытовой техники и электроники. В каталоге более 40 000 товаров: стиральные и посудомоечные машины, холодильники, телевизоры, ноутбуки и аксессуары. Собственный сервисный центр, доставка по всей стране и рассрочка без переплат.',
    city: 'Москва', address: 'ул. Тверская, 18', phone: '+7 495 777-07-07', website: 'https://www.dns-shop.ru/',
    verified: true, ad: true, adSlot: 'top', clicks: 3842,
    stats: { products: 41200, deliveryDays: 1, stores: 1200, since: 1998 },
    productRatings: [
      { name: 'Стиральные машины', rating: 4.8 }, { name: 'Холодильники', rating: 4.7 },
      { name: 'Телевизоры', rating: 4.6 }, { name: 'Кухонная техника', rating: 4.7 },
      { name: 'Ноутбуки', rating: 4.5 }
    ],
    tags: ['Рассрочка 0-0-24', 'Доставка за 1 день', 'Сервисный центр', 'Самовывоз'],
    reviews: [
      r('Ирина К.', 5, '2026-11-28', 'Заказала стиральную машину, привезли на следующий день. Консультант помог выбрать модель под мой бюджет.'),
      r('Максим П.', 4, '2026-11-12', 'Хороший выбор техники и адекватные цены. Немного долго ждали доставку, но в целом доволен.'),
      r('Ольга С.', 5, '2026-10-30', 'Покупаю здесь технику уже много лет. Всегда есть акции и рассрочка.')
    ]
  },
  {
    id: 'rbt', name: 'РБТ', category: 'appliances', type: 'store', source: 'admin',
    tagline: 'Техника для дома с доставкой и установкой', color: '#2563eb', logoText: 'РБТ',
    description: 'Сеть магазинов «РБТ» — бытовая техника, электроника и товары для дома. Поможем подобрать технику, доставим и подключим её в удобное время. Действует программа лояльности и специальные предложения для постоянных покупателей.',
    city: 'Санкт-Петербург', address: 'Невский пр., 114', phone: '+7 812 333-22-11', website: 'https://www.rbt.ru/',
    verified: true, ad: true, adSlot: 'featured', clicks: 2156,
    stats: { products: 18500, deliveryDays: 2, stores: 320, since: 1994 },
    productRatings: [
      { name: 'Стиральные машины', rating: 4.6 }, { name: 'Холодильники', rating: 4.5 },
      { name: 'Пылесосы', rating: 4.7 }, { name: 'Микроволновки', rating: 4.4 }
    ],
    tags: ['Установка техники', 'Бонусы', 'Trade-in', 'Доставка за 2 дня'],
    reviews: [
      r('Андрей В.', 5, '2026-11-20', 'Купил холодильник, привезли вовремя и сразу подключили. Приятно, что не нужно отдельно платить за установку.'),
      r('Наталья Д.', 4, '2026-10-05', 'Хорошие цены на технику, но в магазине было много народу. В остальном всё отлично.')
    ]
  },
  {
    id: 'mvideo', name: 'М.Видео', category: 'appliances', type: 'store', source: 'admin',
    tagline: 'Техника и электроника для всей семьи', color: '#e02020', logoText: 'М.В',
    description: 'Федеральная сеть магазинов электроники и бытовой техники. Широкий ассортимент, услуги доставки, установки и утилизации старой техники.',
    city: 'Москва', address: 'пр-т Мира, 95', phone: '+7 495 120-20-20', website: 'https://www.mvideo.ru/',
    verified: true, ad: false, clicks: 1420,
    stats: { products: 36000, deliveryDays: 1, stores: 850, since: 1993 },
    productRatings: [{ name: 'Телевизоры', rating: 4.7 }, { name: 'Стиральные машины', rating: 4.6 }, { name: 'Смартфоны', rating: 4.5 }],
    tags: ['Доставка в день заказа', 'Кэшбэк', 'Рассрочка'],
    reviews: [r('Павел М.', 4, '2026-09-18', 'Большой выбор, приятные цены. Забрал заказ в магазине через час.')]
  },
  {
    id: 'technomir', name: 'ТехноМир', category: 'appliances', type: 'store', source: 'self',
    tagline: 'Бытовая техника со скидками до 40% — переходим на сайт магазина', color: '#7c5cff', logoText: 'ТМ',
    description: 'Интернет-магазин бытовой техники. Еженедельные акции, скидки до 40%, бесплатная доставка от 5 000 ₽. Все товары с гарантией производителя.',
    city: 'Казань', address: 'ул. Баумана, 52', phone: '+7 843 200-11-22', website: 'https://example.ru/technomir',
    verified: false, ad: true, adSlot: 'banner', clicks: 874,
    stats: { products: 5400, deliveryDays: 3, stores: 1, since: 2012 },
    productRatings: [{ name: 'Кухонная техника', rating: 4.4 }, { name: 'Мелкая техника', rating: 4.6 }],
    tags: ['Скидки до 40%', 'Бесплатная доставка от 5 000 ₽', 'Гарантия'],
    reviews: [r('Елена Т.', 4, '2026-11-02', 'Заказывала кухонный комбайн — приехал быстро, всё работает.')]
  },
  {
    id: 'citilink', name: 'Ситилинк', category: 'electronics', type: 'store', source: 'admin',
    tagline: 'Компьютеры, ноутбуки и комплектующие', color: '#f97316', logoText: 'CL',
    description: 'Крупный магазин электроники и компьютерной техники. Собственная сборка ПК, доставка по России, программы для бизнеса.',
    city: 'Москва', address: 'ул. Красносельская, 17', phone: '+7 495 009-00-99', website: 'https://www.citilink.ru/',
    verified: true, ad: false, clicks: 980,
    stats: { products: 45000, deliveryDays: 1, stores: 60, since: 2008 },
    productRatings: [{ name: 'Ноутбуки', rating: 4.7 }, { name: 'Комплектующие', rating: 4.8 }, { name: 'Мониторы', rating: 4.6 }],
    tags: ['Сборка ПК', 'Доставка за 1 день', 'Для бизнеса'],
    reviews: [r('Дмитрий Л.', 5, '2026-10-22', 'Собрали ПК по моей конфигурации, всё работает отлично.')]
  },
  {
    id: 'gsmstore', name: 'GSM Store', category: 'electronics', type: 'store', source: 'self',
    tagline: 'Смартфоны и гаджеты с гарантией — прямо на нашем сайте', color: '#7c5cff', logoText: 'GS',
    description: 'Магазин смартфонов, планшетов и аксессуаров. Гарантия на всю технику, trade-in и рассрочка.',
    city: 'Екатеринбург', address: 'ул. Малышева, 40', phone: '+7 343 100-20-30', website: 'https://example.ru/gsmstore',
    verified: false, ad: true, adSlot: 'top', clicks: 642,
    stats: { products: 1200, deliveryDays: 2, stores: 2, since: 2016 },
    productRatings: [{ name: 'Смартфоны', rating: 4.5 }, { name: 'Аксессуары', rating: 4.7 }],
    tags: ['Trade-in', 'Рассрочка', 'Гарантия 2 года'], reviews: []
  },
  {
    id: 'remontpro', name: 'РемонтПро', category: 'repair', type: 'service', source: 'admin',
    tagline: 'Ремонт квартир под ключ за 45 дней', color: '#f5a524', logoText: 'RP',
    description: 'Строительная компания. Делаем ремонт квартир, домов и офисов под ключ: от дизайн-проекта до финальной уборки. Работаем с 2009 года, более 1 200 объектов.',
    city: 'Москва', address: 'ул. Профсоюзная, 102', phone: '+7 495 640-10-10', website: 'https://example.ru/remontpro',
    verified: true, ad: true, adSlot: 'featured', clicks: 1534,
    services: [
      { name: 'Косметический ремонт', price: 'от 3 500 ₽/м²', description: 'Поклейка обоев, покраска, полы, потолки' },
      { name: 'Капитальный ремонт', price: 'от 7 500 ₽/м²', description: 'Полный цикл работ с проектом и материалами' },
      { name: 'Дизайн-проект', price: 'от 45 000 ₽', description: 'Планировка, визуализация, список материалов' },
      { name: 'Ремонт под ключ', price: 'от 9 000 ₽/м²', description: 'От демонтажа до мебели и декора' }
    ],
    tags: ['Ремонт под ключ', 'Гарантия 3 года', 'Бесплатный замер'],
    reviews: [
      r('Сергей Н.', 5, '2026-11-15', 'Сделали ремонт в трёхкомнатной квартире. Сроки соблюли, качество работ на высоте.'),
      r('Мария Ф.', 4, '2026-09-28', 'Хорошие мастера, особенно понравилось, что каждый этап согласовывали с нами.')
    ]
  },
  {
    id: 'masterdoma', name: 'Мастер Дома', category: 'repair', type: 'service', source: 'self',
    tagline: 'Ремонт техники на дому — выезд мастера за 60 минут', color: '#7c5cff', logoText: 'МД',
    description: 'Ремонт стиральных машин, холодильников, телевизоров и мелкой техники на дому. Диагностика бесплатно при согласии на ремонт.',
    city: 'Санкт-Петербург', address: 'ул. Рубинштейна, 15', phone: '+7 812 555-33-22', website: 'https://example.ru/masterdoma',
    verified: false, ad: true, adSlot: 'banner', clicks: 730,
    services: [
      { name: 'Диагностика', price: '0 ₽', description: 'Бесплатно при проведении ремонта' },
      { name: 'Ремонт стиральной машины', price: 'от 1 900 ₽', description: 'Замена подшипников, насоса, ТЭНа' },
      { name: 'Ремонт холодильника', price: 'от 2 200 ₽', description: 'Заправка фреона, замена компрессора' }
    ],
    tags: ['Выезд за 60 минут', 'Бесплатная диагностика', 'Гарантия 1 год'],
    reviews: [r('Игорь Б.', 5, '2026-10-11', 'Мастер приехал быстро, починил стиральную машину за час. Очень доволен.')]
  },
  {
    id: 'pampam', name: 'Пам парапам доставка', category: 'delivery', type: 'service', source: 'admin',
    tagline: 'Доставка еды и продуктов от ваших любимых заведений', color: '#16a37b', logoText: 'ПП',
    description: 'Доставка еды, продуктов и товаров повседневного спроса. Собственный парк курьеров, live-отслеживание заказа и поддержка 24/7. Работаем в 15 городах.',
    city: 'Москва', address: 'ул. Лесная, 5', phone: '+7 495 730-40-40', website: 'https://example.ru/pampam',
    verified: true, ad: true, adSlot: 'top', clicks: 4210,
    services: [
      { name: 'Доставка еды', price: 'от 199 ₽', description: 'Из ресторанов и кафе вашего города' },
      { name: 'Продуктовый заказ', price: 'от 299 ₽', description: 'Сборка заказа за 30 минут' },
      { name: 'Экспресс-доставка', price: 'от 450 ₽', description: 'Привезём за 45 минут' },
      { name: 'Подписка', price: '990 ₽/мес', description: 'Бесплатная доставка без ограничений' }
    ],
    tags: ['Отслеживание онлайн', 'Поддержка 24/7', 'Оплата картой', 'Работаем в 15 городах'],
    reviews: [
      r('Алиса Р.', 5, '2026-11-29', 'Привезли горячим за 25 минут, курьер очень вежливый. Отслеживание работает отлично.'),
      r('Егор Ш.', 4, '2026-11-03', 'Быстро и удобно, но в час пик доставка немного задерживается.'),
      r('Виктория З.', 5, '2026-10-19', 'Оформила подписку — теперь доставка бесплатная. Очень выгодно.')
    ]
  },
  {
    id: 'megafast', name: 'Мега быстрая доставка', category: 'delivery', type: 'service', source: 'admin',
    tagline: 'Курьер у вас за 30 минут — городские доставки 24/7', color: '#4f7bff', logoText: 'МБ',
    description: 'Городская курьерская доставка документов, посылок и покупок. Мгновенное оформление заявки через сайт и круглосуточная работа.',
    city: 'Москва', address: 'ул. Пресненская наб., 8', phone: '+7 495 123-45-67', website: 'https://example.ru/megafast',
    verified: true, ad: false, clicks: 1980,
    services: [
      { name: 'Доставка по городу', price: 'от 350 ₽', description: 'В пределах МКАД, за 30–60 минут' },
      { name: 'Доставка за 30 минут', price: 'от 590 ₽', description: 'Приоритетный заказ' },
      { name: 'Межгород', price: 'от 1 200 ₽', description: 'Доставка в другие города за 1–2 дня' }
    ],
    tags: ['За 30 минут', '24/7', 'Онлайн-отслеживание'],
    reviews: [r('Никита Ж.', 5, '2026-11-24', 'Нужно было срочно отвезти документы — справились быстрее, чем обещали.')]
  },
  {
    id: 'gruzexpress', name: 'Грузовик Express', category: 'delivery', type: 'service', source: 'self',
    tagline: 'Грузоперевозки по городу и области — выгодно и надёжно', color: '#7c5cff', logoText: 'ГЭ',
    description: 'Перевозим мебель, технику и любые грузы. Автомобили от «Газели» до фур, грузчики по запросу, страхование груза.',
    city: 'Казань', address: 'пр-т Победы, 141', phone: '+7 843 555-70-70', website: 'https://example.ru/gruzexpress',
    verified: false, ad: true, adSlot: 'banner', clicks: 512,
    services: [
      { name: 'Перевозка по городу', price: 'от 1 500 ₽', description: 'Газель, 3 часа, грузчики включены' },
      { name: 'Перевозка по области', price: 'от 3 500 ₽', description: 'Почасовая или фиксированная оплата' },
      { name: 'Грузчики', price: 'от 800 ₽/час', description: 'Профессиональная команда' }
    ],
    tags: ['Страхование груза', 'Грузчики', 'Весь автопарк'], reviews: []
  },
  {
    id: 'beautyline', name: 'Beauty Line', category: 'beauty', type: 'service', source: 'admin',
    tagline: 'Салон красоты: стрижки, окрашивание, уходовые процедуры', color: '#ec4899', logoText: 'BL',
    description: 'Современный салон красоты в центре города. Мастера с опытом от 5 лет, косметика премиум-сегмента, индивидуальный подход.',
    city: 'Москва', address: 'ул. Арбат, 24', phone: '+7 499 250-15-15', website: 'https://example.ru/beautyline',
    verified: true, ad: false, clicks: 870,
    services: [
      { name: 'Стрижка', price: 'от 2 500 ₽', description: 'Женская, мужская, детская' },
      { name: 'Окрашивание', price: 'от 5 500 ₽', description: 'Однотонное, мелирование, балаяж' },
      { name: 'Уходовые процедуры', price: 'от 3 000 ₽', description: 'Маски, сыворотки, массаж головы' }
    ],
    tags: ['Мастера от 5 лет', 'Косметика премиум', 'Онлайн-запись'],
    reviews: [r('Ксения В.', 5, '2026-11-17', 'Отличный мастер! Очень аккуратно сделала окрашивание, результат превзошёл ожидания.')]
  },
  {
    id: 'smartkids', name: 'Smart Kids', category: 'education', type: 'service', source: 'admin',
    tagline: 'Курсы программирования и математики для детей 7–16 лет', color: '#4f7bff', logoText: 'SK',
    description: 'Образовательный центр: программирование, робототехника, математика и английский язык. Маленькие группы, практика на каждом уроке.',
    city: 'Санкт-Петербург', address: 'ул. Марата, 68', phone: '+7 812 600-44-44', website: 'https://example.ru/smartkids',
    verified: true, ad: true, adSlot: 'featured', clicks: 660,
    services: [
      { name: 'Пробный урок', price: '0 ₽', description: 'Знакомство с предметом и преподавателем' },
      { name: 'Курс программирования', price: '3 900 ₽/мес', description: '8 занятий в месяц, группы до 8 человек' },
      { name: 'Робототехника', price: '4 200 ₽/мес', description: 'Сборка и программирование роботов' }
    ],
    tags: ['Пробный урок бесплатно', 'Маленькие группы', 'Сертификат'],
    reviews: [r('Ольга М.', 5, '2026-10-08', 'Ребёнок в восторге, после курса начал писать свои игры дома.')]
  },
  {
    id: 'avtorepair', name: 'АвтоМастер', category: 'autoservice', type: 'service', source: 'admin',
    tagline: 'Автосервис: диагностика, ТО и ремонт всех марок', color: '#06b6d4', logoText: 'АМ',
    description: 'Сервисная станция полного цикла. Современное оборудование, оригинальные запчасти, гарантия на работы до 2 лет.',
    city: 'Москва', address: 'ш. Энтузиастов, 22', phone: '+7 495 707-90-90', website: 'https://example.ru/avtomaster',
    verified: true, ad: false, clicks: 430,
    services: [
      { name: 'Диагностика', price: 'от 1 500 ₽', description: 'Компьютерная диагностика всех систем' },
      { name: 'ТО', price: 'от 6 000 ₽', description: 'Масло, фильтры, проверка узлов' },
      { name: 'Ремонт двигателя', price: 'по смете', description: 'После диагностики и согласования' }
    ],
    tags: ['Гарантия 2 года', 'Оригинальные детали', 'Помощь на дороге'],
    reviews: [r('Артём С.', 4, '2026-09-30', 'Сделали ТО быстро и по делу, цены понятные, без навязанных услуг.')]
  },
  {
    id: 'kvartirka', name: 'Квартирка.ру', category: 'realtyrent', type: 'service', source: 'self',
    tagline: 'Аренда квартир без комиссии — смотрите на нашем сайте', color: '#7c5cff', logoText: 'КВ',
    description: 'Подбор квартир и домов в аренду. База проверенных объявлений, помощь в оформлении договора и заселении.',
    city: 'Москва', address: 'ул. Тверская, 6', phone: '+7 999 123-45-67', website: 'https://example.ru/kvartirka',
    verified: false, ad: true, adSlot: 'banner', clicks: 380,
    services: [
      { name: 'Подбор квартиры', price: 'бесплатно', description: 'Подберём варианты по вашим критериям' },
      { name: 'Оформление договора', price: 'от 3 000 ₽', description: 'Юридическая проверка и сопровождение' }
    ],
    tags: ['Без комиссии', 'Проверенные объявления', 'Помощь с договором'], reviews: []
  }
];
