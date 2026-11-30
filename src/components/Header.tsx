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
            ? "bg-milk/90 shadow-[0_6px_24px_-14px_rgb(41_59_96/0.35)] backdrop-blur-md"
            : "bg-milk/60 backdrop-blur-sm"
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
            <span className="font-display text-[1.15rem] font-black tracking-tight text-ink xs:text-xl">Зеретай-1</span>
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
                        isActive ? "bg-cloud text-ink" : "text-ink-soft hover:bg-white hover:text-ink"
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
              className="hidden min-h-11 items-center gap-2 rounded-full bg-wa px-4 font-display text-[0.95rem] font-extrabold text-white shadow-[0_6px_16px_-8px_rgb(18_128_74/0.8)] transition-transform duration-200 hover:-translate-y-0.5 active:scale-95 md:flex"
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
              className="relative grid size-11 place-items-center rounded-full bg-white text-ink ring-1 ring-ink/10 transition-transform active:scale-90 nav:hidden"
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
              className="fixed inset-x-2 top-[calc(var(--header-total)+0.5rem)] z-50 max-h-[calc(100dvh-var(--header-total)-1rem-var(--safe-bottom))] origin-top overflow-y-auto overscroll-contain rounded-[28px] bg-milk p-3 pb-[max(0.75rem,var(--safe-bottom))] shadow-[0_24px_60px_-20px_rgb(41_59_96/0.5)] ring-1 ring-sky/40 nav:hidden"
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
                          ["bg-cloud", "bg-[#ece6ff]", "bg-butter", "bg-[#dcf5ea]", "bg-[#ffe6d4]", "bg-[#ffe3ec]"][i]
                        } ${active === id ? "ring-2 ring-sky" : ""}`}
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
                  className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-white font-display font-extrabold text-ink ring-2 ring-sky/60 active:scale-[0.97]"
                >
                  <PhoneIcon className="size-5" />
                  {t.menu.call}
                </a>
                <a
                  href={site.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-wa font-display font-extrabold text-white active:scale-[0.97]"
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
