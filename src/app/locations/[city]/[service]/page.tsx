import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, MapPin, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { locations, getLocationBySlug } from "@/data/locations";
import { localServices, getLocalServiceBySlug } from "@/data/localServices";
import { getServiceById } from "@/data/services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  params: Promise<{ city: string; service: string }>;
}

// Generate static params for all combinations
export async function generateStaticParams() {
  const params: { city: string; service: string }[] = [];
  locations.forEach((loc) => {
    localServices.forEach((serv) => {
      params.push({ city: loc.slug, service: serv.slug });
    });
  });
  return params;
}

// Generate per-page metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city, service: serviceSlug } = await params;
  
  const locationData = getLocationBySlug(city);
  const localServiceData = getLocalServiceBySlug(serviceSlug);
  
  if (!locationData || !localServiceData) return { title: "Not Found | EpiqU" };
  
  const baseServiceData = getServiceById(localServiceData.serviceId);
  if (!baseServiceData) return { title: "Not Found | EpiqU" };

  const dynamicTitle = `${localServiceData.localTitlePrefix} ${locationData.cityName} | EpiqU`;
  const dynamicDescription = `Looking for the ${localServiceData.localTitlePrefix.toLowerCase()} ${locationData.cityName}? EpiqU delivers premium ${baseServiceData.title.toLowerCase()} tailored for your local business.`;

  return {
    title: dynamicTitle,
    description: dynamicDescription,
    keywords: [...baseServiceData.keywords, ...locationData.keywords, `${baseServiceData.title.toLowerCase()} ${locationData.cityName}`],
    openGraph: {
      title: dynamicTitle,
      description: dynamicDescription,
      url: `https://epiqu.in/locations/${locationData.slug}/${localServiceData.slug}`,
      type: "website",
      siteName: "EpiqU Digital Agency",
    },
    alternates: {
      canonical: `https://epiqu.in/locations/${locationData.slug}/${localServiceData.slug}`,
    },
  };
}

export default async function LocalServicePage({ params }: Props) {
  const { city, service: serviceSlug } = await params;
  
  const locationData = getLocationBySlug(city);
  const localServiceData = getLocalServiceBySlug(serviceSlug);
  
  if (!locationData || !localServiceData) notFound();
  
  const baseServiceData = getServiceById(localServiceData.serviceId);
  if (!baseServiceData) notFound();

  // Combined Schema Markup
  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Service"],
    name: "EpiqU Digital Agency",
    serviceType: baseServiceData.title,
    description: baseServiceData.shortDescription,
    image: "https://epiqu.in/logo.png",
    "@id": `https://epiqu.in/locations/${locationData.slug}/${localServiceData.slug}`,
    url: `https://epiqu.in/locations/${locationData.slug}/${localServiceData.slug}`,
    telephone: "+91-9876543210",
    address: {
      "@type": "PostalAddress",
      addressLocality: locationData.cityName,
      addressRegion: locationData.state,
      addressCountry: locationData.country,
    },
    areaServed: {
      "@type": "City",
      name: locationData.cityName
    }
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": baseServiceData.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(combinedJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="min-h-screen relative overflow-hidden">
        <Navbar />
        <main className="relative z-10 pt-32">
          
          {/* Breadcrumbs */}
          <section className="container mx-auto px-6 max-w-[1550px] relative z-10 mb-4">
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-zinc-400 font-medium overflow-x-auto whitespace-nowrap pb-2">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="text-zinc-600">/</span>
              <Link href="/locations" className="hover:text-white transition-colors">Locations</Link>
              <span className="text-zinc-600">/</span>
              <Link href={`/locations/${locationData.slug}`} className="hover:text-white transition-colors">{locationData.cityName}</Link>
              <span className="text-zinc-600">/</span>
              <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">
                {baseServiceData.title}
              </span>
            </nav>
          </section>

          {/* Hero Section */}
          <section className="relative pt-12 pb-24 overflow-hidden">
            <div className="absolute top-0 left-0 w-1/2 h-[600px] bg-[#0041c1]/5 blur-[150px] pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="max-w-4xl mx-auto text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-md">
                  <MapPin className="w-4 h-4 text-[#0041c1]" />
                  <span className="text-zinc-300 text-sm font-medium">{baseServiceData.title} Services in {locationData.cityName}</span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                  {localServiceData.localTitlePrefix} <span className="text-[#0041c1]">{locationData.cityName}</span>
                </h1>
                
                <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light">
                  {baseServiceData.heroSubheading} We help local businesses in {locationData.cityName} dominate their market.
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

          {/* Service Details with Local Flavor */}
          <section className="py-24 relative border-y border-white/5 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-display font-medium text-white mb-6">
                    Why Choose Us for {baseServiceData.title} in {locationData.cityName}?
                  </h2>
                  <p className="text-zinc-400 text-lg leading-relaxed font-light mb-8">
                    {baseServiceData.overview}
                  </p>
                  <p className="text-zinc-400 text-lg leading-relaxed font-light mb-8">
                    As a dedicated partner for businesses in {locationData.cityName}, we understand the local market dynamics.
                  </p>
                  
                  <ul className="space-y-4">
                    {baseServiceData.benefits.slice(0, 4).map((benefit, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#0041c1] shrink-0 mt-1" />
                        <div>
                          <strong className="text-zinc-200 block">{benefit.title}</strong>
                          <span className="text-zinc-400 text-sm">{benefit.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Visual Graphic */}
                <div className="relative aspect-square w-full max-w-md mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center p-8">
                    <div className="w-full h-full rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 p-8 flex flex-col justify-center items-center text-center">
                       <h3 className="text-2xl font-display font-medium text-white mb-2">EpiqU x {locationData.cityName}</h3>
                       <p className="text-zinc-400 text-sm">Delivering premium {baseServiceData.title.toLowerCase()} for the best local businesses.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI/GEO Knowledge Block */}
          <section className="py-12 border-b border-white/5 bg-[#0041c1]/5">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl font-display font-medium text-white mb-6">Quick Facts Summary</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-zinc-400">
                  <div className="bg-white/5 p-5 rounded-xl border border-white/10 backdrop-blur-md">
                    <strong className="text-white block mb-1">Service Type:</strong> {baseServiceData.title}
                  </div>
                  <div className="bg-white/5 p-5 rounded-xl border border-white/10 backdrop-blur-md">
                    <strong className="text-white block mb-1">Service Area:</strong> {locationData.cityName}, {locationData.state}, {locationData.country}
                  </div>
                  <div className="bg-white/5 p-5 rounded-xl border border-white/10 backdrop-blur-md">
                    <strong className="text-white block mb-1">Provider:</strong> EpiqU Digital Agency
                  </div>
                  <div className="bg-white/5 p-5 rounded-xl border border-white/10 backdrop-blur-md">
                    <strong className="text-white block mb-1">Core Benefits:</strong>
                    <ul className="list-disc pl-4 mt-1">
                      {baseServiceData.benefits.slice(0, 3).map((b, i) => <li key={i}>{b.title}</li>)}
                    </ul>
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
                  {baseServiceData.faqs.map((faq, index) => (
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

        </main>
        <Footer />
      </div>
    </>
  );
}
