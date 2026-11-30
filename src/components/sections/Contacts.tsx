"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";
import { BuildingIcon, ClockIcon, IdIcon, InstagramIcon, MapIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "../ui/Icons";
import { Cloud, Comet, Constellation, Deco, Glow, GlowMoon, Planet, Saturn, Sparkle, Star, StarField } from "../decor/Decor";
import { MapPinScene } from "../illustrations/Characters";

const sphere = (c: string, light: string) => ({
  background: `radial-gradient(circle at 32% 28%, #fff 0%, ${light} 45%, ${c} 140%)`,
  ["--bubble-glow" as string]: c,
});

export function Contacts() {
  const { t, lang } = useI18n();

  const rows = [
    { Icon: BuildingIcon, label: t.contacts.legal, value: site.legalName, color: "text-[#4E37A3]", s: sphere("#A48BF0", "#ECE5FF") },
    { Icon: PinIcon, label: t.contacts.address, value: site.address[lang], color: "text-[#B0305C]", s: sphere("#FF9EC0", "#FFE1EC") },
    {
      Icon: PhoneIcon,
      label: t.contacts.phone,
      value: (
        <a href={site.phone.href} className="font-display text-[1.08rem] font-black text-ink underline decoration-sun decoration-[3px] underline-offset-4 hover:decoration-sun-deep">
          {site.phone.display}
        </a>
      ),
      color: "text-[#1F5490]",
      s: sphere("#6FB4F2", "#DDEEFF"),
    },
    { Icon: ClockIcon, label: t.contacts.hours, value: site.hours, color: "text-[#7A5200]", s: sphere("#FFC23D", "#FFF1C4") },
    { Icon: IdIcon, label: t.contacts.bin, value: <span className="tabular-nums">{site.bin}</span>, color: "text-[#1C6748]", s: sphere("#5CCB9A", "#DDF6EA") },
  ];

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[linear-gradient(180deg,#F3F0FF_0%,#E6E9FF_55%,#CDD3FA_100%)] pb-[clamp(4rem,8vw,6.5rem)] short:pb-[clamp(3.5rem,9vh,4.5rem)]"
    >
      <div className="decor-layer">
        <StarField count={30} seed={77} color="#8C93E8" accent="#FFC23D" className="opacity-60" />
        <Glow className="-right-24 -top-10 size-96" color="rgb(140 200 245 / 0.45)" />
        <Glow className="-left-24 bottom-0 size-96" color="rgb(255 215 106 / 0.3)" />
        <Deco className="-right-3 top-10 w-20 sm:w-24" anim="drift">
          <Cloud />
        </Deco>
        <Deco className="left-3 top-8 w-10 sm:left-[5%] sm:w-14" anim="sway">
          <Saturn color="#C9BAF4" ring="#FFD76A" />
        </Deco>
        <Deco className="bottom-24 left-2 w-6" anim="float">
          <Planet color="#9EE3C3" />
        </Deco>
        <Deco className="right-[30%] top-6 hidden w-3 md:block" anim="twinkle">
          <Sparkle color="#6FB4F2" />
        </Deco>
        <Deco className="right-[6%] bottom-28 w-3.5" anim="twinkle" delay={-1.2}>
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} lead={t.contacts.lead} tone="mint" />

        <div className="grid items-stretch gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
          <Stagger
            as="ul"
            gap={0.06}
            className="grid content-start gap-1.5 rounded-[30px] bg-white/85 p-3 shadow-[0_0_0_6px_rgb(255_255_255/0.45),0_24px_50px_-30px_rgb(63_67_166/0.7)] ring-1 ring-white backdrop-blur-md sm:p-4"
          >
            {rows.map(({ Icon, label, value, color, s }) => (
              <StaggerItem as="li" key={label} className="group flex items-start gap-3 rounded-2xl p-2 transition-colors duration-300 hover:bg-[#F4F6FF] sm:p-2.5">
                <span className={`planet-bubble grid size-10 shrink-0 place-items-center rounded-full ${color} transition-transform duration-500 ease-bounce group-hover:-rotate-12 group-hover:scale-110`} style={s}>
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-[0.74rem] font-extrabold uppercase tracking-[0.1em] text-ink-soft">{label}</p>
                  <div className="mt-0.5 break-words text-[0.96rem] font-semibold leading-snug text-ink">{value}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          {/* Быстрая связь — маленькое ночное небо */}
          <Reveal
            delay={0.1}
            className="relative isolate overflow-hidden rounded-[30px] bg-[linear-gradient(160deg,#2B2F86_0%,#4347AE_55%,#6B6FD6_100%)] p-4 text-white shadow-[0_0_0_6px_rgb(255_255_255/0.45),0_0_50px_-14px_rgb(111_116_222/0.9),0_26px_50px_-28px_rgb(38_42_114/0.9)] sm:p-5"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <StarField count={40} seed={88} />
              <Glow className="-right-10 -top-10 size-56" color="rgb(255 222 130 / 0.35)" />
              <GlowMoon className="right-5 top-5 w-9" />
              <Comet className="left-[6%] top-[10%]" delay={-6} />
              <Deco className="bottom-3 right-4 w-20 opacity-70">
                <Constellation />
              </Deco>
            </div>
            <div className="flex items-center gap-3 pr-10">
              <span className="relative grid shrink-0 place-items-center rounded-[22px] bg-white/12 p-1.5 ring-1 ring-white/25">
                <MapPinScene className="w-20 sm:w-24" />
              </span>
              <div>
                <h3 className="font-display text-xl font-black text-white text-glow">{t.contacts.actionsTitle}</h3>
                <p className="text-[0.92rem] text-white/85">{t.contacts.actionsText}</p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-1 gap-2.5 xs:grid-cols-2">
              <ButtonLink href={site.phone.href} icon={<PhoneIcon />} size="lg" className="w-full xs:col-span-2">
                {t.contacts.call}
              </ButtonLink>
              <ButtonLink href={site.whatsapp} external externalLabel={t.a11y.newTab} variant="whatsapp" icon={<WhatsAppIcon />} size="lg" className="w-full xs:col-span-2">
                {t.contacts.whatsapp}
              </ButtonLink>
              <ButtonLink href={site.instagram} external externalLabel={t.a11y.newTab} variant="glass" icon={<InstagramIcon />} size="lg" className="w-full">
                {t.contacts.instagram}
              </ButtonLink>
              <ButtonLink href={site.twoGis} external externalLabel={t.a11y.newTab} variant="glass" icon={<MapIcon />} size="lg" className="w-full">
                {t.contacts.twoGis}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
