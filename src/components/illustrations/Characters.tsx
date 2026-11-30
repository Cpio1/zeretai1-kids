/** Оригинальные SVG-персонажи групп и иллюстрации разделов. */

type P = { className?: string };
const base = { "aria-hidden": true, focusable: false } as const;

function Face({ cx, cy, s = 1, cheeks = "#FF9BB3" }: { cx: number; cy: number; s?: number; cheeks?: string }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle cx="-7" cy="-2" r="2.4" fill="#293B60" />
      <circle cx="7" cy="-2" r="2.4" fill="#293B60" />
      <circle cx="-6.3" cy="-2.8" r=".8" fill="#fff" />
      <circle cx="7.7" cy="-2.8" r=".8" fill="#fff" />
      <path d="M-4 4c2 2.6 6 2.6 8 0" stroke="#293B60" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <ellipse cx="-11" cy="3" rx="3" ry="1.9" fill={cheeks} opacity=".7" />
      <ellipse cx="11" cy="3" rx="3" ry="1.9" fill={cheeks} opacity=".7" />
    </g>
  );
}

export function Bee({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 120 110" className={className}>
      <g className="origin-[60px_40px] group-hover:animate-[sway_1.2s_ease-in-out_infinite]">
        <ellipse cx="44" cy="34" rx="16" ry="22" transform="rotate(-28 44 34)" fill="#EAF6FF" stroke="#9ccff3" strokeWidth="2" />
        <ellipse cx="76" cy="34" rx="16" ry="22" transform="rotate(28 76 34)" fill="#EAF6FF" stroke="#9ccff3" strokeWidth="2" />
      </g>
      <path d="M50 30c-3-8-8-12-13-12M70 30c3-8 8-12 13-12" stroke="#293B60" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="37" cy="18" r="3.6" fill="#293B60" />
      <circle cx="83" cy="18" r="3.6" fill="#293B60" />
      <path d="M96 70l12 3-12 4z" fill="#293B60" />
      <ellipse cx="60" cy="70" rx="38" ry="30" fill="#FFD76A" stroke="#f0b93a" strokeWidth="2" />
      <path d="M72 42.5c6 7 8 17.5 7.4 27.5S75 90 69 97" stroke="#293B60" strokeWidth="8" fill="none" strokeLinecap="round" opacity=".9" />
      <path d="M88 50c4 6 5.4 13 5 20s-2.6 13-6.4 18" stroke="#293B60" strokeWidth="7" fill="none" strokeLinecap="round" opacity=".9" />
      <Face cx={44} cy={68} s={1.05} />
    </svg>
  );
}

export function StarBuddy({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 120 110" className={className}>
      <path
        d="M60 6c2.6 0 4.8 1.5 5.9 3.8l11 23.4 25.5 3.5c5.3.8 7.4 7.3 3.5 11L87.6 65.4l4.5 25.3c.9 5.3-4.6 9.3-9.3 6.8L60 85.3 37.2 97.5c-4.7 2.5-10.2-1.5-9.3-6.8l4.5-25.3L14 47.7c-3.9-3.7-1.8-10.2 3.5-11L43 33.2 54 9.8C55.2 7.5 57.4 6 60 6z"
        fill="#FFE27F"
        stroke="#f2b93b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M44 40c4-6 10-9 16-9" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
      <Face cx={60} cy={58} s={1.15} />
    </svg>
  );
}

export function Gnome({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 120 110" className={className}>
      <ellipse cx="60" cy="104" rx="34" ry="4" fill="#293B60" opacity=".08" />
      <path d="M32 100c0-16 12-26 28-26s28 10 28 26z" fill="#8CC8F5" />
      <path d="M52 100V86h16v14" fill="#6aa8dc" opacity=".5" />
      <path d="M60 6c-8 6-26 30-30 50h60C86 38 74 16 60 6z" fill="#9B84E8" />
      <path d="M60 6c6 4 18 20 24 38" stroke="#b9a8f4" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="8" r="5" fill="#FFD76A" />
      <rect x="26" y="50" width="68" height="12" rx="6" fill="#7f69d6" />
      <circle cx="60" cy="68" r="17" fill="#FFD9C2" />
      <path d="M38 70c2 18 12 26 22 26s20-8 22-26c-6 6-14 8-22 8s-16-2-22-8z" fill="#fff" stroke="#e7eef8" strokeWidth="1.5" />
      <circle cx="60" cy="74" r="4.4" fill="#FFB4A2" />
      <circle cx="53" cy="66" r="2.2" fill="#293B60" />
      <circle cx="67" cy="66" r="2.2" fill="#293B60" />
      <ellipse cx="47" cy="72" rx="2.6" ry="1.6" fill="#FF9BB3" opacity=".7" />
      <ellipse cx="73" cy="72" rx="2.6" ry="1.6" fill="#FF9BB3" opacity=".7" />
      <path d="M56 81c2.6 1.6 5.4 1.6 8 0" stroke="#293B60" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function CuriousRocket({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 120 110" className={className}>
      <path d="M86 18c0-6 4.6-10 10-10s10 4 10 9c0 6-7 7-7 13" stroke="#F08A5D" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="99" cy="38" r="2.8" fill="#F08A5D" />
      <path d="M44 74L28 88l4-22zM76 74l16 14-4-22z" fill="#F08A5D" />
      <path d="M60 6c18 12 26 32 23 58l-6 16H43l-6-16C34 38 42 18 60 6z" fill="#fff" stroke="#f3c3a6" strokeWidth="2" />
      <path d="M60 6c7.6 5 13 12 16.4 20H43.6C47 18 52.4 11 60 6z" fill="#FFB27D" />
      <circle cx="60" cy="48" r="13" fill="#DCEEFF" stroke="#8CC8F5" strokeWidth="3" />
      <Face cx={60} cy={49} s={0.62} />
      <path d="M50 82c2 10 5 16 10 22 5-6 8-12 10-22z" fill="#FFD76A" />
      <path d="M55 82c1 6 3 10 5 13 2-3 4-7 5-13z" fill="#FFB27D" />
    </svg>
  );
}

/* ——— Питание ——— */

export function Porridge({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 100 80" className={className}>
      <path d="M38 14c-4 5 4 7 0 12M50 10c-4 5 4 7 0 12M62 14c-4 5 4 7 0 12" stroke="#c9d6ea" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="40" rx="36" ry="9" fill="#FFF0C9" />
      <circle cx="40" cy="38" r="3" fill="#FF8FA3" />
      <circle cx="58" cy="37" r="3.4" fill="#9B84E8" />
      <circle cx="50" cy="41" r="2.6" fill="#FF8FA3" />
      <path d="M14 40h72c0 18-16 30-36 30S14 58 14 40z" fill="#8CC8F5" />
      <path d="M22 50c6 8 16 12 28 12" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
      <path d="M68 30l20-22" stroke="#d9a46a" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Fruits({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 100 80" className={className}>
      <path d="M58 22c8-12 24-12 32-4-6 10-22 12-32 4z" fill="#FFD76A" stroke="#efb93a" strokeWidth="1.5" />
      <path d="M60 70c-14 0-22-12-22-24s8-20 17-20c4 0 6 2 8 2s4-2 8-2c9 0 17 8 17 20s-8 24-22 24c-2 0-4-1-6-1z" fill="#FF8C8C" transform="translate(-16 0)" />
      <path d="M48 26c0-6 2-10 6-12" stroke="#7a5a3a" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M50 20c6-6 12-6 16-4-4 6-10 8-16 4z" fill="#7ed3a8" />
      <circle cx="74" cy="56" r="14" fill="#FFB062" />
      <circle cx="70" cy="51" r="3" fill="#fff" opacity=".5" />
      <path d="M32 40c-2 6-1 12 2 16" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export function HotPlate({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 100 80" className={className}>
      <path d="M36 12c-4 5 4 7 0 12M50 8c-4 5 4 7 0 12M64 12c-4 5 4 7 0 12" stroke="#c9d6ea" strokeWidth="3" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="54" rx="44" ry="18" fill="#fff" stroke="#d6e4f5" strokeWidth="2" />
      <ellipse cx="50" cy="52" rx="32" ry="11" fill="#EAF4FF" />
      <ellipse cx="40" cy="49" rx="13" ry="7" fill="#FFE3A3" />
      <ellipse cx="60" cy="50" rx="10" ry="6" fill="#F7A072" />
      <circle cx="54" cy="56" r="3" fill="#7ed3a8" />
      <circle cx="62" cy="57" r="2.4" fill="#7ed3a8" />
      <circle cx="35" cy="55" r="2.4" fill="#FF8C8C" />
    </svg>
  );
}

export function CupSnack({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 100 80" className={className}>
      <path d="M30 12c-3 4 3 6 0 10M40 10c-3 4 3 6 0 10" stroke="#c9d6ea" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M52 40h7a9 9 0 0 1 0 18h-5" stroke="#C9BAF4" strokeWidth="5" fill="none" />
      <path d="M16 30h40v22c0 10-8 18-18 18h-4c-10 0-18-8-18-18z" fill="#C9BAF4" />
      <path d="M22 36v14c0 6 4 10 10 10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".55" />
      <ellipse cx="36" cy="30" rx="20" ry="4" fill="#b2a0ee" />
      <circle cx="78" cy="58" r="15" fill="#F2C27B" stroke="#e0a65a" strokeWidth="2" />
      <circle cx="73" cy="54" r="2" fill="#8a5a36" />
      <circle cx="82" cy="52" r="1.8" fill="#8a5a36" />
      <circle cx="80" cy="62" r="2" fill="#8a5a36" />
      <circle cx="72" cy="63" r="1.6" fill="#8a5a36" />
    </svg>
  );
}

/* ——— Документы ——— */

export function DocsFolder({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 160 130" className={className}>
      <ellipse cx="80" cy="122" rx="56" ry="5" fill="#293B60" opacity=".08" />
      <path d="M22 34c0-5 4-9 9-9h30l10 10h58c5 0 9 4 9 9v8H22z" fill="#8f78e0" />
      <g transform="rotate(-8 60 50)">
        <rect x="40" y="18" width="56" height="70" rx="8" fill="#fff" stroke="#d9e4f4" strokeWidth="2" />
        <rect x="50" y="32" width="34" height="5" rx="2.5" fill="#C9BAF4" />
        <rect x="50" y="44" width="26" height="4" rx="2" fill="#DCEEFF" />
        <rect x="50" y="54" width="30" height="4" rx="2" fill="#DCEEFF" />
      </g>
      <g transform="rotate(7 100 50)">
        <rect x="70" y="20" width="56" height="70" rx="8" fill="#fff" stroke="#d9e4f4" strokeWidth="2" />
        <rect x="80" y="34" width="30" height="5" rx="2.5" fill="#FFD76A" />
        <rect x="80" y="46" width="34" height="4" rx="2" fill="#DCEEFF" />
        <rect x="80" y="56" width="22" height="4" rx="2" fill="#DCEEFF" />
      </g>
      <path d="M18 58c-.6-5 3-9 8-9h108c5 0 8.6 4 8 9l-6 52c-.5 4.6-4.4 8-9 8H33c-4.6 0-8.5-3.4-9-8z" fill="#C9BAF4" />
      <path d="M30 66h100" stroke="#fff" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
      <path
        d="M80 74l3.8 7.8 8.6 1.2-6.2 6 1.5 8.6L80 93.5l-7.7 4.1 1.5-8.6-6.2-6 8.6-1.2z"
        fill="#FFD76A"
        stroke="#f0b93a"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ——— Главный экран: иллюстрация-заглушка ——— */

export function HeroScene({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 400 400" className={className}>
      <defs>
        <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bcdcfa" />
          <stop offset="1" stopColor="#EAF5FF" />
        </linearGradient>
        <linearGradient id="heroHill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfead8" />
          <stop offset="1" stopColor="#a5dcc4" />
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#heroSky)" />
      <circle cx="312" cy="92" r="34" fill="#FFE59A" />
      <circle cx="312" cy="92" r="48" fill="#FFE59A" opacity=".35" />
      <g fill="#fff">
        <path d="M60 120c-12 0-20-8-20-17s8-17 20-17c3-11 13-18 24-18 13 0 23 9 25 20 10 0 18 7 18 16s-8 16-18 16z" />
        <path d="M232 70c-9 0-15-6-15-13s6-13 15-13c2-8 10-14 18-14 10 0 17 7 19 15 7 0 13 5 13 12s-6 13-13 13z" opacity=".9" />
      </g>
      <path d="M0 300c70-40 150-46 220-28s120 10 180-14v142H0z" fill="url(#heroHill)" />
      {/* домик-садик */}
      <g transform="translate(120 170)">
        <rect x="14" y="66" width="132" height="98" rx="14" fill="#FFFDF7" stroke="#d6e4f5" strokeWidth="3" />
        <path d="M0 76L80 10l80 66c3 2.6 1 7-3 7H3c-4 0-6-4.4-3-7z" fill="#C9BAF4" />
        <path d="M80 10l80 66" stroke="#b09ce9" strokeWidth="5" strokeLinecap="round" />
        <path d="M80 26l4 8.4 9.2 1.3-6.6 6.4 1.6 9.2L80 47l-8.2 4.3 1.6-9.2-6.6-6.4 9.2-1.3z" fill="#FFD76A" stroke="#f0b93a" strokeWidth="1.5" strokeLinejoin="round" />
        <rect x="30" y="96" width="30" height="28" rx="8" fill="#8CC8F5" />
        <rect x="100" y="96" width="30" height="28" rx="8" fill="#8CC8F5" />
        <path d="M45 96v28M30 110h30M115 96v28M100 110h30" stroke="#fff" strokeWidth="3" />
        <path d="M64 164v-34a16 16 0 0 1 32 0v34z" fill="#FFB27D" />
        <circle cx="89" cy="148" r="2.6" fill="#fff" />
      </g>
      <g transform="translate(46 262)">
        <path d="M14 46V24" stroke="#8a6a4a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="14" cy="16" r="16" fill="#7ed3a8" />
      </g>
      <g transform="translate(316 252)">
        <path d="M14 56V30" stroke="#8a6a4a" strokeWidth="5" strokeLinecap="round" />
        <circle cx="14" cy="20" r="20" fill="#7ed3a8" />
        <circle cx="8" cy="14" r="3" fill="#FF8C8C" />
        <circle cx="20" cy="24" r="3" fill="#FF8C8C" />
      </g>
      <g fill="#fff">
        <circle cx="40" cy="40" r="2" />
        <circle cx="180" cy="30" r="1.6" />
        <circle cx="370" cy="170" r="2" />
        <circle cx="140" cy="60" r="1.4" />
      </g>
    </svg>
  );
}

/* ——— Контакты: метка на карте ——— */

export function MapPinScene({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 160 120" className={className}>
      <path d="M8 96c30-18 50-8 72-12s46-22 72-10v40H8z" fill="#BFEAD8" />
      <path d="M20 104c26-10 56-4 120-18" stroke="#fff" strokeWidth="5" strokeDasharray="10 9" strokeLinecap="round" fill="none" />
      <ellipse cx="80" cy="96" rx="16" ry="4" fill="#293B60" opacity=".12" />
      <path d="M80 94S52 64 52 42a28 28 0 0 1 56 0c0 22-28 52-28 52z" fill="#FF8FA3" />
      <circle cx="80" cy="42" r="14" fill="#fff" />
      <path d="M80 33l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L80 47.5l-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z" fill="#FFD76A" stroke="#f0b93a" strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}
