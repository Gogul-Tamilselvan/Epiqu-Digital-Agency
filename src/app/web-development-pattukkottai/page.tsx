import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Smartphone,
  Gauge,
  Search,
  ShoppingCart,
  ShieldCheck,
  Star,
  MapPin,
  Mail,
  LayoutTemplate,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const PAGE_URL = "https://epiqu.in/web-development-pattukkottai";

// Force static rendering
export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title:
    "Web Development in Pattukkottai | Website Design Company in Thanjavur | EpiqU",
  description:
    "Professional web development in Pattukkottai. EpiqU builds fast, mobile-first, SEO-ready websites for businesses across Thanjavur, Mannargudi, Muthupet & Thiruvarur. Get a free quote.",
  keywords: [
    "web development Pattukkottai",
    "website design Pattukkottai",
    "web developer Pattukkottai",
    "website company Pattukkottai",
    "web design Thanjavur",
    "website development Thanjavur",
    "ecommerce website Pattukkottai",
    "WordPress website Pattukkottai",
    "business website Thanjavur district",
    "mobile friendly website Tamil Nadu",
    "affordable website design Pattukkottai",
    "professional website Thiruvarur",
    "EpiqU Pattukkottai",
  ],
  openGraph: {
    title: "Web Development in Pattukkottai | EpiqU",
    description:
      "Fast, mobile-first, SEO-ready websites built in Pattukkottai for businesses across Thanjavur and Tamil Nadu.",
    url: PAGE_URL,
    type: "website",
    siteName: "EpiqU Digital Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development in Pattukkottai | EpiqU",
    description:
      "Fast, mobile-first, SEO-ready websites for businesses in Pattukkottai, Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

const benefits = [
  {
    icon: Gauge,
    title: "Lightning-Fast Performance",
    description:
      "Core Web Vitals optimised builds that load in under 2 seconds — essential for ranking and conversion.",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description:
      "Most of Tamil Nadu browses on mobile. Every site is built for phones first, then scaled up beautifully.",
  },
  {
    icon: Search,
    title: "SEO-Ready From Day One",
    description:
      "Clean code, structured data, semantic HTML, and on-page SEO baked into every page we ship.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce That Sells",
    description:
      "From small Shopify stores to custom checkout flows — built to turn browsers into buyers.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Reliable",
    description:
      "HTTPS, regular backups, hardened code, and modern hosting so your site stays online and safe.",
  },
  {
    icon: Code2,
    title: "Modern Tech Stack",
    description:
      "Next.js, React, WordPress, or Shopify — chosen based on your goals, not a one-size-fits-all template.",
  },
];

const process = [
  {
    step: "01",
    title: "Discovery & Strategy",
    description:
      "We map your business, audience, competitors, and goals so the website actually drives revenue.",
  },
  {
    step: "02",
    title: "Design & Prototype",
    description:
      "High-fidelity mockups and interactive prototypes — see exactly what you're getting before code is written.",
  },
  {
    step: "03",
    title: "Build & Develop",
    description:
      "Clean, performant code in your chosen stack with proper SEO, analytics, and tracking baked in.",
  },
  {
    step: "04",
    title: "Test, Launch & Support",
    description:
      "Cross-device QA, smooth zero-downtime launch, and ongoing support so your site keeps performing.",
  },
];

const websiteTypes = [
  {
    title: "Business Websites",
    description:
      "Professional sites for clinics, schools, hotels, and service businesses across Thanjavur district.",
  },
  {
    title: "E-Commerce Stores",
    description:
      "Shopify and custom stores with payment gateways, inventory, and conversion-focused checkout.",
  },
  {
    title: "Landing Pages",
    description:
      "Single-purpose pages built for ad campaigns, lead gen, and product launches.",
  },
  {
    title: "WordPress Websites",
    description:
      "Easy-to-edit WordPress sites with custom themes — content updates without a developer.",
  },
  {
    title: "Web Applications",
    description:
      "Custom web apps, dashboards, and portals built on modern frameworks like Next.js and React.",
  },
  {
    title: "Portfolio & Personal Sites",
    description:
      "Photographers, designers, and freelancers — premium portfolio sites that win clients.",
  },
];

const techStack = [
  "Next.js",
  "React",
  "WordPress",
  "Shopify",
  "Tailwind CSS",
  "Node.js",
  "TypeScript",
  "Vercel",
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
      "How much does it cost to build a website in Pattukkottai?",
    answer:
      "Costs depend on scope. A simple business website typically starts in the lower five-figure range, while custom e-commerce or web apps scale up from there. We provide a transparent fixed-price quote after a short discovery call — no hidden costs.",
  },
  {
    question: "How long does it take to build a website?",
    answer:
      "A standard business website is typically delivered in 2–4 weeks. E-commerce stores take 4–8 weeks, and complex web apps can take 8–16 weeks. We share a clear timeline upfront and stick to it.",
  },
  {
    question: "Do you build on WordPress, Shopify, or custom code?",
    answer:
      "All three. We pick the best tool for your goals — WordPress for content-heavy sites, Shopify for product stores, and custom Next.js/React for performance-critical or unique builds.",
  },
  {
    question: "Will my website rank on Google?",
    answer:
      "Yes. SEO best practices — clean code, fast load times, structured data, semantic HTML, and proper metadata — are built into every site. Combined with content and link-building, your site is set up to rank.",
  },
  {
    question: "Do you offer hosting and ongoing support?",
    answer:
      "Yes. We can host on Vercel, AWS, or your preferred provider, and offer monthly maintenance plans for updates, backups, and improvements after launch.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We audit your current site, identify what's holding it back, and rebuild it with modern design, faster performance, and better SEO — without losing your existing rankings.",
  },
];

export default function WebDevelopmentPattukkottaiPage() {
  // JSON-LD: Service
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": PAGE_URL,
    name: "Web Development in Pattukkottai",
    serviceType: "Web Development",
    description:
      "Professional web development services in Pattukkottai for businesses across Thanjavur district and Tamil Nadu. Fast, mobile-first, SEO-ready websites and web apps.",
    provider: {
      "@type": "LocalBusiness",
      name: "EpiqU Digital Agency",
      url: "https://epiqu.in",
      logo: "https://epiqu.in/logo.png",
      image: "https://epiqu.in/og-image.jpg",
      telephone: "+91-XXXXXXXXXX",
      email: "hello@epiqu.in",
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
      sameAs: [
        "https://www.instagram.com/epiqu.in",
        "https://www.linkedin.com/company/epiqu",
      ],
    },
    areaServed: areasServed.map((name) => ({
      "@type": "City",
      name,
    })),
    url: PAGE_URL,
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
        name: "Web Development in Pattukkottai",
        item: PAGE_URL,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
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
                  <nav
                    aria-label="Breadcrumb"
                    className="flex items-center gap-3 text-sm text-zinc-400 mb-8 font-medium flex-wrap"
                  >
                    <Link href="/" className="hover:text-white transition-colors">
                      Home
                    </Link>
                    <span className="text-zinc-600">/</span>
                    <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">
                      Web Development in Pattukkottai
                    </span>
                  </nav>

                  <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#0041c1]/10 border border-[#0041c1]/30">
                    <MapPin className="w-3.5 h-3.5 text-[#0041c1]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0041c1]">
                      Pattukkottai · Thanjavur · Tamil Nadu
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                    Web Development in{" "}
                    <span className="bg-gradient-to-r from-white to-[#0041c1] bg-clip-text text-transparent italic pr-3">
                      Pattukkottai
                    </span>{" "}
                    That Actually Works
                  </h1>
                  <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light max-w-2xl">
                    Fast, mobile-first, SEO-ready websites built for businesses
                    across Pattukkottai, Thanjavur, Mannargudi, Muthupet, and
                    Thiruvarur. From simple business sites to custom web apps —
                    we handle it all.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Link
                      href="/contact"
                      className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                      Get a Free Quote
                      <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0041c1] transition-colors">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </div>
                    </Link>
                    <Link
                      href="/portfolio"
                      className="group flex items-center justify-center gap-3 border border-white/10 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-sm hover:border-white/30 hover:bg-white/5 transition-colors"
                    >
                      View Our Work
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
                        <LayoutTemplate
                          className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(0,65,193,0.8)]"
                          strokeWidth={1}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] max-w-[600px] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { value: "100+", label: "Sites" },
                      { value: "50+", label: "Brands" },
                      { value: "<2s", label: "Load Time" },
                      { value: "4.9★", label: "Rating" },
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

          {/* Overview */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">
                  Why EpiqU
                </h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light text-zinc-300">
                  Most Pattukkottai businesses are losing customers to{" "}
                  <span className="text-white font-medium">
                    slow, outdated, mobile-broken websites
                  </span>
                  . We build sites that load fast, look premium, and turn
                  visitors into customers — engineered right here in Tamil
                  Nadu.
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
                  What You Get
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl font-light">
                  Six things every website we build comes with — no upsells,
                  no surprises.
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

          {/* Website Types */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="mb-16 max-w-3xl">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">
                  Websites We Build
                </h2>
                <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  From Simple Sites to Custom Apps
                </h3>
                <p className="text-zinc-400 text-lg font-light">
                  Whatever your business needs, we have the right stack and
                  the right team.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {websiteTypes.map((type) => (
                  <div
                    key={type.title}
                    className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500"
                  >
                    <div className="flex items-start justify-between mb-6">
                      <h4 className="text-xl font-display font-medium text-white group-hover:text-[#0041c1] transition-colors pr-4">
                        {type.title}
                      </h4>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">
                      {type.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Tech Stack */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-5">
                  <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">
                    Tech Stack
                  </h2>
                  <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">
                    Modern Tools, Future-Proof Builds
                  </h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">
                    We pick the right tech for your goals — performance-first
                    for storefronts, content-friendly for blogs, and scalable
                    architectures for growing businesses.
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap gap-3">
                    {techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-5 py-3 bg-white/5 border border-white/10 rounded-full text-white text-sm font-medium hover:border-[#0041c1]/40 hover:bg-[#0041c1]/10 transition-all duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Process */}
          <section className="py-32 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  How We Build
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
                  A clear, four-step process from first call to live website.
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
                    Building Websites Across Tamil Nadu
                  </h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">
                    Based in Pattukkottai, serving every business across the
                    Thanjavur district and beyond.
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

          {/* Trust */}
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
                  by clients in Pattukkottai and across Thanjavur for fast,
                  reliable web development.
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
                    Everything you need to know about web development with
                    EpiqU in Pattukkottai.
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
                    Ready to Build a Website That Wins?
                  </h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">
                    Tell us about your business. We'll come back with a fixed
                    quote, a clear timeline, and exactly what your new website
                    will deliver.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]"
                    >
                      Get Your Free Quote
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
