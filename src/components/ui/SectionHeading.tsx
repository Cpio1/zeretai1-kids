import { Reveal } from "./Reveal";
import { Sparkle, Star } from "../decor/Decor";

type Tone = "sky" | "sun" | "lilac" | "mint" | "peach";

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "center",
  tone = "sky",
  dark = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  tone?: Tone;
  dark?: boolean;
}) {
  const tones: Record<Tone, string> = {
    sky: "from-[#DCEEFF] to-[#C7E2FF] text-[#1F5490] ring-[#A9D3F6] shadow-[0_6px_16px_-8px_rgb(80_150_230/0.6)]",
    sun: "from-[#FFF3C4] to-[#FFE08A] text-[#7A5200] ring-[#F5CF63] shadow-[0_6px_16px_-8px_rgb(240_180_40/0.6)]",
    lilac: "from-[#F0EAFF] to-[#DCD0FF] text-[#4E37A3] ring-[#C9B8F7] shadow-[0_6px_16px_-8px_rgb(123_95_208/0.55)]",
    mint: "from-[#E2F8EE] to-[#C6EEDC] text-[#1C6748] ring-[#A3E0C4] shadow-[0_6px_16px_-8px_rgb(40_160_110/0.5)]",
    peach: "from-[#FFEEDD] to-[#FFD9B8] text-[#86431A] ring-[#FFC79C] shadow-[0_6px_16px_-8px_rgb(240_140_70/0.5)]",
  };
  const centered = align === "center";
  const pill = dark
    ? "bg-white/12 text-[#FFE9A6] ring-white/30 backdrop-blur-sm shadow-[0_0_24px_-6px_rgb(255_215_106/0.5)]"
    : `bg-gradient-to-b ${tones[tone]}`;

  return (
    <Reveal as="header" className={`relative z-10 mb-6 short:mb-5 sm:mb-8 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"}`}>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[0.78rem] font-extrabold uppercase tracking-[0.12em] ring-1 ${pill}`}>
        <Sparkle className="size-3 animate-twinkle" color="currentColor" />
        {eyebrow}
      </span>
      <h2 id={id} className={`h-section relative mt-3 ${dark ? "text-white text-glow" : "text-cosmic"}`}>
        <span className={centered ? "relative inline-block" : undefined}>
          {centered && (
            <>
              <Star className="absolute -left-2 top-0 hidden size-4 -translate-x-full animate-twinkle sm:block" />
              <Sparkle className="absolute -right-2 bottom-1 hidden size-3.5 translate-x-full animate-twinkle [animation-delay:-1.4s] sm:block" color={dark ? "#fff" : "#B6A6F6"} />
            </>
          )}
          {title}
        </span>
      </h2>
      {lead && <p className={`mt-2.5 text-[0.98rem] sm:text-[1.04rem] ${dark ? "text-white/85" : "text-ink-soft"}`}>{lead}</p>}
    </Reveal>
  );
}
