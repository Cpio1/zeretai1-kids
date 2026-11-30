import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Groups } from "@/components/sections/Groups";
import { Nutrition } from "@/components/sections/Nutrition";
import { Gallery } from "@/components/sections/Gallery";
import { Documents } from "@/components/sections/Documents";
import { Contacts } from "@/components/sections/Contacts";
import { site } from "@/config/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ChildCare",
  name: site.legalName,
  alternateName: site.shortName,
  telephone: "+77057003445",
  address: {
    "@type": "PostalAddress",
    streetAddress: "улица Амангельды, 79",
    addressLocality: "село Саймасай",
    addressRegion: "Алматинская область",
    addressCountry: "KZ",
  },
  openingHours: "07:30-18:00",
  sameAs: [site.instagram],
};

export default function Page() {
  return (
    <Providers>
      <div id="top" />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <About />
        <Groups />
        <Nutrition />
        <Gallery />
        <Documents />
        <Contacts />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </Providers>
  );
}
