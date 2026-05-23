import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, LayoutTemplate, Cpu, Video, Target, PenTool, Scissors, Users, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services, getServiceById } from "@/data/services";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

interface Props {
  params: Promise<{ id: string }>;
}

const IconMap: Record<string, React.ElementType> = {
  LayoutTemplate,
  Cpu,
  Video,
  Target,
  PenTool,
  Scissors,
  Users,
  TrendingUp,
};

// Generate static params for all services
export async function generateStaticParams() {
  return services.map((s) => ({ id: s.id }));
}

// Generate per-page metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) return { title: "Service Not Found | EpiqU" };

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    keywords: service.keywords,
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `https://epiqu.in/services/${service.id}`,
      type: "website",
      siteName: "EpiqU Digital Agency",
    },
    twitter: {
      card: "summary_large_image",
      title: service.metaTitle,
      description: service.metaDescription,
    },
    alternates: {
      canonical: `https://epiqu.in/services/${service.id}`,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { id } = await params;
  const service = getServiceById(id);
  if (!service) notFound();

  const IconComponent = IconMap[service.icon] || LayoutTemplate;

  // JSON-LD structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "Organization",
      name: "EpiqU Digital Agency",
      url: "https://epiqu.in",
    },
    url: `https://epiqu.in/services/${service.id}`,
    areaServed: "Worldwide",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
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
            {/* Split Background Glows */}
            <div className="absolute top-0 left-0 w-1/2 h-[600px] bg-[#0041c1]/5 blur-[150px] pointer-events-none" />
            <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-white/5 blur-[150px] pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                {/* Left Side: Text & Actions */}
                <div className="lg:col-span-7">
                  {/* Breadcrumb */}
                  <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm text-zinc-400 mb-8 font-medium">
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <span className="text-zinc-600">/</span>
                    <Link href="/services" className="hover:text-white transition-colors">Services</Link>
                    <span className="text-zinc-600">/</span>
                    <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">
                      {service.title}
                    </span>
                  </nav>

                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                    {service.heroHeading}
                  </h1>
                  <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light max-w-2xl">
                    {service.heroSubheading}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Link
                      href="/#contact"
                      className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]"
                    >
                      Get Started Today
                      <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0041c1] transition-colors">
                        <ArrowRight className="w-3 h-3 text-white" />
                      </div>
                    </Link>
                    <Link
                      href="/services"
                      className="group flex items-center justify-center gap-3 border border-white/10 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-sm hover:border-white/30 hover:bg-white/5 transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                      View All Services
                    </Link>
                  </div>
                </div>

                {/* Right Side: Graphic & Stats */}
                <div className="lg:col-span-5 relative">
                  {/* Icon Graphic */}
                  <div className="relative w-full aspect-square max-w-md mx-auto mb-12">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center">
                       <div className="w-32 h-32 rounded-3xl bg-[#0A0E0B] border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-b from-[#0041c1]/30 to-transparent opacity-50" />
                          <IconComponent className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(0,65,193,0.8)]" strokeWidth={1} />
                       </div>
                    </div>
                  </div>

                  {/* Floating Stats */}
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] max-w-[600px] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[
                      { value: "10k+", label: "Projects" },
                      { value: "15k+", label: "Clients" },
                      { value: "4.9/5", label: "Rating" },
                      { value: "10+", label: "Years" },
                    ].map((stat, i) => (
                      <div
                        key={stat.label}
                        className="bg-[#111]/80 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col items-center text-center shadow-xl animate-fade-up"
                        style={{ animationDelay: `${i * 100}ms` }}
                      >
                        <span className="text-xl lg:text-2xl font-display font-medium text-white mb-1">
                          {stat.value}
                        </span>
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
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Overview</h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light text-zinc-300">
                  {service.overview}
                </p>
              </div>
            </div>
          </section>

          {/* Benefits */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            {/* Background Glow to make glassmorphism pop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/10 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="mb-16">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  What You Get
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl font-light">
                  We don't just deliver a service; we deliver measurable business impact. Here is what you can expect when partnering with EpiqU.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.benefits.map((benefit, index) => (
                  <div
                    key={benefit.title}
                    className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 flex flex-col gap-4 hover:border-white/20 hover:bg-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] transition-all duration-500 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0041c1]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="w-12 h-12 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-4 relative z-10 group-hover:bg-[#0041c1]/20 transition-colors duration-500">
                      <CheckCircle2 className="w-6 h-6 text-[#0041c1]" />
                    </div>
                    <h3 className="text-xl font-display font-medium text-white relative z-10">{benefit.title}</h3>
                    <p className="text-zinc-400 text-base leading-relaxed font-light relative z-10">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Process Timeline */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="text-center mb-20">
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                  Our Process
                </h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">
                  A streamlined, transparent workflow designed to take you from concept to completion without the headache.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-12 left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                
                {service.process.map((step) => (
                  <div
                    key={step.step}
                    className="relative flex flex-col items-center text-center group"
                  >
                    <div className="w-24 h-24 rounded-full bg-[#111] border border-white/10 flex items-center justify-center mb-8 relative z-10 group-hover:border-[#0041c1] group-hover:bg-[#0041c1]/10 transition-all duration-500 shadow-xl">
                      <span className="text-3xl font-display font-light text-[#0041c1]">
                        {step.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-display font-medium text-white mb-4">{step.title}</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light max-w-xs">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQs Accordion */}
          <section className="py-24 border-y border-white/5 relative overflow-hidden">
            {/* Background Glow to make glassmorphism pop */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
            
            <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">
                    Frequently Asked Questions
                  </h2>
                </div>
                
                <Accordion type="single" collapsible className="w-full">
                  {service.faqs.map((faq, index) => (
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
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="bg-gradient-to-br from-[#0041c1]/20 to-[#111] border border-[#0041c1]/30 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_0_100px_rgba(0,65,193,0.1)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#0041c1]/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="relative z-10 max-w-3xl mx-auto">
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-8 leading-tight">
                    Ready to Scale Your Business?
                  </h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">
                    Let's talk about your project and how EpiqU can help you achieve exceptional results.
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
