import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Cog,
  Database,
  Lock,
  Layers,
  Zap,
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

const PAGE_URL = "https://epiqu.in/custom-software-pattukkottai";

// Force static rendering
export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title:
    "Custom Software Development in Pattukkottai | ERP, CRM & Automation | EpiqU",
  description:
    "Bespoke software development in Pattukkottai. EpiqU builds ERP, CRM, billing, inventory & automation software for businesses across Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  keywords: [
    "custom software Pattukkottai",
    "software development Thanjavur",
    "ERP software Thanjavur",
    "CRM software Tamil Nadu",
    "business software Mannargudi",
    "automation software Thiruvarur",
    "inventory software Thanjavur district",
    "custom app development Pattukkottai",
    "software company near Mannargudi",
    "billing software Thanjavur",
    "school software Pattukkottai",
    "hospital software Tamil Nadu",
    "software solutions Muthupet",
    "bespoke software Thiruvarur",
  ],
  openGraph: {
    title: "Custom Software Development in Pattukkottai | EpiqU",
    description:
      "ERP, CRM, billing & automation software built for businesses in Pattukkottai, Thanjavur and Tamil Nadu.",
    url: PAGE_URL,
    type: "website",
    siteName: "EpiqU Digital Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "Custom Software Development in Pattukkottai | EpiqU",
    description:
      "ERP, CRM, billing & automation software for businesses in Pattukkottai, Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  },
  alternates: {
    canonical: PAGE_URL,
  },
};

const benefits = [
  {
    icon: Cog,
    title: "Built for Your Workflow",
    description:
      "No compromises — every feature is designed around how your team actually works, not a generic template.",
  },
  {
    icon: Zap,
    title: "Eliminates Manual Work",
    description:
      "Automate billing, inventory, attendance, and repetitive tasks so your team focuses on high-value work.",
  },
  {
    icon: Database,
    title: "Integrates with Everything",
    description:
      "Connects seamlessly with your existing tools — payment gateways, WhatsApp, SMS, accounting software, and more.",
  },
  {
    icon: Layers,
    title: "Scales with Your Business",
    description:
      "Architecture designed to handle 10 users or 10,000 without breaking a sweat as you grow.",
  },
  {
    icon: Lock,
    title: "Secure & Reliable",
    description:
      "Role-based access, encrypted data, regular backups, and 99.9% uptime so your business never stops.",
  },
  {
    icon: Cpu,
    title: "Full Ownership",
    description:
      "You own the code. No vendor lock-in, no recurring licence fees — it's your software forever.",
  },
];

const process = [
  {
    step: "01",
    title: "Requirements Analysis",
    description:
      "We map your business processes, pain points, and goals to define the exact scope of your solution.",
  },
  {
    step: "02",
    title: "Architecture & Design",
    description:
      "Scalable, secure system architecture and UI/UX designed before a single line of code is written.",
  },
  {
    step: "03",
    title: "Agile Development",
    description:
      "Iterative sprints with regular demos so you stay in control and see progress every 2 weeks.",
  },
  {
    step: "04",
    title: "Deploy & Support",
    description:
      "Smooth deployment, full documentation, team training, and ongoing maintenance as your needs evolve.",
  },
];

const softwareTypes = [
  {
    title: "ERP Systems",
    description:
      "End-to-end enterprise resource planning for manufacturing, retail, and service businesses.",
  },
  {
    title: "CRM Software",
    description:
      "Customer relationship management that tracks leads, follow-ups, and sales pipelines.",
  },
  {
    title: "Billing & Invoicing",
    description:
      "GST-compliant billing software with automated invoicing, payment tracking, and reports.",
  },
  {
    title: "Inventory Management",
    description:
      "Real-time stock tracking, purchase orders, and warehouse management for retail and wholesale.",
  },
  {
    title: "School & College Software",
    description:
      "Attendance, fees, timetable, exam management, and parent portals for educational institutions.",
  },
  {
    title: "Hospital & Clinic Software",
    description:
      "Patient records, appointment booking, billing, and pharmacy management for healthcare.",
  },
];

const techStack = [
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "MongoDB",
  "TypeScript",
  "AWS",
  "Docker",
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
    question: "How much does custom software cost in Pattukkottai?",
    answer:
      "Costs vary based on complexity. Simple automation tools start from a few lakhs; full ERP or SaaS platforms range higher depending on modules and integrations. We provide a detailed fixed-price quote after a free discovery call.",
  },
  {
    question: "How long does custom software development take?",
    answer:
      "Simple tools and dashboards: 4–8 weeks. Mid-complexity systems (billing, CRM): 8–16 weeks. Full ERP platforms: 4–6 months. We use agile sprints so you see working software every 2 weeks.",
  },
  {
    question: "What technologies do you use?",
    answer:
      "Primarily React, Next.js, Node.js, Python, PostgreSQL, and MongoDB — chosen based on your specific requirements. We also work with mobile (React Native) when needed.",
  },
  {
    question: "Do you build mobile apps too?",
    answer:
      "Yes. We build cross-platform mobile apps using React Native that share code with your web application, reducing cost and development time.",
  },
  {
    question: "Will I own the source code?",
    answer:
      "Absolutely. You get full ownership of the source code, documentation, and all assets. No vendor lock-in, no recurring licence fees.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer:
      "Yes. We offer monthly maintenance plans covering bug fixes, feature additions, server monitoring, and backups so your software stays healthy as your business grows.",
  },
];

export default function CustomSoftwarePattukkottaiPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": PAGE_URL,
    name: "Custom Software Development in Pattukkottai",
    serviceType: "Custom Software Development",
    description:
      "Bespoke ERP, CRM, billing, inventory & automation software for businesses in Pattukkottai, Thanjavur district and Tamil Nadu.",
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
    areaServed: areasServed.map((name) => ({ "@type": "City", name })),
    url: PAGE_URL,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "15",
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://epiqu.in" },
      { "@type": "ListItem", position: 2, name: "Custom Software in Pattukkottai", item: PAGE_URL },
    ],
  };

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
                    <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">
                      Custom Software in Pattukkottai
                    </span>
                  </nav>

                  <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#0041c1]/10 border border-[#0041c1]/30">
                    <MapPin className="w-3.5 h-3.5 text-[#0041c1]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0041c1]">
                      Pattukkottai · Thanjavur · Tamil Nadu
                    </span>
                  </div>

                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                    Custom Software{" "}
                    <span className="bg-gradient-to-r from-white to-[#0041c1] bg-clip-text text-transparent italic pr-3">
                      Built in Pattukkottai
                    </span>{" "}
                    for Your Business
                  </h1>
                  <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light max-w-2xl">
                    ERP, CRM, billing, inventory, and automation software built from scratch for businesses across Pattukkottai, Thanjavur, Mannargudi, Muthupet, and Thiruvarur. Stop forcing your business into off-the-shelf tools.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Link href="/contact" className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                      Get a Free Consultation
                      <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0041c1] transition-colors">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </div>
                    </Link>
                    <Link href="/services/custom-software" className="group flex items-center justify-center gap-3 border border-white/10 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-sm hover:border-white/30 hover:bg-white/5 transition-colors">
                      Learn More
                      <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                    </Link>
                  </div>
                </div>

                {/* Right Side */}
                <div className="lg:col-span-5 relative">
                  <div className="relative w-full aspect-square max-w-md mx-auto mb-12">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center">
                      <div className="w-32 h-32 rounded-3xl bg-[#0A0E0B] border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0041c1]/30 to-transparent opacity-50" />
                        <Cpu className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(0,65,193,0.8)]" strokeWidth={1} />
                      </div>
                    </div>
                  </div>

                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] max-w-[600px] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { value: "50+", label: "Projects" },
                      { value: "30+", label: "Clients" },
                      { value: "99.9%", label: "Uptime" },
                      { value: "4.9★", label: "Rating" },
                    ].map((stat, i) => (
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
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Why Custom Software</h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light text-zinc-300">
                  Generic software creates generic results. When your business has{" "}
                  <span className="text-white font-medium">unique processes, unique customers, and unique goals</span>, you need software that reflects that — built right here in Pattukkottai.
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
                <p className="text-zinc-400 text-lg max-w-2xl font-light">Six reasons businesses across Thanjavur district choose EpiqU for custom software.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {benefits.map((benefit) => {
                  const Icon = benefit.icon;
                  return (
                    <div key={benefit.title} className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col gap-4 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-500 relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#0041c1]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#0041c1]/20 transition-colors duration-500">
                        <Icon className="w-6 h-6 text-[#0041c1]" />
                      </div>
                      <h3 className="text-xl font-display font-medium text-white relative z-10">{benefit.title}</h3>
                      <p className="text-zinc-400 text-base leading-relaxed font-light relative z-10">{benefit.description}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Software Types */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="mb-16 max-w-3xl">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Software We Build</h2>
                <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">From ERP to Hospital Management</h3>
                <p className="text-zinc-400 text-lg font-light">Whatever your industry, we have the expertise to build software that fits.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {softwareTypes.map((type) => (
                  <div key={type.title} className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                    <div className="flex items-start justify-between mb-6">
                      <h4 className="text-xl font-display font-medium text-white group-hover:text-[#0041c1] transition-colors pr-4">{type.title}</h4>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">{type.description}</p>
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
                  <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Tech Stack</h2>
                  <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">Enterprise-Grade Technology</h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">We pick the right tools for your scale — from lightweight dashboards to enterprise platforms handling thousands of concurrent users.</p>
                </div>
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap gap-3">
                    {techStack.map((tech) => (
                      <span key={tech} className="px-5 py-3 bg-white/5 border border-white/10 rounded-full text-white text-sm font-medium hover:border-[#0041c1]/40 hover:bg-[#0041c1]/10 transition-all duration-300">{tech}</span>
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
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">How We Build</h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">A transparent, four-step process from requirements to deployment.</p>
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
                  <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">Software for Thanjavur District & Beyond</h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">Based in Pattukkottai, building software for businesses across Tamil Nadu.</p>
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
                <div className="flex items-center justify-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-[#0041c1] fill-[#0041c1]" />
                  ))}
                </div>
                <p className="text-2xl md:text-3xl font-display font-light text-white leading-snug mb-6">
                  Rated <span className="font-semibold text-[#0041c1]">4.9 / 5</span> by businesses in Pattukkottai and Thanjavur for reliable, scalable custom software.
                </p>
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em]">Trusted by 30+ Tamil Nadu businesses</p>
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
                  <p className="text-zinc-400 text-lg font-light">Everything you need to know about custom software development with EpiqU in Pattukkottai.</p>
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
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-8 leading-tight">
                    Ready to Build Software That Fits Your Business?
                  </h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">
                    Tell us about your workflow. We'll come back with a clear scope, fixed quote, and timeline — no obligation.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <Link href="/contact" className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]">
                      Get Your Free Consultation
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <a href="mailto:hello@epiqu.in" className="inline-flex items-center gap-3 border border-white/20 bg-white/5 text-white px-10 py-5 rounded-full font-bold text-base hover:bg-white/10 transition-colors">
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
