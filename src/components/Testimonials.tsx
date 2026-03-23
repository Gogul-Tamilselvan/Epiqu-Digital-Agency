import { Star, ArrowUpRight, Heart } from "lucide-react";

const testimonials = [
  {
    name: "Mark Ramirez",
    role: "Founder Luna's Inc",
    text: "EpiqU took our brand and elevated it to new heights with their thoughtful analytics and strategic advertising. They've helped us create a cohesive and highly profitable online identity.",
    image: "https://i.pravatar.cc/100?img=11",
    active: true
  },
  {
    name: "Thomas Gala",
    role: "CEO Zentech",
    text: "As a fellow tech professional, I have extremely high standards. EpiqU not only met but exceeded those standards, optimizing our entire funnel for a seamless user experience scaling into the millions.",
    image: "https://i.pravatar.cc/100?img=12",
    active: false
  },
  {
    name: "Sarah Jenkins",
    role: "Marketing Director",
    text: "The web applications they deployed for us completely changed the way we handle customer data. They're fast, responsive, and incredibly easy to work with over the long term.",
    image: "https://i.pravatar.cc/100?img=5",
    active: false
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 relative overflow-hidden" id="testimonials">
      {/* Ambience Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        
        <div className="flex flex-col lg:flex-row gap-6 mb-6 lg:h-[600px]">
          
          {/* LEFT COLUMN: Bubble + Huge Image */}
          <div className="w-full lg:w-5/12 flex flex-col h-[550px] lg:h-full">
            
            {/* Speech Bubble */}
            <div className="bg-[#111] border border-white/5 rounded-[2rem] rounded-br-[4px] p-6 md:p-8 lg:p-10 relative z-20 shadow-[0_20px_40px_rgba(0,0,0,0.5)] w-[90%] md:w-[85%] self-start mt-2 ml-4">
               <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-display font-medium text-white tracking-tight leading-[1.1]">
                 Hear From Our Satisfied Clients Have To Say <Heart className="inline w-6 h-6 md:w-8 md:h-8 text-[#9CF08B] fill-[#9CF08B] relative -top-1 ml-1" />
               </h2>
               
               {/* CSS Triangle Tail pointing down seamlessly */}
               <div className="absolute -bottom-6 right-0 w-0 h-0 border-t-[24px] border-t-[#111] border-l-[32px] border-l-transparent pointer-events-none z-30" />
            </div>

            {/* Huge Vertical Image Box */}
            <div className="flex-1 w-full bg-zinc-900 rounded-[2.5rem] border border-white/5 relative overflow-hidden -mt-12 z-10 group shadow-2xl">
               {/* Abstract/Nature/Tech Image Placeholder filling the box */}
               <img 
                 src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1500&auto=format&fit=crop" 
                 className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-[1500ms]" 
                 alt="Our Clients" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E0B] via-[#0A0E0B]/40 to-transparent" />
               
               <div className="absolute bottom-8 right-8 text-right z-20">
                  <h3 className="text-6xl md:text-7xl lg:text-8xl font-display font-bold text-white drop-shadow-2xl tracking-tighter">
                    10.9K<span className="text-[#9CF08B]">+</span>
                  </h3>
               </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Stacked Testimonial Cards (Auto-scrolling) */}
          <div className="w-full lg:w-7/12 relative h-[500px] lg:h-full overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_5%,black_95%,transparent)] rounded-[2.5rem]">
             <div className="absolute inset-x-0 w-full flex flex-col gap-5 lg:gap-6 animate-[scroll-up_30s_linear_infinite] hover:[animation-play-state:paused]">
                {/* Double the list for seamless infinite auto-scroll */}
                {[...testimonials, ...testimonials].map((test, i) => (
                  <div key={i} className={`relative p-6 md:p-8 lg:px-10 lg:py-8 rounded-[2.5rem] flex flex-col shrink-0 gap-6 md:gap-8 border transition-all duration-500 shadow-2xl
                    ${test.active 
                      ? 'bg-[#121A13]/90 border-[#9CF08B]/30 shadow-[0_15px_40px_rgba(156,240,139,0.08)]' 
                      : 'bg-[#0A0E0B]/70 backdrop-blur-xl border-white/5 hover:border-white/20'}`}>
                     
                     {/* Top: Stars */}
                     <div className="flex gap-1">
                        {[1,2,3,4,5].map(s => (
                          <Star key={s} className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${test.active ? 'text-[#9CF08B] fill-[#9CF08B]' : 'text-white/80 fill-white/80'}`} />
                        ))}
                     </div>

                     {/* Middle: Review Text */}
                     <p className={`text-sm sm:text-base leading-relaxed font-medium md:max-w-[90%] ${test.active ? 'text-zinc-200' : 'text-zinc-300'}`}>
                       "{test.text}"
                     </p>
                     
                     {/* Bottom: Profile & Arrow Button */}
                     <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-4">
                          <img src={test.image} alt={test.name} className="w-12 h-12 rounded-full border-2 border-white/10 shadow-lg" />
                          <div>
                             <h4 className="text-white font-medium text-sm sm:text-base">{test.name}</h4>
                             <p className={`text-xs sm:text-sm font-medium ${test.active ? 'text-[#9CF08B]/80' : 'text-zinc-500'}`}>{test.role}</p>
                          </div>
                        </div>

                        <button className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-transform hover:scale-110 shadow-lg shrink-0
                          ${test.active ? 'bg-[#9CF08B] text-[#050A06]' : 'bg-white/5 border border-white/10 text-white hover:bg-white hover:text-black'}`}>
                           <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                        </button>
                     </div>

                  </div>
               ))}
             </div>
          </div>
        </div>

        {/* BOTTOM BANNER: CTA */}
        <div className="w-full mt-2 bg-[#121A13]/80 backdrop-blur-xl border border-[#9CF08B]/30 rounded-3xl sm:rounded-full p-3 sm:py-3 sm:pl-10 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-[0_15px_40px_rgba(156,240,139,0.15)] relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-r from-[#9CF08B]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
           
           <h3 className="text-white text-xl md:text-2xl lg:text-[1.65rem] font-display font-medium relative z-10 pt-2 sm:pt-0">Are u The Next One!</h3>
           
           <button className="bg-white hover:bg-[#9CF08B] text-[#050A06] px-8 py-3.5 rounded-full font-bold text-sm tracking-wide transition-all duration-300 w-full sm:w-auto text-center shadow-[0_0_15px_rgba(255,255,255,0.2)] hover:shadow-[0_0_25px_rgba(156,240,139,0.5)] relative z-10 hover:-translate-y-0.5">
             Join Now
           </button>
        </div>

      </div>
      
      <style>{`
        @keyframes scroll-up {
          0% { transform: translateY(0); }
          100% { transform: translateY(calc(-50% - 0.75rem)); } /* Accounts for the gap */
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
