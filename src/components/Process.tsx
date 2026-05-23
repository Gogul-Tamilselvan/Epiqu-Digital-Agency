"use client";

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
    <section className="relative py-24 md:py-32 overflow-hidden" id="process">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/4 w-[700px] h-[500px] bg-[#0041c1]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[400px] bg-[#0041c1]/3 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-[1550px]">
        
        {/* Header Area */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
            <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
              4 SIMPLE STEPS
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-white tracking-tight leading-[1.1] max-w-2xl">
              Effortless Process, <br />
              <span className="text-[#0041c1]">Continuous Growth</span>
            </h2>
            
            {/* Horizontal Line Connector */}
            <div className="hidden md:block flex-1 h-[1px] bg-white/10 mx-12 mb-4" />
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className="group bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-10 flex flex-col min-h-[380px] transition-all duration-500 hover:bg-white/[0.08] hover:border-white/20 hover:-translate-y-2"
            >
              <div className="mb-8">
                <span className="text-xl font-display font-semibold text-white/60 group-hover:text-[#4d8bff] transition-colors">
                  {step.num}
                </span>
              </div>
              
              <h3 className="text-2xl font-display font-bold text-white mb-6 leading-snug group-hover:text-white transition-colors">
                {step.title}
              </h3>
              
              <div className="mt-auto">
                <p className="text-zinc-300 text-sm leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Bar */}
        <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-full p-4 pl-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="flex items-center gap-6">
            {/* Avatars */}
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-[#060b18] overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="Team" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-zinc-400 text-sm font-medium tracking-wide">
              Align with Businesses that <span className="text-white font-bold">Choose Quality</span>
            </p>
          </div>

          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm transition-all hover:bg-[#0041c1] hover:text-white"
          >
            Start Now
            <div className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center group-hover:bg-white group-hover:text-[#0041c1] transition-colors">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </button>
        </div>

      </div>
    </section>
  );
};

export default Process;
