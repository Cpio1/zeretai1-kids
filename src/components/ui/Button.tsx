import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost" | "lilac";

const variants: Record<Variant, string> = {
  primary:
    "bg-sun text-ink shadow-[0_8px_0_-2px_#f0b93a,0_14px_24px_-10px_rgb(240_185_58/0.7)] hover:shadow-[0_10px_0_-2px_#f0b93a,0_18px_28px_-10px_rgb(240_185_58/0.7)] active:shadow-[0_3px_0_-1px_#f0b93a]",
  secondary:
    "bg-white text-ink ring-2 ring-sky/70 shadow-[0_8px_20px_-12px_rgb(41_59_96/0.4)] hover:ring-sky",
  whatsapp:
    "bg-wa text-white shadow-[0_8px_0_-2px_#0b5e35,0_14px_24px_-12px_rgb(18_128_74/0.6)] active:shadow-[0_3px_0_-1px_#0b5e35]",
  lilac:
    "bg-lilac/70 text-ink ring-1 ring-lilac hover:bg-lilac",
  ghost: "bg-white/70 text-ink ring-1 ring-ink/10 hover:bg-white",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  icon?: ReactNode;
  size?: "md" | "lg";
  external?: boolean;
  externalLabel?: string;
};

/**
 * Кнопка-ссылка. Анимация: подъём при наведении (anticipation),
 * «сжатие» при нажатии (squash) и мягкий возврат (slow in / slow out).
 */
export function ButtonLink({
  variant = "primary",
  icon,
  size = "md",
  external,
  externalLabel,
  className = "",
  children,
  ...rest
}: Props) {
  const sizes = size === "lg" ? "min-h-13 px-6 text-base" : "min-h-11 px-5 text-[0.95rem]";
  return (
    <a
      {...rest}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex select-none items-center justify-center gap-2 rounded-full font-display font-extrabold leading-tight transition-[transform,box-shadow,background-color] duration-300 ease-soft hover:-translate-y-0.5 active:translate-y-0.5 active:scale-[0.97] active:duration-100 ${sizes} ${variants[variant]} ${className}`}
    >
      {icon && <span className="grid size-5 shrink-0 place-items-center [&>svg]:size-5">{icon}</span>}
      <span>{children}</span>
      {external && externalLabel && <span className="sr-only"> ({externalLabel})</span>}
    </a>
  );
}
