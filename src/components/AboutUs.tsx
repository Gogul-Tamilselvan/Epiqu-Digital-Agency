import { Settings, Sparkles, ArrowRight } from "lucide-react";

const AboutUs = () => {
  return (
    <section className="relative py-20 overflow-hidden" id="about">
      <div className="container mx-auto px-6">
        {/* Header Area */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-12">
          <div className="max-w-2xl">
            <span className="text-[#9CF08B] font-semibold tracking-widest uppercase text-xs mb-4 block">About Us</span>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mb-1">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display text-white/60 leading-tight">
                EpiqU Provides
              </h2>
            </div>
            <div className="flex items-center gap-3 md:gap-4 flex-wrap">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white leading-tight">
                Innovative
              </h2>
              {/* Green geometric shape in place of orange icon */}
              <div className="w-10 h-10 md:w-12 md:h-12 bg-[#9CF08B] rounded-xl flex items-center justify-center rotate-12 shadow-[0_0_20px_rgba(156,240,139,0.2)]">
                <Sparkles className="w-5 h-5 md:w-6 md:h-6 text-[#050A06]" />
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white leading-tight">
                Solutions
              </h2>
            </div>
          </div>
          
          <div className="max-w-md">
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed border-l-[3px] border-[#9CF08B]/40 pl-5">
              Step into the world of endless digital possibilities with EpiqU. Whether you're scaling operations, building a brand, or maximizing ROI, we give you the tools that adapt perfectly to your business.
            </p>
          </div>
        </div>

        {/* Grid Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          
          {/* Left Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-black/30 backdrop-blur-md border border-white/5 rounded-[2rem] p-8 flex-1 flex flex-col relative overflow-hidden group shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-black/40 transition-colors">
              {/* Glow Behind Gear */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-[60px]" />
              
              {/* Gear Illustration Center */}
              <div className="w-full flex justify-center mt-4 mb-10 relative z-10">
                <div className="relative w-32 h-32 cursor-pointer">
                  <div className="absolute inset-0 rounded-full border-t-[8px] border-b-[8px] border-transparent border-t-[#222] border-b-[#222] bg-gradient-to-tr from-[#111] to-[#2a2a2a] shadow-inner shadow-black/80 flex items-center justify-center z-10 group-hover:rotate-180 transition-transform duration-[2000ms] ease-in-out">
                    <Settings className="w-14 h-14 text-zinc-400 stroke-[1.5]" />
                  </div>
                  {/* Outer Rings */}
                  <div className="absolute inset-[-15%] rounded-full border border-white/5 animate-[spin_15s_linear_infinite]" />
                  <div className="absolute inset-[-30%] rounded-full border border-white/10 border-dashed animate-[spin_30s_linear_infinite_reverse]" />
                </div>
              </div>

              <div className="relative z-10 mt-auto">
                <p className="text-base text-zinc-100 mb-2 font-medium">Powered by smart strategies</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <h3 className="text-5xl lg:text-6xl font-display font-semibold text-white tracking-tight">$10M+</h3>
                </div>
                <p className="text-zinc-400 text-xs md:text-sm">Revenue optimized for our clients</p>
              </div>
            </div>

            {/* Collaboration Pill */}
            <div className="bg-black/30 backdrop-blur-md border border-white/5 rounded-full py-4 px-6 flex items-center justify-center gap-3 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-black/40 transition-colors">
              <div className="relative flex items-center justify-center">
                <span className="absolute w-3 h-3 rounded-full bg-[#9CF08B]/40 animate-ping" />
                <span className="relative w-2 h-2 rounded-full bg-[#9CF08B]" />
              </div>
              <span className="text-zinc-100 text-sm font-semibold tracking-wide">Open for Collaboration</span>
            </div>
          </div>

          {/* Middle Column */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="bg-black/30 backdrop-blur-md border border-white/5 rounded-[2rem] p-5 flex items-center gap-4 relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-black/40 transition-colors">
               <div className="flex -space-x-3 relative z-10">
                <div className="w-10 h-10 rounded-full border-2 border-[#111] overflow-hidden bg-black/50">
                  <img src="https://i.pravatar.cc/100?img=12" alt="CEO" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-[#111] overflow-hidden bg-black/50">
                  <img src="https://i.pravatar.cc/100?img=32" alt="CEO" className="w-full h-full object-cover" />
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-[#111] overflow-hidden bg-black/50">
                  <img src="https://i.pravatar.cc/100?img=45" alt="CEO" className="w-full h-full object-cover" />
                </div>
              </div>
              <p className="text-zinc-100 text-sm md:text-base font-medium relative z-10">Trusted by 50+ Brands</p>
            </div>

            <div className="bg-black/30 backdrop-blur-md border border-white/5 rounded-[2rem] p-8 flex-1 flex flex-col justify-between relative overflow-hidden group shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:bg-black/40 transition-colors">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <p className="text-xl md:text-2xl text-zinc-100 relative z-10 leading-snug font-medium max-w-[90%]">
                Seamless digital execution and reliable performance.
              </p>
              <div className="relative z-10 mt-12 lg:mt-0">
                <h3 className="text-6xl md:text-7xl lg:text-8xl leading-none font-display font-semibold text-white tracking-tighter mb-1 opacity-95">
                  99<span className="text-4xl lg:text-5xl text-zinc-500 ml-1 font-sans font-medium">%</span>
                </h3>
                <p className="text-zinc-400 text-sm md:text-base">Client Retention</p>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 bg-[#080C09]/80 backdrop-blur-xl border border-[#9CF08B]/20 shadow-[0_8px_32px_rgba(0,0,0,0.4)] rounded-[2rem] p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden group hover:border-[#9CF08B]/40 transition-colors">
            {/* Dot Pattern Background */}
            <div 
              className="absolute inset-0 opacity-[0.08]" 
              style={{ 
                backgroundImage: 'radial-gradient(rgba(156,240,139,0.8) 1.5px, transparent 1.5px)', 
                backgroundSize: '24px 24px' 
              }} 
            />
            {/* Glow */}
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-[#9CF08B]/10 rounded-full blur-[80px] group-hover:bg-[#9CF08B]/20 transition-colors duration-700" />
            
            <p className="text-xl md:text-2xl text-zinc-100 relative z-10 leading-relaxed mb-12 lg:max-w-sm font-medium">
              We've powered 100+ projects worldwide, helping modern teams streamline workflows and scale intelligently.
            </p>
            
            <div className="relative z-10 mt-auto flex flex-col sm:flex-row lg:flex-col sm:items-end lg:items-start xl:flex-row xl:items-end justify-between gap-6">
              <div>
                <h3 className="text-6xl font-display font-semibold text-white tracking-tight flex items-baseline">
                  4.9
                  <span className="text-3xl text-zinc-500 ml-1 font-sans font-medium">/5</span>
                </h3>
                <p className="text-zinc-500 font-semibold mt-2 uppercase tracking-widest text-[10px]">Trusted globally</p>
              </div>
              
              <button className="bg-[#9CF08B] text-[#050A06] font-semibold text-sm px-6 py-3 rounded-full flex items-center justify-center gap-2 hover:bg-white transition-all duration-300 transform hover:scale-[1.03] active:scale-95 whitespace-nowrap shadow-[0_0_20px_rgba(156,240,139,0.2)]">
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUs;
