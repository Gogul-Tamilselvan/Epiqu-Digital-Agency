import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01.",
    title: "Discovery & Strategy",
    desc: "We analyze your brand, set clear KPIs, and map out a tailored roadmap for your business growth.",
  },
  {
    num: "02.",
    title: "Setup & Integration",
    desc: "Seamlessly integrate our platforms and custom analytics tools without disrupting your current workflow.",
  },
  {
    num: "03.",
    title: "Execution Phase",
    desc: "Our team deploys your campaigns and software solutions with precision, ensuring everything runs smoothly.",
  },
  {
    num: "04.",
    title: "Scale & Optimize",
    desc: "Continuous A/B testing and reporting guarantee maximum return on investment month over month.",
  },
];

const Process = () => {
  return (
    <section className="relative py-24 overflow-hidden" id="process">
      {/* Background glow for ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#9CF08B]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-7xl">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16 relative">
          <div className="max-w-2xl shrink-0">
            <div className="flex items-center gap-3 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#9CF08B] animate-pulse shadow-[0_0_10px_#9CF08B]" />
              <span className="text-[#9CF08B] font-semibold tracking-widest uppercase text-xs">
                4 SIMPLE STEPS
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-tight">
              An Effortless Process,<br />
              Continuous Scaling
            </h2>
          </div>
          
          {/* Subtle connecting line matching layout reference */}
          <div className="hidden md:flex flex-1 items-center h-full pb-3 max-w-xs lg:max-w-md w-full ml-auto">
             <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-white/5 relative">
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-white/20" />
             </div>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className="bg-[#0A0E0B]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-8 flex flex-col min-h-[340px] md:min-h-[400px] overflow-hidden group hover:border-[#9CF08B]/30 hover:bg-[#111]/90 transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.3)] relative"
            >
              {/* Internal abstract hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#9CF08B]/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
              
              <div className="relative z-10">
                <span className="text-5xl md:text-6xl font-display font-semibold text-white/10 group-hover:text-[#9CF08B]/50 transition-colors duration-500 mb-6 block tracking-tighter">
                  {step.num}
                </span>
                <h3 className="text-2xl lg:text-[26px] font-display font-medium text-white mb-2 leading-snug tracking-tight group-hover:text-white transition-colors pr-2">
                  {step.title}
                </h3>
              </div>
              
              <div className="mt-auto relative z-10 pt-10">
                <p className="text-zinc-400 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors duration-500 font-medium tracking-wide">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-[#111]/80 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-2 pl-6 md:pl-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.5)] relative overflow-hidden group hover:border-[#9CF08B]/30 transition-colors duration-500">
          
          {/* Subtle Gradient Background for Banner */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#9CF08B]/0 via-[#9CF08B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          {/* Left side: Avatars & Text */}
          <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10 mt-4 md:mt-0">
            {/* Overlapping Avatars */}
            <div className="flex -space-x-4 mb-2 sm:mb-0">
              {[12, 32, 45, 68].map((imgId, idx) => (
                <div key={idx} className="w-12 h-12 rounded-full border-[3px] border-[#111] overflow-hidden bg-black/50 shadow-sm relative z-10 transition-transform hover:scale-110 hover:z-50 duration-300 cursor-pointer">
                  <img src={`https://i.pravatar.cc/100?img=${imgId}`} alt="avatar" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            
            <p className="text-zinc-300 font-medium text-sm md:text-base tracking-wide text-center sm:text-left leading-tight">
              Align with <span className="text-white font-semibold">100+ Businesses</span><br className="hidden sm:block lg:hidden"/> that Choose Quality
            </p>
          </div>

          {/* Right side: Button matching reference layout */}
          <button className="bg-white hover:bg-[#9CF08B] text-[#050A06] rounded-full p-2 pr-6 md:pr-8 font-bold text-sm flex items-center gap-4 transition-all duration-300 relative z-10 w-full sm:w-auto justify-center group/btn shadow-[0_4px_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(156,240,139,0.4)]">
            <span className="w-10 h-10 bg-[#050A06] rounded-full flex items-center justify-center text-white group-hover/btn:text-[#9CF08B] transition-colors shadow-inner">
              <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-[2px] transition-transform" />
            </span>
            Start Now
          </button>
        </div>

      </div>
    </section>
  );
};

export default Process;
