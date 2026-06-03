const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const filterButtons = document.querySelectorAll("[data-filter]");
const productCards = document.querySelectorAll(".product-card");
const telegramLinks = document.querySelectorAll("[data-product]");
const languageToggle = document.querySelector(".language-toggle");
const telegramOrderUrl = "https://t.me/+O9yUyuvTMjMxYTI8";
let currentLanguage = "uk";

const translations = {
  "Петропавлівка": "Petropavlivka",
  "Каталог": "Catalog",
  "Популярне": "Popular",
  "Підбір": "Gear guide",
  "Адреси": "Locations",
  "Контакти": "Contacts",
  "Подзвонити": "Call",
  "Тактичне спорядження / самовивіз": "Tactical gear / pickup",
  "Одяг, рюкзаки, взуття, підсумки, ліхтарі та аксесуари в Петропавлівці. Наявність і розміри уточнюйте напряму в Telegram.": "Clothing, backpacks, boots, pouches, flashlights, and accessories in Petropavlivka. Ask about availability and sizes directly in Telegram.",
  "Замовити в Telegram": "Order in Telegram",
  "Прокласти маршрут": "Get directions",
  "Сьогодні": "Today",
  "Формат": "Format",
  "Самовивіз": "Pickup",
  "Зв'язок": "Contact",
  "Telegram / телефон": "Telegram / phone",
  "Дивитися товари": "View products",
  "Маршрут Google Maps": "Google Maps route",
  "Категорії спорядження": "Gear categories",
  "Клік по категорії фільтрує товари нижче. Для точної ціни, кольору та наявності краще одразу написати в Telegram.": "Click a category to filter the products below. For exact price, color, and availability, message us in Telegram.",
  "Все": "All",
  "Рюкзаки": "Backpacks",
  "Одяг": "Clothing",
  "Взуття": "Boots",
  "Ліхтарі": "Lights",
  "Підсумки": "Pouches",
  "Патчі": "Patches",
  "Вітрина": "Storefront",
  "Популярне зараз": "Popular now",
  "Це демонстраційна вітрина для реального магазину. Ціни можна замінити на актуальні або залишити формат “уточнити”.": "This is a storefront for a real local shop. Prices can be updated later or kept as request-only.",
  "Рюкзак тактичний 35L": "Tactical backpack 35L",
  "Для щоденного носіння, польових задач і спорядження.": "For everyday carry, field tasks, and gear organization.",
  "Уточнити ціну": "Ask for price",
  "Запитати": "Ask",
  "Тактичні черевики": "Tactical boots",
  "Міцна підошва, щоденне використання, різні розміри.": "Durable sole, daily use, multiple sizes.",
  "В наявності": "Available",
  "Тактичний одяг": "Tactical clothing",
  "Куртки, штани, футболки та базові комплекти під сезон.": "Jackets, pants, shirts, and seasonal base layers.",
  "Розміри уточнити": "Ask for sizes",
  "Ліхтар тактичний": "Tactical flashlight",
  "Для авто, дому, роботи, польових умов і аварійного набору.": "For car, home, work, field use, and emergency kits.",
  "Хіт запитів": "Frequently requested",
  "Ремені та підсумки": "Belts and pouches",
  "Модульне розміщення спорядження, зручний доступ до речей.": "Modular gear setup with quick access to essentials.",
  "Комплектація різна": "Options vary",
  "Патчі та шеврони": "Patches and chevrons",
  "Велкро-патчі, символіка, подарункові варіанти.": "Velcro patches, symbols, and gift options.",
  "Нові надходження": "New arrivals",
  "Не знаєте, що вибрати?": "Not sure what to choose?",
  "Опишіть задачу: для роботи, дороги, подарунка, щоденного носіння або польових умов. Ми підкажемо, що є в наявності й що краще підійде.": "Tell us what you need it for: work, travel, a gift, everyday carry, or field use. We will suggest what is available and what fits best.",
  "Отримати консультацію": "Get advice",
  "Рюкзак + організація речей": "Backpack + gear organization",
  "Взуття для щоденного носіння": "Boots for daily wear",
  "Ліхтар, батареї, дрібні аксесуари": "Flashlight, batteries, small accessories",
  "Подарунок: патчі, ремені, аксесуари": "Gift: patches, belts, accessories",
  "Знайдіть магазин на карті": "Find the shop on the map",
  "Виберіть адресу і відкрийте маршрут у Google Maps. Це головна дія для клієнтів, які хочуть приїхати й забрати товар.": "Choose an address and open the route in Google Maps. This is the fastest way for customers to visit and pick up an item.",
  "Напишіть або приїжджайте": "Message us or visit",
  "Пн-Нд / 8:00-18:00": "Mon-Sun / 8:00-18:00",
  "© 2026 Military Gear Store. Тактичне спорядження в Петропавлівці.": "© 2026 Military Gear Store. Tactical gear in Petropavlivka.",
  "Вгору": "Back to top"
};

const translatableElements = [...document.querySelectorAll("body *")].filter((element) => {
  const text = element.textContent.trim();
  const hasOnlyText = element.childNodes.length === 1 && element.childNodes[0].nodeType === Node.TEXT_NODE;
  return hasOnlyText && translations[text];
});

translatableElements.forEach((element) => {
  element.dataset.uk = element.textContent.trim();
});

const setLanguage = (language) => {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title = language === "en"
    ? "Military Gear Store | Tactical gear in Petropavlivka"
    : "Military Gear Store | Тактичне спорядження в Петропавлівці";

  const description = document.querySelector("meta[name='description']");
  if (description) {
    description.content = language === "en"
      ? "Military Gear Store in Petropavlivka: tactical clothing, backpacks, boots, flashlights, accessories, and local pickup."
      : "Military Gear Store у Петропавлівці: тактичний одяг, рюкзаки, взуття, ліхтарі, аксесуари та самовивіз з магазину.";
  }

  translatableElements.forEach((element) => {
    const ukrainianText = element.dataset.uk;
    element.textContent = language === "en" ? translations[ukrainianText] : ukrainianText;
  });

  if (languageToggle) {
    languageToggle.textContent = language === "en" ? "UA" : "EN";
    languageToggle.setAttribute("aria-pressed", String(language === "en"));
  }

  telegramLinks.forEach((link) => {
    const product = link.dataset.product;
    const label = language === "en"
      ? `Ask in Telegram about: ${translations[product] || product}`
      : `Запитати в Telegram про товар: ${product}`;
    link.setAttribute("aria-label", label);
  });
};

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("open");
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("open");
    document.body.classList.remove("menu-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    productCards.forEach((card) => {
      const shouldShow = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !shouldShow);
    });

    document.querySelector("#popular")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

telegramLinks.forEach((link) => {
  const product = link.dataset.product;
  link.href = telegramOrderUrl;
  link.setAttribute("aria-label", `Запитати в Telegram про товар: ${product}`);
});

languageToggle?.addEventListener("click", () => {
  setLanguage(currentLanguage === "uk" ? "en" : "uk");
});
