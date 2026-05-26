import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingCart,
  CreditCard,
  Truck,
  Smartphone,
  BarChart3,
  ShieldCheck,
  Star,
  MapPin,
  Mail,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PAGE_URL = "https://epiqu.in/ecommerce-website-pattukkottai";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title:
    "E-Commerce Website Development in Pattukkottai | Online Store | EpiqU",
  description:
    "Build a high-converting e-commerce website in Pattukkottai. EpiqU creates Shopify, WooCommerce & custom online stores for businesses across Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  keywords: [
    "ecommerce website Pattukkottai",
    "online store Pattukkottai",
    "Shopify website Pattukkottai",
    "WooCommerce Thanjavur",
    "ecommerce development Thanjavur",
    "online shopping website Tamil Nadu",
    "product website Mannargudi",
    "ecommerce store Muthupet",
    "online business website Thiruvarur",
    "ecommerce agency Thanjavur district",
    "sell online Pattukkottai",
    "EpiqU ecommerce",
  ],
  openGraph: {
    title: "E-Commerce Website Development in Pattukkottai | EpiqU",
    description:
      "High-converting online stores built in Pattukkottai for businesses across Thanjavur and Tamil Nadu.",
    url: PAGE_URL,
    type: "website",
    siteName: "EpiqU Digital Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "E-Commerce Website Development in Pattukkottai | EpiqU",
    description:
      "Shopify, WooCommerce & custom online stores for businesses in Pattukkottai, Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  },
  alternates: { canonical: PAGE_URL },
};

const benefits = [
  { icon: ShoppingCart, title: "Conversion-Optimized Design", description: "Layouts, product pages, and checkout flows engineered to maximize sales — not just look pretty." },
  { icon: CreditCard, title: "Secure Payment Integration", description: "Razorpay, PhonePe, UPI, credit cards, and COD — all payment methods your Tamil Nadu customers use." },
  { icon: Smartphone, title: "Mobile-First Shopping", description: "80% of your customers browse on mobile. Every store is built for thumb-friendly, fast mobile shopping." },
  { icon: Truck, title: "Shipping & Inventory", description: "Integrated shipping calculators, order tracking, and real-time inventory management out of the box." },
  { icon: BarChart3, title: "Analytics & Tracking", description: "Google Analytics, Meta Pixel, and conversion tracking so you know exactly what's driving sales." },
  { icon: ShieldCheck, title: "SEO-Ready & Secure", description: "SSL, structured data, fast load times, and on-page SEO so your products rank on Google Shopping." },
];

const process = [
  { step: "01", title: "Discovery & Planning", description: "We map your products, target audience, competitors, and revenue goals to plan the perfect store." },
  { step: "02", title: "Design & UX", description: "High-fidelity mockups of your homepage, product pages, and checkout — approved before development." },
  { step: "03", title: "Build & Integrate", description: "Development on your chosen platform with payment gateways, shipping, and inventory connected." },
  { step: "04", title: "Test, Launch & Grow", description: "Cross-device QA, smooth launch, and ongoing optimization to increase conversion rates over time." },
];

const platforms = [
  { title: "Shopify Stores", description: "The world's leading e-commerce platform — fast setup, powerful apps, and easy product management." },
  { title: "WooCommerce (WordPress)", description: "Flexible, self-hosted stores with full control over design, features, and data." },
  { title: "Custom E-Commerce", description: "Fully bespoke stores built on Next.js or React for unique requirements and maximum performance." },
  { title: "Multi-Vendor Marketplaces", description: "Platforms where multiple sellers list products — like your own local Amazon or Flipkart." },
  { title: "Subscription & Membership", description: "Recurring revenue stores for subscription boxes, digital products, and membership sites." },
  { title: "B2B & Wholesale Portals", description: "Bulk ordering, tiered pricing, and dealer portals for wholesale and B2B businesses." },
];

const areasServed = ["Pattukkottai", "Thanjavur", "Mannargudi", "Muthupet", "Thiruvarur", "Peravurani", "Adirampattinam", "Orathanadu", "Aranthangi", "Tiruchirappalli"];

const faqs = [
  { question: "How much does an e-commerce website cost in Pattukkottai?", answer: "Simple Shopify stores start affordably; custom-built stores with unique features scale up from there. We provide a transparent fixed-price quote after understanding your product range and requirements." },
  { question: "How long does it take to build an online store?", answer: "A standard Shopify or WooCommerce store takes 2–4 weeks. Custom e-commerce platforms with unique features take 6–12 weeks depending on complexity." },
  { question: "Which platform is best — Shopify or WooCommerce?", answer: "Shopify is best for simplicity and speed. WooCommerce gives more control and flexibility. Custom (Next.js) is best for performance-critical or highly unique stores. We recommend based on your goals." },
  { question: "Can you integrate Indian payment gateways?", answer: "Yes — Razorpay, PhonePe, Paytm, UPI, net banking, credit/debit cards, and COD are all supported across every platform we build on." },
  { question: "Will my store rank on Google?", answer: "Yes. We build every store with SEO best practices — product schema, fast load times, clean URLs, and optimized product descriptions that help you rank on Google and Google Shopping." },
  { question: "Do you help with product photography and content?", answer: "Yes. We offer product photography, description writing, and creative services as add-ons to ensure your store launches with professional, conversion-ready content." },
];

export default function EcommerceWebsitePattukkottaiPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org", "@type": "Service", "@id": PAGE_URL,
    name: "E-Commerce Website Development in Pattukkottai", serviceType: "E-Commerce Development",
    description: "High-converting e-commerce websites built in Pattukkottai for businesses across Thanjavur district and Tamil Nadu. Shopify, WooCommerce & custom online stores.",
    provider: { "@type": "LocalBusiness", name: "EpiqU Digital Agency", url: "https://epiqu.in", logo: "https://epiqu.in/logo.png", telephone: "+91-XXXXXXXXXX", email: "hello@epiqu.in", address: { "@type": "PostalAddress", streetAddress: "Pattukkottai", addressLocality: "Pattukkottai", addressRegion: "Tamil Nadu", postalCode: "614601", addressCountry: "IN" }, geo: { "@type": "GeoCoordinates", latitude: 10.422, longitude: 79.3196 } },
    areaServed: areasServed.map((name) => ({ "@type": "City", name })),
    url: PAGE_URL,
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "15" },
  };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://epiqu.in" }, { "@type": "ListItem", position: 2, name: "E-Commerce Website in Pattukkottai", item: PAGE_URL }] };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="min-h-screen relative overflow-hidden">
        <Navbar />
        <main className="relative z-10 pt-32">
          {/* Hero */}
          <section className="relative pt-12 pb-24 overflow-hidden">
            <div className="absolute top-0 left-0 w-1/2 h-[600px] bg-[#0041c1]/5 blur-[150px] pointer-events-none" />
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-white/5 blur-[150px] pointer-events-none" />
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-7">
                  <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm text-zinc-400 mb-8 font-medium flex-wrap">
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <span className="text-zinc-600">/</span>
                    <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">E-Commerce Website in Pattukkottai</span>
                  </nav>
                  <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#0041c1]/10 border border-[#0041c1]/30">
                    <MapPin className="w-3.5 h-3.5 text-[#0041c1]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0041c1]">Pattukkottai · Thanjavur · Tamil Nadu</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                    E-Commerce Websites in{" "}<span className="bg-gradient-to-r from-white to-[#0041c1] bg-clip-text text-transparent italic pr-3">Pattukkottai</span>{" "}That Sell
                  </h1>
                  <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light max-w-2xl">
                    Sell online with a high-converting e-commerce store built for businesses in Pattukkottai, Thanjavur, Mannargudi, Muthupet, and Thiruvarur. Shopify, WooCommerce, or fully custom — we handle it all.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Link href="/contact" className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                      Get a Free Quote
                      <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0041c1] transition-colors"><ArrowRight className="w-3 h-3 text-white" /></div>
                    </Link>
                    <Link href="/portfolio" className="group flex items-center justify-center gap-3 border border-white/10 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-sm hover:border-white/30 hover:bg-white/5 transition-colors">
                      View Our Work <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5 relative">
                  <div className="relative w-full aspect-square max-w-md mx-auto mb-12">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center">
                      <div className="w-32 h-32 rounded-3xl bg-[#0A0E0B] border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0041c1]/30 to-transparent opacity-50" />
                        <ShoppingCart className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(0,65,193,0.8)]" strokeWidth={1} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] max-w-[600px] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[{ value: "40+", label: "Stores" }, { value: "₹2Cr+", label: "Revenue" }, { value: "3.5%", label: "Conv. Rate" }, { value: "4.9★", label: "Rating" }].map((stat, i) => (
                      <div key={stat.label} className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center shadow-xl animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                        <span className="text-xl lg:text-2xl font-display font-medium text-white mb-1">{stat.value}</span>
                        <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Why Sell Online</h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light text-zinc-300">
                  Your customers are already shopping online. If you don't have a <span className="text-white font-medium">fast, mobile-friendly, payment-ready store</span>, you're handing sales to competitors who do.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">What You Get</h2>
                <p className="text-zinc-400 text-lg max-w-2xl font-light">Every e-commerce store we build comes with these six essentials — no upsells.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {benefits.map((b) => { const Icon = b.icon; return (
                  <div key={b.title} className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col gap-4 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-500 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0041c1]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#0041c1]/20 transition-colors duration-500"><Icon className="w-6 h-6 text-[#0041c1]" /></div>
                    <h3 className="text-xl font-display font-medium text-white relative z-10">{b.title}</h3>
                    <p className="text-zinc-400 text-base leading-relaxed font-light relative z-10">{b.description}</p>
                  </div>
                ); })}
              </div>
            </div>
          </section>

          {/* Platforms */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="mb-16 max-w-3xl">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Platforms We Build On</h2>
                <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">From Shopify to Fully Custom</h3>
                <p className="text-zinc-400 text-lg font-light">We pick the right platform for your products, budget, and growth plans.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {platforms.map((p) => (
                  <div key={p.title} className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                    <div className="flex items-start justify-between mb-6">
                      <h4 className="text-xl font-display font-medium text-white group-hover:text-[#0041c1] transition-colors pr-4">{p.title}</h4>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">How We Build Your Store</h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">A clear four-step process from product catalog to first sale.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                {process.map((step) => (
                  <div key={step.step} className="relative flex flex-col items-center text-center group">
                    <div className="w-24 h-24 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-8 relative z-10 group-hover:border-[#0041c1] group-hover:bg-[#0041c1]/10 transition-all duration-500 shadow-xl">
                      <span className="text-3xl font-display font-light text-[#0041c1]">{step.step}</span>
                    </div>
                    <h3 className="text-xl font-display font-medium text-white mb-4">{step.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light max-w-xs">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Areas Served */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-5">
                  <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Areas Served</h2>
                  <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">E-Commerce for Thanjavur District & Beyond</h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">Helping Tamil Nadu businesses sell online — from Pattukkottai to Tiruchirappalli.</p>
                </div>
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {areasServed.map((area) => (
                      <div key={area} className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 hover:border-[#0041c1]/40 hover:bg-[#0041c1]/10 transition-all duration-300">
                        <MapPin className="w-4 h-4 text-[#0041c1] flex-shrink-0" />
                        <span className="text-white text-sm font-medium">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Trust */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="max-w-3xl mx-auto text-center">
                <div className="flex items-center justify-center gap-1 mb-6">{[...Array(5)].map((_, i) => (<Star key={i} className="w-6 h-6 text-[#0041c1] fill-[#0041c1]" />))}</div>
                <p className="text-2xl md:text-3xl font-display font-light text-white leading-snug mb-6">Rated <span className="font-semibold text-[#0041c1]">4.9 / 5</span> by e-commerce businesses in Pattukkottai and Thanjavur for stores that actually sell.</p>
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em]">40+ online stores launched across Tamil Nadu</p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-32 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">Frequently Asked Questions</h2>
                  <p className="text-zinc-400 text-lg font-light">Common questions about e-commerce website development in Pattukkottai.</p>
                </div>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`} className="border-white/10">
                      <AccordionTrigger className="text-left text-lg font-medium text-white hover:text-[#0041c1] transition-colors py-6">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-zinc-400 text-base leading-relaxed font-light pb-6">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="bg-gradient-to-br from-[#0041c1]/20 to-[#111] border border-[#0041c1]/30 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-[0_0_100px_rgba(0,65,193,0.1)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0041c1]/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-8 leading-tight">Ready to Start Selling Online?</h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">Tell us about your products. We'll come back with a clear plan, fixed quote, and timeline to get your store live and selling.</p>
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <Link href="/contact" className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]">Get Your Free Quote <ArrowRight className="w-5 h-5" /></Link>
                    <a href="mailto:hello@epiqu.in" className="inline-flex items-center gap-3 border border-white/20 bg-white/5 text-white px-10 py-5 rounded-full font-bold text-base hover:bg-white/10 transition-colors"><Mail className="w-5 h-5" /> hello@epiqu.in</a>
                  </div>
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
