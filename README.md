# Зеретай-1 — лендинг детского ясли-сада

Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion. Полностью статический сайт, без backend.

## Команды

```bash
npm install      # установка зависимостей
npm run dev      # разработка: http://localhost:3000
npm run build    # сборка → папка out/ (готовый статический сайт)
npm start        # локальный просмотр папки out/
```

## Публикация

Загрузите **содержимое папки `out/`** в корень сайта на любом статическом хостинге
(ps.kz, hoster.kz, Cloudflare Pages, Netlify и т. п.). Сервер Node.js не нужен.

Перед сборкой для своего домена укажите его адрес (нужно для Open Graph, sitemap и robots):

```bash
NEXT_PUBLIC_SITE_URL=https://ваш-домен.kz npm run build
```

или пропишите его в `src/config/site.ts` → `url`.

## Где что менять

| Что | Где |
| --- | --- |
| Контакты, телефон, WhatsApp, Instagram, БИН, адрес, 2ГИС | `src/config/site.ts` |
| Фото для главного экрана | файл в `public/images/hero/` + `heroPhoto` в `src/config/site.ts` |
| Ссылка на документы (Google Drive, Облако Mail.ru…) | `documentsUrl` в `src/config/site.ts` |
| Фотографии галереи | файлы в `public/images/gallery/` + список в `src/config/gallery.ts` |
| Все тексты (KZ / RU) | `src/i18n/dictionaries.ts` |
| Цвета, шрифты, анимации | `src/app/globals.css` (`@theme`) |
| Картинка для соцсетей | `public/og.png` (1200×630) |

Пока `heroPhoto`, `documentsUrl` и список галереи пустые, сайт показывает аккуратные
заглушки («фото скоро появится», «документы будут добавлены позже»).

## Язык

По умолчанию — казахский. Язык браузера не учитывается; после ручного переключения
выбор сохраняется в `localStorage` (`zeretai1-lang`). Обучение в саду — на русском языке.
