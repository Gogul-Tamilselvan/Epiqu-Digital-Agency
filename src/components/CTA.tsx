import { Instagram, Linkedin, Mail, MessageCircle, ArrowRight } from "lucide-react";

const CTA = () => {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-[#0A0E0B]">
      


      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-6xl">
        
        {/* The Massive Floating Glass Card */}
        <div className="relative bg-[#111]/80 backdrop-blur-3xl border border-white/5 p-8 md:p-16 lg:p-20 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.5)] flex flex-col items-center text-center group">
          
          {/* Internal Glowing Orbs triggering on card hover */}
          <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#9CF08B]/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-[#9CF08B]/20 transition-colors duration-[2s]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-[#9CF08B]/5 rounded-full blur-[120px] pointer-events-none group-hover:-translate-y-20 group-hover:translate-x-20 transition-transform duration-[3s] ease-out" />
          
          {/* Sweeping Light Beam Effect across the card */}
          <div className="absolute top-0 left-[-100%] w-[150%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-30deg] animate-[shimmer_7s_infinite] pointer-events-none z-0" />

          {/* Premium Logo/Icon Header */}
          <div className="w-20 h-20 bg-black/40 border border-white/10 rounded-2xl flex items-center justify-center mb-10 shadow-[0_0_30px_rgba(156,240,139,0.1)] relative z-10 group-hover:border-[#9CF08B]/40 transition-colors duration-700">
             <div className="grid grid-cols-2 gap-1.5 w-10 h-10">
                <div className="bg-[#9CF08B] rounded-tl-lg rounded-br-sm shadow-[0_0_10px_#9CF08B]" />
                <div className="bg-white rounded-tr-lg rounded-bl-sm" />
                <div className="bg-white rounded-bl-lg rounded-tr-sm" />
                <div className="bg-[#9CF08B] rounded-br-lg rounded-tl-sm shadow-[0_0_10px_#9CF08B]" />
             </div>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-6 max-w-4xl relative z-10 drop-shadow-xl">
            Let's Scale Your <br className="hidden md:block"/> Business Together
          </h2>

          <p className="text-zinc-400 text-sm md:text-lg mb-14 max-w-3xl leading-relaxed relative z-10 font-medium tracking-wide">
            Select your preferred method to connect. Our dedicated digital team is ready to analyze your brand and deploy high-converting growth strategies.
          </p>

          {/* Grid Layout for the 4 Contact Channels */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 w-full relative z-10">
            
            {/* WhatsApp */}
            <a href="#whatsapp" className="group/btn flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-md border border-white/5 rounded-[2rem] hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5 hover:-translate-y-2 shadow-xl hover:shadow-[0_20px_40px_rgba(156,240,139,0.15)] transition-all duration-500">
               <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover/btn:bg-[#9CF08B]/20 group-hover/btn:border-[#9CF08B]/50 group-hover/btn:-translate-y-1 transition-all duration-500 mb-4 shadow-lg">
                 <MessageCircle className="w-6 h-6 text-zinc-300 group-hover/btn:text-[#9CF08B] transition-colors duration-300" />
               </div>
               <span className="text-white font-display font-semibold text-lg tracking-wide group-hover/btn:text-[#9CF08B] transition-colors duration-300 mb-1">WhatsApp</span>
               <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest flex items-center gap-1 group-hover/btn:text-white transition-colors duration-300">
                 Message Us <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
               </span>
            </a>

            {/* Instagram */}
            <a href="#instagram" className="group/btn flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-md border border-white/5 rounded-[2rem] hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5 hover:-translate-y-2 shadow-xl hover:shadow-[0_20px_40px_rgba(156,240,139,0.15)] transition-all duration-500">
               <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover/btn:bg-[#9CF08B]/20 group-hover/btn:border-[#9CF08B]/50 group-hover/btn:-translate-y-1 transition-all duration-500 mb-4 shadow-lg">
                 <Instagram className="w-6 h-6 text-zinc-300 group-hover/btn:text-[#9CF08B] transition-colors duration-300" />
               </div>
               <span className="text-white font-display font-semibold text-lg tracking-wide group-hover/btn:text-[#9CF08B] transition-colors duration-300 mb-1">Instagram</span>
               <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest flex items-center gap-1 group-hover/btn:text-white transition-colors duration-300">
                 View Work <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
               </span>
            </a>

            {/* LinkedIn */}
            <a href="#linkedin" className="group/btn flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-md border border-white/5 rounded-[2rem] hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5 hover:-translate-y-2 shadow-xl hover:shadow-[0_20px_40px_rgba(156,240,139,0.15)] transition-all duration-500">
               <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover/btn:bg-[#9CF08B]/20 group-hover/btn:border-[#9CF08B]/50 group-hover/btn:-translate-y-1 transition-all duration-500 mb-4 shadow-lg">
                 <Linkedin className="w-6 h-6 text-zinc-300 group-hover/btn:text-[#9CF08B] transition-colors duration-300" />
               </div>
               <span className="text-white font-display font-semibold text-lg tracking-wide group-hover/btn:text-[#9CF08B] transition-colors duration-300 mb-1">LinkedIn</span>
               <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest flex items-center gap-1 group-hover/btn:text-white transition-colors duration-300">
                 Connect <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
               </span>
            </a>

            {/* Email Us */}
            <a href="#email" className="group/btn flex flex-col items-center justify-center p-8 bg-black/40 backdrop-blur-md border border-white/5 rounded-[2rem] hover:border-[#9CF08B]/50 hover:bg-[#9CF08B]/5 hover:-translate-y-2 shadow-xl hover:shadow-[0_20px_40px_rgba(156,240,139,0.15)] transition-all duration-500">
               <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center group-hover/btn:bg-[#9CF08B]/20 group-hover/btn:border-[#9CF08B]/50 group-hover/btn:-translate-y-1 transition-all duration-500 mb-4 shadow-lg">
                 <Mail className="w-6 h-6 text-zinc-300 group-hover/btn:text-[#9CF08B] transition-colors duration-300" />
               </div>
               <span className="text-white font-display font-semibold text-lg tracking-wide group-hover/btn:text-[#9CF08B] transition-colors duration-300 mb-1">Email Us</span>
               <span className="text-zinc-500 text-xs font-semibold uppercase tracking-widest flex items-center gap-1 group-hover/btn:text-white transition-colors duration-300">
                 Get Quote <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
               </span>
            </a>

          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { left: -100%; opacity: 0; }
          40% { left: 200%; opacity: 1; }
          100% { left: 200%; opacity: 0; }
        }
      `}</style>
    </section>
  );
};

export default CTA;
