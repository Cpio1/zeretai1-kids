import type { Metadata, Viewport } from "next";
import { Golos_Text, Nunito } from "next/font/google";
import { site } from "@/config/site";
import { dictionaries } from "@/i18n/dictionaries";
import { langBootScript } from "@/i18n/LanguageProvider";
import "./globals.css";

/* Оба шрифта с подмножеством cyrillic-ext: Ә Ғ Қ Ң Ө Ұ Ү Һ І отрисовываются тем же шрифтом */
const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["700", "800", "900"],
  variable: "--font-nunito",
  display: "swap",
});
const golos = Golos_Text({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-golos",
  display: "swap",
});

const kz = dictionaries.kz;

export const metadata: Metadata = {
  // Абсолютные адреса строятся от site.url — так подпапка (basePath) не теряется
  metadataBase: new URL(`${site.url}/`),
  title: kz.meta.title,
  description: kz.meta.description,
  applicationName: site.shortName,
  keywords: ["Зеретай-1", "балабақша", "бөбекжай", "детский сад", "ясли-сад", "Саймасай", "Енбекшиказахский район"],
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    url: `${site.url}/`,
    siteName: site.shortName,
    title: kz.meta.title,
    description: kz.meta.description,
    locale: "kk_KZ",
    alternateLocale: ["ru_KZ"],
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: "Зеретай-1" }],
  },
  twitter: { card: "summary_large_image", title: kz.meta.title, description: kz.meta.description, images: [`${site.url}/og.png`] },
  formatDetection: { telephone: false, address: false, email: false },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
  themeColor: "#DCEEFF",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="kk" className={`${nunito.variable} ${golos.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
