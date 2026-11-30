"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { CupSnack, Fruits, HotPlate, Porridge } from "../illustrations/Characters";
import { Cloud, Deco, Heart, Moon, Sparkle, Star, Wave } from "../decor/Decor";

const meals = [
  { Art: Porridge, bg: "bg-white", plate: "bg-cloud", num: "bg-sky text-ink" },
  { Art: Fruits, bg: "bg-white", plate: "bg-[#ffe3ec]", num: "bg-rose text-ink" },
  { Art: HotPlate, bg: "bg-white", plate: "bg-[#dcf5ea]", num: "bg-mint text-ink" },
  { Art: CupSnack, bg: "bg-white", plate: "bg-[#ece6ff]", num: "bg-lilac text-ink" },
];

export function Nutrition() {
  const { t } = useI18n();
  return (
    <section
      id="nutrition"
      aria-labelledby="nutrition-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[radial-gradient(90%_70%_at_50%_0%,#fffaf0_0%,transparent_60%),linear-gradient(180deg,#fff6da_0%,#fff0cc_100%)]"
    >
      <div className="decor-layer">
        <Deco className="left-[-10px] top-10 w-20 sm:w-28" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="right-4 top-8 w-6 sm:right-[8%]" anim="twinkle">
          <Star />
        </Deco>
        <Deco className="right-[3%] bottom-16 w-8" anim="sway">
          <Moon color="#FFD76A" />
        </Deco>
        <Deco className="bottom-10 left-[6%] hidden w-5 md:block" anim="float">
          <Heart />
        </Deco>
        <Deco className="left-[18%] top-[16%] hidden w-3 md:block" anim="twinkle" delay={-1.6}>
          <Sparkle color="#FFB27D" />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="nutrition-title" eyebrow={t.nutrition.eyebrow} title={t.nutrition.title} lead={t.nutrition.lead} tone="sun" />

        <Reveal className="-mt-2 mb-6 flex justify-center short:mb-5" delay={0.05}>
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-display text-sm font-black text-ink shadow-soft ring-1 ring-sun/60">
            <span className="flex gap-0.5" aria-hidden>
              {[0, 1, 2, 3].map((i) => (
                <Star key={i} className="size-3.5" />
              ))}
            </span>
            {t.nutrition.badge}
          </span>
        </Reveal>

        <Stagger as="ul" className="mx-auto grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {meals.map(({ Art, bg, plate, num }, i) => (
            <StaggerItem
              as="li"
              key={i}
              className={`group relative flex flex-col items-center rounded-[24px] ${bg} px-3 pb-4 pt-3 text-center shadow-card transition-transform duration-300 ease-soft hover:-translate-y-1.5 sm:px-4 sm:pb-5`}
            >
              <span className={`absolute left-3 top-3 grid size-7 place-items-center rounded-full font-display text-sm font-black ${num}`}>{i + 1}</span>
              <div className={`mt-2 grid aspect-[5/4] w-[78%] max-w-[9.5rem] place-items-center rounded-[46%_54%_48%_52%/56%_50%_50%_44%] ${plate} transition-transform duration-500 ease-bounce group-hover:scale-105 short:max-w-[8rem]`}>
                <Art className="w-[82%] transition-transform duration-500 ease-bounce group-hover:-rotate-6" />
              </div>
              <h3 className="mt-3 font-display text-[1rem] font-extrabold leading-tight text-ink sm:text-[1.1rem]">{t.nutrition.meals[i]}</h3>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <Wave color="#E7F3FF" variant={1} />
    </section>
  );
}
