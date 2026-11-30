"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { BookIcon, GlobeIcon, HeartIcon, HomeIcon, SproutIcon, UsersIcon } from "../ui/Icons";
import { Cloud, Constellation, Deco, Glow, GlowMoon, Sparkle, Star, StarField, Wave } from "../decor/Decor";

const icons = [HeartIcon, HomeIcon, SproutIcon, GlobeIcon, UsersIcon, BookIcon];

/** Каждая ценность — своя «планета»: цвет сферы, сияние, акцент карточки. */
const tones = [
  { sphere: "#FF9EC0", light: "#FFE1EC", icon: "text-[#B0305C]", ring: "ring-[#FFD0E0]", glow: "rgb(255 158 192 / 0.55)" },
  { sphere: "#6FB4F2", light: "#DDEEFF", icon: "text-[#1F5490]", ring: "ring-[#C6E1FB]", glow: "rgb(111 180 242 / 0.55)" },
  { sphere: "#5CCB9A", light: "#DDF6EA", icon: "text-[#1C6748]", ring: "ring-[#C3ECD9]", glow: "rgb(92 203 154 / 0.5)" },
  { sphere: "#FFC23D", light: "#FFF1C4", icon: "text-[#7A5200]", ring: "ring-[#FBE3A0]", glow: "rgb(255 194 61 / 0.55)" },
  { sphere: "#A48BF0", light: "#ECE5FF", icon: "text-[#4E37A3]", ring: "ring-[#DCD0FF]", glow: "rgb(164 139 240 / 0.55)" },
  { sphere: "#FF9F6B", light: "#FFE7D6", icon: "text-[#8A3F12]", ring: "ring-[#FFD6BC]", glow: "rgb(255 159 107 / 0.5)" },
];

export function About() {
  const { t } = useI18n();
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[linear-gradient(180deg,#F4F8FF_0%,#EAF2FF_60%,#E6ECFF_100%)] pb-[clamp(3.5rem,6vw,5.5rem)]"
    >
      <div className="decor-layer">
        <StarField count={34} seed={21} color="#B6A6F6" accent="#FFC23D" className="opacity-70" />
        <Glow className="-left-24 top-[10%] size-80" color="rgb(140 200 245 / 0.45)" />
        <Glow className="-right-20 bottom-[5%] size-96" color="rgb(182 166 246 / 0.4)" />
        <GlowMoon className="right-4 top-6 w-9 sm:right-[6%] sm:top-10 sm:w-12" />
        <Deco className="left-2 top-6 w-20 sm:left-[4%] sm:w-28" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="-right-4 top-[38%] hidden w-24 md:block" anim="drift" delay={-6}>
          <Cloud variant={3} />
        </Deco>
        <Deco className="right-[9%] bottom-16 hidden w-28 opacity-80 md:block">
          <Constellation color="#8C93E8" />
        </Deco>
        <Deco className="left-[4%] bottom-16 w-4" anim="twinkle">
          <Star />
        </Deco>
        <Deco className="left-[34%] top-8 hidden w-3.5 md:block" anim="twinkle" delay={-1}>
          <Sparkle color="#A48BF0" />
        </Deco>
      </div>

      <div className="container-x relative z-10 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 short:gap-8">
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} align="left" tone="lilac" />
          <Reveal delay={0.08}>
            <div className="relative rounded-[26px] bg-white/70 p-4 shadow-[0_18px_40px_-26px_rgb(63_67_166/0.55)] ring-1 ring-white backdrop-blur-sm sm:p-5">
              <Star className="absolute -left-2 -top-2 size-6 animate-twinkle" />
              <p className="max-w-xl text-[0.98rem] text-ink-soft sm:text-[1.04rem]">{t.about.lead}</p>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {t.about.badges.map((b, i) => (
                <li
                  key={b}
                  className={`inline-flex items-center gap-1.5 rounded-full bg-gradient-to-b px-3.5 py-1.5 font-display text-sm font-extrabold text-ink ring-1 ${
                    [
                      "from-[#FFF3C4] to-[#FFE08A] ring-[#F5CF63] shadow-[0_6px_14px_-8px_rgb(240_180_40/0.7)]",
                      "from-[#E3F1FF] to-[#C7E2FF] ring-[#A9D3F6] shadow-[0_6px_14px_-8px_rgb(80_150_230/0.7)]",
                      "from-[#F0EAFF] to-[#DCD0FF] ring-[#C9B8F7] shadow-[0_6px_14px_-8px_rgb(123_95_208/0.7)]",
                    ][i]
                  }`}
                >
                  <Star className="size-3.5" />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Stagger as="ul" className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4">
          {t.about.values.map((v, i) => {
            const Icon = icons[i];
            const tone = tones[i];
            return (
              <StaggerItem
                as="li"
                key={i}
                style={{ ["--g" as string]: tone.glow }}
                className={`group relative overflow-hidden rounded-[24px] bg-white/85 p-4 ring-1 ${tone.ring} shadow-[0_14px_30px_-22px_rgb(41_59_96/0.6)] backdrop-blur-sm transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-1 hover:shadow-[0_20px_36px_-20px_var(--g)] short:p-3.5`}
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-16 opacity-80" style={{ background: `linear-gradient(180deg, ${tone.light}, transparent)` }} />
                <Sparkle className="absolute right-4 top-4 size-3 opacity-0 transition-opacity duration-300 group-hover:animate-twinkle group-hover:opacity-100" color={tone.sphere} />
                <span
                  className={`planet-bubble relative grid size-11 place-items-center rounded-full ${tone.icon} transition-transform duration-500 ease-bounce group-hover:-rotate-12 group-hover:scale-110`}
                  style={{ background: `radial-gradient(circle at 32% 28%, #fff 0%, ${tone.light} 45%, ${tone.sphere} 140%)`, ["--bubble-glow" as string]: tone.glow }}
                >
                  <Icon className="size-5" />
                </span>
                <h3 className="relative mt-2.5 font-display text-[1.04rem] font-extrabold text-ink">{v.title}</h3>
                <p className="relative mt-1 text-[0.9rem] leading-snug text-ink-soft">{v.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <Wave color="#262A72" variant={2} />
    </section>
  );
}
