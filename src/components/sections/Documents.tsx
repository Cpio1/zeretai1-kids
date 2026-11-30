"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal } from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";
import { ClockIcon, ExternalIcon } from "../ui/Icons";
import { Cloud, Constellation, Deco, Moon, Sparkle, Star, Wave } from "../decor/Decor";
import { DocsFolder } from "../illustrations/Characters";

export function Documents() {
  const { t } = useI18n();
  const url = site.documentsUrl.trim();

  return (
    <section
      id="documents"
      aria-labelledby="documents-title"
      className="section-pad relative isolate overflow-x-clip bg-gradient-to-b from-[#f1ecff] to-[#ebe5ff]"
    >
      <div className="decor-layer">
        <Deco className="left-[-14px] top-12 w-20 sm:w-24" anim="drift">
          <Cloud variant={3} />
        </Deco>
        <Deco className="right-4 top-8 w-7 sm:right-[10%]" anim="sway">
          <Moon />
        </Deco>
        <Deco className="right-[4%] bottom-12 hidden w-24 opacity-80 md:block">
          <Constellation />
        </Deco>
        <Deco className="left-[12%] bottom-14 w-3.5" anim="twinkle">
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="documents-title" eyebrow={t.documents.eyebrow} title={t.documents.title} tone="lilac" />

        <Reveal className="mx-auto max-w-2xl">
          <div className="relative flex flex-col items-center gap-4 rounded-[30px] bg-white/90 p-5 text-center shadow-card ring-1 ring-lilac/60 sm:flex-row sm:gap-6 sm:p-6 sm:text-left">
            <div className="relative w-36 shrink-0 sm:w-40">
              <DocsFolder className="w-full transition-transform duration-500 ease-bounce hover:-rotate-3 hover:scale-105" />
              <Deco className="-right-1 top-0 w-4" anim="twinkle">
                <Star />
              </Deco>
              <Deco className="left-0 top-4 w-3" anim="twinkle" delay={-1.5}>
                <Sparkle color="#C9BAF4" />
              </Deco>
            </div>
            <div className="min-w-0">
              <p className="text-[0.98rem] text-ink-soft">{t.documents.text}</p>
              {url ? (
                <ButtonLink
                  href={url}
                  external
                  externalLabel={t.a11y.newTab}
                  variant="lilac"
                  icon={<ExternalIcon />}
                  className="mt-4"
                >
                  {t.documents.open}
                </ButtonLink>
              ) : (
                <p className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-[#f1ecff] px-4 py-2.5 font-display text-[0.95rem] font-extrabold text-[#5a44a8]">
                  <ClockIcon className="size-5 shrink-0" />
                  {t.documents.pending}
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>

      <Wave color="#FFFDF7" variant={3} />
    </section>
  );
}
