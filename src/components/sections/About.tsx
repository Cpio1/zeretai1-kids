"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { BookIcon, GlobeIcon, HeartIcon, HomeIcon, SproutIcon, UsersIcon } from "../ui/Icons";
import { Cloud, Constellation, Deco, Moon, Sparkle, Star, Wave } from "../decor/Decor";

const icons = [HeartIcon, HomeIcon, SproutIcon, GlobeIcon, UsersIcon, BookIcon];
const tones = [
  { bg: "bg-[#ffe3ec]", icon: "text-[#c2416b]", blob: "bg-rose" },
  { bg: "bg-cloud", icon: "text-[#2a6aa8]", blob: "bg-sky/60" },
  { bg: "bg-[#dcf5ea]", icon: "text-[#1f7a55]", blob: "bg-mint" },
  { bg: "bg-butter", icon: "text-[#8a6100]", blob: "bg-sun/70" },
  { bg: "bg-[#ece6ff]", icon: "text-[#5a44a8]", blob: "bg-lilac" },
  { bg: "bg-[#ffe6d4]", icon: "text-[#a2531c]", blob: "bg-peach" },
];

export function About() {
  const { t } = useI18n();
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-milk"
    >
      <div className="decor-layer">
        <div className="absolute -left-24 top-10 size-64 rounded-full bg-cloud/70 blur-3xl" />
        <div className="absolute -right-20 bottom-0 size-72 rounded-full bg-[#efe9ff] blur-3xl" />
        <Deco className="left-3 top-8 w-16 sm:left-8 sm:w-24" anim="drift">
          <Cloud color="#e3f1ff" variant={2} />
        </Deco>
        <Deco className="right-4 top-10 w-7 sm:right-10 sm:w-9" anim="sway">
          <Moon />
        </Deco>
        <Deco className="right-[8%] bottom-14 hidden w-24 opacity-70 md:block">
          <Constellation color="#9fb7e6" />
        </Deco>
        <Deco className="left-[5%] bottom-12 w-4" anim="twinkle">
          <Star />
        </Deco>
        <Deco className="left-[30%] top-6 hidden w-3 md:block" anim="twinkle" delay={-1}>
          <Sparkle color="#C9BAF4" />
        </Deco>
      </div>

      <div className="container-x relative z-10 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 short:gap-8">
        <div>
          <SectionHeading id="about-title" eyebrow={t.about.eyebrow} title={t.about.title} align="left" tone="lilac" />
          <Reveal delay={0.08}>
            <p className="max-w-xl text-[0.98rem] text-ink-soft sm:text-[1.04rem]">{t.about.lead}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {t.about.badges.map((b, i) => (
                <li
                  key={b}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-sm font-extrabold text-ink ${
                    ["bg-butter", "bg-cloud", "bg-[#ece6ff]"][i]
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
                className={`group relative overflow-hidden rounded-[22px] ${tone.bg} p-4 transition-transform duration-300 ease-soft hover:-translate-y-1 short:p-3.5`}
              >
                <span aria-hidden className={`absolute -right-6 -top-6 size-16 rounded-full ${tone.blob} opacity-60 transition-transform duration-500 ease-bounce group-hover:scale-125`} />
                <span className={`relative grid size-10 place-items-center rounded-2xl bg-white/80 ${tone.icon} transition-transform duration-500 ease-bounce group-hover:-rotate-6 group-hover:scale-110`}>
                  <Icon className="size-5" />
                </span>
                <h3 className="relative mt-2.5 font-display text-[1.02rem] font-extrabold text-ink">{v.title}</h3>
                <p className="relative mt-1 text-[0.9rem] leading-snug text-ink-soft">{v.text}</p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <Wave color="#EEE9FF" variant={2} />
    </section>
  );
}
