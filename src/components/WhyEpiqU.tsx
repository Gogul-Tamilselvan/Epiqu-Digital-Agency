import { Database, PieChart, BarChart as BarChartIcon, TrendingUp, Monitor, Cloud, Globe, Smartphone, Cpu } from "lucide-react";

// Inline animation styles
const animationStyles = `
  @keyframes slide-right {
    0% { transform: translateX(0); opacity: 0; }
    20% { opacity: 1; }
    80% { opacity: 1; }
    100% { transform: translateX(50px); opacity: 0; }
  }
  @keyframes grow-bar-1 { 0%, 100% { height: 30%; } 50% { height: 60%; } }
  @keyframes grow-bar-2 { 0%, 100% { height: 50%; } 50% { height: 80%; } }
  @keyframes grow-bar-3 { 0%, 100% { height: 40%; } 50% { height: 90%; } }
  @keyframes grow-bar-4 { 0%, 100% { height: 70%; } 50% { height: 40%; } }
  @keyframes grow-bar-5 { 0%, 100% { height: 85%; } 50% { height: 100%; } }
  
  @keyframes float-1 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-10px) rotate(5deg); } }
  @keyframes float-2 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(-5deg); } }
  @keyframes float-3 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(10px) rotate(2deg); } }
`;

const WhyEpiqU = () => {
  return (
    <section id="whyus" className="relative py-20 overflow-hidden">
      <style>{animationStyles}</style>
      
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#9CF08B] font-semibold tracking-widest uppercase text-xs mb-4 block">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-tight">
            The EpiqU Advantage
          </h2>
        </div>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          
          {/* Card 1 */}
          <div className="flex flex-col group gap-6">
            <div className="bg-[#9CF08B]/10 border border-[#9CF08B]/20 rounded-full py-4 text-center transition-colors duration-500 shadow-[0_4px_20px_rgba(156,240,139,0.05)] group-hover:bg-[#9CF08B]/20 cursor-default">
              <span className="text-white font-medium text-sm">Visualize Insights Like Never Before</span>
            </div>
            
            <div className="relative h-72 bg-black/40 backdrop-blur-md rounded-[2rem] border border-white/5 flex items-center justify-center overflow-hidden group-hover:border-[#9CF08B]/20 transition-colors shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
               
               {/* Animated Card 1 Content (Data Hub) */}
               <div className="w-full h-full relative flex items-center justify-center gap-10">
                 
                 {/* Connecting Strings (Lines) */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <path d="M 35 50 C 50 50, 50 30, 65 30" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="4 4" className="group-hover:stroke-[#9CF08B]/30 transition-colors duration-700 delay-100" />
                    <path d="M 35 50 C 50 50, 50 50, 65 50" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="4 4" className="group-hover:stroke-[#9CF08B]/30 transition-colors duration-700 delay-200" />
                    <path d="M 35 50 C 50 50, 50 70, 65 70" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" strokeDasharray="4 4" className="group-hover:stroke-[#9CF08B]/30 transition-colors duration-700 delay-300" />
                 </svg>

                 {/* Center Element */}
                 <div className="w-16 h-16 bg-[#111] rounded-2xl border border-[#9CF08B]/30 flex flex-col items-center justify-center gap-1 shadow-[0_0_20px_rgba(156,240,139,0.2)] z-10 relative">
                    <Database className="w-6 h-6 text-[#9CF08B]" />
                    <span className="text-[9px] text-zinc-100 font-medium tracking-wide">Data</span>
                    {/* Animated dot emitting */}
                    <div className="absolute right-[-4px] top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#9CF08B] animate-ping opacity-50 block md:hidden lg:block hidden" />
                 </div>

                 {/* Right Elements */}
                 <div className="flex flex-col gap-4 z-10">
                    <div className="w-10 h-10 bg-zinc-900/90 rounded-xl border border-white/10 flex items-center justify-center relative shadow-lg group-hover:-translate-y-1 transition-transform duration-500">
                      <PieChart className="w-5 h-5 text-white/50 group-hover:text-[#9CF08B] transition-colors" />
                    </div>
                    <div className="w-10 h-10 bg-zinc-900/90 rounded-xl border border-white/10 flex items-center justify-center relative shadow-lg group-hover:scale-110 transition-transform duration-500">
                      <BarChartIcon className="w-5 h-5 text-white/50 group-hover:text-[#9CF08B] transition-colors" />
                    </div>
                    <div className="w-10 h-10 bg-zinc-900/90 rounded-xl border border-white/10 flex items-center justify-center relative shadow-lg group-hover:translate-y-1 transition-transform duration-500">
                      <TrendingUp className="w-5 h-5 text-white/50 group-hover:text-[#9CF08B] transition-colors" />
                    </div>
                 </div>

               </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed px-2">
              Unlock the true potential of your data. EpiqU transforms complex marketing signals into stunning visual insights, making it easier than ever to derive actionable strategy.
            </p>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col group gap-6">
            <div className="relative h-72 bg-black/40 backdrop-blur-md rounded-[2rem] border border-white/5 flex items-end justify-center px-8 pb-8 overflow-hidden group-hover:border-[#9CF08B]/20 transition-colors shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
               
               {/* Background Glow */}
               <div className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 w-48 h-48 bg-[#9CF08B]/5 rounded-full blur-[50px] group-hover:bg-[#9CF08B]/10 transition-colors" />

               {/* Animated Card 2 Content (Chart) */}
               <div className="w-full h-full relative flex items-end justify-between gap-2 z-10 top-4 pt-10">
                 
                 {/* CSS Animated SVG connecting line */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" preserveAspectRatio="none" viewBox="0 0 100 100">
                   <path d="M 10 70 L 30 50 L 50 60 L 70 30 L 90 15" fill="none" stroke="rgba(156,240,139,0.3)" strokeWidth="2" strokeDasharray="5 5" className="group-hover:stroke-[#9CF08B] transition-colors duration-1000" />
                 </svg>

                 {[
                   { id: 1, anim: "grow-bar-1", color: "bg-white/5" },
                   { id: 2, anim: "grow-bar-2", color: "bg-white/10" },
                   { id: 3, anim: "grow-bar-3", color: "bg-[#9CF08B]/10" },
                   { id: 4, anim: "grow-bar-4", color: "bg-[#9CF08B]/20" },
                   { id: 5, anim: "grow-bar-5", color: "bg-[#9CF08B]/30" },
                 ].map((bar, i) => (
                   <div key={i} className={`relative w-8 rounded-t-md border-t border-white/10 flex justify-center transition-all ${bar.color}`} 
                        style={{ height: '50%', animation: `${bar.anim} 3s ease-in-out infinite` }}>
                     {/* Top dot */}
                     <div className="absolute -top-1.5 w-3 h-3 bg-[#050A06] border-[2px] border-[#9CF08B] rounded-full shadow-[0_0_10px_rgba(156,240,139,0.5)] z-30" />
                   </div>
                 ))}
               </div>
            </div>

            <div className="bg-[#9CF08B]/10 border border-[#9CF08B]/20 rounded-full py-4 text-center transition-colors duration-500 shadow-[0_4px_20px_rgba(156,240,139,0.05)] group-hover:bg-[#9CF08B]/20 cursor-default">
              <span className="text-white font-medium text-sm">Predict the Future with Confidence</span>
            </div>
            
            <p className="text-zinc-400 text-sm leading-relaxed px-2">
              Leverage advanced algorithms to forecast trends and stay ahead of the competition. EpiqU empowers you to make proactive decisions based on predictive intelligence.
            </p>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col group gap-6">
            <div className="bg-[#9CF08B]/10 border border-[#9CF08B]/20 rounded-full py-4 text-center transition-colors duration-500 shadow-[0_4px_20px_rgba(156,240,139,0.05)] group-hover:bg-[#9CF08B]/20 cursor-default">
              <span className="text-white font-medium text-sm">Connect & Conquer in Real-Time</span>
            </div>
            
            <div className="relative h-72 bg-black/40 backdrop-blur-md rounded-[2rem] border border-white/5 flex items-center justify-center overflow-hidden group-hover:border-[#9CF08B]/20 transition-colors shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
               
               {/* Animated Card 3 Content (Network) */}
               <div className="w-full h-full relative p-6">
                 
                 {/* Connecting Background Lines */}
                 <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                    <line x1="50" y1="50" x2="25" y2="25" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 3"/>
                    <line x1="50" y1="50" x2="20" y2="75" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 3"/>
                    <line x1="50" y1="50" x2="80" y2="30" stroke="rgba(156,240,139,0.15)" strokeWidth="1.5" className="group-hover:stroke-[#9CF08B]/40 transition-colors"/>
                    <line x1="50" y1="50" x2="75" y2="70" stroke="rgba(255,255,255,0.05)" strokeWidth="1" strokeDasharray="3 3"/>
                 </svg>

                 {/* Center Monitor */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#111] border border-[#9CF08B]/30 rounded-xl flex items-center justify-center shadow-[0_0_30px_rgba(156,240,139,0.15)] z-20 group-hover:scale-110 transition-transform duration-500">
                   <Monitor className="w-6 h-6 text-[#9CF08B]" />
                 </div>
                 
                 {/* Orbiting Nodes */}
                 <div className="absolute top-[20%] left-[20%] w-8 h-8 bg-zinc-900 border border-white/10 rounded-lg flex items-center justify-center z-10" style={{ animation: 'float-1 4s ease-in-out infinite' }}>
                    <BarChartIcon className="w-3.5 h-3.5 text-white/50" />
                 </div>

                 <div className="absolute bottom-[20%] left-[15%] w-8 h-8 bg-zinc-900 border border-white/10 rounded-lg flex items-center justify-center z-10" style={{ animation: 'float-2 5s ease-in-out infinite 1s' }}>
                    <Database className="w-3.5 h-3.5 text-white/50" />
                 </div>

                 <div className="absolute top-[25%] right-[15%] w-10 h-10 bg-[#9CF08B]/10 border border-[#9CF08B]/20 rounded-lg flex items-center justify-center z-10 shadow-[0_0_15px_rgba(156,240,139,0.1)] group-hover:-translate-y-2 transition-transform duration-500" style={{ animation: 'float-3 4.5s ease-in-out infinite 0.5s' }}>
                    <Cloud className="w-5 h-5 text-[#9CF08B]" />
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-[#9CF08B] shadow-[0_0_8px_#9CF08B]" />
                 </div>

                 <div className="absolute bottom-[25%] right-[20%] w-8 h-8 bg-zinc-900 border border-white/10 rounded-lg flex items-center justify-center z-10" style={{ animation: 'float-2 6s ease-in-out infinite 2s' }}>
                    <Cpu className="w-3.5 h-3.5 text-white/50" />
                 </div>

               </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed px-2">
              With EpiqU, integrate seamlessly with your preferred data sources for instant, up-to-the-minute engagement. Experience true real-time brand scaling.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyEpiqU;
