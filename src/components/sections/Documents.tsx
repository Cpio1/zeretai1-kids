"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";
import { ExternalIcon } from "../ui/Icons";
import { Cloud, Constellation, Deco, Glow, GlowMoon, Orbit, Sparkle, Star, StarField, Wave } from "../decor/Decor";
import { DocsFolder } from "../illustrations/Characters";

/** Спокойная «сиреневая» секция в общем стиле. */
export function Documents() {
  const { t } = useI18n();

  return (
    <section
      id="documents"
      aria-labelledby="documents-title"
      className="section-pad relative isolate overflow-x-clip bg-[linear-gradient(180deg,#EAE4FF_0%,#E4DDFF_100%)] pb-[clamp(3.25rem,6vw,5rem)]"
    >
      <div className="decor-layer">
        <StarField count={26} seed={66} color="#A48BF0" accent="#FFC23D" className="opacity-60" />
        <Glow className="left-1/2 top-1/2 h-[80%] w-[60%] -translate-x-1/2 -translate-y-1/2" color="rgb(255 255 255 / 0.75)" />
        <Deco className="-left-4 top-12 w-20 sm:w-24" anim="drift">
          <Cloud variant={3} />
        </Deco>
        <GlowMoon className="right-5 top-8 w-8 sm:right-[10%] sm:w-10" />
        <Deco className="right-[4%] bottom-14 hidden w-24 opacity-80 md:block">
          <Constellation color="#8C7BE0" />
        </Deco>
        <Deco className="left-[12%] bottom-14 w-3.5" anim="twinkle">
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="lilac" />

        <Reveal className="mx-auto max-w-xl">
          <div className="relative flex flex-col items-center gap-4 rounded-[30px] bg-white/85 p-5 text-center shadow-[0_0_0_6px_rgb(255_255_255/0.45),0_0_44px_-12px_rgb(164_139_240/0.7),0_22px_44px_-26px_rgb(63_67_166/0.6)] ring-1 ring-white backdrop-blur-md sm:flex-row sm:justify-center sm:gap-8 sm:p-6">
            <div className="relative w-36 shrink-0 sm:w-40">
              <Orbit className="inset-[6%] rounded-full" ring="rgb(164 139 240 / 0.35)" planet="#FFD76A" tilt={-10} />
              <DocsFolder className="relative w-full transition-transform duration-500 ease-bounce hover:-rotate-3 hover:scale-105" />
              <Deco className="-right-1 top-0 w-4" anim="twinkle">
                <Star />
              </Deco>
              <Deco className="left-0 top-4 w-3" anim="twinkle" delay={-1.5}>
                <Sparkle color="#A48BF0" />
              </Deco>
            </div>
            <div className="relative">
              <ButtonLink
                href={site.documentsUrl}
                external
                externalLabel={t.a11y.newTab}
                variant="cosmic"
                size="lg"
                icon={<ExternalIcon className="text-[#FFD76A]" />}
              >
                {t.documents.open}
              </ButtonLink>
              <Deco className="-right-2 -top-3 w-4" anim="twinkle">
                <Star />
              </Deco>
              <Deco className="-left-2 -bottom-2 w-3" anim="twinkle" delay={-1.2}>
                <Sparkle color="#A48BF0" />
              </Deco>
            </div>
          </div>
        </Reveal>
      </div>

      <Wave color="#F3F0FF" variant={3} />
    </section>
  );
}
