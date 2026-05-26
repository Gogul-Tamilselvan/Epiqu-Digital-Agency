import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  Target,
  Search,
  BarChart3,
  Megaphone,
  Globe,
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

const PAGE_URL =
  "https://epiqu.in/best-digital-marketing-agency-pattukkottai";

// Force static rendering
export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title:
    "Best Digital Marketing Agency in Pattukkottai | SEO, Google Ads & Meta Ads | EpiqU",
  description:
    "Looking for the best digital marketing agency in Pattukkottai? EpiqU helps businesses across Thanjavur, Mannargudi, Muthupet & Thiruvarur grow with SEO, Google Ads, Meta Ads and social media marketing.",
  keywords: [
    "best digital marketing agency Pattukkottai",
    "digital marketing Pattukkottai",
    "SEO services Pattukkottai",
    "Google Ads Pattukkottai",
    "Meta Ads Pattukkottai",
    "Facebook ads Pattukkottai",
    "Instagram marketing Pattukkottai",
    "social media marketing Thanjavur",
    "digital marketing agency Thanjavur district",
    "lead generation Pattukkottai",
    "performance marketing Tamil Nadu",
    "local SEO Pattukkottai",
    "EpiqU Pattukkottai",
  ],
  openGraph: {
    title:
      "Best Digital Marketing Agency in Pattukkottai | EpiqU",
    description:
      "EpiqU is the go-to digital marketing agency in Pattukkottai. SEO, Google Ads, Meta Ads & social media marketing for businesses across Thanjavur district.",
    url: PAGE_URL,
    type: "website",
    siteName: "EpiqU Digital Agency",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Best Digital Marketing Agency in Pattukkottai | EpiqU",
    description:
      "SEO, Google Ads, Meta Ads & social media marketing in Pattukkottai. Performance-driven digital marketing for Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

const benefits = [
  {
    icon: Search,
    title: "Local SEO That Ranks",
    description:
      "Get found on Google Maps and the local pack when customers in Pattukkottai and Thanjavur search for your services.",
  },
  {
    icon: Target,
    title: "Performance-Driven Ads",
    description:
      "Google Ads and Meta Ads campaigns built around your cost-per-lead, not vanity metrics.",
  },
  {
    icon: Megaphone,
    title: "Social Media That Converts",
    description:
      "Instagram and Facebook content strategies that turn followers into paying customers across Tamil Nadu.",
  },
  {
    icon: BarChart3,
    title: "Transparent Reporting",
    description:
      "Clear monthly reports showing exactly where your ad spend went and what it earned you.",
  },
  {
    icon: Globe,
    title: "Built for Tamil Nadu",
    description:
      "Campaigns crafted around regional audiences, languages, and buying behaviour — not generic templates.",
  },
  {
    icon: TrendingUp,
    title: "Real Business Growth",
    description:
      "We measure success by the leads, calls, and sales we drive — not by likes or impressions.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Audit",
    description:
      "We audit your current digital presence, competitors, and audience in Pattukkottai and the Thanjavur district.",
  },
  {
    step: "02",
    title: "Strategy & Setup",
    description:
      "Custom SEO, Google Ads, and Meta Ads strategy with proper tracking, pixels, and conversion events.",
  },
  {
    step: "03",
    title: "Launch & Optimise",
    description:
      "Campaigns go live, followed by daily monitoring, A/B testing, and continuous optimisation.",
  },
  {
    step: "04",
    title: "Scale & Report",
    description:
      "Once we lock in winning campaigns, we scale spend and deliver transparent monthly reports.",
  },
];

const services = [
  {
    title: "Search Engine Optimisation",
    description:
      "On-page, off-page, and technical SEO that gets you to page one for high-intent keywords.",
    href: "/services/seo-services",
  },
  {
    title: "Google Ads Management",
    description:
      "Search, Display, and YouTube campaigns engineered for measurable ROI.",
    href: "/services/paid-advertising",
  },
  {
    title: "Meta Ads (Facebook & Instagram)",
    description:
      "Audience-targeted campaigns that deliver low cost-per-lead across Tamil Nadu.",
    href: "/services/paid-advertising",
  },
  {
    title: "Social Media Marketing",
    description:
      "Content, community, and engagement strategies tailored for your brand.",
    href: "/services/paid-advertising",
  },
  {
    title: "Content & Copywriting",
    description:
      "SEO-ready blog posts, landing page copy, and ad creatives that convert.",
    href: "/services/content-writing",
  },
  {
    title: "Web Development",
    description:
      "Conversion-optimised websites built to be the foundation of your marketing.",
    href: "/services/web-development",
  },
];

const areasServed = [
  "Pattukkottai",
  "Thanjavur",
  "Mannargudi",
  "Muthupet",
  "Thiruvarur",
  "Peravurani",
  "Adirampattinam",
  "Orathanadu",
  "Aranthangi",
  "Tiruchirappalli",
];

const faqs = [
  {
    question:
      "What makes EpiqU the best digital marketing agency in Pattukkottai?",
    answer:
      "We combine deep local market understanding with proven digital marketing playbooks. Our team builds SEO and ad campaigns specifically for businesses in Pattukkottai, Thanjavur, and the surrounding Tamil Nadu region — with transparent reporting and a focus on real revenue, not vanity metrics.",
  },
  {
    question: "Which digital marketing services do you offer?",
    answer:
      "We offer a complete suite — local SEO, Google Ads, Meta Ads (Facebook & Instagram), social media marketing, content writing, landing page development, and conversion rate optimisation. Most clients combine SEO with paid ads for fast wins plus long-term growth.",
  },
  {
    question: "Do you work with small businesses in Thanjavur district?",
    answer:
      "Yes. We work with local shops, clinics, schools, hotels, and service businesses across Pattukkottai, Thanjavur, Mannargudi, Muthupet, Thiruvarur, and beyond. We have packages designed specifically for small and growing businesses.",
  },
  {
    question: "How much does digital marketing cost in Pattukkottai?",
    answer:
      "It depends on your goals and competition. SEO retainers start small for local businesses, while ad-spend budgets are typically ₹15,000–₹50,000 per month for meaningful results. Our management fee is separate and quoted after a free consultation.",
  },
  {
    question: "How long before I see results from digital marketing?",
    answer:
      "Paid ads can drive leads within the first 2–4 weeks. SEO is a longer game — meaningful organic traffic and rankings typically emerge in 3–6 months. We focus on quick wins first while building long-term equity.",
  },
  {
    question: "Do you handle the creatives — ad copy, images, and videos?",
    answer:
      "Yes. Our team produces ad copy, static creatives, reels, and short-form video as part of our full-service packages, so you don't need to source them elsewhere.",
  },
];

export default function BestDigitalMarketingAgencyPattukkottaiPage() {
  // JSON-LD: LocalBusiness
  const localBusinessJsonLd = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": PAGE_URL,
    name: "EpiqU Digital Agency",
    alternateName: "EpiqU - Best Digital Marketing Agency in Pattukkottai",
    url: PAGE_URL,
    logo: "https://epiqu.in/logo.png",
    image: "https://epiqu.in/og-image.jpg",
    description:
      "EpiqU is the best digital marketing agency in Pattukkottai, offering SEO, Google Ads, Meta Ads, and social media marketing for businesses across Thanjavur district and Tamil Nadu.",
    telephone: "+91-XXXXXXXXXX",
    email: "hello@epiqu.in",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Pattukkottai",
      addressLocality: "Pattukkottai",
      addressRegion: "Tamil Nadu",
      postalCode: "614601",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 10.422,
      longitude: 79.3196,
    },
    areaServed: areasServed.map((name) => ({
      "@type": "City",
      name,
    })),
    serviceType: [
      "Digital Marketing",
      "Search Engine Optimisation",
      "Google Ads",
      "Meta Ads",
      "Social Media Marketing",
      "Content Marketing",
      "Web Development",
    ],
    sameAs: [
      "https://www.instagram.com/epiqu.in",
      "https://www.linkedin.com/company/epiqu",
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "15",
    },
  };

  // JSON-LD: FAQ
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  // JSON-LD: Breadcrumbs
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://epiqu.in",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Best Digital Marketing Agency in Pattukkottai",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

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
                  {/* Breadcrumb */}
                  <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-3 text-sm text-zinc-400 mb-8 font-medium flex-wrap"
                  >
                    <Link href="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                    <span className="text-zinc-600">/</span>
                    <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">
                      Best Digital Marketing Agency in Pattukkottai
                    </span>
                  </nav>

                  <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#0041c1]/10 border border-[#0041c1]/30">
                    <MapPin className="w-3.5 h-3.5 text-[#0041c1]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0041c1]">
                      Pattukkottai · Thanjavur · Tamil Nadu
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                    The Best{" "}
                    <span className="bg-gradient-to-r from-white to-[#0041c1] bg-clip-text text-transparent italic pr-3">
                      Digital Marketing Agency
                    </span>{" "}
                    in Pattukkottai
                  </h1>
                  <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light max-w-2xl">
                    EpiqU helps businesses across Pattukkottai, Thanjavur,
                    Mannargudi, Muthupet, and Thiruvarur grow with SEO, Google
                    Ads, Meta Ads, and social media marketing — built for real
                    business results.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Link
                      href="/contact"
                      className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                      Get a Free Consultation
                      <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0041c1] transition-colors">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </div>
                    </Link>
                    <Link
                      href="/services"
                      className="group flex items-center justify-center gap-3 border border-white/10 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-sm hover:border-white/30 hover:bg-white/5 transition-colors"
                    >
                      Explore All Services
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                    </Link>
                  </div>
                </div>

                {/* Right Side: Visual */}
                <div className="lg:col-span-5 relative">
                  <div className="relative w-full aspect-square max-w-md mx-auto mb-12">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center">
                      <div className="w-32 h-32 rounded-3xl bg-[#0A0E0B] border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0041c1]/30 to-transparent opacity-50" />
                        <TrendingUp
                          className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(0,65,193,0.8)]"
                          strokeWidth={1}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] max-w-[600px] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { value: "200+", label: "Campaigns" },
                      { value: "50+", label: "Brands" },
                      { value: "4.9★", label: "Rating" },
                      { value: "5+", label: "Years" },
                    ].map((stat, i) => (
                      <div
                        key={stat.label}
                        className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center shadow-xl animate-fade-up"
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <span className="text-xl lg:text-2xl font-display font-medium text-white mb-1">
                          {stat.value}
                        </span>
                        <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">
                          {stat.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Overview / Why EpiqU */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">
                  Why EpiqU
                </h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light text-zinc-300">
                  Most agencies sell impressions. We sell{" "}
                  <span className="text-white font-medium">growth</span>. Born
                  in Pattukkottai and serving the entire Thanjavur district,
                  EpiqU builds digital marketing campaigns that move the needle
                  for real Tamil Nadu businesses.
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  What Makes Us the Best
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl font-light">
                  Six reasons businesses across Pattukkottai and Thanjavur
                  choose EpiqU as their digital marketing partner.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={benefit.title}
                      className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col gap-4 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-500 relative overflow-hidden"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#0041c1]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      <div className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#0041c1]/20 transition-colors duration-500">
                        <Icon className="w-6 h-6 text-[#0041c1]" />
                      </div>
                      <h3 className="text-xl font-display font-medium text-white relative z-10">
                        {benefit.title}
                      </h3>
                      <p className="text-zinc-400 text-base leading-relaxed font-light relative z-10">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Services */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="mb-16 max-w-3xl">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">
                  Services
                </h2>
                <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  Everything You Need to Grow Online
                </h3>
                <p className="text-zinc-400 text-lg font-light">
                  A complete digital marketing stack — SEO, ads, social, and
                  the website to back it up.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <Link
                    key={service.title}
                    href={service.href}
                    className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <h4 className="text-xl font-display font-medium text-white group-hover:text-[#0041c1] transition-colors pr-4">
                        {service.title}
                      </h4>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">
                      {service.description}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  How We Work
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
                  A clear, four-step process from first call to scaling
                  campaigns.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                {process.map((step) => (
                  <div
                    key={step.step}
                    className="relative flex flex-col items-center text-center group"
                  >
                    <div className="w-24 h-24 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-8 relative z-10 group-hover:border-[#0041c1] group-hover:bg-[#0041c1]/10 transition-all duration-500 shadow-xl">
                      <span className="text-3xl font-display font-light text-[#0041c1]">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-medium text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light max-w-xs">
                      {step.description}
                    </p>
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
                  <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">
                    Areas Served
                  </h2>
                  <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">
                    Proudly Serving Thanjavur District & Beyond
                  </h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">
                    From Pattukkottai to Thiruvarur, we partner with local
                    businesses across Tamil Nadu to deliver digital marketing
                    that wins.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {areasServed.map((area) => (
                      <div
                        key={area}
                        className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 hover:border-[#0041c1]/40 hover:bg-[#0041c1]/10 transition-all duration-300"
                      >
                        <MapPin className="w-4 h-4 text-[#0041c1] flex-shrink-0" />
                        <span className="text-white text-sm font-medium">
                          {area}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Trust / Rating */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="max-w-3xl mx-auto text-center">
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-6 h-6 text-[#0041c1] fill-[#0041c1]"
                    />
                  ))}
                </div>
                <p className="text-2xl md:text-3xl font-display font-light text-white leading-snug mb-6">
                  Rated{" "}
                  <span className="font-semibold text-[#0041c1]">4.9 / 5</span>{" "}
                  by businesses across Pattukkottai and Thanjavur for digital
                  marketing that delivers real results.
                </p>
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em]">
                  Trusted by 50+ Tamil Nadu brands
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-32 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                    Frequently Asked Questions
                  </h2>
                  <p className="text-zinc-400 text-lg font-light">
                    Quick answers about working with the best digital marketing
                    agency in Pattukkottai.
                  </p>
                </div>

                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem
                      key={index}
                      value={`item-${index}`}
                      className="border-white/10"
                    >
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
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="bg-gradient-to-br from-[#0041c1]/20 to-[#111] border border-[#0041c1]/30 rounded-[3rem] p-12 md:p-20 relative overflow-hidden shadow-[0_0_100px_rgba(0,65,193,0.1)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0041c1]/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative z-10 max-w-3xl mx-auto text-center">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-8 leading-tight">
                    Ready to Grow Your Business in Pattukkottai?
                  </h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">
                    Book a free 30-minute consultation. We'll audit your
                    current digital presence and show you exactly where the
                    growth opportunities are.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                    >
                      Get Your Free Consultation
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <a
                      href="mailto:hello@epiqu.in"
                      className="inline-flex items-center gap-3 border border-white/20 bg-white/5 text-white px-10 py-5 rounded-full font-bold text-base hover:bg-white/10 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      hello@epiqu.in
                    </a>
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
