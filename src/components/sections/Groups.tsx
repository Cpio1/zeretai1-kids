"use client";

import Image from "next/image";
import { useI18n } from "@/i18n/LanguageProvider";
import { withBasePath } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";
import {
  CloudBank,
  Comet,
  Constellation,
  Deco,
  Glow,
  GlowMoon,
  Nebula,
  Planet,
  Saturn,
  Sparkle,
  Star,
  StarField,
} from "../decor/Decor";

/* ——— Маленькие декоры внутри карточек (у каждой — свой) ——— */

function Honeycomb() {
  return (
    <svg aria-hidden viewBox="0 0 60 52" className="absolute right-2 top-2 w-14 opacity-60">
      {[
        [10, 10],
        [28, 10],
        [19, 26],
        [37, 26],
        [46, 10],
      ].map(([x, y], i) => (
        <path key={i} d={`M${x} ${y - 8}l7 4v8l-7 4-7-4v-8z`} fill="none" stroke="#F0B93A" strokeWidth="1.6" />
      ))}
    </svg>
  );
}
function MiniConstellation() {
  return (
    <svg aria-hidden viewBox="0 0 60 40" className="absolute right-2 top-3 w-14 opacity-80">
      <polyline points="4,30 18,14 32,22 46,6 56,18" fill="none" stroke="#6FB4F2" strokeWidth="1" strokeDasharray="2 3" />
      {[
        [4, 30],
        [18, 14],
        [32, 22],
        [46, 6],
        [56, 18],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 2.2 : 1.6} fill="#6FB4F2" />
      ))}
    </svg>
  );
}
function Mushrooms() {
  return (
    <svg aria-hidden viewBox="0 0 60 44" className="absolute right-2 top-2 w-12 opacity-85">
      <path d="M46 12a10 10 0 1 1-6-9 8 8 0 1 0 6 9z" fill="#FFE08A" />
      <path d="M10 40v-9h6v9z" fill="#fff" />
      <path d="M3 32c0-7 5-11 10-11s10 4 10 11z" fill="#FF8FA3" />
      <circle cx="9" cy="27" r="1.6" fill="#fff" />
      <circle cx="16" cy="26" r="1.3" fill="#fff" />
    </svg>
  );
}
function Questions() {
  return (
    <svg aria-hidden viewBox="0 0 60 44" className="absolute right-2 top-2 w-14 opacity-80">
      <text x="6" y="30" fontSize="22" fontWeight="900" fill="#FF9F6B" fontFamily="system-ui">?</text>
      <text x="30" y="20" fontSize="14" fontWeight="900" fill="#FFC23D" fontFamily="system-ui">?</text>
      <circle cx="48" cy="32" r="6" fill="#B6A6F6" />
      <path d="M38 34c6 2 14 0 20-5" stroke="#fff" strokeWidth="1.4" fill="none" opacity=".8" />
    </svg>
  );
}

/** Официальные названия групп — без перевода. */
const groups = [
  {
    key: "bees",
    name: "Пчёлки",
    img: "bee",
    Inner: Honeycomb,
    frame: "from-[#FFE590] via-[#FFF4CC] to-[#FFC23D]",
    card: "from-[#FFFBEA] via-[#FFF3C9] to-[#FFE6A0]",
    sky: "from-[#FFE9A6] to-[#FFF8E1]",
    planet: "#FFD76A",
    chip: "from-[#FFD76A] to-[#FFB938] text-[#5E3F00]",
    glow: "rgb(255 205 80 / 0.55)",
    title: "text-[#6B4A00]",
  },
  {
    key: "stars",
    name: "Звёздочки",
    img: "star",
    Inner: MiniConstellation,
    frame: "from-[#A9D7FF] via-[#EAF5FF] to-[#6FB4F2]",
    card: "from-[#F3F9FF] via-[#E1F0FF] to-[#C8E3FD]",
    sky: "from-[#C2E1FF] to-[#F2F9FF]",
    planet: "#8CC8F5",
    chip: "from-[#9ED0FA] to-[#5EA8EE] text-[#0F3A6B]",
    glow: "rgb(111 180 242 / 0.55)",
    title: "text-[#1A4E86]",
  },
  {
    key: "gnomes",
    name: "Гномики",
    img: "mage",
    Inner: Mushrooms,
    frame: "from-[#D3C5FF] via-[#F4F0FF] to-[#A48BF0]",
    card: "from-[#FAF7FF] via-[#EEE8FF] to-[#DED3FF]",
    sky: "from-[#DCD0FF] to-[#F8F5FF]",
    planet: "#C9BAF4",
    chip: "from-[#C9B8F7] to-[#9C82EC] text-[#2E1A74]",
    glow: "rgb(164 139 240 / 0.6)",
    title: "text-[#46309A]",
  },
  {
    key: "whys",
    name: "Почемучки",
    img: "astronaut",
    Inner: Questions,
    frame: "from-[#FFCFA8] via-[#FFF1E6] to-[#FF9F6B]",
    card: "from-[#FFF8F1] via-[#FFEBDA] to-[#FFD7B8]",
    sky: "from-[#FFDCC0] to-[#FFF6EE]",
    planet: "#FFB27D",
    chip: "from-[#FFC59A] to-[#FF9555] text-[#5A2406]",
    glow: "rgb(255 159 107 / 0.55)",
    title: "text-[#83380E]",
  },
] as const;

export function Groups() {
  const { t } = useI18n();
  return (
    <section
      id="groups"
      aria-labelledby="groups-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[linear-gradient(180deg,#262A72_0%,#33389A_45%,#4549B4_80%,#5A5FC8_100%)] pb-[clamp(3.75rem,7vw,6rem)]"
    >
      <div className="decor-layer">
        <StarField count={90} seed={33} />
        <Nebula className="-left-[15%] top-[20%] h-[60%] w-[45%] opacity-45" />
        <Nebula className="-right-[10%] -top-[10%] h-[50%] w-[40%] opacity-40" />
        <Glow className="left-1/2 top-1/2 h-[60%] w-[70%] -translate-x-1/2 -translate-y-1/2" color="rgb(182 166 246 / 0.25)" />
        <Comet className="left-[8%] top-[8%]" delay={-2} />
        <Comet className="left-[55%] top-[4%] hidden md:block" delay={-8} />
        <Deco className="left-[3%] top-10 hidden w-28 opacity-80 sm:block">
          <Constellation />
        </Deco>
        <Deco className="right-3 top-6 w-12 sm:right-[5%] sm:w-16" anim="sway">
          <Saturn color="#FFD76A" ring="#C9BAF4" />
        </Deco>
        <GlowMoon className="left-[18%] top-[12%] hidden w-7 lg:block" />
        <Deco className="left-1 top-[55%] w-6 sm:w-8" anim="float">
          <Planet color="#8CC8F5" />
        </Deco>
        <Deco className="right-[2%] bottom-[22%] hidden w-5 md:block" anim="float" delay={-2.5}>
          <Planet color="#FF9EC0" />
        </Deco>
        <Deco className="left-[24%] top-[20%] w-3" anim="twinkle">
          <Sparkle />
        </Deco>
        <Deco className="right-[25%] top-[14%] hidden w-3.5 md:block" anim="twinkle" delay={-1.4}>
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} dark />

        <Stagger as="ul" className="grid grid-cols-1 gap-3.5 xs:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {groups.map(({ key, name, img, Inner, frame, card, sky, planet, chip, glow, title }, idx) => {
            const g = t.groups.items[key];
            return (
              <StaggerItem
                as="li"
                key={key}
                style={{ ["--glow" as string]: glow }}
                className={`group relative rounded-[30px] bg-gradient-to-br ${frame} p-[2.5px] shadow-[0_0_0_1px_rgb(255_255_255/0.15),0_18px_44px_-16px_var(--glow)] transition-[transform,box-shadow] duration-500 ease-soft hover:-translate-y-2 hover:shadow-[0_0_0_1px_rgb(255_255_255/0.3),0_0_36px_-4px_var(--glow),0_26px_50px_-18px_var(--glow)]`}
              >
                <div className={`relative flex h-full flex-row items-center gap-3 overflow-hidden rounded-[27.5px] bg-gradient-to-b ${card} p-3 xs:flex-col xs:items-stretch xs:gap-0 sm:p-3.5 lg:p-4`}>
                  {/* Блик стекла */}
                  <span aria-hidden className="pointer-events-none absolute -left-1/3 -top-1/2 h-full w-[160%] rotate-[-8deg] bg-gradient-to-b from-white/60 to-transparent opacity-60" />

                  {/* «Окошко в небо» с маскотом на маленькой планете */}
                  <div className={`relative grid aspect-square w-24 shrink-0 place-items-center overflow-hidden rounded-[22px] bg-gradient-to-b ${sky} ring-1 ring-white/80 xs:w-full xs:aspect-[5/3.6] short:xs:aspect-[5/3.1]`}>
                    <Inner />
                    <Sparkle className="absolute left-3 top-3 size-2.5 animate-twinkle" color="#fff" />
                    <Sparkle className="absolute bottom-5 right-6 size-2 animate-twinkle [animation-delay:-1.2s]" color="#fff" />
                    {/* планета-подставка */}
                    <span
                      aria-hidden
                      className="absolute -bottom-[38%] left-1/2 aspect-square w-[95%] -translate-x-1/2 rounded-full"
                      style={{ background: `radial-gradient(circle at 50% 20%, #fff 0%, ${planet} 45%, ${planet} 100%)`, boxShadow: `0 -6px 24px -6px ${planet}` }}
                    />
                    <span aria-hidden className="absolute bottom-[8%] left-1/2 h-[16%] w-[86%] -translate-x-1/2 rounded-[50%] border-2 border-dashed border-white/70" />
                    {/* 3D-иллюстрация (Microsoft Fluent Emoji, MIT) — размеры отдельно для мобильной и десктопной версии */}
                    <div className="relative w-[70%] max-w-[7.5rem] animate-bob xs:w-[42%] sm:w-[38%] lg:w-[52%] short:lg:w-[44%]" style={{ animationDelay: `${-idx * 1.2}s` }}>
                      <Image
                        src={withBasePath(`/images/illustrations/${img}.webp`)}
                        alt=""
                        width={256}
                        height={256}
                        loading="lazy"
                        sizes="(min-width: 1024px) 140px, 120px"
                        className="h-auto w-full drop-shadow-[0_12px_12px_rgb(41_59_96/0.22)] transition-transform duration-500 ease-bounce group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:-rotate-3"
                      />
                    </div>
                  </div>

                  <div className="relative min-w-0 flex-1 xs:mt-3 xs:text-center">
                    <p className="text-[0.74rem] font-extrabold uppercase tracking-[0.12em] text-ink-soft">{g.category}</p>
                    <h3 className={`mt-0.5 font-display text-[1.3rem] font-black leading-tight sm:text-[1.45rem] ${title}`}>«{name}»</h3>
                    <span className={`mt-1.5 inline-flex items-center gap-1 rounded-full bg-gradient-to-b ${chip} px-3 py-0.5 font-display text-sm font-black shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_4px_10px_-4px_var(--glow)]`}>
                      <Star className="size-3" color="#fff" />
                      {g.age}
                    </span>
                    <p className="mt-2 text-[0.86rem] leading-snug text-ink-soft sm:text-[0.9rem]">{g.text}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <CloudBank front="#FFF3DA" back="rgb(255 255 255 / 0.22)" seed={9} />
    </section>
  );
}
