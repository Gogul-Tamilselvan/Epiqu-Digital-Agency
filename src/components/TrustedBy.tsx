import { Sparkles, Zap, Shield, Target, Globe, Box } from "lucide-react";

const brands = [
  { name: "MENTALWELLNESSLAB", icon: <Sparkles className="w-5 h-5" /> },
  { name: "INSTANTUDYAM", icon: <Zap className="w-5 h-5" /> },
  { name: "SHIFTSQUAD", icon: <Target className="w-5 h-5" /> },
  { name: "AMIRUTLYA", icon: <Globe className="w-5 h-5" /> },
  { name: "AKASH PACKAGINGS", icon: <Box className="w-5 h-5" /> },
  { name: "XPRESS3PL", icon: <Shield className="w-5 h-5" /> },
];

const TrustedBy = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[300px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 mb-12 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-1.5 h-1.5 rounded-full bg-[#0041c1] shadow-[0_0_8px_#0041c1]" />
          <span className="text-zinc-500 font-mono text-[10px] uppercase tracking-[0.5em]">Global Industry Leaders</span>
        </div>
      </div>
      
      {/* Marquee with Fade Mask */}
      <div className="relative flex overflow-hidden group py-4 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <div className="animate-scroll-left flex items-center gap-20 md:gap-40 whitespace-nowrap px-12 md:px-24">
          {[...brands, ...brands, ...brands, ...brands].map((brand, i) => (
            <div 
              key={i} 
              className="flex items-center gap-6 opacity-60 hover:opacity-100 transition-all duration-700 group-hover:pause cursor-default"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shadow-2xl transition-all duration-500 group-hover:border-[#0041c1]/40 group-hover:bg-[#0041c1]/10 group-hover:text-[#0041c1] text-zinc-400">
                {brand.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-2xl md:text-3xl font-display font-black text-white tracking-tighter uppercase transition-all duration-500 group-hover:drop-shadow-[0_0_15px_rgba(0,65,193,0.3)]">
                  {brand.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>


      <style>{`
        .group-hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default TrustedBy;
