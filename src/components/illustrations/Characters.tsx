/** SVG-иллюстрации разделов (главный экран, документы, контакты). */

type P = { className?: string };
const base = { "aria-hidden": true, focusable: false } as const;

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
