"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { LogoMark } from "./ui/Logo";
import { InstagramIcon, PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import { Cloud, CloudBank, Comet, Constellation, Deco, Glow, GlowMoon, Nebula, Sparkle, Star, StarField } from "./decor/Decor";

export function Footer() {
  const { t, lang } = useI18n();
  // Год вычисляется в браузере — всегда актуальный, даже без пересборки
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);

  const link =
    "inline-flex min-h-11 items-center gap-2 rounded-full bg-white/12 px-4 font-display font-bold text-white ring-1 ring-white/25 backdrop-blur-sm shadow-[inset_0_1px_0_rgb(255_255_255/0.25)] transition hover:-translate-y-0.5 hover:bg-white/20 hover:shadow-[0_0_20px_-4px_rgb(255_215_106/0.6)] active:scale-95";

  return (
    <footer className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#5A5FC8_0%,#363B9C_35%,#262A72_100%)] pb-[max(1.25rem,var(--safe-bottom))] pt-[clamp(3.75rem,8vw,6rem)] text-white">
      {/* Мягкая волна-переход из светлой секции */}
      {/* Облака «свисают» из секции контактов */}
      <CloudBank front="#CDD3FA" back="rgb(205 211 250 / 0.45)" flip seed={14} />
      <div className="decor-layer">
        <StarField count={70} seed={99} />
        <Nebula className="-right-[10%] top-[20%] h-[80%] w-[40%] opacity-40" />
        <Glow className="left-[10%] bottom-0 size-72" color="rgb(182 166 246 / 0.3)" />
        <Comet className="left-[20%] top-[30%]" delay={-4} />
        <Deco className="left-[6%] top-14 w-20 opacity-80">
          <Constellation />
        </Deco>
        <GlowMoon className="right-5 top-[clamp(3.5rem,7vw,5rem)] w-9 sm:right-[8%] sm:w-11" />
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
            <span className="font-display text-2xl font-black text-glow">Зеретай-1</span>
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
