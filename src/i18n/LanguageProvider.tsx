"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  DEFAULT_LANG,
  HTML_LANG,
  LANG_STORAGE_KEY,
  dictionaries,
  type Dict,
  type Lang,
} from "./dictionaries";

type Ctx = { lang: Lang; t: Dict; setLang: (lang: Lang) => void };

const LanguageContext = createContext<Ctx | null>(null);

function readStoredLang(): Lang | null {
  try {
    const v = window.localStorage.getItem(LANG_STORAGE_KEY);
    return v === "kz" || v === "ru" ? v : null;
  } catch {
    return null;
  }
}

/**
 * Язык по умолчанию — казахский. Язык браузера и геолокация НЕ учитываются:
 * меняется только вручную, выбор сохраняется в localStorage.
 * Переключение — без перезагрузки страницы и без сброса прокрутки.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(DEFAULT_LANG);

  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== DEFAULT_LANG) setLangState(stored);
    // Снимаем «ожидание языка», выставленное инлайн-скриптом в <head>
    requestAnimationFrame(() => document.documentElement.classList.remove("lang-pending"));
  }, []);

  useEffect(() => {
    const t = dictionaries[lang];
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.meta.description);
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {
      /* приватный режим — просто не сохраняем */
    }
  }, []);

  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used inside LanguageProvider");
  return ctx;
}

/** Инлайн-скрипт для <head>: прячет страницу на долю секунды, если сохранён RU, чтобы не мигал KZ-текст. */
export const langBootScript = `(function(){try{if(localStorage.getItem('${LANG_STORAGE_KEY}')==='ru'){var d=document.documentElement;d.lang='ru';d.classList.add('lang-pending');setTimeout(function(){d.classList.remove('lang-pending')},1500)}}catch(e){}})();`;
