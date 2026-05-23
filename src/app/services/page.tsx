import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, LayoutTemplate, Cpu, Video, Target, PenTool, Scissors, Users, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Our Services | EpiqU Digital Agency",
  description:
    "Explore EpiqU's full range of digital services — web development, custom software, video production, paid advertising, content writing, and more. Built to grow your business.",
  keywords: [
    "digital agency services",
    "web development",
    "custom software",
    "video production",
    "paid advertising",
    "content writing",
    "business consultation",
  ],
  openGraph: {
    title: "Our Services | EpiqU Digital Agency",
    description:
      "From web development to paid ads — EpiqU delivers end-to-end digital solutions that grow your business.",
    url: "https://epiqu.in/services",
    type: "website",
  },
  alternates: {
    canonical: "https://epiqu.in/services",
  },
};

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

export default function ServicesPage() {
  return (
    <>
      <div className="min-h-screen relative overflow-hidden flex flex-col">
        {/* Subtle background glow */}
        <div className="absolute top-1/4 left-1/4 w-[800px] h-[800px] bg-[#0041c1]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />
        
        <Navbar />
        <main className="pt-32 pb-24 relative z-10 flex-1">
          {/* Hero */}
          <section className="container mx-auto px-6 max-w-[1550px] mb-20 relative">
            <div className="flex items-center gap-3 mb-6 animate-fade-up">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
              <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
                WHAT WE DO
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] max-w-4xl mb-8 animate-fade-up delay-100">
              Services Built to{" "}
              <span className="bg-gradient-to-r from-white to-[#0041c1] bg-clip-text text-transparent italic pr-4">Grow Your Business</span>
            </h1>
            <p className="text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed animate-fade-up delay-200 font-light">
              From stunning websites to precision ad campaigns — every service we
              offer is engineered to deliver measurable results for your business.
            </p>
          </section>

          {/* Services Grid */}
          <section className="container mx-auto px-6 max-w-[1550px]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const IconComponent = IconMap[service.icon] || LayoutTemplate;
                return (
                  <Link
                    key={service.id}
                    href={`/services/${service.id}`}
                    className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-white/5 backdrop-blur-lg border border-white/10 p-10 hover:-translate-y-2 hover:bg-white/10 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-500 animate-fade-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {/* Hover Glow Background */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#0041c1]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Hover Border Glow */}
                    <div className="absolute inset-0 rounded-[2rem] border-2 border-transparent group-hover:border-[#0041c1]/30 transition-colors duration-500 pointer-events-none" />

                    {/* Icon Orb */}
                    <div className="relative mb-8 z-10 w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-md border border-white/20 flex items-center justify-center group-hover:border-[#0041c1]/50 group-hover:shadow-[0_0_30px_rgba(0,65,193,0.3)] group-hover:bg-[#0041c1]/10 transition-all duration-500 overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-[#0041c1]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <IconComponent className="w-8 h-8 text-white group-hover:text-[#0041c1] transition-colors duration-500 relative z-10" strokeWidth={1.5} />
                    </div>

                    <div className="relative z-10 flex-1 flex flex-col">
                      <h2 className="text-2xl font-display font-medium text-white group-hover:text-[#0041c1] transition-colors duration-500 mb-4">
                        {service.title}
                      </h2>
                      <p className="text-zinc-400 text-base leading-relaxed flex-1 font-light group-hover:text-zinc-300 transition-colors duration-500">
                        {service.shortDescription}
                      </p>
                      
                      <div className="flex items-center gap-2 mt-8 pt-6 border-t border-white/5 group-hover:border-[#0041c1]/20 transition-colors duration-500">
                        <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-[#0041c1] transition-colors duration-500">
                          <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors duration-500" />
                        </div>
                        <span className="text-white text-sm font-medium tracking-wide">Explore Service</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
