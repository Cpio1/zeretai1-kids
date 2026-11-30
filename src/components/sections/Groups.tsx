"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { SectionHeading } from "../ui/SectionHeading";
import { Stagger, StaggerItem } from "../ui/Reveal";
import { Bee, CuriousRocket, Gnome, StarBuddy } from "../illustrations/Characters";
import { Cloud, Constellation, Deco, Planet, Saturn, Sparkle, Star, Wave } from "../decor/Decor";

/** Официальные названия групп — без перевода. */
const groups = [
  {
    key: "bees",
    name: "Пчёлки",
    Art: Bee,
    card: "bg-gradient-to-b from-[#fff4cc] to-[#ffe9a6]",
    ring: "ring-[#f5d56f]",
    chip: "bg-white text-[#7a5600]",
    halo: "bg-[#ffe07f]",
  },
  {
    key: "stars",
    name: "Звёздочки",
    Art: StarBuddy,
    card: "bg-gradient-to-b from-[#e6f3ff] to-[#cfe6fb]",
    ring: "ring-[#a9d3f6]",
    chip: "bg-white text-[#245b92]",
    halo: "bg-[#b9dcf9]",
  },
  {
    key: "gnomes",
    name: "Гномики",
    Art: Gnome,
    card: "bg-gradient-to-b from-[#f1ecff] to-[#e2d9fd]",
    ring: "ring-[#cfc2f6]",
    chip: "bg-white text-[#5a44a8]",
    halo: "bg-[#d6cbfa]",
  },
  {
    key: "whys",
    name: "Почемучки",
    Art: CuriousRocket,
    card: "bg-gradient-to-b from-[#fff0e3] to-[#ffdcc0]",
    ring: "ring-[#ffc79c]",
    chip: "bg-white text-[#9a4c15]",
    halo: "bg-[#ffcfa8]",
  },
] as const;

export function Groups() {
  const { t } = useI18n();
  return (
    <section
      id="groups"
      aria-labelledby="groups-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-gradient-to-b from-[#eee9ff] via-[#e8eefe] to-[#dceeff]"
    >
      <div className="decor-layer">
        <Deco className="left-[4%] top-8 hidden w-28 opacity-80 sm:block">
          <Constellation color="#fff" />
        </Deco>
        <Deco className="right-3 top-6 w-12 sm:right-[6%] sm:w-16" anim="sway">
          <Saturn color="#FFD76A" ring="#C9BAF4" />
        </Deco>
        <Deco className="left-2 top-1/2 w-6 sm:w-8" anim="float">
          <Planet color="#8CC8F5" />
        </Deco>
        <Deco className="bottom-10 right-[-10px] w-20 sm:w-28" anim="drift">
          <Cloud variant={3} />
        </Deco>
        <Deco className="left-[22%] top-[18%] w-3" anim="twinkle">
          <Sparkle color="#fff" />
        </Deco>
        <Deco className="right-[24%] top-[12%] hidden w-3.5 md:block" anim="twinkle" delay={-1.4}>
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="groups-title" eyebrow={t.groups.eyebrow} title={t.groups.title} lead={t.groups.lead} tone="sky" />

        <Stagger as="ul" className="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {groups.map(({ key, name, Art, card, ring, chip, halo }) => {
            const g = t.groups.items[key];
            return (
              <StaggerItem
                as="li"
                key={key}
                className={`group relative flex flex-row items-center gap-3 rounded-[26px] p-3.5 ring-1 ${card} ${ring} shadow-[0_16px_30px_-22px_rgb(41_59_96/0.6)] transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-1.5 hover:shadow-[0_22px_40px_-22px_rgb(41_59_96/0.6)] xs:flex-col xs:items-stretch xs:gap-0 sm:p-4 lg:p-5 short:lg:p-4`}
              >
                <div className="relative mx-auto grid size-20 shrink-0 place-items-center xs:size-[clamp(5.5rem,10vw,7.5rem)] short:lg:size-[clamp(5rem,12vh,6.5rem)]">
                  <span aria-hidden className={`absolute inset-[8%] rounded-[44%_56%_50%_50%/55%_45%_55%_45%] ${halo} opacity-70 transition-transform duration-500 ease-bounce group-hover:scale-110 group-hover:rotate-6`} />
                  <Art className="relative w-full drop-shadow-[0_6px_6px_rgb(41_59_96/0.12)] transition-transform duration-500 ease-bounce group-hover:-translate-y-1 group-hover:-rotate-3" />
                </div>
                <div className="min-w-0 flex-1 xs:mt-3 xs:text-center">
                  <p className="text-[0.78rem] font-bold uppercase tracking-wider text-ink-soft">{g.category}</p>
                  <h3 className="mt-0.5 font-display text-[1.25rem] font-black text-ink sm:text-[1.35rem]">«{name}»</h3>
                  <span className={`mt-1.5 inline-flex rounded-full px-3 py-0.5 font-display text-sm font-extrabold ${chip}`}>{g.age}</span>
                  <p className="mt-2 text-[0.88rem] leading-snug text-ink-soft sm:text-[0.92rem]">{g.text}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>

      <Wave color="#FFF6DA" variant={3} />
    </section>
  );
}
