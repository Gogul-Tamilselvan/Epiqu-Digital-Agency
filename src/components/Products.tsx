import { Cpu, Sparkles, LayoutTemplate, ArrowRight, Code2 } from "lucide-react";

const products = [
  {
    name: "EpiqU Analytics AI",
    badge: "BETA",
    description: "Our proprietary AI engine that predicts market trends with 94% accuracy. Train models on your historical ad data in seconds.",
    icon: Cpu,
  },
  {
    name: "Social Automator",
    badge: "EARLY ACCESS",
    description: "Generate, schedule, and A/B test hundreds of social creatives simultaneously using our trained generative models.",
    icon: Sparkles,
  },
  {
    name: "Web Studio Pro",
    badge: "BETA",
    description: "Deploy lightning-fast, conversion-optimized marketing funnels using our headless CMS architecture without writing code.",
    icon: LayoutTemplate,
  },
];

const Products = () => {
  return (
    <section className="relative py-24 overflow-hidden" id="products">
      {/* Huge Background Glow Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#9CF08B]/5 rounded-[100%] blur-[120px] pointer-events-none" />
      
      {/* Subtle grid pattern background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-16">
          <div className="max-w-2xl">
            <div className="flex border border-[#9CF08B]/30 rounded-full w-max p-1 pr-3 mb-6 bg-[#9CF08B]/5 backdrop-blur-md items-center gap-3">
              <span className="px-3 py-1 rounded-full bg-[#9CF08B] text-[#050A06] text-[10px] sm:text-xs font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-[#050A06] rounded-full animate-ping opacity-50 absolute" />
                <span className="w-1.5 h-1.5 bg-[#050A06] rounded-full relative" />
                PUBLIC BETA
              </span>
              <span className="text-zinc-300 font-medium tracking-wide text-xs sm:text-sm">Try Our Products</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-tight">
              Get early access to our <br className="hidden md:block"/>
              <span className="text-white/40">internal tools.</span>
            </h2>
          </div>
          <div className="max-w-md">
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed border-l-[3px] border-[#9CF08B]/40 pl-5">
              We're opening up the proprietary software that powers our agency. Request access to the Beta versions of our internal toolkit and supercharge your own team's digital workflow today.
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => {
            const Icon = product.icon;
            return (
              <div
                key={product.name}
                className="group relative h-full flex flex-col bg-[#0A0E0B]/60 backdrop-blur-xl rounded-[2rem] border border-white/5 p-8 overflow-hidden transition-all duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_60px_rgba(156,240,139,0.1)] hover:-translate-y-2 cursor-pointer"
              >
                {/* Top Border Accent */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:via-[#9CF08B] transition-colors duration-500" />
                
                {/* Deep Hover Glow */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-gradient-to-tl from-[#9CF08B]/10 to-transparent rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                {/* Top Elements (Badge & Icon) */}
                <div className="flex justify-between items-start mb-12 relative z-10 w-full">
                  <div className="w-14 h-14 rounded-2xl bg-[#151A16] border border-white/10 flex items-center justify-center group-hover:bg-[#9CF08B]/10 group-hover:border-[#9CF08B]/40 transition-colors duration-500 shadow-xl relative overflow-hidden">
                    {/* Inner spinning light effect */}
                    <div className="absolute inset-[-50%] bg-gradient-to-r from-transparent via-white/10 to-transparent rotate-45 group-hover:animate-[spin_4s_linear_infinite]" />
                    <Icon className="w-6 h-6 text-zinc-400 group-hover:text-[#9CF08B] transition-colors duration-500 relative z-10" />
                  </div>
                  
                  <div className="px-3 py-1.5 rounded-full bg-black/40 border border-white/5 group-hover:border-[#9CF08B]/20 transition-colors shadow-inner flex items-center gap-2">
                    <Code2 className="w-3 h-3 text-zinc-500 group-hover:text-[#9CF08B] transition-colors" />
                    <span className="text-zinc-400 text-[10px] font-bold tracking-widest uppercase group-hover:text-[#9CF08B] transition-colors">
                      {product.badge}
                    </span>
                  </div>
                </div>

                {/* Text Content */}
                <div className="relative z-10 mt-auto">
                  <h3 className="text-2xl lg:text-3xl font-display font-medium text-white mb-4 tracking-tight group-hover:text-[#9CF08B] transition-colors duration-500">
                    {product.name}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-medium">
                    {product.description}
                  </p>
                </div>

                {/* CTA Button */}
                <button className="relative w-full py-4 rounded-xl flex items-center justify-center gap-2 overflow-hidden mt-auto bg-[#1A221C] border border-white/5 group-hover:bg-[#9CF08B] group-hover:border-[#9CF08B] transition-all duration-500 shadow-inner group-hover:shadow-[0_0_20px_rgba(156,240,139,0.4)]">
                   {/* Button Shimmer */}
                   <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover:animate-[shimmer_2s_infinite]" />
                   <span className="text-zinc-300 text-sm font-semibold group-hover:text-[#050A06] transition-colors duration-500 z-10 tracking-wide">
                     Request Access
                   </span>
                   <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#050A06] transition-colors duration-500 z-10 group-hover:translate-x-1" />
                </button>

              </div>
            );
          })}
        </div>
      </div>
      
      {/* CSS Animation Logic */}
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default Products;
