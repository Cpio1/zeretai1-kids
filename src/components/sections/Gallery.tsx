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
import { Cloud, Deco, Planet, Rainbow, Rocket, Sparkle, Star, Wave } from "../decor/Decor";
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
      className="screen-fit section-pad relative isolate overflow-x-clip bg-gradient-to-b from-[#e7f3ff] to-[#dcecff]"
    >
      <div className="decor-layer">
        <Deco className="right-[-12px] top-8 w-20 sm:w-28" anim="drift">
          <Cloud variant={2} />
        </Deco>
        <Deco className="left-3 top-10 w-8 sm:left-[6%] sm:w-10" anim="float">
          <Planet color="#FFD76A" />
        </Deco>
        <Deco className="bottom-12 left-[-8px] w-14 sm:w-20" anim="float" delay={-2}>
          <Rainbow />
        </Deco>
        <Deco className="bottom-16 right-[5%] hidden w-7 rotate-[30deg] md:block" anim="float" delay={-1}>
          <Rocket />
        </Deco>
        <Deco className="right-[22%] top-[14%] w-3" anim="twinkle">
          <Sparkle color="#fff" />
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
                "bg-white/70 rotate-[-2deg]",
                "bg-[#f1ecff]/80 rotate-[1.5deg]",
                "bg-butter/80 rotate-[-1deg]",
              ].map((c, i) => (
                <div key={i} className={`grid aspect-[4/3] place-items-center rounded-[22px] border-2 border-dashed border-sky/70 ${c}`}>
                  <svg viewBox="0 0 48 40" className="w-[34%] text-sky" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="7" width="42" height="30" rx="7" />
                    <circle cx="24" cy="22" r="8" />
                    <path d="M16 7l3-4h10l3 4" />
                  </svg>
                </div>
              ))}
            </div>
            <div className="relative mx-auto -mt-6 w-[min(100%,26rem)] rounded-[24px] bg-white px-5 py-4 text-center shadow-card sm:-mt-8">
              <Star className="mx-auto size-6" />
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
                      className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-cloud shadow-card ring-4 ring-white transition-transform duration-300 ease-soft hover:-translate-y-1 active:scale-[0.98] sm:rounded-[24px]"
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
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 font-display font-extrabold text-ink shadow-soft ring-2 ring-sky/60 transition hover:-translate-y-0.5 active:scale-95"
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

      <Wave color="#F1ECFF" variant={2} />
    </section>
  );
}
