"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { LangSwitch } from "./ui/LangSwitch";
import { LogoMark } from "./ui/Logo";
import { PhoneIcon, WhatsAppIcon } from "./ui/Icons";
import { Sparkle } from "./decor/Decor";

export const NAV_IDS = ["about", "groups", "nutrition", "gallery", "documents", "contacts"] as const;

export function Header() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV_IDS);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape, блокировка прокрутки фона, автозакрытие при расширении экрана
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1120px)");
    const onMq = () => mq.matches && setOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-ink px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        {t.a11y.skip}
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 pt-[var(--safe-top)] transition-[background-color,box-shadow] duration-300 ${
          scrolled || open
            ? "bg-white/85 shadow-[0_10px_30px_-16px_rgb(38_42_114/0.45)] ring-1 ring-[#E3DEFF] backdrop-blur-xl"
            : "bg-white/75 shadow-[0_8px_30px_-18px_rgb(10_12_60/0.6)] backdrop-blur-lg"
        }`}
      >
        <div className="container-x flex h-[var(--header-h)] items-center gap-3 lg:gap-5">
          <a
            href="#top"
            onClick={() => setOpen(false)}
            aria-label={t.a11y.home}
            className="group flex min-h-11 shrink-0 items-center gap-2 rounded-2xl pr-1"
          >
            <LogoMark className="size-9 transition-transform duration-500 ease-bounce group-hover:-rotate-12 group-hover:scale-110 lg:size-10" />
            <span className="text-cosmic font-display text-[1.15rem] font-black tracking-tight xs:text-xl">Зеретай-1</span>
          </a>

          <nav aria-label={t.a11y.mainNav} className="mx-auto hidden nav:block">
            <ul className="flex items-center gap-0.5">
              {NAV_IDS.map((id) => {
                const isActive = active === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      aria-current={isActive ? "location" : undefined}
                      className={`relative flex min-h-11 items-center whitespace-nowrap rounded-full px-3 font-display text-[0.95rem] font-bold transition-colors duration-200 wide:px-3.5 ${
                        isActive
                          ? "bg-gradient-to-b from-[#EEE9FF] to-[#DCE7FF] text-ink shadow-[inset_0_1px_0_#fff,0_4px_12px_-6px_rgb(111_116_222/0.6)]"
                          : "text-ink-soft hover:bg-[#F2F0FF] hover:text-ink"
                      }`}
                    >
                      {t.nav[id]}
                      {isActive && (
                        <m.span
                          layoutId="nav-star"
                          className="absolute -top-1 right-1"
                          transition={{ type: "spring", stiffness: 420, damping: 30 }}
                        >
                          <Sparkle className="size-3" color="#f0b93a" />
                        </m.span>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 nav:ml-0">
            <a
              href={site.phone.href}
              className="hidden min-h-11 items-center gap-1.5 rounded-full px-2 font-display text-[0.95rem] font-bold text-ink hover:text-[#245b92] wide:flex"
            >
              <PhoneIcon className="size-4" />
              <span className="whitespace-nowrap">{site.phone.display}</span>
            </a>
            <LangSwitch id="desktop" />
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center gap-2 rounded-full bg-gradient-to-b from-[#1FA463] to-[#0F7A43] px-4 font-display text-[0.95rem] font-extrabold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_4px_0_-1px_#0A5A31,0_10px_20px_-10px_rgb(18_128_74/0.8)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_5px_0_-1px_#0A5A31,0_0_0_4px_rgb(31_164_99/0.18)] active:translate-y-0.5 active:scale-95 md:flex"
            >
              <WhatsAppIcon className="size-5" />
              WhatsApp
              <span className="sr-only">({t.a11y.newTab})</span>
            </a>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
              className="relative grid size-11 place-items-center rounded-full bg-gradient-to-b from-[#4F54BE] to-[#2E3290] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_6px_14px_-6px_rgb(38_42_114/0.8)] transition-transform active:scale-90 nav:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-soft ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-all duration-200 ${open ? "scale-x-0 opacity-0" : ""}`} />
                <span className={`absolute left-0 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-soft ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <>
            <m.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-ink/25 backdrop-blur-[2px] nav:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              aria-hidden
            />
            <m.div
              key="panel"
              id="mobile-menu"
              ref={panelRef}
              className="fixed inset-x-2 top-[calc(var(--header-total)+0.5rem)] z-50 max-h-[calc(100dvh-var(--header-total)-1rem-var(--safe-bottom))] origin-top overflow-y-auto overscroll-contain rounded-[28px] bg-[linear-gradient(180deg,#F4F1FF_0%,#FFFFFF_60%)] p-3 pb-[max(0.75rem,var(--safe-bottom))] shadow-[0_0_0_1px_rgb(201_186_244/0.6),0_30px_60px_-20px_rgb(38_42_114/0.6)] nav:hidden"
              initial={{ opacity: 0, y: -14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 30 } }}
              exit={{ opacity: 0, y: -10, scale: 0.97, transition: { duration: 0.18 } }}
            >
              <nav aria-label={t.a11y.mainNav}>
                <m.ul
                  className="grid grid-cols-2 gap-2"
                  initial="hidden"
                  animate="show"
                  variants={{ hidden: {}, show: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } } }}
                >
                  {NAV_IDS.map((id, i) => (
                    <m.li
                      key={id}
                      variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                    >
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        className={`flex min-h-13 items-center gap-2 rounded-2xl px-3.5 font-display text-base font-extrabold text-ink transition-transform active:scale-[0.97] ${
                          [
                            "bg-gradient-to-br from-[#E6F3FF] to-[#CFE6FD]",
                            "bg-gradient-to-br from-[#F3EEFF] to-[#E0D6FF]",
                            "bg-gradient-to-br from-[#FFF7DA] to-[#FFE8A3]",
                            "bg-gradient-to-br from-[#E6F8EF] to-[#C9EEDC]",
                            "bg-gradient-to-br from-[#FFF0E3] to-[#FFDCC0]",
                            "bg-gradient-to-br from-[#FFEAF1] to-[#FFD0E0]",
                          ][i]
                        } shadow-[inset_0_1px_0_rgb(255_255_255/0.8)] ${active === id ? "ring-2 ring-periwinkle" : ""}`}
                      >
                        <Sparkle className="size-3 shrink-0 text-[#f0b93a]" color="currentColor" />
                        {t.nav[id]}
                      </a>
                    </m.li>
                  ))}
                </m.ul>
              </nav>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={site.phone.href}
                  className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#FFE590] to-[#FFC23D] font-display font-extrabold text-ink shadow-[inset_0_2px_0_rgb(255_255_255/0.7),0_4px_0_-1px_#E8A21F] active:translate-y-0.5 active:scale-[0.97]"
                >
                  <PhoneIcon className="size-5" />
                  {t.menu.call}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-gradient-to-b from-[#1FA463] to-[#0F7A43] font-display font-extrabold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.3),0_4px_0_-1px_#0A5A31] active:translate-y-0.5 active:scale-[0.97]"
                >
                  <WhatsAppIcon className="size-5" />
                  WhatsApp
                  <span className="sr-only">({t.a11y.newTab})</span>
                </a>
              </div>
              <p className="mt-3 text-center text-sm font-semibold text-ink-soft">{site.phone.display}</p>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
