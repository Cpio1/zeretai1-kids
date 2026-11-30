"use client";

import Image from "next/image";
import { m } from "framer-motion";
import { useI18n } from "@/i18n/LanguageProvider";
import { site, withBasePath } from "@/config/site";
import { ButtonLink } from "../ui/Button";
import { ChatIcon, UsersIcon } from "../ui/Icons";
import {
  Cloud,
  CloudBank,
  Comet,
  Constellation,
  Deco,
  Glow,
  GlowMoon,
  Nebula,
  Orbit,
  Planet,
  RainbowCloud,
  Rocket,
  Saturn,
  Sparkle,
  Star,
  StarField,
} from "../decor/Decor";
import { HeroScene } from "../illustrations/Characters";

const ease = [0.22, 1, 0.36, 1] as const;

/** Преимущества — «планеты» с собственным цветом и сиянием. */
const factPlanets = [
  { from: "#FFE590", to: "#FFB938", glow: "rgb(255 200 70 / 0.8)" },
  { from: "#C9E6FF", to: "#6FB4F2", glow: "rgb(111 180 242 / 0.8)" },
  { from: "#FFD3E2", to: "#FF8FB3", glow: "rgb(255 143 179 / 0.8)" },
  { from: "#E4DBFF", to: "#A48BF0", glow: "rgb(164 139 240 / 0.85)" },
];

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate overflow-x-clip bg-[linear-gradient(180deg,#232770_0%,#363B9C_38%,#5357C2_68%,#7F86E2_88%,#A9B8F4_100%)] pt-[var(--header-total)] text-white"
    >
      {/* ——— Небо: туманности, звёзды, луна, кометы ——— */}
      <div className="decor-layer">
        <StarField count={110} seed={11} />
        <Nebula className="-left-[10%] top-[8%] h-[55%] w-[55%]" />
        <Nebula className="-right-[12%] top-[30%] h-[60%] w-[50%] opacity-50" />
        <Glow className="right-[2%] top-[4%] size-[38vmin]" color="rgb(255 222 130 / 0.35)" pulse />
        <GlowMoon className="right-[5%] top-[calc(var(--header-total)+14px)] w-10 sm:w-12 lg:left-[45%] lg:right-auto lg:top-[calc(var(--header-total)+22px)] lg:w-14" />
        <Comet className="left-[4%] top-[14%]" />
        <Comet className="left-[38%] top-[48%] hidden lg:block" delay={-5.5} />
        <Deco className="left-[3%] top-[calc(var(--header-total)+12px)] hidden w-28 opacity-80 md:block">
          <Constellation />
        </Deco>
        <Deco className="right-[40%] bottom-[22%] hidden w-20 opacity-70 lg:block">
          <Constellation color="#FFE9A0" />
        </Deco>
        <Deco className="left-[2%] top-[54%] w-3.5" anim="twinkle">
          <Star />
        </Deco>
        <Deco className="left-[30%] top-[16%] hidden w-3 lg:block" anim="twinkle" delay={-1.1}>
          <Sparkle />
        </Deco>
        <Deco className="right-[3%] top-[48%] hidden w-3 lg:block" anim="twinkle" delay={-2}>
          <Sparkle color="#FFE9A0" />
        </Deco>
        <Deco className="-left-6 bottom-[14%] w-24 opacity-95 sm:w-32" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="-right-6 bottom-[18%] hidden w-24 opacity-90 md:block" anim="drift" delay={-7}>
          <Cloud variant={2} />
        </Deco>
        <Deco className="left-[40%] bottom-[12%] hidden w-14 lg:block" anim="float" delay={-2}>
          <RainbowCloud />
        </Deco>
      </div>

      <div className="container-x relative z-10 grid items-center gap-x-10 gap-y-8 pb-[clamp(4rem,8vw,6.5rem)] pt-7 lg:min-h-[var(--screen-h)] lg:grid-cols-[1.06fr_0.94fr] lg:pb-[clamp(3.5rem,9vh,6rem)] lg:pt-[clamp(1rem,3vh,2.5rem)] short:gap-y-4">
        {/* ——— Текст ——— */}
        <div className="max-w-xl">
          <m.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            className="inline-flex items-center gap-2 rounded-full bg-white/12 py-1 pl-1.5 pr-3.5 text-[0.8rem] font-extrabold uppercase tracking-[0.12em] text-[#FFE9A6] ring-1 ring-white/25 backdrop-blur-sm"
          >
            <span className="grid size-6 place-items-center rounded-full bg-gradient-to-b from-[#FFE590] to-[#FFB938] shadow-[0_0_14px_rgb(255_210_90/0.8)]">
              <Star className="size-3.5" color="#fff" />
            </span>
            {t.hero.eyebrow}
          </m.p>

          <m.h1
            id="hero-title"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, ease, delay: 0.05 }}
            className="mt-3.5 font-display text-[clamp(2.75rem,1.7rem+4.2vw,4.6rem)] font-black leading-[1] tracking-[-0.03em] short:text-[clamp(2.6rem,7vh,3.8rem)]"
          >
            <span className="relative inline-block bg-[linear-gradient(180deg,#FFFFFF_30%,#FFE8A3_100%)] bg-clip-text text-transparent [filter:drop-shadow(0_0_22px_rgb(255_220_130/0.45))_drop-shadow(0_3px_0_rgb(30_32_100/0.35))]">
              {t.hero.title}
            </span>
            <Sparkle className="ml-1 inline-block size-[0.32em] -translate-y-[0.9em] animate-twinkle" color="#FFE590" />
          </m.h1>

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.15 }}
            className="mt-4 font-display text-[clamp(1.15rem,0.95rem+0.85vw,1.55rem)] font-extrabold leading-snug text-[#FFE08A] short:mt-3"
          >
            {t.hero.slogan}
          </m.p>

          <m.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease, delay: 0.22 }}
            className="mt-3 max-w-[34rem] text-[0.98rem] text-white/90 sm:text-[1.04rem] short:mt-2 short:text-[0.98rem]"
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
            <ButtonLink href="#groups" variant="glass" icon={<UsersIcon />} size="lg">
              {t.hero.ctaGroups}
            </ButtonLink>
          </m.div>

          {/* ——— Преимущества: стеклянные «капсулы» с планетами ——— */}
          <m.ul
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } } }}
            className="mt-6 grid max-w-xl grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-4 short:mt-5"
          >
            {t.hero.facts.map((f, i) => {
              const p = factPlanets[i];
              return (
                <m.li
                  key={i}
                  variants={{ hidden: { opacity: 0, y: 12, scale: 0.95 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease } } }}
                  className="group flex items-center gap-2.5 rounded-[22px] bg-white/10 py-2 pl-2 pr-3 ring-1 ring-white/20 backdrop-blur-md transition-colors duration-300 hover:bg-white/16 md:flex-col md:items-start md:gap-1.5 md:rounded-[24px] md:p-3"
                >
                  <span
                    aria-hidden
                    className="relative grid size-9 shrink-0 place-items-center rounded-full transition-transform duration-500 ease-bounce group-hover:scale-110 group-hover:-rotate-12"
                    style={{
                      background: `radial-gradient(circle at 32% 30%, #fff 0%, ${p.from} 28%, ${p.to} 100%)`,
                      boxShadow: `0 0 16px -2px ${p.glow}, inset -3px -4px 6px rgb(0 0 0 / 0.12)`,
                    }}
                  >
                    {i === 1 && <span className="absolute h-1.5 w-12 -rotate-[20deg] rounded-full border border-white/70" />}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[1.05rem] font-black leading-tight text-white">{f.value}</span>
                    <span className="block text-[0.78rem] font-medium leading-tight text-white/80">{f.label}</span>
                  </span>
                </m.li>
              );
            })}
          </m.ul>
        </div>

        {/* ——— Фото в «волшебном портале» ——— */}
        <m.div
          initial={{ opacity: 0, scale: 0.92, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          className="relative mx-auto w-[min(82%,19rem)] sm:w-[min(100%,23rem)] lg:w-[min(100%,calc(var(--screen-h)*0.6),29rem)]"
        >
          <div className="relative aspect-square">
            {/* Сияние и орбиты */}
            <Glow className="-inset-[30%]" color="rgb(255 214 120 / 0.45)" pulse />
            <Orbit className="-inset-[13%] rounded-full" ring="rgb(255 255 255 / 0.35)" planet="#FFD76A" />
            <Orbit className="-inset-[4%] rounded-full" ring="rgb(255 233 166 / 0.45)" planet="#FF9EC0" reverse tilt={24} />

            {/* Рамка: радужный контур + белая окантовка */}
            <div
              aria-hidden
              className="absolute -inset-[3%] rounded-[56%_44%_48%_52%/47%_54%_46%_53%] bg-[conic-gradient(from_200deg,#FFD76A,#FF9EC0,#B6A6F6,#8CC8F5,#BFEAD8,#FFD76A)] opacity-95 shadow-[0_0_40px_-4px_rgb(255_215_150/0.7)]"
            />
            <div className="absolute inset-0 overflow-hidden rounded-[58%_42%_47%_53%/46%_55%_45%_54%] bg-cloud shadow-[0_30px_60px_-24px_rgb(10_12_60/0.7)] ring-[5px] ring-white">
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
                  <p className="absolute inset-x-[15%] bottom-[9%] rounded-full bg-white/90 px-3 py-1.5 text-center text-[0.72rem] font-semibold leading-tight text-ink-soft shadow-soft backdrop-blur-sm sm:text-[0.8rem]">
                    {t.hero.photoSoon}
                  </p>
                </>
              )}
            </div>

            {/* Обитатели неба вокруг фото */}
            <Deco className="-right-[8%] -top-[8%] w-[26%]" anim="sway">
              <Saturn color="#FFC08A" ring="#FFE9A6" />
            </Deco>
            <Deco className="-left-[10%] top-[8%] w-[15%]" anim="float" delay={-1.5}>
              <Planet color="#FF9EC0" />
            </Deco>
            <Deco className="-bottom-[6%] -left-[12%] w-[40%]" anim="drift" delay={-3}>
              <Cloud />
            </Deco>
            <Deco className="-right-[9%] bottom-[10%] w-[15%] rotate-[28deg]" anim="bob" delay={-0.6}>
              <Rocket />
            </Deco>
            <Deco className="left-[22%] -top-[7%] w-[8%]" anim="twinkle">
              <Star />
            </Deco>
            <Deco className="-left-[4%] bottom-[34%] w-[6%]" anim="twinkle" delay={-1.8}>
              <Sparkle color="#FFE9A6" />
            </Deco>
          </div>
        </m.div>
      </div>

      <CloudBank front="#F4F8FF" back="rgb(255 255 255 / 0.35)" seed={5} />
    </section>
  );
}
