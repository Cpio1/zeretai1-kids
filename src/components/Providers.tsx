"use client";

import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { LanguageProvider } from "@/i18n/LanguageProvider";

/** framer-motion загружается в облегчённом режиме; prefers-reduced-motion учитывается автоматически. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>{children}</LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
