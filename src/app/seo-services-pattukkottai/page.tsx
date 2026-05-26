import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  TrendingUp,
  Globe,
  BarChart3,
  Link2,
  FileText,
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

const PAGE_URL = "https://epiqu.in/seo-services-pattukkottai";

export const dynamic = "force-static";
export const revalidate = false;

export const metadata: Metadata = {
  title:
    "SEO Services in Pattukkottai | Search Engine Optimization | EpiqU",
  description:
    "Rank #1 on Google with EpiqU's SEO services in Pattukkottai. Local SEO, technical SEO, link building & content optimization for businesses across Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  keywords: [
    "SEO services Pattukkottai",
    "search engine optimization Pattukkottai",
    "local SEO Pattukkottai",
    "SEO agency Thanjavur",
    "Google ranking Pattukkottai",
    "SEO company Thanjavur district",
    "organic traffic Tamil Nadu",
    "technical SEO Mannargudi",
    "link building Thiruvarur",
    "SEO expert Muthupet",
    "best SEO agency Pattukkottai",
    "EpiqU SEO",
  ],
  openGraph: {
    title: "SEO Services in Pattukkottai | EpiqU",
    description:
      "Local SEO, technical SEO & link building that gets your business to page 1 of Google. Serving Pattukkottai, Thanjavur & Tamil Nadu.",
    url: PAGE_URL,
    type: "website",
    siteName: "EpiqU Digital Agency",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO Services in Pattukkottai | EpiqU",
    description:
      "Local SEO, technical SEO & link building for businesses in Pattukkottai, Thanjavur, Mannargudi, Muthupet & Thiruvarur.",
  },
  alternates: { canonical: PAGE_URL },
};

const benefits = [
  { icon: Globe, title: "Local SEO Dominance", description: "Own the Google Maps local pack so customers in Pattukkottai and Thanjavur find you first." },
  { icon: TrendingUp, title: "First Page Rankings", description: "Data-driven keyword targeting that moves you to page 1 for high-intent searches." },
  { icon: Search, title: "Technical SEO", description: "Site speed, crawlability, structured data, and Core Web Vitals optimized for Google's algorithms." },
  { icon: Link2, title: "Authority Link Building", description: "White-hat backlinks from relevant, high-authority sites that signal trust to search engines." },
  { icon: FileText, title: "Content That Ranks", description: "SEO-optimized blog posts and landing pages that answer user intent and attract organic traffic." },
  { icon: BarChart3, title: "Transparent Reporting", description: "Monthly reports showing keyword positions, traffic growth, and ROI — no vanity metrics." },
];

const process = [
  { step: "01", title: "Comprehensive Audit", description: "Deep technical, content, and backlink audit to identify what's holding your rankings back." },
  { step: "02", title: "Keyword Strategy", description: "Identifying high-volume, low-competition keywords your target audience in Tamil Nadu is searching for." },
  { step: "03", title: "On-Page & Technical", description: "Fixing site architecture, speed, metadata, schema, and internal linking to create a perfect foundation." },
  { step: "04", title: "Off-Page & Content", description: "Continuous link building and content creation to steadily climb and hold your rankings." },
];

const seoServices = [
  { title: "Local SEO", description: "Google Business Profile optimization, local citations, and map pack rankings for Pattukkottai businesses." },
  { title: "Technical SEO", description: "Site speed, mobile optimization, crawl fixes, structured data, and Core Web Vitals improvements." },
  { title: "On-Page SEO", description: "Keyword-optimized titles, meta descriptions, headings, content, and internal linking structure." },
  { title: "Link Building", description: "High-quality, relevant backlinks from authoritative websites that boost your domain authority." },
  { title: "Content Marketing", description: "SEO blog posts, pillar pages, and topic clusters that establish your authority and drive traffic." },
  { title: "SEO Audits & Consulting", description: "One-time audits with actionable recommendations, or ongoing monthly SEO consulting." },
];

const areasServed = ["Pattukkottai", "Thanjavur", "Mannargudi", "Muthupet", "Thiruvarur", "Peravurani", "Adirampattinam", "Orathanadu", "Aranthangi", "Tiruchirappalli"];

const faqs = [
  { question: "How long does SEO take to show results?", answer: "You'll typically see initial movement in 2–3 months, with significant traffic and ranking improvements around months 4–6. SEO is a long-term investment that compounds over time." },
  { question: "Do you guarantee first page rankings?", answer: "No reputable agency guarantees a #1 spot — Google's algorithm changes constantly. However, we have a proven track record of consistently achieving first page rankings for our clients." },
  { question: "How much does SEO cost in Pattukkottai?", answer: "Monthly SEO retainers depend on competition and scope. Local business SEO starts affordably; competitive niches require more investment. We provide a clear quote after a free audit." },
  { question: "What's the difference between local SEO and regular SEO?", answer: "Local SEO focuses on ranking in Google Maps and the local pack for location-based searches (e.g., 'dentist near Pattukkottai'). Regular SEO targets broader organic rankings." },
  { question: "Do I need SEO if I'm running Google Ads?", answer: "Yes. Ads stop the moment you stop paying. SEO builds a sustainable, long-term traffic asset that generates 'free' clicks over time. The best strategy combines both." },
  { question: "Will you work with my existing website?", answer: "Absolutely. We optimize your current site — no need to rebuild. If your site has fundamental issues, we'll recommend fixes as part of the technical SEO phase." },
];

export default function SeoServicesPattukkottaiPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org", "@type": "Service", "@id": PAGE_URL,
    name: "SEO Services in Pattukkottai", serviceType: "Search Engine Optimization",
    description: "Professional SEO services in Pattukkottai — local SEO, technical SEO, link building & content optimization for businesses across Thanjavur district.",
    provider: { "@type": "LocalBusiness", name: "EpiqU Digital Agency", url: "https://epiqu.in", logo: "https://epiqu.in/logo.png", telephone: "+91-XXXXXXXXXX", email: "hello@epiqu.in", address: { "@type": "PostalAddress", streetAddress: "Pattukkottai", addressLocality: "Pattukkottai", addressRegion: "Tamil Nadu", postalCode: "614601", addressCountry: "IN" }, geo: { "@type": "GeoCoordinates", latitude: 10.422, longitude: 79.3196 } },
    areaServed: areasServed.map((name) => ({ "@type": "City", name })),
    url: PAGE_URL,
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "15" },
  };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
  const breadcrumbJsonLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "https://epiqu.in" }, { "@type": "ListItem", position: 2, name: "SEO Services in Pattukkottai", item: PAGE_URL }] };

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
                    <span className="text-white px-3 py-1 bg-[#0041c1] rounded-full border border-[#0041c1]/50 shadow-[0_0_15px_rgba(0,65,193,0.4)]">SEO Services in Pattukkottai</span>
                  </nav>
                  <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-[#0041c1]/10 border border-[#0041c1]/30">
                    <MapPin className="w-3.5 h-3.5 text-[#0041c1]" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#0041c1]">Pattukkottai · Thanjavur · Tamil Nadu</span>
                  </div>
                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8">
                    SEO Services in{" "}<span className="bg-gradient-to-r from-white to-[#0041c1] bg-clip-text text-transparent italic pr-3">Pattukkottai</span>{" "}That Rank
                  </h1>
                  <p className="text-zinc-400 text-xl leading-relaxed mb-10 font-light max-w-2xl">
                    Stop being invisible on Google. EpiqU's SEO services help businesses across Pattukkottai, Thanjavur, Mannargudi, Muthupet, and Thiruvarur dominate search results and drive high-intent organic traffic.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <Link href="/contact" className="group flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                      Get a Free SEO Audit
                      <div className="w-6 h-6 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0041c1] transition-colors"><ArrowRight className="w-3 h-3 text-white" /></div>
                    </Link>
                    <Link href="/services/seo-services" className="group flex items-center justify-center gap-3 border border-white/10 bg-[#111] text-white px-8 py-4 rounded-full font-bold text-sm hover:border-white/30 hover:bg-white/5 transition-colors">
                      Learn More <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                    </Link>
                  </div>
                </div>
                <div className="lg:col-span-5 relative">
                  <div className="relative w-full aspect-square max-w-md mx-auto mb-12">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#0041c1]/20 to-transparent rounded-[3rem] border border-white/10 shadow-[0_0_50px_rgba(0,65,193,0.1)] flex items-center justify-center">
                      <div className="w-32 h-32 rounded-3xl bg-[#0A0E0B] border border-white/10 shadow-2xl flex items-center justify-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-b from-[#0041c1]/30 to-transparent opacity-50" />
                        <Search className="w-16 h-16 text-white relative z-10 drop-shadow-[0_0_15px_rgba(0,65,193,0.8)]" strokeWidth={1} />
                      </div>
                    </div>
                  </div>
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[120%] max-w-[600px] grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[{ value: "500+", label: "Keywords" }, { value: "50+", label: "Clients" }, { value: "Page 1", label: "Results" }, { value: "4.9★", label: "Rating" }].map((stat, i) => (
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
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Why SEO</h2>
                <p className="text-2xl md:text-3xl lg:text-4xl leading-tight font-light text-zinc-300">
                  If you're not on the first page of Google, you're <span className="text-white font-medium">losing customers to competitors who are</span>. SEO builds a sustainable traffic asset that generates leads long after you stop paying for ads.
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
                <p className="text-zinc-400 text-lg max-w-2xl font-light">Six pillars of our SEO service that drive real organic growth.</p>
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

          {/* SEO Services */}
          <section className="py-32 relative">
            <div className="container mx-auto px-6 max-w-[1550px]">
              <div className="mb-16 max-w-3xl">
                <h2 className="text-sm font-bold tracking-[0.3em] uppercase text-[#0041c1] mb-6">Our SEO Services</h2>
                <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">Complete SEO for Every Need</h3>
                <p className="text-zinc-400 text-lg font-light">From local map rankings to national organic traffic — we cover it all.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {seoServices.map((s) => (
                  <div key={s.title} className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 hover:bg-white/10 hover:border-white/20 transition-all duration-500">
                    <div className="flex items-start justify-between mb-6">
                      <h4 className="text-xl font-display font-medium text-white group-hover:text-[#0041c1] transition-colors pr-4">{s.title}</h4>
                      <ArrowUpRight className="w-5 h-5 text-zinc-500 group-hover:text-white transition-colors flex-shrink-0" />
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed font-light">{s.description}</p>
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
                <h2 className="text-4xl md:text-5xl font-display font-medium text-white mb-6">Our SEO Process</h2>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto font-light">A proven four-step framework that delivers consistent ranking improvements.</p>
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
                  <h3 className="text-4xl md:text-5xl font-display font-medium text-white mb-6 leading-tight">SEO for Thanjavur District & Beyond</h3>
                  <p className="text-zinc-400 text-lg font-light leading-relaxed">Helping businesses across Tamil Nadu get found on Google — starting from Pattukkottai.</p>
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
                <p className="text-2xl md:text-3xl font-display font-light text-white leading-snug mb-6">Rated <span className="font-semibold text-[#0041c1]">4.9 / 5</span> by businesses in Pattukkottai and Thanjavur for SEO that delivers real organic growth.</p>
                <p className="text-zinc-500 text-sm font-medium uppercase tracking-[0.2em]">Trusted by 50+ Tamil Nadu brands</p>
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
                  <p className="text-zinc-400 text-lg font-light">Common questions about SEO services in Pattukkottai.</p>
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
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white mb-8 leading-tight">Ready to Rank #1 on Google?</h2>
                  <p className="text-zinc-300 text-xl mb-12 font-light">Get a free SEO audit of your website. We'll show you exactly what's holding you back and how to fix it.</p>
                  <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <Link href="/contact" className="inline-flex items-center gap-3 bg-white text-black px-10 py-5 rounded-full font-bold text-base hover:bg-zinc-200 transition-colors shadow-[0_0_30px_rgba(255,255,255,0.2)]">Get Your Free SEO Audit <ArrowRight className="w-5 h-5" /></Link>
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
