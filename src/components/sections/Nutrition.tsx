"use client";

import Image from "next/image";
import { useI18n } from "@/i18n/LanguageProvider";
import { withBasePath } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { Cloud, Deco, Glow, Heart, Planet, RainbowCloud, Sparkle, Star, StarField, Wave } from "../decor/Decor";

/**
 * Каждый приём пищи — «тёплая планета» со своим цветом.
 * Иллюстрации: Microsoft Fluent Emoji 3D (MIT). Несколько картинок
 * раскладываются композицией (фрукты, чашка с печеньем).
 */
type Layer = { src: string; cls: string };
const art: Layer[][] = [
  [{ src: "bowl", cls: "w-[74%]" }],
  [
    { src: "banana", cls: "absolute left-[4%] top-[8%] w-[48%] -rotate-12" },
    { src: "tangerine", cls: "absolute right-[2%] top-[14%] w-[44%]" },
    { src: "apple", cls: "relative mt-[18%] w-[56%]" },
  ],
  [{ src: "pot", cls: "w-[74%]" }],
  [
    { src: "cup", cls: "relative -ml-[18%] w-[64%]" },
    { src: "cookie", cls: "absolute bottom-[12%] right-[6%] w-[40%] rotate-12" },
  ],
];

const meals = [
  { sphere: "#9ED0FA", light: "#E6F3FF", glow: "rgb(111 180 242 / 0.5)", ring: "#6FB4F2" },
  { sphere: "#FFB3CB", light: "#FFE8F0", glow: "rgb(255 143 179 / 0.5)", ring: "#FF8FB3" },
  { sphere: "#9EE3C3", light: "#E2F8EE", glow: "rgb(92 203 154 / 0.45)", ring: "#5CCB9A" },
  { sphere: "#CDBDF8", light: "#F0EAFF", glow: "rgb(164 139 240 / 0.5)", ring: "#A48BF0" },
];

export function Nutrition() {
  const { t } = useI18n();
  return (
    <section
      id="nutrition"
      aria-labelledby="nutrition-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[linear-gradient(180deg,#FFF3DA_0%,#FFE9C4_55%,#FFE0C2_100%)] pb-[clamp(3.25rem,6vw,5rem)]"
    >
      <div className="decor-layer">
        {/* Тёплое солнечное сияние */}
        <Glow className="left-1/2 -top-[20%] h-[70%] w-[80%] -translate-x-1/2" color="rgb(255 200 80 / 0.5)" pulse />
        <StarField count={28} seed={44} color="#FFB938" accent="#FF9EC0" className="opacity-60" />
        <Deco className="-left-3 top-10 w-20 sm:w-28" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="-right-4 top-[30%] hidden w-24 md:block" anim="drift" delay={-5}>
          <Cloud variant={2} />
        </Deco>
        <Deco className="right-4 top-8 w-8 sm:right-[8%] sm:w-10" anim="float">
          <Planet color="#FFB27D" />
        </Deco>
        <Deco className="bottom-14 left-[4%] w-12 sm:w-16" anim="float" delay={-2}>
          <RainbowCloud />
        </Deco>
        <Deco className="bottom-16 right-[6%] hidden w-5 md:block" anim="float" delay={-1}>
          <Heart />
        </Deco>
        <Deco className="left-[18%] top-[16%] hidden w-3.5 md:block" anim="twinkle" delay={-1.6}>
          <Sparkle color="#FF9F6B" />
        </Deco>
        <Deco className="right-[22%] top-[10%] w-3.5" anim="twinkle">
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} lead={t.nutrition.lead} tone="sun" />

        <Reveal className="-mt-2 mb-6 flex justify-center short:mb-5" delay={0.05}>
          <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-white to-[#FFF6DC] px-4 py-1.5 font-display text-sm font-black text-ink shadow-[0_0_0_4px_rgb(255_215_106/0.25),0_10px_24px_-12px_rgb(240_170_40/0.8)] ring-1 ring-sun">
            <span className="flex gap-0.5" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="size-3.5 animate-twinkle" style={{ animationDelay: `${-i * 0.5}s` }} />
              ))}
            </span>
            {t.nutrition.badge}
          </span>
        </Reveal>

        <Stagger as="ul" className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {meals.map(({ sphere, light, glow, ring }, i) => (
            <StaggerItem
              as="li"
              key={i}
              style={{ ["--glow" as string]: glow }}
              className="group relative flex flex-col items-center overflow-hidden rounded-[26px] bg-white/90 px-3 pb-4 pt-3 text-center shadow-[0_16px_34px_-20px_var(--glow),0_2px_6px_-2px_rgb(41_59_96/0.08)] ring-1 ring-white backdrop-blur-sm transition-[transform,box-shadow] duration-500 ease-soft hover:-translate-y-1.5 hover:shadow-[0_0_30px_-6px_var(--glow),0_22px_40px_-20px_var(--glow)] sm:px-4 sm:pb-5"
            >
              <span aria-hidden className="absolute inset-x-0 top-0 h-1/2" style={{ background: `linear-gradient(180deg, ${light}, transparent)` }} />
              <span
                className="relative z-10 grid size-8 place-items-center self-start rounded-full font-display text-sm font-black text-ink"
                style={{ background: `radial-gradient(circle at 32% 28%, #fff, ${sphere})`, boxShadow: `0 0 12px -2px ${glow}` }}
              >
                {i + 1}
              </span>
              {/* Планета с орбитой */}
              <div className="relative -mt-4 grid aspect-square w-[74%] max-w-[9.5rem] place-items-center short:max-w-[8rem]">
                <span
                  aria-hidden
                  className="absolute inset-[6%] rounded-full transition-transform duration-500 ease-bounce group-hover:scale-105"
                  style={{ background: `radial-gradient(circle at 34% 28%, #fff 0%, ${light} 40%, ${sphere} 120%)`, boxShadow: `0 10px 26px -10px ${glow}, inset -6px -8px 14px rgb(41 59 96 / 0.08)` }}
                />
                <span
                  aria-hidden
                  className="absolute inset-x-[-4%] top-1/2 h-[30%] -translate-y-1/2 -rotate-12 rounded-[50%] border-2 border-dashed opacity-60 transition-transform duration-700 ease-soft group-hover:rotate-6"
                  style={{ borderColor: ring }}
                />
                <div className="relative grid size-full place-items-center transition-transform duration-500 ease-bounce group-hover:-translate-y-1 group-hover:-rotate-6">
                  {art[i].map((l) => (
                    <Image
                      key={l.src}
                      src={withBasePath(`/images/illustrations/${l.src}.webp`)}
                      alt=""
                      width={256}
                      height={256}
                      loading="lazy"
                      sizes="(min-width: 1024px) 120px, 100px"
                      className={`h-auto drop-shadow-[0_8px_8px_rgb(41_59_96/0.2)] ${l.cls}`}
                    />
                  ))}
                </div>
                <Sparkle className="absolute right-[6%] top-[8%] size-3 animate-twinkle" color={ring} />
              </div>
              <h3 className="relative mt-2 font-display text-[1rem] font-extrabold leading-tight text-ink sm:text-[1.1rem]">{t.nutrition.meals[i]}</h3>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Wave color="#EEF5FF" variant={1} />
    </section>
  );
}
