"use client";

import Image from "next/image";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useI18n } from "@/i18n/LanguageProvider";
import { GALLERY_PREVIEW_COUNT, galleryPhotos } from "@/config/gallery";
import { withBasePath } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { Cloud, Comet, Deco, Glow, Planet, RainbowCloud, Rocket, Saturn, Sparkle, Star, StarField, Wave } from "../decor/Decor";
import { Lightbox } from "./Lightbox";

export function Gallery() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const photos = galleryPhotos;
  const preview = photos.slice(0, GALLERY_PREVIEW_COUNT);
  const hidden = photos.length - preview.length;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[linear-gradient(180deg,#EEF5FF_0%,#E3EEFF_60%,#EDE8FF_100%)] pb-[clamp(3.25rem,6vw,5rem)]"
    >
      <div className="decor-layer">
        <StarField count={30} seed={55} color="#8CC8F5" accent="#B6A6F6" className="opacity-70" />
        <Glow className="left-1/2 top-[42%] h-[70%] w-[75%] -translate-x-1/2 -translate-y-1/2" color="rgb(255 255 255 / 0.9)" />
        <Glow className="-left-20 bottom-0 size-80" color="rgb(182 166 246 / 0.35)" />
        <Glow className="-right-24 top-0 size-80" color="rgb(140 200 245 / 0.45)" />
        <Comet className="left-[6%] top-[6%]" delay={-3} color="#FFE590" />
        <Deco className="right-[-12px] top-8 w-20 sm:w-28" anim="drift">
          <Cloud variant={2} />
        </Deco>
        <Deco className="left-3 top-10 w-10 sm:left-[5%] sm:w-14" anim="sway">
          <Saturn color="#FFD76A" ring="#9ED0FA" />
        </Deco>
        <Deco className="bottom-14 left-[-6px] w-14 sm:w-20" anim="float" delay={-2}>
          <RainbowCloud />
        </Deco>
        <Deco className="bottom-16 right-[4%] hidden w-8 rotate-[30deg] md:block" anim="bob" delay={-1}>
          <Rocket />
        </Deco>
        <Deco className="right-[8%] top-[46%] hidden w-6 md:block" anim="float" delay={-3}>
          <Planet color="#FF9EC0" />
        </Deco>
        <Deco className="right-[22%] top-[14%] w-3" anim="twinkle">
          <Sparkle color="#A48BF0" />
        </Deco>
        <Deco className="left-[26%] bottom-[10%] hidden w-3.5 md:block" anim="twinkle" delay={-1.3}>
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="gallery-title" eyebrow={t.gallery.eyebrow} title={t.gallery.title} lead={t.gallery.lead} tone="sky" />

        {photos.length === 0 ? (
          <Reveal className="mx-auto max-w-3xl">
            <div className="relative grid grid-cols-3 gap-2.5 sm:gap-3.5" aria-hidden>
              {[
                "bg-gradient-to-br from-white to-[#E3F1FF] rotate-[-2deg] text-[#6FB4F2] border-[#9ED0FA]",
                "bg-gradient-to-br from-white to-[#EEE8FF] rotate-[1.5deg] text-[#A48BF0] border-[#C9B8F7]",
                "bg-gradient-to-br from-white to-[#FFF1C9] rotate-[-1deg] text-[#F0B93A] border-[#F5CF63]",
              ].map((c, i) => (
                <div key={i} className={`relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[22px] border-2 border-dashed shadow-[0_14px_30px_-20px_rgb(63_67_166/0.6)] ${c}`}>
                  <Sparkle className="absolute left-[12%] top-[14%] size-2.5 animate-twinkle" color="currentColor" />
                  <Star className="absolute bottom-[14%] right-[12%] size-3 animate-twinkle [animation-delay:-1.5s]" />
                  <svg viewBox="0 0 48 40" className="w-[34%]" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="7" width="42" height="30" rx="7" />
                    <circle cx="24" cy="22" r="8" />
                    <path d="M16 7l3-4h10l3 4" />
                  </svg>
                </div>
              ))}
            </div>
            <div className="relative mx-auto -mt-6 w-[min(100%,26rem)] rounded-[26px] bg-white/90 px-5 py-4 text-center shadow-[0_0_0_6px_rgb(255_255_255/0.5),0_0_40px_-8px_rgb(182_166_246/0.7),0_20px_40px_-24px_rgb(63_67_166/0.6)] backdrop-blur-md sm:-mt-8">
              <span className="absolute -top-5 left-1/2 grid size-10 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-b from-[#FFE590] to-[#FFB938] shadow-[0_0_20px_rgb(255_200_70/0.8)]">
                <Star className="size-5" color="#fff" />
              </span>
              <span className="block h-3" />
              <h3 className="mt-1 font-display text-lg font-extrabold text-ink">{t.gallery.emptyTitle}</h3>
              <p className="mt-1 text-[0.92rem] text-ink-soft">{t.gallery.emptyText}</p>
            </div>
          </Reveal>
        ) : (
          <>
            {/* Ширина сетки ограничена высотой экрана: две строки всегда помещаются */}
            <Stagger
              as="ul"
              gap={0.06}
              className="mx-auto grid w-full grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3.5 lg:max-w-[min(100%,calc((100svh-var(--header-total)-22rem)*2))]"
            >
              {preview.map((p, i) => {
                const isLast = i === preview.length - 1 && hidden > 0;
                return (
                  <StaggerItem as="li" key={p.src} className={i >= 4 ? "hidden sm:block" : ""}>
                    <button
                      type="button"
                      onClick={() => setOpen(i)}
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-cloud shadow-[0_16px_34px_-20px_rgb(63_67_166/0.7)] ring-4 ring-white transition-[transform,box-shadow] duration-300 ease-soft hover:-translate-y-1 hover:shadow-[0_0_0_4px_rgb(255_215_106/0.6),0_0_34px_-4px_rgb(182_166_246/0.8)] active:scale-[0.98] sm:rounded-[24px]"
                    >
                      <Image
                        src={withBasePath(p.src)}
                        alt={p.alt[lang]}
                        fill
                        loading="lazy"
                        sizes="(min-width: 1024px) 380px, (min-width: 640px) 33vw, 50vw"
                        className="object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
                      />
                      <span className="sr-only">{t.gallery.open}</span>
                      {isLast && (
                        <span className="absolute inset-0 hidden place-items-center bg-ink/45 font-display text-2xl font-black text-white sm:grid">
                          +{hidden} {t.gallery.more}
                        </span>
                      )}
                    </button>
                  </StaggerItem>
                );
              })}
            </Stagger>

            {photos.length > 4 && (
              <Reveal className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => setOpen(0)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-gradient-to-b from-white to-[#EEF3FF] px-5 font-display font-extrabold text-ink shadow-[inset_0_2px_0_#fff,0_6px_0_-1px_#C9D3F7,0_12px_22px_-12px_rgb(63_67_166/0.45)] ring-2 ring-[#B9C6F7] transition hover:-translate-y-0.5 active:translate-y-0.5 active:scale-95"
                >
                  {t.gallery.showAll} ({photos.length})
                </button>
              </Reveal>
            )}
          </>
        )}
      </div>

      {/* Портал в body — просмотрщик всегда поверх шапки */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open !== null && photos.length > 0 && (
              <Lightbox photos={photos} index={open} onIndex={setOpen} onClose={() => setOpen(null)} />
            )}
          </AnimatePresence>,
          document.body,
        )}

      <Wave color="#EAE4FF" variant={2} />
    </section>
  );
}
