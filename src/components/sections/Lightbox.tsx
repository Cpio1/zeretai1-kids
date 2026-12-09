"use client";

import Image from "next/image";
import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryPhoto } from "@/config/gallery";
import { withBasePath } from "@/config/site";
import { useI18n } from "@/i18n/LanguageProvider";
import { ChevronIcon, CloseIcon } from "../ui/Icons";

/**
 * Просмотрщик: кнопки «назад/вперёд», стрелки клавиатуры, Escape,
 * свайпы на мобильных, лента миниатюр со всеми фото, ловушка фокуса.
 */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: GalleryPhoto[];
  index: number;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const { t, lang } = useI18n();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const [dir, setDir] = useState(0);
  const count = photos.length;

  const go = useCallback(
    (step: number) => {
      setDir(step);
      onIndex((index + step + count) % count);
    },
    [index, count, onIndex],
  );

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>("button");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  // Текущая миниатюра — в зоне видимости ленты
  useEffect(() => {
    const el = thumbsRef.current?.querySelector<HTMLElement>(`[data-i="${index}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [index]);

  const photo = photos[index];

  return (
    <m.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={t.gallery.dialog}
      className="fixed inset-0 z-[70] flex flex-col bg-[#1d2a48]/95 pb-[var(--safe-bottom)] pt-[var(--safe-top)] backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="flex items-center justify-between gap-3 px-3 py-2 text-white sm:px-5">
        <p className="font-display text-sm font-bold tabular-nums" aria-live="polite">
          {index + 1} {t.gallery.of} {count}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={t.gallery.close}
          className="grid size-11 place-items-center rounded-full bg-white/15 text-white transition hover:bg-white/25 active:scale-90"
        >
          <CloseIcon className="size-6" />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16"
        onClick={(e) => e.target === e.currentTarget && onClose()}
        onTouchStart={(e) => {
          touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const dx = e.changedTouches[0].clientX - touch.current.x;
          const dy = e.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? 1 : -1);
          else if (dy > 90 && Math.abs(dy) > Math.abs(dx) * 1.5) onClose();
        }}
      >
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <m.div
            key={photo.src}
            custom={dir}
            className="relative h-full max-h-full w-full max-w-5xl"
            initial={{ opacity: 0, x: dir * 60, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -60, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={withBasePath(photo.src)} alt={photo.alt[lang]} fill sizes="100vw" className="object-contain" />
          </m.div>
        </AnimatePresence>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={t.gallery.prev}
              className="absolute left-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white active:scale-90 sm:left-4"
            >
              <ChevronIcon className="size-6 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={t.gallery.next}
              className="absolute right-2 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-lg transition hover:bg-white active:scale-90 sm:right-4"
            >
              <ChevronIcon className="size-6" />
            </button>
          </>
        )}
      </div>

      <p className="px-4 pt-2 text-center text-sm text-white/85">{photo.alt[lang]}</p>

      {count > 1 && (
        <div ref={thumbsRef} className="mx-auto flex max-w-full gap-2 overflow-x-auto px-3 py-3 [scrollbar-width:thin]">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              data-i={i}
              onClick={() => {
                setDir(i > index ? 1 : -1);
                onIndex(i);
              }}
              aria-label={`${i + 1} ${t.gallery.of} ${count}`}
              aria-current={i === index ? "true" : undefined}
              className={`relative h-14 w-[4.5rem] shrink-0 overflow-hidden rounded-xl transition ${
                i === index ? "opacity-100 ring-[3px] ring-sun" : "opacity-55 hover:opacity-90"
              }`}
            >
              <Image src={withBasePath(p.thumb)} alt="" fill sizes="80px" loading="lazy" className="object-cover" style={p.position ? { objectPosition: p.position } : undefined} />
            </button>
          ))}
        </div>
      )}
    </m.div>
  );
}
