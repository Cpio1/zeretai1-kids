/**
 * Основная конфигурация сайта «Зеретай-1».
 * Все контактные данные и внешние ссылки меняются только здесь.
 */

const address = {
  ru: "Алматинская область, Енбекшиказахский район, Саймасайский сельский округ, село Саймасай, улица Амангельды, 79",
  kz: "Алматы облысы, Еңбекшіқазақ ауданы, Саймасай ауылдық округі, Саймасай ауылы, Амангелді көшесі, 79",
};

/** Поисковый запрос для 2ГИС — точный адрес, без координат. */
const twoGisQuery =
  "Алматинская область, Енбекшиказахский район, село Саймасай, улица Амангельды, 79";

export const site = {
  /**
   * Адрес сайта после подключения домена (например, "https://zeretai1.kz").
   * Используется для Open Graph и canonical. Можно задать через
   * переменную окружения NEXT_PUBLIC_SITE_URL при сборке.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  shortName: "Зеретай-1",
  legalName: "ТОО «Детский ясли-сад „Зеретай-1“»",
  bin: "190340029114",

  address,

  phone: {
    display: "+7 705 700 34 45",
    href: "tel:+77057003445",
  },

  whatsapp: "https://wa.me/77057003445",
  instagram: "https://www.instagram.com/reel/DgOs9eSIK73/?fqnt=bTE3NWRhanc3NHFs",
  twoGis: `https://2gis.kz/almaty/search/${encodeURIComponent(twoGisQuery)}`,

  hours: "07:30–18:00",
  groupsCount: 4,
  ages: "2–5",

  /**
   * Фото для главного экрана. Положите файл в public/images/hero/
   * и укажите путь, например "/images/hero/kindergarten.jpg".
   * Пока пусто — показывается аккуратная иллюстрированная заглушка.
   */
  heroPhoto: "" as string,

  /**
   * Ссылка на папку с документами (Google Drive, Облако Mail.ru и т. п.).
   * Пока пусто — в разделе «Документы» показывается сообщение
   * о том, что документы будут добавлены позже.
   */
  documentsUrl: "" as string,
} as const;

export type Site = typeof site;
