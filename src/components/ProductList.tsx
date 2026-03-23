import { Star, PenTool, Sparkles, Code2, Download } from "lucide-react";

// Sample digital products fitting a premium agency
const digitalProducts = [
  {
    title: "SaaS UI Component Kit",
    subtitle: "Tailwind, React, Figma",
    price: "$49",
    reviews: "327 Reviews",
    color: "from-blue-500/20 to-purple-500/20",
    accent: "text-blue-400",
    icon: PenTool
  },
  {
    title: "Conversion Copy Playbook",
    subtitle: "Emails, Ads, Landing Pages",
    price: "$29",
    reviews: "184 Reviews",
    color: "from-green-500/20 to-emerald-500/20",
    accent: "text-emerald-400",
    icon: Sparkles
  },
  {
    title: "Agency Next.js Boilerplate",
    subtitle: "Authentication, Stripe, DB",
    price: "$99",
    reviews: "256 Reviews",
    color: "from-orange-500/20 to-amber-500/20",
    accent: "text-orange-400",
    icon: Code2
  },
  {
    title: "Figma Pitch Deck Assets",
    subtitle: "Vectors, Proposals, Charts",
    price: "$19",
    reviews: "412 Reviews",
    color: "from-pink-500/20 to-rose-500/20",
    accent: "text-pink-400",
    icon: Download
  }
];

const ProductList = () => {
  return (
    <section className="relative py-24 overflow-hidden" id="store">
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#9CF08B] font-semibold tracking-widest uppercase text-xs mb-4 block">
            Digital Store
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-tight mb-6">
            Premium Resources
          </h2>
          <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
             Level up your digital presence immediately with our handcrafted templates, UI kits, and strategic agency playbooks.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {digitalProducts.map((prod, i) => {
            const Icon = prod.icon;
            return (
               <div key={i} className="group flex flex-col pt-2 transition-all duration-500">
                  
                  {/* Huge Product Image Placeholder */}
                  <div className={`w-full aspect-[4/5] bg-gradient-to-br ${prod.color} rounded-[2rem] relative overflow-hidden mb-6 group-hover:scale-[1.02] transition-transform duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/5 group-hover:border-[#9CF08B]/30`}>
                     {/* Overlay */}
                     <div className="absolute inset-0 bg-[#0A0E0B]/60 backdrop-blur-sm group-hover:bg-[#0A0E0B]/30 transition-colors duration-500" />
                     
                     {/* Product Abstract Icon */}
                     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#111]/80 backdrop-blur-md rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-700">
                        <Icon className={`w-10 h-10 ${prod.accent} drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]`} />
                     </div>
                  </div>

                  {/* Content Area Matching Reference Layout */}
                  <div className="flex-1 flex flex-col px-1">
                     <h3 className="text-lg md:text-xl font-display font-semibold text-white mb-1.5 group-hover:text-[#9CF08B] transition-colors">{prod.title}</h3>
                     <p className="text-zinc-400 text-xs md:text-sm font-medium mb-4 tracking-wide">{prod.subtitle}</p>
                     
                     <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-1">
                           {[1,2,3,4,5].map(star => (
                              <Star key={star} className="w-3.5 h-3.5 text-white/40 fill-white/40 group-hover:text-[#9CF08B] group-hover:fill-[#9CF08B] transition-colors" />
                           ))}
                        </div>
                        <span className="text-zinc-500 text-xs font-semibold">{prod.reviews}</span>
                     </div>
                     
                     {/* Pill CTA Button */}
                     <button className="w-full mt-auto py-3.5 bg-transparent border border-white/20 hover:border-[#9CF08B] rounded-full flex items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden group/btn shadow-[0_4px_15px_rgba(156,240,139,0)] hover:shadow-[0_0_20px_rgba(156,240,139,0.2)] hover:bg-[#9CF08B]/5">
                        <span className="text-white text-sm font-bold group-hover:text-[#9CF08B] transition-colors duration-300 relative z-10 tracking-widest uppercase">
                          {prod.price} <span className="opacity-40 mx-2 text-white font-normal">|</span> QUICK ADD
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover/btn:animate-[shimmer_1.5s_infinite]" />
                     </button>
                  </div>

               </div>
            );
          })}
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default ProductList;
