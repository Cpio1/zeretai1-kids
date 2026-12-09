import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "whatsapp" | "ghost" | "lilac" | "glass" | "cosmic";

/*
 * Объёмные «конфетные» кнопки: градиент, блик сверху (inset), нижняя «толщина»
 * и цветное сияние при наведении.
 */
const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-b from-[#FFE590] to-[#FFC23D] text-ink shadow-[inset_0_2px_0_rgb(255_255_255/0.7),0_6px_0_-1px_#E8A21F,0_14px_26px_-10px_rgb(255_180_40/0.75)] hover:shadow-[inset_0_2px_0_rgb(255_255_255/0.7),0_8px_0_-1px_#E8A21F,0_0_0_5px_rgb(255_215_106/0.3),0_18px_34px_-10px_rgb(255_180_40/0.85)] active:shadow-[inset_0_2px_0_rgb(255_255_255/0.6),0_2px_0_-1px_#E8A21F]",
  secondary:
    "bg-gradient-to-b from-white to-[#EEF3FF] text-ink ring-2 ring-[#B9C6F7] shadow-[inset_0_2px_0_#fff,0_6px_0_-1px_#C9D3F7,0_12px_22px_-12px_rgb(63_67_166/0.45)] hover:ring-periwinkle/70 hover:shadow-[inset_0_2px_0_#fff,0_8px_0_-1px_#C9D3F7,0_0_0_5px_rgb(111_116_222/0.15),0_16px_28px_-12px_rgb(63_67_166/0.5)] active:shadow-[0_2px_0_-1px_#C9D3F7]",
  whatsapp:
    "bg-gradient-to-b from-[#1FA463] to-[#0F7A43] text-white shadow-[inset_0_2px_0_rgb(255_255_255/0.25),0_6px_0_-1px_#0A5A31,0_14px_24px_-12px_rgb(18_128_74/0.7)] hover:shadow-[inset_0_2px_0_rgb(255_255_255/0.25),0_8px_0_-1px_#0A5A31,0_0_0_5px_rgb(31_164_99/0.2),0_18px_30px_-12px_rgb(18_128_74/0.8)] active:shadow-[0_2px_0_-1px_#0A5A31]",
  lilac:
    "bg-gradient-to-b from-[#E4DBFF] to-[#C9B8F7] text-ink shadow-[inset_0_2px_0_rgb(255_255_255/0.7),0_6px_0_-1px_#A893EA,0_14px_24px_-12px_rgb(123_95_208/0.6)] active:shadow-[0_2px_0_-1px_#A893EA]",
  cosmic:
    "bg-[linear-gradient(135deg,#8E6BFF_0%,#5B4BD8_55%,#3F43A6_100%)] text-white ring-2 ring-[#FFD76A]/70 shadow-[inset_0_2px_0_rgb(255_255_255/0.35),0_6px_0_-1px_#2E2F86,0_0_26px_-4px_rgb(142_107_255/0.75),0_16px_28px_-12px_rgb(63_67_166/0.8)] hover:ring-[#FFD76A] hover:shadow-[inset_0_2px_0_rgb(255_255_255/0.35),0_8px_0_-1px_#2E2F86,0_0_0_5px_rgb(255_215_106/0.35),0_0_36px_-2px_rgb(142_107_255/0.9),0_20px_34px_-12px_rgb(63_67_166/0.85)] active:shadow-[inset_0_2px_0_rgb(255_255_255/0.3),0_2px_0_-1px_#2E2F86]",
  ghost: "bg-white/70 text-ink ring-1 ring-ink/10 hover:bg-white",
  glass:
    "bg-white/14 text-white ring-2 ring-white/45 backdrop-blur-md shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_12px_26px_-14px_rgb(10_12_60/0.6)] hover:bg-white/22 hover:ring-white/70",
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
 * «сжатие» при нажатии (squash) и мягкий возврат (slow in / slow out);
 * иконка слегка подпрыгивает (secondary action).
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
      className={`group/btn relative inline-flex select-none items-center justify-center gap-2 rounded-full font-display font-extrabold leading-tight transition-[transform,box-shadow,background-color] duration-300 ease-soft hover:-translate-y-0.5 active:translate-y-[3px] active:scale-[0.97] active:duration-100 ${sizes} ${variants[variant]} ${className}`}
    >
      {icon && (
        <span className="grid size-5 shrink-0 place-items-center transition-transform duration-300 ease-bounce group-hover/btn:-translate-y-0.5 group-hover/btn:-rotate-12 [&>svg]:size-5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {external && externalLabel && <span className="sr-only"> ({externalLabel})</span>}
    </a>
  );
}
