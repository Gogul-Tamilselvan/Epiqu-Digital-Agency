import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locations, getLocationBySlug } from "@/data/locations";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  params: Promise<{ city: string }>;
}

// Generate static params for all locations
export async function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

// Generate per-page metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const locationData = getLocationBySlug(city);
  if (!locationData) return { title: "Location Not Found | EpiqU" };

  return {
    title: locationData.metaTitle,
    description: locationData.metaDescription,
    keywords: locationData.keywords,
    openGraph: {
      title: locationData.metaTitle,
      description: locationData.metaDescription,
      url: `https://epiqu.in/locations/${locationData.slug}`,
      type: "website",
      siteName: "EpiqU Digital Agency",
    },
    twitter: {
      card: "summary_large_image",
      title: locationData.metaTitle,
      description: locationData.metaDescription,
    },
    alternates: {
      canonical: `https://epiqu.in/locations/${locationData.slug}`,
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const locationData = getLocationBySlug(city);
  if (!locationData) notFound();

  // LocalBusiness JSON-LD structured data
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "EpiqU Digital Agency",
    image: "https://epiqu.in/logo.png",
    "@id": `https://epiqu.in/locations/${locationData.slug}`,
    url: `https://epiqu.in/locations/${locationData.slug}`,
    telephone: "+91-9876543210", // Placeholder, replace with actual
    address: {
      "@type": "PostalAddress",
      addressLocality: locationData.cityName,
      addressRegion: locationData.state,
      addressCountry: locationData.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.4287, // Example coords for Pattukottai
      longitude: 79.3175,
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday"
      ],
      opens: "09:00",
      closes: "18:00"
    },
    sameAs: [
      "https://www.facebook.com/epiqu",
      "https://www.instagram.com/epiqu",
      "https://www.linkedin.com/company/epiqu"
    ]
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: locationData.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="min-h-screen relative overflow-hidden">
        <Navbar />
        <main className="relative z-10 pt-32">
          
          {/* Hero Section */}
          <section className="relative pt-12 pb-24 overflow-hidden">
            <div className="absolute top-0 left-0 w-1/2 h-[600px] bg-[#0041c1]/5 blur-[150px] pointer-events-none" />
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-white/5 blur-[150px] pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
                  <MapPin className="w-4 h-4 text-[#0041c1]" />
                  <span className="text-zinc-300 text-sm font-medium">Serving {locationData.cityName}, {locationData.state}</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                  {locationData.heroHeading}
                </h1>
                
                <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light">
                  {locationData.heroSubheading}
                </p>
                
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-3 bg-white text-black px-10 py-4 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                >
                  Start Your Project
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </section>

          {/* Local Content Section */}
          <section className="py-24 relative border-y border-white/5 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-display font-medium text-white mb-6">
                    Digital Excellence in {locationData.cityName}
                  </h2>
                  <p className="text-zinc-400 text-lg leading-relaxed font-light mb-8">
                    {locationData.localContent}
                  </p>
                  <ul className="space-y-4">
                    {[
                      "Custom Web Design & Development",
                      "Local SEO & Google Maps Optimization",
                      "Social Media Management & Ads",
                      "Brand Identity & Strategy"
                    ].map((service, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#0041c1]" />
                        <span className="text-zinc-300 font-medium">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Visual Graphic */}
                <div className="relative aspect-square w-full max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center p-8">
                    <div className="w-full h-full rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-8 flex flex-col justify-center items-center text-center">
                       <MapPin className="w-16 h-16 text-[#0041c1] mb-6" />
                       <h3 className="text-2xl font-display font-medium text-white mb-2">Local Experts</h3>
                       <p className="text-zinc-400 text-sm">Dedicated to growing businesses in {locationData.cityName}.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQs Accordion */}
          <section className="py-24 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                    Frequently Asked Questions
                  </h2>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  {locationData.faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                      <AccordionTrigger className="text-left text-lg font-medium text-white hover:text-[#0041c1] transition-colors py-6">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-zinc-400 text-base leading-relaxed font-light pb-6">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-24 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="bg-gradient-to-br from-[#0041c1]/20 to-[#111] border border-[#0041c1]/30 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_0_100px_rgba(0,65,193,0.1)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0041c1]/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative z-10 max-w-3xl mx-auto">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-8 leading-tight">
                    Dominate Search Results in {locationData.cityName}
                  </h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">
                    Let's discuss how we can help your local business grow and capture more customers.
                  </p>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                  >
                    Start Your Project Now
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

        </main>
        <Footer />
      </div>
    </>
  );
}
