import Link from "next/link";
import { Cloud, Cpu, AppWindow, Smartphone, Database, Network, Server, Webhook, BarChart, TrendingUp, Users, Star, Compass, Sparkles, PenTool, LayoutTemplate, Heart, Scissors, Video, MessageSquare, ThumbsUp, Target, MousePointerClick, ArrowUpRight } from "lucide-react";

const services = [
  { 
    title: "Custom Softwares",
    description: "Bespoke digital architecture built to scale — from robust ERPs and CRM systems to intelligent automation tools.",
    size: "lg:col-span-1",
    href: "/services/custom-software",
  },
  { 
    title: "Web Development",
    description: "High-speed, conversion-focused websites that look premium and perform even better.",
    size: "lg:col-span-1",
    href: "/services/web-development",
  },
  { 
    title: "Video Production & UGC",
    description: "Cinematic brand films and scroll-stopping user-generated content that sells while you sleep.",
    size: "lg:col-span-2",
    href: "/services/video-production-ugc",
  },
  { 
    title: "Paid Advertising",
    description: "Precision ad campaigns across Meta, Google & YouTube that deliver measurable ROI.",
    size: "lg:col-span-2",
    href: "/services/paid-advertising",
  },
  { 
    title: "Content Writing",
    description: "Words that connect, persuade, and convert — SEO-optimized and human-first.",
    size: "lg:col-span-1",
    href: "/services/content-writing",
  },
  { 
    title: "Video Editing",
    description: "Fast, cinematic edits that make your content go viral.",
    size: "lg:col-span-1",
    href: "/services/video-editing",
  },
  { 
    title: "Resume & Career Services",
    description: "Because personal brands deserve epic treatment too.",
    size: "lg:col-span-2",
    href: "/services/resume-career-services",
  },
  { 
    title: "Business Consultation",
    description: "Strategic guidance to scale smarter, faster, and bolder.",
    size: "lg:col-span-2",
    href: "/services/business-consultation",
  }
];

const ServiceIllustration = ({ title }: { title: string }) => {
  const containerClass = "w-full h-full bg-[#030604] flex items-center justify-center relative overflow-hidden group-hover:scale-[1.03] transition-transform duration-700";
  const gridClass = "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]";

  switch (title) {
    case "Custom Softwares":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-600/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Cpu className="w-16 h-16 text-blue-400 relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500" />
          
          {/* Floating code bits */}
          <div className="absolute top-10 left-10 w-8 h-8 bg-black/40 backdrop-blur-md rounded border border-white/10 flex items-center justify-center text-[10px] font-mono text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100 -translate-x-4 group-hover:translate-x-0">
            &lt;/&gt;
          </div>
          <div className="absolute bottom-12 right-12 w-10 h-10 bg-black/40 backdrop-blur-md rounded border border-white/10 flex items-center justify-center text-[10px] font-mono text-blue-400 opacity-0 group-hover:opacity-100 transition-all duration-500 delay-200 translate-x-4 group-hover:translate-x-0">
            {`{ }`}
          </div>
          <div className="absolute top-12 right-10 w-6 h-6 bg-blue-500/10 rounded-full border border-blue-500/30 flex items-center justify-center animate-pulse">
            <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
          </div>
        </div>
      );
    case "Digital Marketing":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#0041c1]/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <BarChart className="w-16 h-16 text-[#0041c1] relative z-10 group-hover:-translate-y-2 transition-transform duration-500" />
          <div className="absolute top-6 right-8 w-10 h-10 bg-[#0041c1]/10 backdrop-blur-md rounded-lg border border-[#0041c1]/30 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
            <TrendingUp className="w-5 h-5 text-[#0041c1]" />
          </div>
        </div>
      );
    case "Influencer Marketing":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Users className="w-16 h-16 text-purple-400 relative z-10 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute bottom-6 left-6 w-10 h-10 bg-purple-500/10 backdrop-blur-md rounded-full border border-purple-500/30 flex items-center justify-center -rotate-12 group-hover:rotate-12 transition-transform duration-500">
            <Star className="w-4 h-4 text-purple-300 fill-purple-300" />
          </div>
        </div>
      );
    case "Branding":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Compass className="w-16 h-16 text-amber-400 relative z-10 group-hover:rotate-45 transition-transform duration-700" />
          <div className="absolute top-6 left-8 w-8 h-8 bg-amber-500/10 backdrop-blur-md rounded-full border border-amber-500/30 flex items-center justify-center animate-pulse">
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
        </div>
      );
    case "Logo Design":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <PenTool className="w-16 h-16 text-pink-400 relative z-10 group-hover:-rotate-12 transition-transform duration-500" />
          <div className="absolute right-10 bottom-8 w-12 h-12 bg-transparent border-2 border-dashed border-pink-500/30 rounded-full flex items-center justify-center group-hover:rotate-90 transition-transform duration-1000">
            <div className="w-4 h-4 bg-pink-400/50 rounded-sm group-hover:bg-pink-400 transition-colors duration-500" />
          </div>
        </div>
      );
    case "Web Development":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <LayoutTemplate className="w-16 h-16 text-blue-400 relative z-10 group-hover:-translate-y-1 transition-transform duration-500" />
          <div className="absolute top-6 left-1/2 -translate-x-1/2 w-24 h-6 bg-blue-500/10 backdrop-blur-md rounded-md border border-blue-500/30 flex items-center px-2 gap-1.5 group-hover:-translate-y-1 transition-transform duration-500 shadow-xl">
            <div className="w-2 h-2 rounded-full bg-red-400/80" />
            <div className="w-2 h-2 rounded-full bg-amber-400/80" />
            <div className="w-2 h-2 rounded-full bg-blue-400/80" />
          </div>
        </div>
      );
    case "Video Production & UGC":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="flex items-center gap-4 relative z-10">
            <Video className="w-12 h-12 text-emerald-400 group-hover:scale-110 transition-transform duration-500" />
            <Smartphone className="w-12 h-12 text-rose-400 group-hover:scale-110 transition-transform duration-500" />
          </div>
          <div className="absolute top-8 right-10 flex items-center gap-2 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 px-2 py-1 rounded-md">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-400 tracking-widest">LIVE</span>
          </div>
        </div>
      );
    case "Video Editing":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Scissors className="w-14 h-14 text-indigo-400 relative z-10 group-hover:-rotate-45 group-hover:scale-110 transition-transform duration-500" />
          
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-3/4 flex gap-1 items-end overflow-hidden px-4">
             <div className="h-2 w-1/3 bg-indigo-500/40 rounded-sm relative right-0 group-hover:right-full transition-all duration-1000" />
             <div className="h-4 w-1/4 bg-indigo-400/60 rounded-sm relative right-0 group-hover:right-full transition-all duration-1000 delay-100" />
             <div className="h-3 w-5/12 bg-indigo-500/30 rounded-sm relative right-0 group-hover:right-full transition-all duration-1000 delay-200" />
          </div>
        </div>
      );
    case "Social Media":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <MessageSquare className="w-16 h-16 text-cyan-400 relative z-10 group-hover:-translate-y-2 transition-transform duration-500" />
          <div className="absolute bottom-6 right-8 w-12 h-12 bg-cyan-500/10 backdrop-blur-md rounded-full border border-cyan-500/30 flex items-center justify-center rotate-12 group-hover:-rotate-12 transition-transform duration-500">
            <ThumbsUp className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
      );
    case "Paid Advertising":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Target className="w-16 h-16 text-orange-400 relative z-10 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute bottom-8 left-8 w-10 h-10 bg-orange-500/10 backdrop-blur-md rounded-lg border border-orange-500/30 flex items-center justify-center -translate-y-4 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
            <MousePointerClick className="w-5 h-5 text-orange-400" />
          </div>
        </div>
      );
    case "Content Writing":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-sky-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <PenTool className="w-16 h-16 text-sky-400 relative z-10 group-hover:-rotate-6 transition-transform duration-500" />
          <div className="absolute bottom-6 right-8 w-12 h-12 bg-sky-500/10 backdrop-blur-md rounded-lg border border-sky-500/30 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
            <MessageSquare className="w-5 h-5 text-sky-400" />
          </div>
        </div>
      );
    case "Resume & Career Services":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Users className="w-16 h-16 text-indigo-400 relative z-10 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute top-6 left-8 w-10 h-10 bg-indigo-500/10 backdrop-blur-md rounded-lg border border-indigo-500/30 flex items-center justify-center">
            <Star className="w-5 h-5 text-indigo-400 fill-indigo-400" />
          </div>
        </div>
      );
    case "Business Consultation":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <TrendingUp className="w-16 h-16 text-emerald-400 relative z-10 group-hover:-translate-y-1 transition-transform duration-500" />
          <div className="absolute bottom-8 right-10 w-12 h-12 bg-emerald-500/10 backdrop-blur-md rounded-full border border-emerald-500/30 flex items-center justify-center group-hover:rotate-12 transition-transform duration-500">
            <Compass className="w-6 h-6 text-emerald-400" />
          </div>
        </div>
      );
    default:
      return <div className={containerClass} />;
  }
};

const ServiceIcon = ({ title }: { title: string }) => {
  const iconClass = "w-5 h-5 text-[#4d8bff]";
  switch (title) {
    case "Custom Softwares":
      return <Cpu className={iconClass} />;
    case "Web Development":
      return <LayoutTemplate className={iconClass} />;
    case "Video Production & UGC":
      return <Video className={iconClass} />;
    case "Paid Advertising":
      return <Target className={iconClass} />;
    case "Content Writing":
      return <PenTool className={iconClass} />;
    case "Video Editing":
      return <Scissors className={iconClass} />;
    case "Resume & Career Services":
      return <Users className={iconClass} />;
    case "Business Consultation":
      return <TrendingUp className={iconClass} />;
    default:
      return <Sparkles className={iconClass} />;
  }
};

const Services = () => {
  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      
      {/* Synchronized glow effects with LatestWorks */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[500px] bg-[#0041c1]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-[1550px] relative z-10">
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
            <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
              OUR SERVICES
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-4xl">
              Our Agency Turns <br />
              <span className="text-[#0041c1]">Ideas Into Income</span>
            </h2>
            
            {/* Horizontal Line Connector */}
            <div className="hidden md:block flex-1 h-[1px] bg-white/10 mx-12 mb-4" />
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, index) => (
            <Link
              key={service.title}
              href={service.href}
              className={`group relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-1.5 transition-all duration-500 overflow-hidden ${service.size} min-h-[360px] animate-fade-up`}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              {/* Illustration Area */}
              <div className="w-full h-48 sm:h-52 relative border-b border-white/5">
                <ServiceIllustration title={service.title} />
              </div>

              {/* Text Content */}
              <div className="flex-1 flex flex-col p-7">
                <h3 className="text-lg md:text-xl font-display font-bold text-white mb-2 group-hover:text-[#4d8bff] transition-colors">
                  {service.title}
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors">
                  {service.description}
                </p>

                {/* Bottom arrow */}
                <div className="flex items-center justify-between mt-auto pt-6">
                  <span className="text-xs font-semibold text-[#4d8bff] uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    Learn more
                  </span>
                  <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0041c1] group-hover:border-[#0041c1] transition-all duration-300">
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-white transition-colors" />
                  </div>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute -bottom-8 -right-8 w-28 h-28 bg-[#0041c1]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
