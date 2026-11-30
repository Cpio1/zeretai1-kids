"use client";

import { useI18n } from "@/i18n/LanguageProvider";
import { site } from "@/config/site";
import { SectionHeading } from "../ui/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "../ui/Reveal";
import { ButtonLink } from "../ui/Button";
import { BuildingIcon, ClockIcon, IdIcon, InstagramIcon, MapIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "../ui/Icons";
import { Cloud, Deco, Planet, Saturn, Sparkle, Star } from "../decor/Decor";
import { MapPinScene } from "../illustrations/Characters";

export function Contacts() {
  const { t, lang } = useI18n();

  const rows = [
    { Icon: BuildingIcon, label: t.contacts.legal, value: site.legalName, tone: "bg-[#ece6ff] text-[#5a44a8]" },
    { Icon: PinIcon, label: t.contacts.address, value: site.address[lang], tone: "bg-[#ffe3ec] text-[#c2416b]" },
    {
      Icon: PhoneIcon,
      label: t.contacts.phone,
      value: (
        <a href={site.phone.href} className="font-display text-[1.05rem] font-black text-ink underline decoration-sun decoration-[3px] underline-offset-4 hover:decoration-[#f0b93a]">
          {site.phone.display}
        </a>
      ),
      tone: "bg-cloud text-[#2a6aa8]",
    },
    { Icon: ClockIcon, label: t.contacts.hours, value: site.hours, tone: "bg-butter text-[#8a6100]" },
    { Icon: IdIcon, label: t.contacts.bin, value: <span className="tabular-nums">{site.bin}</span>, tone: "bg-[#dcf5ea] text-[#1f7a55]" },
  ];

  return (
    <section
      id="contacts"
      aria-labelledby="contacts-title"
      className="screen-fit section-pad relative isolate overflow-x-clip bg-[radial-gradient(70%_60%_at_100%_0%,#e6f2ff_0%,transparent_60%),radial-gradient(60%_50%_at_0%_100%,#fff3d6_0%,transparent_60%)] bg-milk pb-[clamp(3.5rem,6vw,5rem)]"
    >
      <div className="decor-layer">
        <Deco className="right-[-10px] top-10 w-20 sm:w-24" anim="drift">
          <Cloud color="#e3f1ff" />
        </Deco>
        <Deco className="left-3 top-8 w-10 sm:left-[5%] sm:w-14" anim="sway">
          <Saturn color="#C9BAF4" ring="#FFD76A" />
        </Deco>
        <Deco className="bottom-24 left-2 w-6" anim="float">
          <Planet color="#BFEAD8" />
        </Deco>
        <Deco className="right-[30%] top-6 hidden w-3 md:block" anim="twinkle">
          <Sparkle color="#8CC8F5" />
        </Deco>
        <Deco className="right-[6%] bottom-28 w-3.5" anim="twinkle" delay={-1.2}>
          <Star />
        </Deco>
      </div>

      <div className="container-x relative z-10">
        <SectionHeading id="contacts-title" eyebrow={t.contacts.eyebrow} title={t.contacts.title} lead={t.contacts.lead} tone="mint" />

        <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-6">
          <Stagger as="ul" gap={0.06} className="grid gap-2.5 rounded-[28px] bg-white/85 p-3 shadow-card ring-1 ring-sky/40 sm:p-4">
            {rows.map(({ Icon, label, value, tone }) => (
              <StaggerItem as="li" key={label} className="flex items-start gap-3 rounded-2xl p-2 sm:p-2.5">
                <span className={`grid size-10 shrink-0 place-items-center rounded-2xl ${tone}`}>
                  <Icon className="size-5" />
                </span>
                <div className="min-w-0 pt-0.5">
                  <p className="text-[0.78rem] font-bold uppercase tracking-wider text-ink-soft">{label}</p>
                  <div className="mt-0.5 break-words text-[0.96rem] font-semibold leading-snug text-ink">{value}</div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#dceeff] via-[#e8e2ff] to-[#fff0d1] p-4 shadow-card ring-1 ring-sky/40 sm:p-5">
            <div className="flex items-center gap-3">
              <MapPinScene className="w-24 shrink-0 sm:w-28" />
              <div>
                <h3 className="font-display text-lg font-black text-ink">{t.contacts.actionsTitle}</h3>
                <p className="text-[0.92rem] text-ink-soft">{t.contacts.actionsText}</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-2.5 xs:grid-cols-2">
              <ButtonLink href={site.phone.href} icon={<PhoneIcon />} size="lg" className="w-full xs:col-span-2">
                {t.contacts.call}
              </ButtonLink>
              <ButtonLink href={site.whatsapp} external externalLabel={t.a11y.newTab} variant="whatsapp" icon={<WhatsAppIcon />} size="lg" className="w-full xs:col-span-2">
                {t.contacts.whatsapp}
              </ButtonLink>
              <ButtonLink
                href={site.instagram}
                external
                externalLabel={t.a11y.newTab}
                variant="secondary"
                icon={<InstagramIcon className="text-[#c13584]" />}
                size="lg"
                className="w-full"
              >
                {t.contacts.instagram}
              </ButtonLink>
              <ButtonLink href={site.twoGis} external externalLabel={t.a11y.newTab} variant="secondary" icon={<MapIcon className="text-[#1f7a55]" />} size="lg" className="w-full">
                {t.contacts.twoGis}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
