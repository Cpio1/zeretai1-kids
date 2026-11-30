"use client";

import { m, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export const revealItem: Variants = {
  hidden: { opacity: 0, y: 18, rotate: -0.6 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.6, ease } },
};

/** Плавное появление при прокрутке (без изменения размеров секции). */
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "li" | "header";
}) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.6, ease, delay }}
    >
      {children}
    </Comp>
  );
}

/** Контейнер с поочерёдным появлением дочерних элементов (stagger). */
export function Stagger({
  children,
  className,
  as = "div",
  gap = 0.08,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul";
  gap?: number;
}) {
  const Comp = m[as];
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
  style,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li";
  style?: React.CSSProperties;
}) {
  const Comp = m[as];
  return (
    <Comp className={className} style={style} variants={revealItem}>
      {children}
    </Comp>
  );
}
