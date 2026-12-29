import { faqs, menu, site } from "@/content/site";
import { Combo } from "@/components/sections/Combo";
import { Day } from "@/components/sections/Day";
import { Faq } from "@/components/sections/Faq";
import { ConceptBar, Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Menu } from "@/components/sections/Menu";
import { MobileBar } from "@/components/sections/MobileBar";
import { Reserve } from "@/components/sections/Reserve";
import { Space } from "@/components/sections/Space";
import { Visit } from "@/components/sections/Visit";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CafeOrCoffeeShop",
      name: site.name,
      description: site.description,
      url: site.url,
      telephone: site.contact.phone,
      email: site.contact.email,
      address: { "@type": "PostalAddress", streetAddress: site.contact.address },
      openingHours: "Mo-Su 08:00-21:00",
      acceptsReservations: true,
      hasMenu: {
        "@type": "Menu",
        hasMenuSection: menu.map((group) => ({
          "@type": "MenuSection",
          name: group.title,
          hasMenuItem: group.items.map((item) => ({
            "@type": "MenuItem",
            name: item.name,
            offers: { "@type": "Offer", price: item.price, priceCurrency: "INR" },
          })),
        })),
      },
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <ConceptBar />
      <Header />
      <main id="main">
        <Hero />
        <Combo />
        <Menu />
        <Day />
        <Space />
        <Reserve />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
