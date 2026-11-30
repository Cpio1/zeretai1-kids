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

/** Подпапка сайта (например, "/zeretai1-kids" на GitHub Pages). Пусто — сайт в корне домена. */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

/**
 * Добавляет basePath к пути файла из public/ ("/images/..." → "/zeretai1-kids/images/...").
 * Нужно для next/image с unoptimized и для обычных ссылок на файлы: сам Next.js
 * добавляет basePath только к своим скриптам, стилям, шрифтам и иконкам.
 */
export function withBasePath(path: string): string {
  if (!path || /^(https?:)?\/\//.test(path) || path.startsWith("data:")) return path;
  if (basePath && (path === basePath || path.startsWith(basePath + "/"))) return path;
  return `${basePath}${path.startsWith("/") ? "" : "/"}${path}`;
}

export const site = {
  /**
   * Полный адрес сайта без «/» в конце, включая подпапку, если она есть
   * (например, "https://cpio1.github.io/zeretai1-kids" или "https://zeretai1.kz").
   * Используется для Open Graph, canonical, sitemap и robots. На GitHub Pages
   * задаётся автоматически в .github/workflows/deploy.yml (NEXT_PUBLIC_SITE_URL).
   */
  url: (process.env.NEXT_PUBLIC_SITE_URL || `http://localhost:3000${basePath}`).replace(/\/+$/, ""),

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
