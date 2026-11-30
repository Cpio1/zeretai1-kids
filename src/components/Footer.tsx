"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { LogoMark } from "./ui/Logo";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import { Cloud, Constellation, Deco, Moon, Sparkle, Star } from "./decor/Decor";

export function Footer() {
  const { t, lang } = useI18n();
  // Год вычисляется в браузере — всегда актуальный, даже без пересборки
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const link =
    "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 font-display font-bold text-white ring-1 ring-white/20 transition hover:bg-white/20 active:scale-95";

  return (
    <footer className="relative isolate overflow-x-clip bg-gradient-to-b from-[#3a4f86] to-night pb-[max(1.25rem,var(--safe-bottom))] pt-[clamp(3rem,6vw,4.5rem)] text-white">
      {/* Мягкая волна-переход из светлой секции */}
      <svg aria-hidden viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute left-0 top-0 h-[clamp(18px,3vw,40px)] w-full">
        <path d="M0 0h1440v14c-120 14-240 22-380 16S800 6 660 10 380 34 220 32 60 18 0 12z" fill="#FFFDF7" />
      </svg>
      <div className="decor-layer">
        <Deco className="left-[6%] top-14 w-20 opacity-80">
          <Constellation />
        </Deco>
        <Deco className="right-4 top-12 w-8 sm:right-[8%]" anim="sway">
          <Moon />
        </Deco>
        <Deco className="bottom-6 right-[-12px] w-24 opacity-20" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="bottom-10 left-[-10px] w-20 opacity-15" anim="drift" delay={-6}>
          <Cloud variant={2} />
        </Deco>
        {[
          "left-[30%] top-10",
          "left-[55%] top-16",
          "right-[22%] top-8",
          "left-[15%] bottom-16",
          "right-[38%] bottom-10",
        ].map((pos, i) => (
          <Deco key={pos} className={`${pos} w-2.5`} anim="twinkle" delay={-i * 0.7}>
            <Sparkle color={i % 2 ? "#FFD76A" : "#fff"} />
          </Deco>
        ))}
      </div>

      <div className="container-x relative z-10 grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-end">
        <div>
          <a href="#top" className="inline-flex min-h-11 items-center gap-2.5 rounded-2xl" aria-label={t.a11y.home}>
            <LogoMark className="size-11" />
            <span className="font-display text-2xl font-black">Зеретай-1</span>
          </a>
          <p className="mt-1 font-display text-[1.02rem] font-bold text-sun">{t.footer.slogan}</p>
          <p className="mt-3 text-[0.92rem] text-white/80">{site.legalName}</p>
          <p className="text-[0.92rem] text-white/80">
            {t.footer.bin}: <span className="tabular-nums">{site.bin}</span>
          </p>
        </div>

        <div className="flex flex-col gap-2.5 md:items-end">
          <a href={site.phone.href} className={link}>
            <PhoneIcon className="size-5" />
            {site.phone.display}
          </a>
          <div className="flex flex-wrap gap-2.5">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
              <WhatsAppIcon className="size-5" />
              WhatsApp
              <span className="sr-only">({t.a11y.newTab})</span>
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={link}>
              <InstagramIcon className="size-5" />
              Instagram
              <span className="sr-only">({t.a11y.newTab})</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container-x relative z-10 mt-7">
        <div className="flex flex-col gap-1 border-t border-white/15 pt-4 text-[0.85rem] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year ?? ""}
            {year ? " " : ""}«{site.shortName}». {t.footer.rights}
          </p>
          <p className="inline-flex items-start gap-1.5 sm:max-w-[55%] sm:text-right">
            <Star className="mt-0.5 size-3.5 shrink-0" />
            {site.address[lang]}
          </p>
        </div>
      </div>
    </footer>
  );
}
