/**
 * Декоративные SVG «Звёздной страны». Все элементы aria-hidden,
 * размер задаётся через className (width), высота — по viewBox.
 */

type P = { className?: string; color?: string; style?: React.CSSProperties };

const svgBase = { "aria-hidden": true, focusable: false } as const;

export function Cloud({ className, color = "#fff", variant = 1, style }: P & { variant?: 1 | 2 | 3 }) {
  const paths: Record<number, string> = {
    1: "M22 52c-9 0-16-6.5-16-14.5S13 23 22 23c1.6-10 10.5-17 21-17 9.6 0 17.7 6 20.3 14.3C65 20 67 19.6 69 19.6c10 0 18 7.6 18 17S79 52 69 52H22z",
    2: "M16 46C8 46 2 40.5 2 34s6-12 14-12c.8 0 1.6 0 2.4.2C21 13 29.5 6 40 6c8.6 0 16 4.8 19.6 11.8 1.8-.5 3.6-.8 5.4-.8 9.4 0 17 7 17 15.4 0 .9-.1 1.8-.3 2.6C87.4 36.6 91 40 91 44c0 1-.2 2-.6 2H16z",
    3: "M12 40C6 40 1 35.5 1 30s5-10 11-10c1 0 2 .1 3 .4C17.4 12 25 6 34 6c7 0 13 3.6 16.4 9 2.2-1.3 4.8-2 7.6-2 8.3 0 15 6.3 15 14 0 .5 0 1-.1 1.5 4.6 1 8.1 4.8 8.1 9.5H12z",
  };
  return (
    <svg {...svgBase} viewBox="0 0 92 56" className={className} style={style}>
      <path d={paths[variant]} fill={color} />
      <path d={paths[variant]} fill="url(#cloudShade)" opacity=".5" />
      <defs>
        <linearGradient id="cloudShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#b9dcf7" stopOpacity=".8" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Star({ className, color = "#FFD76A", style }: P) {
  return (
    <svg {...svgBase} viewBox="0 0 24 24" className={className} style={style}>
      <path
        d="M12 2.6c.5 0 .9.3 1.1.7l2.2 4.6 5 .7c1 .1 1.4 1.3.7 2l-3.7 3.5.9 5c.2 1-.9 1.7-1.8 1.3L12 18l-4.5 2.4c-.9.5-2-.3-1.8-1.3l.9-5-3.7-3.5c-.7-.7-.3-1.9.7-2l5-.7 2.2-4.6c.2-.4.6-.7 1.2-.7z"
        fill={color}
        stroke="#f2b93b"
        strokeWidth=".8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Sparkle({ className, color = "#fff", style }: P) {
  return (
    <svg {...svgBase} viewBox="0 0 24 24" className={className} style={style}>
      <path d="M12 1c.6 5.4 3.1 9.4 11 11-7.9 1.6-10.4 5.6-11 11-.6-5.4-3.1-9.4-11-11 7.9-1.6 10.4-5.6 11-11z" fill={color} />
    </svg>
  );
}

export function Moon({ className, color = "#FFE08F", style }: P) {
  return (
    <svg {...svgBase} viewBox="0 0 40 40" className={className} style={style}>
      <path d="M26 4.5A16.5 16.5 0 1 0 35.5 30 13.5 13.5 0 0 1 26 4.5z" fill={color} />
      <circle cx="15" cy="17" r="2.2" fill="#f3c65a" opacity=".55" />
      <circle cx="19" cy="27" r="1.4" fill="#f3c65a" opacity=".55" />
    </svg>
  );
}

export function Planet({ className, color = "#C9BAF4", style }: P) {
  return (
    <svg {...svgBase} viewBox="0 0 40 40" className={className} style={style}>
      <circle cx="20" cy="20" r="15" fill={color} />
      <path d="M8 26c6 3 18 3 26-4" stroke="#fff" strokeOpacity=".45" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="14" cy="15" r="2.6" fill="#fff" opacity=".5" />
      <circle cx="25" cy="12" r="1.5" fill="#fff" opacity=".45" />
    </svg>
  );
}

export function Saturn({ className, color = "#FFC08A", ring = "#8CC8F5", style }: P & { ring?: string }) {
  return (
    <svg {...svgBase} viewBox="0 0 60 40" className={className} style={style}>
      <path d="M8 27c-4 3.5-4.6 6.3-1.6 7.3 5.6 1.8 22-4 34-11.6 9.6-6 15.4-12 13-14-1.4-1.2-5-.4-9.6 1.8" stroke={ring} strokeWidth="3.4" fill="none" strokeLinecap="round" />
      <circle cx="30" cy="20" r="12" fill={color} />
      <path d="M19 24c6 2 15 .5 22-4" stroke="#fff" strokeOpacity=".5" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M41.6 17.2C49 12.8 53.4 8.8 53.4 8.8" stroke={ring} strokeWidth="3.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Rocket({ className, style }: P) {
  return (
    <svg {...svgBase} viewBox="0 0 40 48" className={className} style={style}>
      <path d="M14 34l-6 6 1-9z M26 34l6 6-1-9z" fill="#F7A072" />
      <path d="M20 3c7 5 10 13 9 24l-3 8H14l-3-8C10 16 13 8 20 3z" fill="#fff" stroke="#c8d8f0" strokeWidth="1" />
      <path d="M20 3c3 2.2 5.4 5 7 8.4H13c1.6-3.4 4-6.2 7-8.4z" fill="#FF8FA3" />
      <circle cx="20" cy="20" r="4.4" fill="#8CC8F5" stroke="#6aa8dc" strokeWidth="1.4" />
      <path d="M16 36c1 4 2.4 6.6 4 9 1.6-2.4 3-5 4-9z" fill="#FFD76A" />
    </svg>
  );
}

export function Rainbow({ className, style }: P) {
  const arcs = ["#FFB4A2", "#FFD76A", "#BFEAD8", "#8CC8F5", "#C9BAF4"];
  return (
    <svg {...svgBase} viewBox="0 0 80 44" className={className} style={style}>
      {arcs.map((c, i) => {
        const r = 34 - i * 5;
        return <path key={c} d={`M${40 - r} 42a${r} ${r} 0 0 1 ${r * 2} 0`} stroke={c} strokeWidth="5" fill="none" strokeLinecap="round" />;
      })}
    </svg>
  );
}

export function Constellation({ className, color = "#fff", style }: P) {
  const pts: [number, number][] = [[6, 30], [22, 18], [38, 24], [52, 8], [66, 16], [74, 34]];
  return (
    <svg {...svgBase} viewBox="0 0 80 40" className={className} style={style}>
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={color} strokeOpacity=".7" strokeWidth="1" strokeDasharray="2 3" />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 2 ? 2.2 : 1.6} fill={color} />
      ))}
    </svg>
  );
}

export function Heart({ className, color = "#FF9BB3", style }: P) {
  return (
    <svg {...svgBase} viewBox="0 0 24 24" className={className} style={style}>
      <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill={color} />
    </svg>
  );
}

/** Плавная волнистая граница секции. Ставится внутрь секции абсолютно (top/bottom). */
export function Wave({
  className = "",
  color,
  variant = 1,
  flip = false,
}: {
  className?: string;
  color: string;
  variant?: 1 | 2 | 3;
  flip?: boolean;
}) {
  const d: Record<number, string> = {
    1: "M0 40V22c120 18 240 22 360 10S600 0 720 4s240 30 360 30 240-16 360-22V40z",
    2: "M0 40V16c90 14 200 22 320 14s230-26 380-24 250 30 400 28 210-14 340-20V40z",
    3: "M0 40V26c160-8 260-22 420-20s250 24 400 22 240-20 360-22 180 8 260 14V40z",
  };
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 h-[clamp(18px,3vw,40px)] w-full ${flip ? "top-0 rotate-180" : "bottom-0"} ${className}`}
    >
      <path d={d[variant]} fill={color} />
    </svg>
  );
}

/** Позиционированная обёртка для декора с необязательной анимацией. */
export function Deco({
  className,
  children,
  anim,
  delay,
}: {
  className: string;
  children: React.ReactNode;
  anim?: "drift" | "twinkle" | "sway" | "float" | "bob" | "glow";
  delay?: number;
}) {
  const a = anim ? { drift: "animate-drift", twinkle: "animate-twinkle", sway: "animate-sway", float: "animate-float", bob: "animate-bob", glow: "animate-glow" }[anim] : "";
  return (
    <span aria-hidden className={`absolute block ${a} ${className}`} style={delay ? { animationDelay: `${delay}s` } : undefined}>
      {children}
    </span>
  );
}

/* ————————————————————————————————————————————————————————————————
 * «Звёздная страна»: звёздное небо, кометы, орбиты, облачные гряды, сияние.
 * Всё — лёгкие SVG/CSS, анимируются только opacity/transform (без layout shift).
 * ———————————————————————————————————————————————————————————————— */

/** Детерминированный генератор — одинаковая картинка на сервере и в браузере. */
function seeded(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/**
 * Звёздное небо: точки разного размера в трёх слоях с разной фазой мерцания.
 * Позиции в %, радиус в px — звёзды не растягиваются на любой ширине.
 */
export function StarField({
  count = 70,
  seed = 7,
  color = "#fff",
  accent = "#FFE9A0",
  className = "",
}: {
  count?: number;
  seed?: number;
  color?: string;
  accent?: string;
  className?: string;
}) {
  const r = seeded(seed);
  const layers: { x: number; y: number; s: number; c: string }[][] = [[], [], []];
  for (let i = 0; i < count; i++) {
    const roll = r();
    layers[i % 3].push({
      x: +(r() * 100).toFixed(2),
      y: +(r() * 100).toFixed(2),
      s: roll > 0.92 ? 2 : roll > 0.65 ? 1.4 : 0.9,
      c: r() > 0.8 ? accent : color,
    });
  }
  return (
    <svg aria-hidden focusable="false" className={`absolute inset-0 h-full w-full ${className}`}>
      {layers.map((layer, li) => (
        <g key={li} className="animate-glimmer" style={{ animationDelay: `${-li * 1.35}s`, animationDuration: `${3.6 + li * 0.9}s` }}>
          {layer.map((p, i) => (
            <circle key={i} cx={`${p.x}%`} cy={`${p.y}%`} r={p.s} fill={p.c} />
          ))}
        </g>
      ))}
    </svg>
  );
}

/** Комета с мягким хвостом. Пролетает раз в ~11 секунд. */
export function Comet({ className = "", delay = 0, color = "#FFF6C8" }: { className?: string; delay?: number; color?: string }) {
  return (
    <span aria-hidden className={`absolute block w-[clamp(70px,9vw,120px)] animate-comet opacity-0 ${className}`} style={{ animationDelay: `${delay}s` }}>
      <svg viewBox="0 0 120 24" className="w-full overflow-visible">
        <defs>
          <linearGradient id="cometTail" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset=".7" stopColor="#E8E2FF" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff" stopOpacity=".95" />
          </linearGradient>
        </defs>
        <path d="M0 12 L106 8 Q112 12 106 16 Z" fill="url(#cometTail)" />
        <circle cx="108" cy="12" r="5" fill={color} />
        <circle cx="108" cy="12" r="10" fill={color} opacity=".25" />
      </svg>
    </span>
  );
}

/** Мягкое цветное сияние (размытое пятно). */
export function Glow({ className = "", color = "rgb(255 215 106 / 0.45)", pulse = false }: { className?: string; color?: string; pulse?: boolean }) {
  return (
    <span
      aria-hidden
      className={`absolute block rounded-full blur-3xl ${pulse ? "animate-glow" : ""} ${className}`}
      style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
    />
  );
}

/** Луна с ореолом. */
export function GlowMoon({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`absolute block ${className}`}>
      <span className="absolute -inset-[60%] animate-glow rounded-full bg-[radial-gradient(circle,rgb(255_236_160/0.55)_0%,transparent_65%)]" />
      <svg viewBox="0 0 60 60" className="relative w-full">
        <defs>
          <radialGradient id="moonFace" cx=".35" cy=".35" r=".8">
            <stop offset="0" stopColor="#FFF8D8" />
            <stop offset="1" stopColor="#FFD86B" />
          </radialGradient>
        </defs>
        <circle cx="30" cy="30" r="26" fill="url(#moonFace)" />
        <circle cx="21" cy="22" r="4.5" fill="#F4C65A" opacity=".45" />
        <circle cx="38" cy="36" r="6" fill="#F4C65A" opacity=".35" />
        <circle cx="26" cy="42" r="2.6" fill="#F4C65A" opacity=".45" />
        <path d="M19 31c2.2 2 5 2 7 0M34 25c1.6 1.4 3.6 1.4 5 0" stroke="#B98A2E" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".7" />
      </svg>
    </span>
  );
}

/** Пунктирная орбита с маленькой планетой, медленно вращается. */
export function Orbit({
  className = "",
  ring = "rgb(255 255 255 / 0.55)",
  planet = "#FFD76A",
  reverse = false,
  tilt = -18,
}: {
  className?: string;
  ring?: string;
  planet?: string;
  reverse?: boolean;
  tilt?: number;
}) {
  return (
    <span aria-hidden className={`pointer-events-none absolute block ${className}`} style={{ transform: `rotate(${tilt}deg)` }}>
      <span className="absolute inset-0 rounded-full border-2 border-dashed" style={{ borderColor: ring }} />
      <span className={`absolute inset-0 ${reverse ? "animate-orbit-rev" : "animate-orbit"}`}>
        <span
          className="absolute left-1/2 top-0 block size-[clamp(10px,1.4vw,16px)] -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ background: `radial-gradient(circle at 35% 35%, #fff, ${planet} 60%)`, boxShadow: `0 0 12px ${planet}` }}
        />
      </span>
    </span>
  );
}

/**
 * Облачная гряда — «воздушная волна» на стыке секций.
 * front — цвет следующей секции, back — полупрозрачный задний слой.
 */
export function CloudBank({
  front,
  back = "rgb(255 255 255 / 0.45)",
  flip = false,
  seed = 3,
  className = "",
}: {
  front: string;
  back?: string;
  flip?: boolean;
  seed?: number;
  className?: string;
}) {
  const make = (s: number, base: number, step: number) => {
    const r = seeded(s);
    let d = `M0 120 L0 ${base}`;
    let x = 0;
    while (x < 1440) {
      const w = step * (0.7 + r() * 0.7);
      const nx = Math.min(1440, x + w);
      const y = base + (r() - 0.5) * 14;
      const rad = (nx - x) * (0.52 + r() * 0.18);
      d += ` A${rad.toFixed(1)} ${rad.toFixed(1)} 0 0 1 ${nx.toFixed(1)} ${y.toFixed(1)}`;
      x = nx;
    }
    return d + " L1440 120 Z";
  };
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-0 z-[1] h-[clamp(34px,6vw,84px)] w-full ${flip ? "top-0 rotate-180" : "bottom-0"} ${className}`}
    >
      <path d={make(seed + 11, 70, 150)} fill={back} />
      <path d={make(seed, 92, 130)} fill={front} />
    </svg>
  );
}

/** Мягкая «туманность» из нескольких цветных пятен. */
export function Nebula({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute block rounded-[50%] opacity-70 blur-2xl ${className}`}
      style={{
        background:
          "radial-gradient(40% 50% at 30% 50%, rgb(255 168 214 / 0.55), transparent 70%), radial-gradient(45% 55% at 65% 45%, rgb(182 166 246 / 0.6), transparent 70%), radial-gradient(30% 40% at 55% 70%, rgb(140 200 245 / 0.5), transparent 70%)",
      }}
    />
  );
}

/** Радужное облачко. */
export function RainbowCloud({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden focusable="false" viewBox="0 0 90 56" className={className}>
      {["#FFB4A2", "#FFD76A", "#BFEAD8", "#8CC8F5", "#C9BAF4"].map((c, i) => (
        <path key={c} d={`M${14 + i * 5} 44a${31 - i * 5} ${31 - i * 5} 0 0 1 ${62 - i * 10} 0`} stroke={c} strokeWidth="5" fill="none" strokeLinecap="round" />
      ))}
      <path d="M4 50c-3 0-4-6 1-8 0-6 7-9 11-5 3-5 11-4 12 2 5 0 7 6 3 11z" fill="#fff" />
      <path d="M62 50c-3 0-4-6 1-8 0-6 7-9 11-5 3-5 11-4 12 2 5 0 7 6 3 11z" fill="#fff" />
    </svg>
  );
}
