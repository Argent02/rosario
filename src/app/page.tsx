import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Testimonials from "@/components/Testimonials";
import Hours from "@/components/Hours";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Rosario's",
  description:
    "Modern Italian dining in the heart of downtown. House-made pastas, prime cuts, and a serious wine list.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rosarios.com",
  telephone: "+18155550187",
  email: "hello@rosarios.com",
  servesCuisine: "Italian",
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: "247 West Main Street",
    addressLocality: "Downtown",
    addressRegion: "IL",
    postalCode: "60115",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 41.9314,
    longitude: -88.7503,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday"],
      opens: "17:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "17:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "16:00",
      closes: "21:00",
    },
  ],
  hasMenu: {
    "@type": "Menu",
    hasMenuSection: [
      {
        "@type": "MenuSection",
        name: "Antipasti",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Bruschetta Classica", offers: { "@type": "Offer", price: "14", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Burrata e Prosciutto", offers: { "@type": "Offer", price: "18", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Calamari Fritti", offers: { "@type": "Offer", price: "16", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Carpaccio di Manzo", offers: { "@type": "Offer", price: "19", priceCurrency: "USD" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Primi",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Tagliatelle al Ragù", offers: { "@type": "Offer", price: "24", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Risotto ai Funghi", offers: { "@type": "Offer", price: "26", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Cacio e Pepe", offers: { "@type": "Offer", price: "22", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Gnocchi alla Sorrentina", offers: { "@type": "Offer", price: "23", priceCurrency: "USD" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Secondi",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Branzino al Forno", offers: { "@type": "Offer", price: "36", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Osso Buco", offers: { "@type": "Offer", price: "42", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Pollo alla Parmigiana", offers: { "@type": "Offer", price: "28", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Bistecca Fiorentina", offers: { "@type": "Offer", price: "58", priceCurrency: "USD" } },
        ],
      },
      {
        "@type": "MenuSection",
        name: "Dolci",
        hasMenuItem: [
          { "@type": "MenuItem", name: "Tiramisù", offers: { "@type": "Offer", price: "14", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Panna Cotta", offers: { "@type": "Offer", price: "12", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Cannoli Siciliani", offers: { "@type": "Offer", price: "13", priceCurrency: "USD" } },
          { "@type": "MenuItem", name: "Affogato", offers: { "@type": "Offer", price: "11", priceCurrency: "USD" } },
        ],
      },
    ],
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "320",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Hero />
      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <About />
      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <Menu />
      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <Testimonials />
      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <Hours />
      <div className="h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent" />
      <Contact />
      <Footer />
      <BackToTop />
    </>
  );
}
