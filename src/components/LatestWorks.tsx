import { ArrowUpRight } from "lucide-react";

const projects: Array<{
  id: number;
  title: string;
  category: string;
  gradient: string;
  accent: string;
  url: string;
  image?: string;
}> = [
  {
    id: 1,
    title: "Runwayholidays",
    category: "Travel & Tourism",
    gradient: "from-[#0041c1] via-[#0033a0] to-[#001a5e]",
    accent: "#4d8bff",
    url: "#",
    image: "/works/PROJECT 1.jpg",
  },
  {
    id: 2,
    title: "Aura Cinematic",
    category: "Photography Studio",
    gradient: "from-[#0a0a1a] via-[#10103a] to-[#1a1a4a]",
    accent: "#7c6fff",
    url: "#",
    image: "/works/project1.png",
  },
  {
    id: 3,
    title: "Akash Packaging",
    category: "E-Commerce",
    gradient: "from-[#001433] via-[#002a66] to-[#003d99]",
    accent: "#3399ff",
    url: "#",
  },
  {
    id: 4,
    title: "InstantUdyam",
    category: "Business Registration Platform",
    gradient: "from-[#1a0800] via-[#2d1000] to-[#3d1a00]",
    accent: "#f97316",
    url: "#",
    image: "/works/project2.png",
  },
  {
    id: 5,
    title: "Apex Realty",
    category: "Real Estate",
    gradient: "from-[#000d26] via-[#001a4d] to-[#002673]",
    accent: "#4da6ff",
    url: "#",
  },
  {
    id: 6,
    title: "VeloStore",
    category: "Fashion & Lifestyle",
    gradient: "from-[#0c0c24] via-[#18183d] to-[#222260]",
    accent: "#9b8fff",
    url: "#",
  },
  {
    id: 7,
    title: "MedCore Health",
    category: "Healthcare",
    gradient: "from-[#001233] via-[#00204d] to-[#002e66]",
    accent: "#33aaff",
    url: "#",
  },
  {
    id: 8,
    title: "FinTrack Pro",
    category: "Finance & Analytics",
    gradient: "from-[#020214] via-[#06062e] to-[#0c0c45]",
    accent: "#5577ff",
    url: "#",
  },
];

/* Gradient placeholder when no screenshot is available */
const PlaceholderPreview = ({ gradient, accent, title }: { gradient: string; accent: string; title: string }) => (
  <div className={`w-full h-full bg-gradient-to-br ${gradient} relative overflow-hidden`}>
    {/* Simulated navbar */}
    <div className="absolute top-0 inset-x-0 flex items-center justify-between px-6 py-4 border-b border-white/5">
      <div className="h-3 w-20 rounded-full bg-white/20" />
      <div className="flex gap-3">
        <div className="h-2.5 w-12 rounded-full bg-white/10" />
        <div className="h-2.5 w-12 rounded-full bg-white/10" />
        <div className="h-2.5 w-12 rounded-full bg-white/10" />
        <div className="h-7 w-20 rounded-full" style={{ background: accent, opacity: 0.75 }} />
      </div>
    </div>
    {/* Hero area */}
    <div className="absolute top-16 inset-x-0 px-6 flex flex-col gap-3 pt-4">
      <div className="h-6 w-3/4 rounded-full bg-white/25" />
      <div className="h-6 w-1/2 rounded-full bg-white/20" />
      <div className="h-4 w-2/3 rounded-full bg-white/10 mt-1" />
      <div className="h-4 w-1/2 rounded-full bg-white/10" />
      <div className="flex gap-3 mt-3">
        <div className="h-9 w-24 rounded-full" style={{ background: accent, opacity: 0.8 }} />
        <div className="h-9 w-24 rounded-full bg-white/10" />
      </div>
    </div>
    {/* Feature cards row */}
    <div className="absolute bottom-8 inset-x-6 flex gap-3">
      {[0, 1, 2].map((i) => (
        <div key={i} className="flex-1 h-20 rounded-2xl bg-white/5 border border-white/10 p-3 flex flex-col gap-2">
          <div className="h-2.5 w-1/2 rounded-full" style={{ background: accent, opacity: 0.5 }} />
          <div className="h-2 w-3/4 rounded-full bg-white/15" />
          <div className="h-2 w-1/2 rounded-full bg-white/10" />
        </div>
      ))}
    </div>
    {/* Ambient glows */}
    <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full blur-3xl pointer-events-none" style={{ background: accent, opacity: 0.18 }} />
    <div className="absolute top-8 left-12 w-32 h-32 rounded-full blur-3xl pointer-events-none" style={{ background: accent, opacity: 0.10 }} />
    {/* Title overlay */}
    <div className="absolute inset-0 flex items-center justify-center">
      <span className="text-white/5 font-display font-black text-5xl tracking-tight select-none">{title}</span>
    </div>
  </div>
);

const LatestWorks = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background glows */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[500px] bg-[#0041c1]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1550px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
            <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
              LATEST WORKS
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
              Work that <br />
              <span className="text-[#0041c1]">Speaks for Itself</span>
            </h2>
            
            {/* Horizontal Line Connector + View All Link */}
            <div className="hidden md:flex flex-1 items-center gap-8 mb-4">
              <div className="flex-1 h-[1px] bg-white/10" />
              <a
                href="/portfolio"
                className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 hover:text-white transition-colors duration-300 group"
              >
                View all work
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              </a>
            </div>
          </div>
        </div>

        {/* 4-col grid on desktop, 2-col tablet, 1-col mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {projects.map((project, index) => (
            <a
              key={project.id}
              href={project.url}
              className={`group flex flex-col rounded-xl overflow-hidden cursor-pointer transition-all duration-500
                hover:-translate-y-1.5 hover:shadow-[0_24px_64px_rgba(0,65,193,0.3)] backface-hidden
                ${index >= 4 ? "hidden sm:flex" : "flex"}`}
              style={{ border: "1px solid rgba(255,255,255,0.10)", background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)", transform: "translateZ(0)" }}
            >
              {/* Screenshot — tall portrait (4:5 ratio for 1440x1800px) */}
              <div className="relative overflow-hidden rounded-t-xl" style={{ aspectRatio: "4/5" }}>
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover object-top
                      transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                ) : (
                  <PlaceholderPreview gradient={project.gradient} accent={project.accent} title={project.title} />
                )}

                {/* Bottom fade */}
                <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#0041c1]/0 group-hover:bg-[#0041c1]/8 transition-colors duration-500" />

                {/* Arrow on hover */}
                <div
                  className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center
                    opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100
                    transition-all duration-300"
                  style={{ background: "#0041c1" }}
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                </div>
              </div>

              {/* Card footer */}
              <div className="px-4 py-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-white font-semibold text-sm leading-tight">{project.title}</p>
                  <p className="text-zinc-400 text-xs mt-1">{project.category}</p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-zinc-600 group-hover:text-[#4d8bff]
                    group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestWorks;
