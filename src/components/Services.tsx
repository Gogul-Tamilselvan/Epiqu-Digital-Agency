import { ArrowLeft, ArrowRight, Cloud, Cpu, AppWindow, Smartphone, Database, Network, Server, Webhook, BarChart, TrendingUp, Users, Star, Compass, Sparkles, PenTool, LayoutTemplate, Heart, Scissors, Video, MessageSquare, ThumbsUp, Target, MousePointerClick } from "lucide-react";
import { useRef, useEffect } from "react";

const services = [
  { 
    title: "Branding",
    description: "From forgettable to unforgettable — logos, identity, and story that make you stand out instantly."
  },
  { 
    title: "Web Development",
    description: "High-speed, conversion-focused websites that look premium and perform even better."
  },
  { 
    title: "Video Production & UGC",
    description: "Cinematic brand films and scroll-stopping user-generated content that sells while you sleep."
  },
  { 
    title: "Paid Advertising",
    description: "Precision ad campaigns across Meta, Google & YouTube that deliver measurable ROI."
  },
  { 
    title: "Content Writing",
    description: "Words that connect, persuade, and convert — SEO-optimized and human-first."
  },
  { 
    title: "Video Editing",
    description: "Fast, cinematic edits that make your content go viral."
  },
  { 
    title: "Resume & Career Services",
    description: "Because personal brands deserve epic treatment too."
  },
  { 
    title: "Business Consultation",
    description: "Strategic guidance to scale smarter, faster, and bolder."
  }
];

const ServiceIllustration = ({ title }: { title: string }) => {
  const containerClass = "w-full h-full bg-[#030604] flex items-center justify-center relative overflow-hidden group-hover:scale-[1.03] transition-transform duration-700";
  const gridClass = "absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:20px_20px]";

  switch (title) {
    case "Digital Marketing":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#9CF08B]/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <BarChart className="w-16 h-16 text-[#9CF08B] relative z-10 group-hover:-translate-y-2 transition-transform duration-500" />
          <div className="absolute top-6 right-8 w-10 h-10 bg-[#9CF08B]/10 backdrop-blur-md rounded-lg border border-[#9CF08B]/30 flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
            <TrendingUp className="w-5 h-5 text-[#9CF08B]" />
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
            <div className="w-2 h-2 rounded-full bg-green-400/80" />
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
    case "Video Production":
      return (
        <div className={containerClass}>
          <div className={gridClass} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-500/20 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
          <Video className="w-16 h-16 text-emerald-400 relative z-10 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute top-8 right-10 flex items-center gap-2 bg-emerald-500/10 backdrop-blur-md border border-emerald-500/30 px-2 py-1 rounded-md">
            <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-400 tracking-widest">REC</span>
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

const Services = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationId: number;
    let isHovered = false;

    const scroll = () => {
      if (!isHovered && scrollContainer) {
        scrollContainer.scrollLeft += 1; // Move slowly
        
        // Reset to start if we reach the end (approximate check)
        if (scrollContainer.scrollLeft >= scrollContainer.scrollWidth - scrollContainer.clientWidth - 1) {
          scrollContainer.scrollLeft = 0;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    const handleMouseEnter = () => { isHovered = true; };
    const handleMouseLeave = () => { isHovered = false; };

    scrollContainer.addEventListener('mouseenter', handleMouseEnter);
    scrollContainer.addEventListener('mouseleave', handleMouseLeave);
    
    // Also pause on touch for mobile users
    scrollContainer.addEventListener('touchstart', handleMouseEnter, { passive: true });
    scrollContainer.addEventListener('touchend', handleMouseLeave, { passive: true });

    return () => {
      cancelAnimationFrame(animationId);
      if (scrollContainer) {
        scrollContainer.removeEventListener('mouseenter', handleMouseEnter);
        scrollContainer.removeEventListener('mouseleave', handleMouseLeave);
        scrollContainer.removeEventListener('touchstart', handleMouseEnter);
        scrollContainer.removeEventListener('touchend', handleMouseLeave);
      }
    };
  }, []);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-24 md:py-32 overflow-hidden">
      <div className="container mx-auto px-6 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white leading-tight tracking-tight">
              Our Agency Turns <span className="text-[#9CF08B]">Ideas Into Income</span>
            </h2>
          </div>
          
          {/* Navigation Arrows */}
          <div className="flex items-center gap-4">
            <button 
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center text-white hover:bg-[#9CF08B] hover:text-[#050A06] hover:border-[#9CF08B] transition-all cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={scrollRight}
              className="w-12 h-12 rounded-full border border-white/10 bg-black/40 backdrop-blur-xl flex items-center justify-center text-white hover:bg-[#9CF08B] hover:text-[#050A06] hover:border-[#9CF08B] transition-all cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Slider */}
      <div className="pl-6 md:pl-0">
        <div className="container mx-auto px-0 md:px-6">
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {/* Repeat services for continuous scrolling effect */}
            {[...services, ...services, ...services].map((service, index) => (
              <div 
                key={`${service.title}-${index}`}
                className="flex-none w-[280px] sm:w-[350px] md:w-[400px]"
              >
                <div className="bg-black/30 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] h-full flex flex-col group hover:bg-black/50 transition-colors duration-300 relative overflow-hidden">
                  
                  {/* Visual Illustration */}
                  <div className="w-full h-48 sm:h-56 rounded-xl overflow-hidden mb-6 border border-white/5 shadow-inner">
                    <ServiceIllustration title={service.title} />
                  </div>

                  {/* Text Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-xl md:text-2xl font-display font-semibold text-white mb-3 group-hover:text-[#9CF08B] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Hide scrollbar pseudo-element logic for Webkit */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
};

export default Services;
