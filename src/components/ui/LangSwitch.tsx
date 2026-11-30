"use client";

import { m } from "framer-motion";
import { useI18n } from "@/i18n/LanguageProvider";
import { LANGS } from "@/i18n/dictionaries";

/** Переключатель KZ / RU — меняет язык без перезагрузки и без сброса прокрутки. */
export function LangSwitch({ id = "hdr", className = "" }: { id?: string; className?: string }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.a11y.language}
      className={`relative flex items-center rounded-full bg-cloud/80 p-0.5 ring-1 ring-sky/40 ${className}`}
    >
      {LANGS.map((l) => {
        const active = l === lang;
        return (
          <button
            key={l}
            type="button"
            lang={l === "kz" ? "kk" : "ru"}
            aria-pressed={active}
            onClick={() => setLang(l)}
            className={`relative z-0 grid h-10 min-w-11 place-items-center rounded-full px-2.5 font-display text-sm font-extrabold transition-colors duration-200 ${
              active ? "text-ink" : "text-ink-soft hover:text-ink"
            }`}
          >
            {active && (
              <m.span
                layoutId={`lang-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-white shadow-[0_3px_10px_-4px_rgb(41_59_96/0.45)]"
                transition={{ type: "spring", stiffness: 500, damping: 34 }}
              />
            )}
            {l.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
