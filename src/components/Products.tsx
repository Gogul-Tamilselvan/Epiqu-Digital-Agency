"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const products = [
  {
    id: 1,
    title: "EpiqU CRM",
    description: "All-in-one customer relationship management for growing agencies.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    demoLink: "/store",
  },
  {
    id: 2,
    title: "InstantUdyam",
    description: "Udyam registration platform — file online in 24–48 hours.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    demoLink: "/store",
  },
  {
    id: 3,
    title: "EpiqU Website Builder",
    description: "Drag-and-drop website builder with built-in SEO tools.",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=800&auto=format&fit=crop",
    demoLink: "/store",
  },
  {
    id: 4,
    title: "Social Scheduler Pro",
    description: "Schedule and analyze social media content from one dashboard.",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=800&auto=format&fit=crop",
    demoLink: "/store",
  },
  {
    id: 5,
    title: "Brand Kit Generator",
    description: "AI-powered brand identity — logos, colors, and guidelines in minutes.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop",
    demoLink: "/store",
  },
  {
    id: 6,
    title: "Ad Performance Tracker",
    description: "Real-time ad monitoring across Meta, Google & YouTube.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    demoLink: "/store",
  },
];

const Products = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden" id="products">
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-[700px] h-[500px] bg-[#0041c1]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[400px] bg-[#0041c1]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-[1550px]">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
            <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
              OUR PRODUCTS
            </span>
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-3xl">
              Software & Products <br />
              <span className="text-[#0041c1]">We've Built</span>
            </h2>

            <div className="hidden md:flex flex-1 items-center gap-8 mb-4">
              <div className="flex-1 h-[1px] bg-white/10" />
              <Link
                href="/store"
                className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-300 group"
              >
                View all products
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </Link>
            </div>
          </div>
        </div>

        {/* Products Grid — same style as LatestWorks project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={product.demoLink}
              className="group flex flex-col rounded-xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_64px_rgba(0,65,193,0.2)] animate-fade-up"
              style={{
                border: "1px solid rgba(255,255,255,0.10)",
                background: "rgba(255,255,255,0.04)",
                backdropFilter: "blur(20px)",
                animationDelay: `${index * 80}ms`,
              }}
            >
              {/* Screenshot */}
              <div className="relative overflow-hidden rounded-t-xl" style={{ aspectRatio: "16/10" }}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                {/* Bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0041c1]/0 group-hover:bg-[#0041c1]/10 transition-colors duration-500" />
              </div>

              {/* Card footer */}
              <div className="px-5 py-5 flex flex-col gap-2">
                <h3 className="text-white font-bold text-base">{product.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{product.description}</p>
                
                {/* Try Demo pill */}
                <div className="mt-3 inline-flex items-center gap-2 self-start px-5 py-2.5 rounded-full bg-white/[0.06] border border-white/10 text-white text-xs font-semibold group-hover:bg-[#0041c1] group-hover:border-[#0041c1] transition-all duration-300">
                  Try Demo
                  <ArrowUpRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
