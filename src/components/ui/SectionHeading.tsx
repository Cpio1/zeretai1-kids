import { Reveal } from "./Reveal";
import { Sparkle } from "../decor/Decor";

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "center",
  tone = "sky",
}: {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  align?: "center" | "left";
  tone?: "sky" | "sun" | "lilac" | "mint" | "peach";
}) {
  const tones = {
    sky: "bg-cloud text-[#245b92]",
    sun: "bg-butter text-[#7a5600]",
    lilac: "bg-[#ece6ff] text-[#5a44a8]",
    mint: "bg-[#dcf5ea] text-[#1f6b4c]",
    peach: "bg-[#ffe6d4] text-[#8a4a1c]",
  }[tone];
  const centered = align === "center";
  return (
    <Reveal as="header" className={`relative z-10 mb-6 short:mb-5 sm:mb-8 ${centered ? "mx-auto max-w-2xl text-center" : "max-w-xl"}`}>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[0.8rem] font-bold uppercase tracking-wider ${tones}`}>
        <Sparkle className="size-3" color="currentColor" />
        {eyebrow}
      </span>
      <h2 id={id} className="h-section mt-2.5 text-ink">
        {title}
      </h2>
      {lead && <p className="mt-2 text-[0.98rem] text-ink-soft sm:text-base">{lead}</p>}
    </Reveal>
  );
}
