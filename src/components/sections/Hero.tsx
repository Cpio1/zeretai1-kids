"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { useI18n } from "@/i18n/LanguageProvider";
import { site, withBasePath } from "@/config/site";
import { ButtonLink } from "../ui/Button";
import { ChatIcon, UsersIcon } from "../ui/Icons";
import { Cloud, Deco, Moon, Planet, Rainbow, Rocket, Saturn, Sparkle, Star, Wave } from "../decor/Decor";
import { HeroScene } from "../illustrations/Characters";

const ease = [0.22, 1, 0.36, 1] as const;

const factTones = [
  "bg-white/80 ring-sky/50",
  "bg-butter/80 ring-sun/60",
  "bg-[#fff0e6]/90 ring-peach",
  "bg-[#f1ecff]/90 ring-lilac/70",
];

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip bg-[radial-gradient(120%_80%_at_85%_10%,#fff6d6_0%,transparent_45%),linear-gradient(180deg,#cfe7ff_0%,#dceeff_45%,#eef6ff_100%)] pt-[var(--header-total)]"
    >
      {/* Декор: только по краям */}
      <div className="decor-layer">
        <Deco className="left-[-14px] top-[calc(var(--header-total)+18px)] w-20 opacity-90 sm:w-28" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="right-[44%] top-[calc(var(--header-total)+6px)] hidden w-16 opacity-80 lg:block" anim="drift" delay={-5}>
          <Cloud variant={3} />
        </Deco>
        <Deco className="bottom-16 left-[-20px] hidden w-24 opacity-80 lg:block" anim="drift" delay={-8}>
          <Cloud variant={2} />
        </Deco>
        <Deco className="left-[46%] top-[22%] hidden w-3 lg:block" anim="twinkle">
          <Sparkle color="#fff" />
        </Deco>
        <Deco className="left-[6%] top-[46%] w-3 sm:w-4" anim="twinkle" delay={-1.2}>
          <Star />
        </Deco>
        <Deco className="right-3 top-[calc(var(--header-total)+12px)] w-7 sm:right-6 lg:hidden" anim="sway">
          <Moon />
        </Deco>
        <Deco className="bottom-24 left-[38%] hidden w-10 opacity-90 lg:block" anim="float" delay={-2}>
          <Rainbow />
        </Deco>
      </div>

      <div className="container-x relative z-10 grid items-center gap-x-10 gap-y-7 pb-[clamp(2.5rem,5vw,3.5rem)] pt-6 lg:min-h-[var(--screen-h)] lg:grid-cols-[1.08fr_0.92fr] lg:py-[clamp(1.25rem,4vh,3rem)] short:gap-y-4">
        {/* Текст */}
        <div className="max-w-xl">
          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/75 px-3 py-1 text-[0.82rem] font-bold uppercase tracking-wider text-[#245b92] ring-1 ring-sky/50"
          >
            <Star className="size-3.5" />
            {t.hero.eyebrow}
          </m.p>

          <m.h1
            id="hero-title"
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease, delay: 0.05 }}
            className="mt-3 font-display text-[clamp(2.5rem,1.6rem+3.6vw,4rem)] font-black leading-[1.02] tracking-tight text-ink short:text-[clamp(2.4rem,6.4vh,3.4rem)]"
          >
            <span className="relative inline-block">
              {t.hero.title}
              <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-1 left-1 h-2.5 w-[96%]">
                <path d="M2 9c40-6 80-8 120-5s58 3 76-1" stroke="#FFD76A" strokeWidth="6" fill="none" strokeLinecap="round" />
              </svg>
            </span>
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
            className="mt-4 font-display text-[clamp(1.15rem,0.95rem+0.8vw,1.5rem)] font-extrabold leading-snug text-[#3a5a9a] short:mt-3"
          >
            {t.hero.slogan}
          </m.p>

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.22 }}
            className="mt-3 max-w-[34rem] text-[0.98rem] text-ink-soft sm:text-[1.04rem] short:mt-2 short:text-[0.98rem]"
          >
            {t.hero.text}
          </m.p>

          <m.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.3 }}
            className="mt-6 grid gap-3 sm:flex sm:flex-wrap short:mt-5"
          >
            <ButtonLink href="#contacts" icon={<ChatIcon />} size="lg">
              {t.hero.ctaContact}
            </ButtonLink>
            <ButtonLink href="#groups" variant="secondary" icon={<UsersIcon />} size="lg">
              {t.hero.ctaGroups}
            </ButtonLink>
          </m.div>

          {/* Ключевые характеристики */}
          <m.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.4 } } }}
            className="mt-6 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4 short:mt-5"
          >
            {t.hero.facts.map((f, i) => (
              <m.li
                key={i}
                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } }}
                className={`flex min-h-[3.75rem] flex-col justify-center rounded-2xl px-3 py-2 ring-1 backdrop-blur-sm ${factTones[i]}`}
              >
                <span className="font-display text-[1.1rem] font-black leading-tight text-ink">{f.value}</span>
                <span className="text-[0.8rem] font-medium leading-tight text-ink-soft">{f.label}</span>
              </m.li>
            ))}
          </m.ul>
        </div>

        {/* Фото в органической рамке */}
        <m.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="relative mx-auto w-[min(100%,20rem)] sm:w-[min(100%,24rem)] lg:w-[min(100%,calc(var(--screen-h)*0.66),30rem)]"
        >
          <div className="relative aspect-square">
            {/* Мягкий ореол */}
            <div aria-hidden className="absolute -inset-[6%] rounded-[46%_54%_52%_48%/52%_44%_56%_48%] bg-gradient-to-br from-sun/60 via-lilac/50 to-sky/60 blur-[2px]" />
            <div className="absolute inset-0 overflow-hidden rounded-[58%_42%_47%_53%/46%_55%_45%_54%] bg-cloud shadow-[0_30px_60px_-28px_rgb(41_59_96/0.55)] ring-[6px] ring-white">
              {site.heroPhoto ? (
                <Image
                  src={withBasePath(site.heroPhoto)}
                  alt={t.hero.photoAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 480px, 90vw"
                  className="object-cover"
                />
              ) : (
                <>
                  <HeroScene className="size-full" />
                  <p className="absolute inset-x-[16%] bottom-[9%] rounded-full bg-white/85 px-3 py-1.5 text-center text-[0.75rem] font-semibold leading-tight text-ink-soft backdrop-blur-sm sm:text-[0.8rem]">
                    {t.hero.photoSoon}
                  </p>
                </>
              )}
            </div>

            {/* Декор вокруг фото */}
            <Deco className="-right-[4%] -top-[6%] w-[22%]" anim="sway">
              <Saturn />
            </Deco>
            <Deco className="-left-[7%] top-[12%] w-[14%]" anim="float" delay={-1.5}>
              <Planet color="#FFC6D9" />
            </Deco>
            <Deco className="-bottom-[3%] -left-[8%] w-[34%]" anim="drift" delay={-3}>
              <Cloud />
            </Deco>
            <Deco className="-right-[6%] bottom-[14%] w-[13%] rotate-[24deg]" anim="float" delay={-0.6}>
              <Rocket />
            </Deco>
            <Deco className="left-[18%] -top-[4%] w-[7%]" anim="twinkle">
              <Star />
            </Deco>
            <Deco className="-right-[1%] top-[42%] w-[5%]" anim="twinkle" delay={-1.8}>
              <Sparkle color="#fff" />
            </Deco>
          </div>
        </m.div>
      </div>

      <Wave color="#FFFDF7" variant={1} />
    </section>
  );
}
