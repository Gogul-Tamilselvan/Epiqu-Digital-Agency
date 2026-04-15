import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01.",
    title: "Discovery",
    desc: "We start by understanding your business, goals, audience, and current challenges through a detailed onboarding session.",
  },
  {
    num: "02.",
    title: "Strategy & Planning",
    desc: "Our team crafts a customized digital growth plan tailored to your specific industry, market, and budget.",
  },
  {
    num: "03.",
    title: "Execution & Delivery",
    desc: "We build, create, and launch — delivering high-quality work on time with full transparency at every stage.",
  },
  {
    num: "04.",
    title: "Scale & Optimize",
    desc: "We analyze results, refine our approach, and continuously optimize your campaigns and assets for compounding growth.",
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
              An Effortless 4-Step Journey<br />
              to Explosive Growth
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



      </div>
    </section>
  );
};

export default Process;
