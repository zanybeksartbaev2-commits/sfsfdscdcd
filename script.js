// ==========================================
// БАЗА ДАННЫХ СПЕЦТЕХНИКИ И ЭВАКУАТОРОВ «АЙЫЛ-ТЕХ»
// ==========================================
let machineryData = [
  {
    id: 1,
    name: "МТЗ-82.1 Беларус (Трактор 4х4)",
    category: "tractor",
    photo: "images/mtz82.jpg",
    typeLabel: "ТРАКТОР 4×4",
    plate: "09 KG 452 ABC",
    district: "tup",
    village: "Бостери",
    coords: [42.6512, 77.1945],
    distanceKm: 2.1,
    season: "all",
    price: 2500,
    unit: "сом/га",
    winterPrice: 1200,
    driver: "Сартбаев Жаныбек",
    phone: "996555123456",
    rating: 4.9,
    reviewsCount: 24,
    status: "free",
    services: "Вспашка плугом, сенокос, зимой — чистка снега и буксировка SOS",
    reviews: [
      { author: "Кубанычбек А.", stars: 5, text: "Приехал ровно в 7 утра, вспахал 4 гектара без халтуры. Рекомендую!" },
      { author: "Турист из Бишкека", stars: 5, text: "Вытащил наш кроссовер из глубокого сугроба за 15 минут. Спасибо большое!" }
    ]
  },
  {
    id: 2,
    name: "КАМАЗ-55111 Самосвал (13 тонн)",
    category: "truck",
    photo: "images/kamaz.jpg",
    typeLabel: "САМОСВАЛ 13 Т",
    plate: "07 KG 911 XYZ",
    district: "tup",
    village: "Тюп",
    coords: [42.7278, 78.3635],
    distanceKm: 1.2,
    season: "all",
    price: 1500,
    unit: "сом/час",
    winterPrice: 1500,
    driver: "Бакиров Автандил",
    phone: "996700911222",
    rating: 4.8,
    reviewsCount: 18,
    status: "free",
    services: "Перевозка сена, зерна, навоза, угля и буксировка грузовиков",
    reviews: [
      { author: "Эрмек С.", stars: 5, text: "Вывезли весь корм с поля за два рейса. Ответственный водитель." }
    ]
  },
  {
    id: 3,
    name: "John Deere 6155M (Трактор 155 л.с.)",
    category: "tractor",
    photo: "images/johndeere.jpg",
    typeLabel: "АГРОТРАКТОР",
    plate: "09 KG 210 MNP",
    district: "tup",
    village: "Ананьево",
    coords: [42.7285, 77.6840],
    distanceKm: 4.6,
    season: "summer",
    price: 3000,
    unit: "сом/га",
    winterPrice: 1600,
    driver: "Шамшиев Орозобек",
    phone: "996777210333",
    rating: 5.0,
    reviewsCount: 19,
    status: "free",
    services: "Глубокая вспашка больших площадей, дискование и посев зерновых",
    reviews: [
      { author: "Максат Т.", stars: 5, text: "Мощный трактор, 15 гектаров сделал за день идеально ровно." }
    ]
  },
  {
    id: 4,
    name: "JCB 3CX Экскаватор-погрузчик",
    category: "excavator",
    photo: "images/jcb.jpg",
    typeLabel: "ЭКСКАВАТОР-ПОГРУЗЧИК",
    plate: "09 KG 808 KGL",
    district: "issyk-kul-r",
    village: "Корумду",
    coords: [42.6815, 77.3380],
    distanceKm: 3.5,
    season: "all",
    price: 2200,
    unit: "сом/час",
    winterPrice: 2200,
    driver: "Абдыразак уулуу Абдухалил",
    phone: "996550808444",
    rating: 4.9,
    reviewsCount: 31,
    status: "free",
    services: "Расчистка снега ковшом, копка траншей, погрузка навоза, эвакуация из кювета",
    reviews: [
      { author: "Айгуль К.", stars: 5, text: "После снегопада за 40 минут полностью расчистил двор и подъезд." }
    ]
  },
  {
    id: 5,
    name: "Claas Lexion (Зерноуборочный комбайн)",
    category: "harvester",
    photo: "images/claas.jpg",
    typeLabel: "КОМБАЙН",
    plate: "09 KG 305 AGR",
    district: "tup",
    village: "Тюп",
    coords: [42.7350, 78.3820],
    distanceKm: 2.8,
    season: "summer",
    price: 3800,
    unit: "сом/га",
    winterPrice: 2000,
    driver: "Ахмедов Даниель",
    phone: "996702305555",
    rating: 4.9,
    reviewsCount: 27,
    status: "busy",
    services: "Уборка пшеницы, ячменя и рапса с минимальными потерями зерна",
    reviews: [
      { author: "Самат Б.", stars: 5, text: "Убрали 20 га ячменя без простоев. Отличный комбайн." }
    ]
  },
  {
    id: 6,
    name: "К-700А Кировец (Тяжёлый тягач SOS)",
    category: "tractor",
    photo: "images/k700.jpg",
    typeLabel: "ТЯГАЧ К-700",
    plate: "09 KG 700 SOS",
    district: "ak-suu",
    village: "Каракол",
    coords: [42.4907, 78.3936],
    distanceKm: 7.4,
    season: "winter",
    price: 2500,
    unit: "сом/час",
    winterPrice: 2500,
    driver: "Калыбеков Камчыбек",
    phone: "996559700999",
    rating: 5.0,
    reviewsCount: 42,
    status: "free",
    services: "Тяжёлая буксировка фур, автобусов и джипов из снега, грязи и горных перевалов",
    reviews: [
      { author: "Дальнобойщик Руслан", stars: 5, text: "Вытянул гружёную фуру на подъёме в метель. Настоящий профи!" }
    ]
  },
  {
    id: 7,
    name: "New Holland T7 (Трактор + Пресс-подборщик)",
    category: "harvester",
    photo: "images/newholland.jpg",
    typeLabel: "ТРАКТОР + СЕНОКОС",
    plate: "09 KG 414 HAY",
    district: "issyk-kul-r",
    village: "Чолпон-Ата",
    coords: [42.6494, 77.0823],
    distanceKm: 5.2,
    season: "summer",
    price: 2700,
    unit: "сом/га",
    winterPrice: 1400,
    driver: "Уланбек Кадыров",
    phone: "996701414111",
    rating: 4.8,
    reviewsCount: 16,
    status: "free",
    services: "Покос люцерны и эспарцета, тюкование сена в плотные рулоны и тюки",
    reviews: [
      { author: "Данияр М.", stars: 5, text: "Тюки плотные, шпагат не рвётся. Всё сделал вовремя." }
    ]
  },
  {
    id: 8,
    name: "HOWO 6x6 Самосвал-вездеход (25 тонн)",
    category: "truck",
    photo: "images/howo.jpg",
    typeLabel: "САМОСВАЛ 6×6",
    plate: "09 KG 660 HWO",
    district: "jeti-oguz",
    village: "Кызыл-Суу",
    coords: [42.3414, 78.0056],
    distanceKm: 11.5,
    season: "all",
    price: 2000,
    unit: "сом/час",
    winterPrice: 2000,
    driver: "Медербек Токтогулов",
    phone: "996552660222",
    rating: 4.9,
    reviewsCount: 22,
    status: "free",
    services: "Доставка инертных материалов, угля, кормов по бездорожью и буксировка",
    reviews: [
      { author: "Жаныш К.", stars: 5, text: "Проходит по любой грязи и снегу, полный привод 6х6 выручает." }
    ]
  },
  {
    id: 9,
    name: "МТЗ-80 с фронтальным погрузчиком КУН",
    category: "loader",
    photo: "images/mtz-kun.jpg",
    typeLabel: "ПОГРУЗЧИК КУН",
    plate: "09 KG 180 KUN",
    district: "tup",
    village: "Тюп",
    coords: [42.7190, 78.3490],
    distanceKm: 1.5,
    season: "all",
    price: 1300,
    unit: "сом/час",
    winterPrice: 1300,
    driver: "Азамат Эсенгулов",
    phone: "996708180777",
    rating: 4.7,
    reviewsCount: 14,
    status: "free",
    services: "Погрузка тюков сена на прицеп, чистка кошар и дворов от снега и навоза",
    reviews: [
      { author: "Бектур О.", stars: 5, text: "За час загрузили два КАМАЗа сена. Очень удобно." }
    ]
  },
  {
    id: 10,
    name: "Fendt 720 Vario (Трактор + Сеялка)",
    category: "tractor",
    photo: "images/fendt.jpg",
    typeLabel: "ТРАКТОР + СЕЯЛКА",
    plate: "09 KG 720 FND",
    district: "ak-suu",
    village: "Каракол",
    coords: [42.5120, 78.4150],
    distanceKm: 6.8,
    season: "summer",
    price: 2900,
    unit: "сом/га",
    winterPrice: 1500,
    driver: "Рустамбек Сатыбалдиев",
    phone: "996557720888",
    rating: 5.0,
    reviewsCount: 21,
    status: "free",
    services: "Точный посев зерновых и многолетних трав, культивация и боронование",
    reviews: [
      { author: "КФХ «Ала-Тоо»", stars: 5, text: "Всходы ровные, техника новая, водитель опытный." }
    ]
  },
  {
    id: 11,
    name: "CAT 320D Гусеничный экскаватор",
    category: "excavator",
    photo: "images/cat320.jpg",
    typeLabel: "ЭКСКАВАТОР",
    plate: "09 KG 320 CAT",
    district: "jeti-oguz",
    village: "Барскоон",
    coords: [42.1560, 77.6040],
    distanceKm: 14.2,
    season: "all",
    price: 3200,
    unit: "сом/час",
    winterPrice: 3200,
    driver: "Темирлан Асанов",
    phone: "996770320444",
    rating: 4.9,
    reviewsCount: 17,
    status: "busy",
    services: "Очистка арыков и каналов, планировка участков, расчистка селевых и снежных завалов",
    reviews: [
      { author: "Айыл окмоту", stars: 5, text: "Оперативно расчистили русло канала после ливня." }
    ]
  },
  {
    id: 12,
    name: "ЗИЛ-131 Вездеход 6х6 (Бортовой + Лебёдка)",
    category: "truck",
    photo: "images/zil131.jpg",
    typeLabel: "ВЕЗДЕХОД 6×6",
    plate: "09 KG 131 ZIL",
    district: "issyk-kul-r",
    village: "Бостери",
    coords: [42.6580, 77.2110],
    distanceKm: 2.9,
    season: "winter",
    price: 1400,
    unit: "сом/час",
    winterPrice: 1400,
    driver: "Кайратбек Молдобеков",
    phone: "996554131555",
    rating: 4.8,
    reviewsCount: 29,
    status: "free",
    services: "SOS эвакуация из песка на пляже, грязи и сугробов мощной лебёдкой, перевозка дров",
    reviews: [
      { author: "Турист Алексей", stars: 5, text: "Закопались в песке у озера, ЗИЛ-131 лебёдкой вытянул за 5 минут!" }
    ]
  },
  {
    id: 13,
    name: "Case IH Puma 165 (Трактор + Плуг 4-корп.)",
    category: "tractor",
    photo: "images/case-ih.jpg",
    typeLabel: "ТРАКТОР + ПЛУГ",
    plate: "09 KG 165 CSE",
    district: "tup",
    village: "Ананьево",
    coords: [42.7320, 77.6990],
    distanceKm: 4.1,
    season: "summer",
    price: 2750,
    unit: "сом/га",
    winterPrice: 1400,
    driver: "Сыргак Джумабаев",
    phone: "996705165999",
    rating: 4.9,
    reviewsCount: 13,
    status: "free",
    services: "Осенняя зяблевая вспашка, чизелевание и подготовка почвы под картофель",
    reviews: [
      { author: "Нурлан Ж.", stars: 5, text: "Пашет глубоко, пласт переворачивает как по учебнику." }
    ]
  },
  {
    id: 14,
    name: "МАЗ-5551 Самосвал (Сельхозник)",
    category: "truck",
    photo: "images/maz.jpg",
    typeLabel: "СЕЛЬХОЗСАМОСВАЛ",
    plate: "09 KG 555 MAZ",
    district: "issyk-kul-r",
    village: "Корумду",
    coords: [42.6770, 77.3210],
    distanceKm: 3.8,
    season: "all",
    price: 1450,
    unit: "сом/час",
    winterPrice: 1450,
    driver: "Бактияр Исаков",
    phone: "996551555333",
    rating: 4.7,
    reviewsCount: 11,
    status: "free",
    services: "Вывоз картофеля, яблок, зерна, навоза и строительных материалов",
    reviews: [
      { author: "Эмиль Р.", stars: 5, text: "Чистый кузов, приехал без опозданий." }
    ]
  },
  // ==========================================
  // РАЗДЕЛ: ЭВАКУАТОРЫ (SOS 24/7)
  // ==========================================
  {
    id: 15,
    name: "ГАЗель Next Эвакуатор (Сдвижная платформа)",
    category: "tow",
    photo: "images/tow-gazel.jpg",
    typeLabel: "ЭВАКУАТОР ПЛАТФОРМА",
    plate: "09 KG 247 SOS",
    district: "tup",
    village: "Тюп",
    coords: [42.7265, 78.3610],
    distanceKm: 0.9,
    season: "all",
    price: 1800,
    unit: "сом/вызов",
    winterPrice: 1800,
    driver: "Сулайманов Нурсултан",
    phone: "996555247111",
    rating: 5.0,
    reviewsCount: 34,
    status: "free",
    services: "Круглосуточная эвакуация легковых авто и кроссоверов, лебёдка 5 тонн, трасса Тюп — Каркыра — Каракол",
    reviews: [
      { author: "Азамат К.", stars: 5, text: "Приехал за 12 минут, аккуратно загрузил машину на платформу. Лучший эвакуатор в Тюпе!" }
    ]
  },
  {
    id: 16,
    name: "Isuzu Forward Эвакуатор-манипулятор (до 5 т)",
    category: "tow",
    photo: "images/tow-isuzu.jpg",
    typeLabel: "ЭВАКУАТОР-МАНИПУЛЯТОР",
    plate: "09 KG 911 EVK",
    district: "issyk-kul-r",
    village: "Чолпон-Ата",
    coords: [42.6460, 77.0890],
    distanceKm: 5.0,
    season: "all",
    price: 2500,
    unit: "сом/вызов",
    winterPrice: 2500,
    driver: "Токтосунов Мирлан",
    phone: "996700911888",
    rating: 4.9,
    reviewsCount: 28,
    status: "free",
    services: "Эвакуация джипов, минивэнов и микроавтобусов (Sprinter), кран-манипулятор для авто с заблокированными колёсами",
    reviews: [
      { author: "Турист из Алматы", stars: 5, text: "Сломалась коробка автомат на трассе, манипулятором бережно погрузили и довезли до СТО." }
    ]
  },
  {
    id: 17,
    name: "MAN TGL Грузовой эвакуатор (частичная погрузка)",
    category: "tow",
    photo: "images/tow-man.jpg",
    typeLabel: "ГРУЗОВОЙ ЭВАКУАТОР",
    plate: "09 KG 888 MAN",
    district: "ak-suu",
    village: "Каракол",
    coords: [42.4950, 78.3890],
    distanceKm: 7.1,
    season: "all",
    price: 3500,
    unit: "сом/час",
    winterPrice: 3500,
    driver: "Жумагулов Эркинбек",
    phone: "996559888444",
    rating: 5.0,
    reviewsCount: 19,
    status: "free",
    services: "Эвакуация коммерческого транспорта, бусов, спецтехники и вытаскивание из глубоких кюветов 24/7",
    reviews: [
      { author: "Бакыт Т.", stars: 5, text: "Мощная техника, вытянули бус из кювета в гололёд без единой царапины." }
    ]
  }
];

let driverIncomingOrders = [
  { id: "SOS-201", service: "🚨 Эвакуация авто на платформе", location: "Трасса Тюп — Ананьево, 3.2 км", price: "2 200 сом", status: "pending" },
  { id: "ORD-104", service: "Сенокос (5 га)", location: "с. Тюп, 2.5 км", price: "12 500 сом", status: "pending" },
  { id: "ORD-106", service: "SOS Буксировка из снега", location: "Трасса Бостери, 1.8 км", price: "2 400 сом", status: "accepted" }
];

let adminOrdersLog = [
  { id: "#1045", date: "14.12.2026", village: "с. Тюп (Трасса)", tech: "ГАЗель Next Эвакуатор (Сулайманов Н.)", work: "Эвакуация легкового авто", volume: "1 вызов", sum: 1800, fuel: 10, status: "Эвакуация 24/7" },
  { id: "#1042", date: "13.12.2026", village: "с. Бостери", tech: "МТЗ-82 (Сартбаев Ж.)", work: "Расчистка снега ковшом", volume: "3 часа", sum: 3600, fuel: 14, status: "Выполнен" },
  { id: "#1041", date: "12.12.2026", village: "с. Тюп", tech: "КАМАЗ-55111 (Бакиров А.)", work: "Вывоз кормов", volume: "4 часа", sum: 6000, fuel: 26, status: "Выполнен" },
  { id: "#1039", date: "11.12.2026", village: "г. Каракол", tech: "К-700 Кировец (Калыбеков К.)", work: "SOS Буксировка фуры", volume: "2 часа", sum: 5000, fuel: 22, status: "SOS Выполнен" }
];

let favorites = [];
let currentSeason = "all";
let showFavoritesOnly = false;
let selectedOrderTech = null;
let selectedReviewTechId = null;
let currentAuthRole = "client";

let leafletMap = null;
let markersLayerGroup = null;
let userMarker = null;

const i18nDict = {
  ru: {
    brandSub: "AGRO & SOS 365",
    navCatalog: "Каталог техники",
    navTow: "Эвакуаторы 24/7",
    navMap: "Живая карта GPS",
    navDriver: "Кабинет водителя",
    navAdmin: "Аналитика / ГСМ",
    navLogin: "Вход / Регистрация",
    heroTitle: "Спецтехника для сельского хозяйства, эвакуаторы и помощь на дорогах",
    heroDesc: "Единая цифровая платформа «Айыл-Тех»: 17 единиц проверенной техники и эвакуаторов в сёлах Иссык-Куля, живая GPS-карта с расчётом расстояния до вас, прямой переход в WhatsApp и вызов помощи (SOS) 24/7.",
    btnFindTech: "Смотреть всю технику",
    btnSosHelp: "Экстренный вызов (SOS)",
    statTech: "Реальной техники на линии",
    statTime: "Средний выезд эвакуатора / SOS",
    statRating: "Проверенные водители",
    statFee: "Прямая связь по WhatsApp",
    seasonAll: "Все услуги",
    seasonSummer: "Лето: Полевые работы (сом/га)",
    seasonWinter: "Зима / SOS: Снег и буксировка (сом/час)",
    btnFavorites: "Избранное",
    lblDistrict: "Район Иссык-Кульской обл.",
    lblVillage: "Село / Город",
    lblCategory: "Категория техники",
    lblSearch: "Поиск по марке / работе",
    catalogHeading: "Каталог спецтехники и эвакуаторов по сёлам"
  },
  kg: {
    brandSub: "АЙЫЛ ЧАРБА & SOS 365",
    navCatalog: "Техника жана кызматтар",
    navTow: "Эвакуаторлор 24/7",
    navMap: "Жандуу GPS карта",
    navDriver: "Айдоочунун кабинети",
    navAdmin: "Аналитика / Күйүүчү май",
    navLogin: "Кирүү / Катталуу",
    heroTitle: "Айыл чарбасы, эвакуаторлор жана жолдогу чукул жардам үчүн атайын техника",
    heroDesc: "«Айыл-Тех» бирдиктүү санарип платформасы: жайында трактор, комбайн жана жүк ташуучу унааларды табуу, ал эми жолдо унаа бузулганда же карга тыгылганда эвакуатор чакыруу.",
    btnFindTech: "Бардык техниканы көрүү",
    btnSosHelp: "Чукул чакыруу (SOS)",
    statTech: "Линиядагы техникалар",
    statTime: "Эвакуатор / SOS жетүү убактысы",
    statRating: "Текшерилген айдоочулар",
    statFee: "WhatsApp аркылуу түз байланыш",
    seasonAll: "Бардык кызматтар",
    seasonSummer: "Жай: Талаа иштери (сом/га)",
    seasonWinter: "Кыш / SOS: Кар тазалоо (сом/саат)",
    btnFavorites: "Тандалмалар",
    lblDistrict: "Ысык-Көл облусунун району",
    lblVillage: "Айыл / Шаар",
    lblCategory: "Техниканын түрү",
    lblSearch: "Маркасы / иш түрү боюнча издөө",
    catalogHeading: "Айылдар боюнча атайын техникалар жана эвакуаторлор"
  }
};

function renderTechArtwork(item) {
  const label = item.typeLabel || "СПЕЦТЕХНИКА";
  const imgUrl = item.photo || "images/mtz82.jpg";
  return `
    <div class="tech-photo-frame">
      <img src="${imgUrl}" alt="${item.name}" loading="lazy" />
      <span class="tech-photo-tag">${label}</span>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  applyFilters();
  renderDriverOrders();
  renderAdminTable();
  document.getElementById("heroTechCount").textContent = `${machineryData.length} ед.`;
});

function setLanguage(lang) {
  document.getElementById("langRu").classList.toggle("active", lang === "ru");
  document.getElementById("langKg").classList.toggle("active", lang === "kg");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (i18nDict[lang] && i18nDict[lang][key]) {
      el.textContent = i18nDict[lang][key];
    }
  });
  showToast(lang === "kg" ? "Кыргыз тили тандалды" : "Выбран русский язык");
}

function switchTab(tabName) {
  document.querySelectorAll(".tab-section").forEach((sec) => sec.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));

  const sectionToShow = tabName === "tow" ? "catalog" : tabName;
  const targetSection = document.getElementById(`tab-${sectionToShow}`);
  if (targetSection) targetSection.classList.add("active");

  const targetBtn = document.querySelector(`.nav-btn[data-tab="${tabName}"]`);
  if (targetBtn) targetBtn.classList.add("active");

  if (tabName === "map") {
    initLeafletMap();
    setTimeout(() => {
      if (leafletMap) leafletMap.invalidateSize();
    }, 150);
  }
}

function openAllCatalog() {
  switchTab("catalog");
  document.getElementById("categorySelect").value = "all";
  document.getElementById("catalogMainTitle").textContent = "Каталог спецтехники и эвакуаторов по сёлам";
  document.getElementById("resetTowBtn").style.display = "none";

  document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
  const allBtn = document.querySelector(`.season-btn[data-season="all"]`);
  if (allBtn) allBtn.classList.add("active");
  currentSeason = "all";

  applyFilters();
}

function openTowSection() {
  switchTab("tow");
  document.getElementById("categorySelect").value = "tow";
  document.getElementById("catalogMainTitle").textContent = "Служба эвакуаторов Иссык-Куля (SOS 24/7)";
  document.getElementById("resetTowBtn").style.display = "inline-flex";

  document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
  const towSeasonBtn = document.querySelector(`.season-btn[data-season="tow"]`);
  if (towSeasonBtn) towSeasonBtn.classList.add("active");
  currentSeason = "all";

  applyFilters();
  document.getElementById("towBannerCard").scrollIntoView({ behavior: "smooth" });
}

function quickFilterTow(btnEl) {
  switchTab("tow");
  document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  document.getElementById("categorySelect").value = "tow";
  document.getElementById("catalogMainTitle").textContent = "Служба эвакуаторов Иссык-Куля (SOS 24/7)";
  document.getElementById("resetTowBtn").style.display = "inline-flex";
  currentSeason = "all";
  applyFilters();
}

function scrollToCatalog(season) {
  openAllCatalog();
  if (season) {
    const btn = document.querySelector(`.season-btn[data-season="${season}"]`);
    filterBySeason(season, btn);
  }
  document.querySelector(".filter-card").scrollIntoView({ behavior: "smooth" });
}

function initLeafletMap() {
  if (leafletMap) {
    refreshLeafletMarkers();
    return;
  }

  leafletMap = L.map("leafletMap").setView([42.63, 77.75], 9);

  const osmLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: "&copy; OpenStreetMap | Айыл-Тех GPS"
  });

  const satelliteLayer = L.tileLayer(
    "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    {
      maxZoom: 18,
      attribution: "&copy; Esri Satellite | Айыл-Тех GPS"
    }
  );

  osmLayer.addTo(leafletMap);

  L.control
    .layers(
      {
        "Дорожная карта (Схема)": osmLayer,
        "Спутник (Поля и дороги)": satelliteLayer
      },
      null,
      { position: "topright" }
    )
    .addTo(leafletMap);

  markersLayerGroup = L.layerGroup().addTo(leafletMap);

  const userIcon = L.divIcon({
    className: "",
    html: `<div class="custom-user-marker"><i class="fa-solid fa-location-crosshairs"></i> Вы здесь</div>`,
    iconSize: [90, 28],
    iconAnchor: [45, 14]
  });
  userMarker = L.marker([42.726, 78.361], { icon: userIcon }).addTo(leafletMap);

  refreshLeafletMarkers();
}

function refreshLeafletMarkers() {
  if (!markersLayerGroup) return;
  markersLayerGroup.clearLayers();

  machineryData.forEach((item) => {
    const isTow = item.category === "tow";
    const markerClass = item.status === "busy" ? "busy" : isTow ? "tow" : "free";
    const iconClass = isTow ? "fa-truck-pickup" : "fa-tractor";

    const iconHtml = `
      <div class="custom-tech-marker ${markerClass}">
        <i class="fa-solid ${iconClass}"></i> ${isTow ? "Эвакуатор" : item.name.split(" ")[0]} • ${item.price} с.
      </div>
    `;

    const customIcon = L.divIcon({
      className: "",
      html: iconHtml,
      iconSize: [148, 30],
      iconAnchor: [74, 15]
    });

    const marker = L.marker(item.coords, { icon: customIcon });
    marker.on("click", () => {
      selectMapTech(item.id);
      leafletMap.flyTo(item.coords, 12, { duration: 0.7 });
    });

    marker.bindTooltip(`<strong>${item.name}</strong><br>с. ${item.village} • ${item.driver}`, {
      direction: "top"
    });

    markersLayerGroup.addLayer(marker);
  });
}

function fitAllMarkers() {
  if (!leafletMap || machineryData.length === 0) return;
  const bounds = L.latLngBounds(machineryData.map((t) => t.coords));
  leafletMap.fitBounds(bounds, { padding: [45, 45] });
}

function locateUserOnMap() {
  if (!navigator.geolocation) {
    showToast("Геолокация не поддерживается браузером");
    return;
  }
  showToast("Определяем ваши GPS-координаты...");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      if (leafletMap && userMarker) {
        userMarker.setLatLng([latitude, longitude]);
        leafletMap.flyTo([latitude, longitude], 12);
        showToast("Ваше местоположение обновлено на карте!");
      }
    },
    () => {
      if (leafletMap) leafletMap.flyTo([42.726, 78.361], 11);
      showToast("Показан центр Тюпского района (с. Тюп)");
    }
  );
}

function selectMapTech(id) {
  const item = machineryData.find((t) => t.id === id);
  if (!item) return;

  const sidebar = document.getElementById("mapSidebarCard");
  sidebar.innerHTML = `
    <div style="border-radius:12px; overflow:hidden; margin-bottom:12px; height:165px;">
      ${renderTechArtwork(item)}
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center;">
      <span class="tech-plate">${item.plate}</span>
      <span style="font-size:0.78rem; font-weight:800; color:${item.status === "free" ? "#16a34a" : "#d97706"};">
        ${item.status === "free" ? "● СВОБОДЕН" : "● НА ЗАКАЗЕ"}
      </span>
    </div>
    <h3 style="margin:6px 0;">${item.name}</h3>
    <p style="font-size:1.15rem; font-weight:800; color:${item.category === "tow" ? "#ea580c" : "#16a34a"}; margin-bottom:8px;">${item.price} ${item.unit}</p>
    <p class="muted-text" style="margin-bottom:8px;"><i class="fa-solid fa-location-dot"></i> с. ${item.village} (${item.distanceKm} км от вас)</p>
    <p style="font-size:0.88rem; margin-bottom:12px;">Водитель: <strong>${item.driver}</strong> • <span class="star-gold">★ ${item.rating.toFixed(1)}</span></p>
    <p style="font-size:0.84rem; background:#f8fafc; padding:10px; border-radius:8px; margin-bottom:14px;">${item.services}</p>
    <button class="btn ${item.category === "tow" ? "btn-tow" : "btn-primary"} w-100" onclick="openOrderModal(${item.id})">
      <i class="fa-brands fa-whatsapp"></i> Заказать / Написать в WhatsApp
    </button>
  `;
}

function filterBySeason(season, btnEl) {
  currentSeason = season;
  document.querySelectorAll(".season-btn").forEach((b) => b.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");

  if (document.getElementById("categorySelect").value === "tow" && season !== "all") {
    document.getElementById("categorySelect").value = "all";
    document.getElementById("catalogMainTitle").textContent = "Каталог спецтехники и эвакуаторов по сёлам";
    document.getElementById("resetTowBtn").style.display = "none";
  }

  applyFilters();
}

function toggleFavoritesOnly() {
  showFavoritesOnly = !showFavoritesOnly;
  document.getElementById("favFilterBtn").classList.toggle("active", showFavoritesOnly);
  applyFilters();
}

function toggleFavorite(id) {
  if (favorites.includes(id)) {
    favorites = favorites.filter((item) => item !== id);
    showToast("Удалено из избранного");
  } else {
    favorites.push(id);
    showToast("Добавлено в избранное ❤️");
  }
  document.getElementById("favCount").textContent = favorites.length;
  applyFilters();
}

function applyFilters() {
  const district = document.getElementById("districtSelect").value;
  const village = document.getElementById("villageSelect").value;
  const category = document.getElementById("categorySelect").value;
  const search = document.getElementById("searchInput").value.toLowerCase().trim();
  const sortBy = document.getElementById("sortSelect").value;

  document.getElementById("resetTowBtn").style.display = category === "tow" ? "inline-flex" : "none";

  let filtered = machineryData.filter((item) => {
    if (showFavoritesOnly && !favorites.includes(item.id)) return false;
    if (district !== "all" && item.district !== district) return false;
    if (village !== "all" && item.village !== village) return false;
    if (category !== "all" && item.category !== category) return false;

    if (currentSeason === "summer" && item.season === "winter") return false;
    if (currentSeason === "winter" && item.season === "summer") return false;

    if (search) {
      const hay = `${item.name} ${item.services} ${item.driver} ${item.village}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });

  if (sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "distance") {
    filtered.sort((a, b) => a.distanceKm - b.distanceKm);
  } else if (sortBy === "priceAsc") {
    filtered.sort((a, b) => a.price - b.price);
  }

  renderMachineryGrid(filtered);
}

function renderMachineryGrid(list) {
  const grid = document.getElementById("machineryGrid");
  const subtitle = document.getElementById("catalogSubtitle");
  subtitle.textContent = `Показано единиц техники: ${list.length} из ${machineryData.length}`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="panel-box" style="grid-column: 1/-1; text-align:center; padding:40px;">
        <h3>По выбранным фильтрам техника не найдена</h3>
        <p class="muted-text">Выберите «Все районы области» или «Все сёла и города».</p>
      </div>`;
    return;
  }

  grid.innerHTML = list
    .map((item) => {
      const isFav = favorites.includes(item.id);
      const isTow = item.category === "tow";
      const displayPrice =
        currentSeason === "winter" && !isTow ? `${item.winterPrice} сом/час` : `${item.price} ${item.unit}`;
      const statusLabel = item.status === "free" ? "СВОБОДЕН" : "НА ЗАКАЗЕ";
      const seasonText = isTow
        ? "🚨 Эвакуатор SOS 24/7"
        : item.season === "all"
        ? "Круглый год (Лето / Зима SOS)"
        : item.season === "summer"
        ? "Лето: Полевые работы"
        : "Зима / SOS: Снег и буксировка";

      return `
        <article class="tech-card ${isTow ? "tow-card-highlight" : ""}">
          <div class="tech-img-wrap">
            ${renderTechArtwork(item)}
            <span class="status-pill ${item.status}">${statusLabel}</span>
            <span class="season-pill ${isTow ? "tow-badge-pill" : ""}">${seasonText}</span>
            <button class="fav-heart-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${item.id})" title="В избранное">
              <i class="fa-solid fa-heart"></i>
            </button>
          </div>

          <div class="tech-body">
            <div class="tech-title-row">
              <h3>${item.name}</h3>
              <span class="tech-price ${isTow ? "price-tow" : ""}">${displayPrice}</span>
            </div>
            <div><span class="tech-plate">${item.plate}</span></div>

            <div class="tech-location">
              <i class="fa-solid fa-location-dot"></i> с. ${item.village} • <strong>${item.distanceKm} км от вас</strong>
            </div>

            <div class="tech-services">${item.services}</div>

            <div class="driver-row">
              <span><i class="fa-solid fa-user-check"></i> ${item.driver}</span>
              <span class="star-gold">★ ${item.rating.toFixed(1)} <small style="color:#64748b">(${item.reviewsCount})</small></span>
            </div>

            <div class="card-actions">
              <button class="btn ${isTow ? "btn-tow" : "btn-primary"}" onclick="openOrderModal(${item.id})">
                <i class="fa-solid fa-phone-volume"></i> ${isTow ? "Вызвать эвакуатор" : "Связаться / Заказ"}
              </button>
              <button class="btn btn-secondary" onclick="openReviewsModal(${item.id})">
                <i class="fa-regular fa-comment-dots"></i> Отзывы (${item.reviewsCount})
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function openOrderModal(id) {
  selectedOrderTech = machineryData.find((t) => t.id === id);
  if (!selectedOrderTech) return;

  const isTow = selectedOrderTech.category === "tow";
  const header = document.getElementById("orderModalHeader");
  header.innerHTML = `
    <div style="display:flex; gap:14px; align-items:center; margin-bottom:16px;">
      <div style="width:116px; height:76px; border-radius:12px; overflow:hidden; flex-shrink:0;">
        ${renderTechArtwork(selectedOrderTech)}
      </div>
      <div>
        <h3 style="margin-bottom:2px;">${selectedOrderTech.name}</h3>
        <div class="muted-text">${selectedOrderTech.driver} • <span class="star-gold">★ ${selectedOrderTech.rating.toFixed(1)}</span> (${selectedOrderTech.reviewsCount} отзывов)</div>
        <div style="font-weight:800; color:${isTow ? "#ea580c" : "#16a34a"};">Базовый тариф: ${selectedOrderTech.price} ${selectedOrderTech.unit}</div>
      </div>
    </div>
  `;

  if (isTow) {
    document.getElementById("orderWorkType").value = "tow";
    document.getElementById("orderVolume").value = 1;
  } else {
    document.getElementById("orderWorkType").value = currentSeason === "winter" ? "sos" : "field";
    document.getElementById("orderVolume").value = 3;
  }

  recalcOrderTotal();
  document.getElementById("orderModal").classList.add("open");
}

function recalcOrderTotal() {
  if (!selectedOrderTech) return;
  const workType = document.getElementById("orderWorkType").value;
  const vol = Math.max(1, Number(document.getElementById("orderVolume").value) || 1);

  const label = document.getElementById("orderVolumeLabel");
  let unitPrice = selectedOrderTech.price;

  if (workType === "tow" || selectedOrderTech.category === "tow") {
    label.textContent = selectedOrderTech.unit === "сом/час" ? "Время работы эвакуатора (часов)" : "Количество вызовов / рейсов";
    unitPrice = selectedOrderTech.price;
  } else if (workType === "field") {
    label.textContent = "Площадь участка (гектаров)";
    unitPrice = selectedOrderTech.price;
  } else {
    label.textContent = "Время работы (часов)";
    unitPrice = selectedOrderTech.winterPrice;
  }

  const total = unitPrice * vol;
  document.getElementById("orderTotalPrice").textContent = `${total.toLocaleString("ru-RU")} сом`;

  const msg = encodeURIComponent(
    `Здравствуйте, ${selectedOrderTech.driver}! Пишу из приложения «Айыл-Тех». Хочу заказать ${selectedOrderTech.name} (${selectedOrderTech.plate}). Объём: ${vol}, расчёт: ${total} сом.`
  );
  document.getElementById("whatsappDirectLink").href = `https://wa.me/${selectedOrderTech.phone}?text=${msg}`;
}

function submitOrder() {
  if (!selectedOrderTech) return;
  const clientName = document.getElementById("orderClientName").value.trim() || "Клиент";
  const loc = document.getElementById("orderLocation").value.trim() || `с. ${selectedOrderTech.village}`;
  const totalText = document.getElementById("orderTotalPrice").textContent;
  const vol = document.getElementById("orderVolume").value;

  driverIncomingOrders.unshift({
    id: selectedOrderTech.category === "tow" ? `EVK-${Math.floor(202 + Math.random() * 90)}` : `ORD-${Math.floor(107 + Math.random() * 90)}`,
    service: `${selectedOrderTech.category === "tow" ? "🚨 Эвакуатор" : "Заказ"} от ${clientName} (${vol} ед.)`,
    location: loc,
    price: totalText,
    status: "pending"
  });

  adminOrdersLog.unshift({
    id: `#${Math.floor(1046 + Math.random() * 50)}`,
    date: "17.12.2026",
    village: loc,
    tech: `${selectedOrderTech.name.split(" ")[0]} (${selectedOrderTech.driver})`,
    work: selectedOrderTech.category === "tow" ? "Вызов эвакуатора" : "Заявка через Айыл-Тех",
    volume: `${vol} ед.`,
    sum: parseInt(totalText.replace(/\s/g, ""), 10) || selectedOrderTech.price,
    fuel: 15,
    status: selectedOrderTech.category === "tow" ? "Эвакуация 24/7" : "Новая заявка"
  });

  renderDriverOrders();
  renderAdminTable();
  closeModal("orderModal");
  showToast(`Заявка отправлена водителю ${selectedOrderTech.driver}!`);
}

function openReviewsModal(id) {
  selectedReviewTechId = id;
  const tech = machineryData.find((t) => t.id === id);
  if (!tech) return;

  document.getElementById("reviewsModalTitle").textContent = `Отзывы: ${tech.driver} (${tech.name})`;
  renderReviewsList(tech);
  document.getElementById("reviewsModal").classList.add("open");
}

function renderReviewsList(tech) {
  const listEl = document.getElementById("reviewsList");
  listEl.innerHTML = tech.reviews
    .map(
      (r) => `
      <div class="review-card">
        <div style="display:flex; justify-content:space-between; margin-bottom:4px;">
          <strong>${r.author}</strong>
          <span class="star-gold">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span>
        </div>
        <p>${r.text}</p>
      </div>
    `
    )
    .join("");
}

function submitReview(e) {
  e.preventDefault();
  const tech = machineryData.find((t) => t.id === selectedReviewTechId);
  if (!tech) return;

  const author = document.getElementById("revAuthor").value.trim();
  const stars = Number(document.getElementById("revStars").value);
  const text = document.getElementById("revText").value.trim();

  tech.reviews.unshift({ author, stars, text });
  tech.rating = (tech.rating * tech.reviewsCount + stars) / (tech.reviewsCount + 1);
  tech.reviewsCount += 1;

  document.getElementById("revAuthor").value = "";
  document.getElementById("revText").value = "";

  renderReviewsList(tech);
  applyFilters();
  showToast("Спасибо! Ваш отзыв опубликован, рейтинг водителя обновлён.");
}

function openSosModal() {
  const nearestTow = machineryData.find((t) => t.category === "tow" && t.status === "free") || machineryData[0];
  document.getElementById("sosNearestDriver").innerHTML = `
    <strong>Ближайший свободный эвакуатор:</strong> ${nearestTow.name} (${nearestTow.driver}) •
    <span style="color:#ea580c; font-weight:700;">${nearestTow.distanceKm} км от вас</span> • Тариф: ${nearestTow.price} ${nearestTow.unit}
  `;
  document.getElementById("sosModal").classList.add("open");
}

function dispatchSosAlert() {
  const reason = document.getElementById("sosReason").value;
  const place = document.getElementById("sosPlace").value.trim() || "Трасса Иссык-Куль";

  driverIncomingOrders.unshift({
    id: `SOS-${Math.floor(10 + Math.random() * 89)}`,
    service: `🚨 SOS: ${reason}`,
    location: place,
    price: "1 800 сом/вызов",
    status: "pending"
  });

  renderDriverOrders();
  closeModal("sosModal");
  showToast("🚨 SOS-сигнал отправлен ближайшим эвакуаторам и тракторам! Ожидайте звонка.");
}

function toggleDriverStatus() {
  const isFree = document.getElementById("driverStatusSwitch").checked;
  const badge = document.getElementById("driverStatusText");
  badge.textContent = isFree ? "СВОБОДЕН К ЗАКАЗАМ" : "ЗАНЯТ (НА ОБЪЕКТЕ)";
  badge.className = `status-badge ${isFree ? "free" : "busy"}`;
  showToast(isFree ? "Статус изменён: Вы видны на карте как СВОБОДЕН" : "Статус изменён: ЗАНЯТ");
}

function renderDriverOrders() {
  const container = document.getElementById("incomingOrdersList");
  container.innerHTML = driverIncomingOrders
    .map(
      (ord, idx) => `
      <div class="order-item-card">
        <div class="order-item-top">
          <span>${ord.id} • ${ord.service}</span>
          <span style="color:#16a34a;">${ord.price}</span>
        </div>
        <div class="muted-text"><i class="fa-solid fa-location-dot"></i> ${ord.location}</div>
        <div class="order-item-actions">
          ${
            ord.status === "pending"
              ? `<button class="btn btn-primary" onclick="handleDriverOrder(${idx}, 'accepted')">Принять заказ</button>
                 <button class="btn btn-secondary" onclick="handleDriverOrder(${idx}, 'declined')">Отклонить</button>`
              : `<span style="font-weight:700; color:${ord.status === "accepted" ? "#16a34a" : "#dc2626"};">
                  ${ord.status === "accepted" ? "✓ Заказ принят в работу" : "✕ Отклонён"}
                 </span>`
          }
        </div>
      </div>
    `
    )
    .join("");
}

function handleDriverOrder(index, newStatus) {
  driverIncomingOrders[index].status = newStatus;
  renderDriverOrders();
  showToast(newStatus === "accepted" ? "Заказ принят! Клиент получил уведомление." : "Заказ отклонён.");
}

function calcGsmProfit() {
  const rev = Number(document.getElementById("gsmRevenueInput").value) || 0;
  const liters = Number(document.getElementById("gsmLitersInput").value) || 0;
  const price = Number(document.getElementById("gsmPriceInput").value) || 0;

  const cost = liters * price;
  const net = rev - cost;

  document.getElementById("gsmCostDisplay").textContent = `${cost.toLocaleString("ru-RU")} сом`;
  document.getElementById("gsmNetDisplay").textContent = `${net.toLocaleString("ru-RU")} сом`;
}

function saveGsmLog() {
  const rev = Number(document.getElementById("gsmRevenueInput").value) || 0;
  const liters = Number(document.getElementById("gsmLitersInput").value) || 0;

  adminOrdersLog.unshift({
    id: `#${Math.floor(1050 + Math.random() * 40)}`,
    date: "17.12.2026",
    village: "с. Бостери",
    tech: "МТЗ-82 (Сартбаев Ж.)",
    work: "Закрытие смены + учёт ГСМ",
    volume: "1 смена",
    sum: rev,
    fuel: liters,
    status: "Завершён"
  });

  renderAdminTable();
  showToast("Смена и расход ГСМ сохранены в БД PostgreSQL!");
}

function renderAdminTable() {
  const tbody = document.getElementById("adminTableBody");
  tbody.innerHTML = adminOrdersLog
    .map(
      (row) => `
      <tr>
        <td><strong>${row.id}</strong></td>
        <td>${row.date}</td>
        <td>${row.village}</td>
        <td>${row.tech}</td>
        <td>${row.work}</td>
        <td>${row.volume}</td>
        <td><strong>${row.sum.toLocaleString("ru-RU")} сом</strong></td>
        <td>${row.fuel} л</td>
        <td><span style="background:#dcfce7; color:#15803d; padding:3px 8px; border-radius:6px; font-weight:700;">${row.status}</span></td>
      </tr>
    `
    )
    .join("");
}

function exportReportCSV() {
  const headers = ["ID Заказа", "Дата", "Локация", "Техника и водитель", "Вид работ", "Объём", "Сумма (сом)", "Расход ГСМ (л)", "Статус"];
  const rows = adminOrdersLog.map((r) => [r.id, r.date, r.village, r.tech, r.work, r.volume, r.sum, r.fuel, r.status]);

  const csvContent = "\uFEFF" + [headers, ...rows].map((e) => e.join(";")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "AyilTech_Otchet_GSM_2026.csv";
  link.click();

  showToast("Отчёт успешно выгружен в формате Excel (.CSV)!");
}

function openAuthModal(role = "client") {
  switchAuthRole(role);
  document.getElementById("authModal").classList.add("open");
}

function switchAuthRole(role) {
  currentAuthRole = role;
  document.getElementById("roleClientBtn").classList.toggle("active", role === "client");
  document.getElementById("roleOwnerBtn").classList.toggle("active", role === "owner");
  document.getElementById("ownerExtraFields").style.display = role === "owner" ? "block" : "none";
}

function handleRegistration(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.replace(/\D/g, "");
  const village = document.getElementById("regVillage").value.trim().replace(/^с\.\s*/i, "");

  document.getElementById("currentUserLabel").textContent = name;

  if (currentAuthRole === "owner") {
    const category = document.getElementById("regCategory").value;
    const isTow = category === "tow";
    const model = document.getElementById("regModel").value.trim() || (isTow ? "ГАЗель Next Эвакуатор" : "МТЗ-82 Беларус");
    const plate = document.getElementById("regPlate").value.trim() || "09 KG 555 NEW";
    const price = Number(document.getElementById("regPrice").value) || (isTow ? 2000 : 2500);
    const unit = document.getElementById("regUnit").value;

    machineryData.unshift({
      photo: category === "excavator"
        ? "images/jcb.jpg"
        : isTow
        ? "images/tow-gazel.jpg"
        : category === "truck"
        ? "images/kamaz.jpg"
        : category === "loader"
        ? "images/mtz-kun.jpg"
        : category === "harvester"
        ? "images/claas.jpg"
        : "images/mtz82.jpg",
      id: Date.now(),
      name: model,
      category,
      typeLabel: isTow ? "ЭВАКУАТОР" : "СПЕЦТЕХНИКА",
      plate,
      district: "tup",
      village: village || "Тюп",
      coords: [42.725 + (Math.random() - 0.5) * 0.04, 78.36 + (Math.random() - 0.5) * 0.04],
      distanceKm: 1.0,
      season: "all",
      price,
      unit,
      winterPrice: 1500,
      driver: name,
      phone: phone || "996555000000",
      rating: 5.0,
      reviewsCount: 1,
      status: "free",
      services: isTow
        ? "Круглосуточная эвакуация автомобилей на платформе, помощь на трассе 24/7"
        : "Полевые работы, расчистка снега и выезд на SOS",
      reviews: [{ author: "Система Айыл-Тех", stars: 5, text: "Новый проверенный владелец техники." }]
    });

    document.getElementById("heroTechCount").textContent = `${machineryData.length} ед.`;
    applyFilters();
    refreshLeafletMarkers();
    showToast(`Техника «${model}» добавлена в каталог и на карту GPS!`);
  } else {
    showToast(`Добро пожаловать, ${name}! Вы вошли как клиент.`);
  }

  closeModal("authModal");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3400);
}
// ==========================================
// ПАТЧ ФОТО ЭВАКУАТОРОВ (ВСТАВИТЬ В КОНЕЦ script.js)
// Положи в папку images/ файлы:
//   images/tow-gazel.jpg
//   images/tow-isuzu.jpg
//   images/tow-man.jpg
// ==========================================
(function applyTowPhotosPatch() {
  const towPhotosById = {
    15: "images/tow-gazel.jpg",
    16: "images/tow-isuzu.jpg",
    17: "images/tow-man.jpg"
  };

  if (Array.isArray(window.machineryData)) {
    window.machineryData.forEach((item) => {
      if (towPhotosById[item.id]) {
        item.photo = towPhotosById[item.id];
      } else if (item.category === "tow" && !item.photo) {
        item.photo = "images/tow-gazel.jpg";
      }
    });
  }

  window.renderTechArtwork = function (item) {
    const label = item.typeLabel || "СПЕЦТЕХНИКА";
    const imgUrl = item.photo || "images/mtz82.jpg";
    return `
      <div class="tech-photo-frame">
        <img src="${imgUrl}" alt="${item.name}" loading="lazy" />
        <span class="tech-photo-tag">${label}</span>
      </div>
    `;
  };

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof applyFilters === "function") applyFilters();
    if (typeof refreshLeafletMarkers === "function") refreshLeafletMarkers();
  });
})();
