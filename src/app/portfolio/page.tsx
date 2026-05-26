import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { portfolioProjects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Our Work & Portfolio | Web, Software & Marketing Projects | EpiqU Pattukkottai",
  description:
    "Explore EpiqU's portfolio of web development, custom software, and digital marketing projects delivered for businesses across Tamil Nadu. Real results, real brands.",
  keywords: [
    "web development portfolio Thanjavur",
    "digital agency projects Pattukkottai",
    "website design work Mannargudi",
    "software projects Tamil Nadu",
    "EpiqU portfolio",
    "best websites Thanjavur district",
    "agency work Thiruvarur",
    "marketing results Pattukkottai",
    "case studies digital agency Tamil Nadu",
  ],
  openGraph: {
    title: "EpiqU Portfolio | Work That Speaks for Itself",
    description:
      "From e-commerce stores to custom software — see how EpiqU has helped 20+ brands grow digitally. Based in Pattukkottai, Thanjavur.",
    url: "https://epiqu.in/portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "EpiqU Portfolio | Work That Speaks for Itself",
    description:
      "From e-commerce stores to custom software — see how EpiqU has helped 20+ brands grow digitally. Based in Pattukkottai, Thanjavur.",
  },
  alternates: {
    canonical: "https://epiqu.in/portfolio",
  },
};

/* Gradient placeholder when no screenshot is available */
function PlaceholderPreview({
  gradient,
  accent,
  title,
}: {
  gradient: string;
  accent: string;
  title: string;
}) {
  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${gradient} relative overflow-hidden`}
    >
      {/* Simulated navbar */}
      <div className="absolute top-0 inset-x-0 flex items-center justify-between px-6 py-4 border-b border-white/5">
        <div className="h-3 w-20 rounded-full bg-white/20" />
        <div className="flex gap-3">
          <div className="h-2.5 w-12 rounded-full bg-white/10" />
          <div className="h-2.5 w-12 rounded-full bg-white/10" />
          <div className="h-2.5 w-12 rounded-full bg-white/10" />
          <div
            className="h-7 w-20 rounded-full"
            style={{ background: accent, opacity: 0.75 }}
          />
        </div>
      </div>
      {/* Hero area */}
      <div className="absolute top-16 inset-x-0 px-6 flex flex-col gap-3 pt-4">
        <div className="h-6 w-3/4 rounded-full bg-white/25" />
        <div className="h-6 w-1/2 rounded-full bg-white/20" />
        <div className="h-4 w-2/3 rounded-full bg-white/10 mt-1" />
        <div className="h-4 w-1/2 rounded-full bg-white/10" />
        <div className="flex gap-3 mt-3">
          <div
            className="h-9 w-24 rounded-full"
            style={{ background: accent, opacity: 0.8 }}
          />
          <div className="h-9 w-24 rounded-full bg-white/10" />
        </div>
      </div>
      {/* Feature cards row */}
      <div className="absolute bottom-8 inset-x-6 flex gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex-1 h-20 rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col gap-2"
          >
            <div
              className="h-2.5 w-1/2 rounded-full"
              style={{ background: accent, opacity: 0.5 }}
            />
            <div className="h-2 w-3/4 rounded-full bg-white/15" />
            <div className="h-2 w-1/2 rounded-full bg-white/10" />
          </div>
        ))}
      </div>
      {/* Ambient glows */}
      <div
        className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full blur-3xl pointer-events-none"
        style={{ background: accent, opacity: 0.18 }}
      />
      <div
        className="absolute top-8 left-12 w-32 h-32 rounded-full blur-3xl pointer-events-none"
        style={{ background: accent, opacity: 0.1 }}
      />
      {/* Title overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-white/5 font-display font-black text-5xl tracking-tight select-none">
          {title}
        </span>
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  // JSON-LD structured data for SEO
  const portfolioJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "EpiqU Portfolio",
    description:
      "A showcase of web development, e-commerce, SaaS, and branding projects by EpiqU Digital Agency.",
    url: "https://epiqu.in/portfolio",
    publisher: {
      "@type": "Organization",
      name: "EpiqU Digital Agency",
      url: "https://epiqu.in",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioJsonLd) }}
      />

      <div className="min-h-screen relative overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#0041c1]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-[#0041c1]/5 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />

        <main className="pt-32 pb-24 relative z-10">
          {/* Hero Section */}
          <section className="container mx-auto px-6 max-w-[1550px] mb-20">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
              <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
                OUR PORTFOLIO
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-3xl mb-6">
              Projects That{" "}
              <span className="text-[#0041c1]">Drive Results</span>
            </h1>
            <p className="text-zinc-300 text-lg max-w-2xl leading-relaxed">
              From startups to established brands — every project we take on is
              built to perform. Here&apos;s a look at the work we&apos;re proud
              of.
            </p>
          </section>

          {/* Portfolio Grid */}
          <section className="container mx-auto px-6 max-w-[1550px]">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {portfolioProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col rounded-2xl overflow-hidden border border-white/10 bg-[#0a1628] hover:border-[#0041c1]/40 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(0,65,193,0.12)] transition-all duration-500 backface-hidden"
                  style={{ transform: "translateZ(0)" }}
                >
                  {/* Screenshot Area — tall portrait ratio */}
                  <div
                    className="relative overflow-hidden flex-1"
                    style={{ aspectRatio: "3/4" }}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} — ${project.category} project by EpiqU`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <PlaceholderPreview
                        gradient={project.gradient}
                        accent={project.accent}
                        title={project.title}
                      />
                    )}

                    {/* Bottom gradient fade into card footer */}
                    <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-[#0a1628] to-transparent" />

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-[#0041c1]/0 group-hover:bg-[#0041c1]/5 transition-colors duration-500" />
                  </div>

                  {/* Card Footer — minimal: title + category + arrow */}
                  <div className="px-5 py-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-sm font-semibold text-white truncate">
                        {project.title}
                      </h2>
                      <p className="text-xs text-zinc-500 mt-0.5 truncate">
                        {project.category}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0 text-zinc-600 group-hover:text-[#0041c1] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="container mx-auto px-6 max-w-[1550px] mt-24">
            <div className="relative rounded-3xl border border-white/5 bg-[#060b18] p-10 md:p-16 text-center overflow-hidden">
              {/* Glow */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-[#0041c1]/15 rounded-full blur-[100px] pointer-events-none" />

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-[#0041c1]/10 border border-[#0041c1]/20 flex items-center justify-center mx-auto mb-6">
                  <Layers className="w-7 h-7 text-[#0041c1]" />
                </div>
                <h2 className="text-2xl md:text-3xl font-display font-bold text-white mb-4">
                  Have a Project in Mind?
                </h2>
                <p className="text-zinc-400 max-w-lg mx-auto mb-8">
                  Let&apos;s build something remarkable together. Tell us about
                  your vision and we&apos;ll turn it into reality.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0041c1] hover:bg-[#0035a3] text-white font-semibold rounded-full transition-colors duration-300"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
