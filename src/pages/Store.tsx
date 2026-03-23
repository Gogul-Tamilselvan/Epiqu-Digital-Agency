import { Helmet } from "react-helmet-async";
import { ShoppingCart, Star, Box } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/context/CartContext";
import { Skeleton } from "@/components/ui/skeleton";
import { OrderTracker } from "@/components/OrderTracker";

// Internal mapping function to grab the correct lucide-react icon based on a string name stored in Firebase
import * as Icons from "lucide-react";
const getIcon = (iconName: string) => {
  const IconComponent = (Icons as any)[iconName] || Icons.Box;
  return IconComponent;
};

const Store = () => {
  const { products, loading, error } = useProducts(true);
  const { addToCart } = useCart();

  return (
    <>
      <Helmet>
        <title>Digital Store | EpiqU</title>
        <meta name="description" content="Browse our premium digital assets, templates, and resources." />
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden flex flex-col">
        {/* Background Ambience */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />

        <main className="pt-40 pb-24 relative z-10 flex-1">
          <div className="container mx-auto px-6 max-w-7xl">

            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-8 animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-[#9CF08B]/10 border border-[#9CF08B]/30 text-[#9CF08B] rounded-full text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(156,240,139,0.1)]">
                Digital Store
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-medium text-white tracking-tight leading-tight mb-6">
                Premium Resources
              </h1>
              <p className="text-lg text-zinc-400 font-medium mb-0">
                Level up your digital presence with our handcrafted templates, UI kits, and strategic playbooks.
              </p>
            </div>

            {/* Order Tracker — top of page */}
            <div id="track">
              <OrderTracker />
            </div>

            {/* Product Grid */}
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-[#111]/80 backdrop-blur-xl border border-white/5 rounded-[2rem] p-4 h-[400px]">
                    <Skeleton className="w-full h-48 rounded-2xl mb-4 bg-white/5" />
                    <Skeleton className="w-3/4 h-6 mb-2 bg-white/5" />
                    <Skeleton className="w-1/2 h-4 mb-6 bg-white/5" />
                    <Skeleton className="w-full h-12 rounded-full mt-auto bg-white/5" />
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="text-center py-16">
                <p className="text-red-400">{error}</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-16">
                <Box className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                <p className="text-zinc-400">No products available at the moment. Check back soon!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {products.map((prod) => {
                  const IconComponent = getIcon(prod.iconName || "Box");
                  return (
                    <Link to={`/store/${prod.id}`} key={prod.id} className="group flex flex-col pt-2 transition-all duration-500 animate-fade-in cursor-pointer">
                      <div className={`w-full aspect-[4/5] bg-gradient-to-br ${prod.color || "from-zinc-800 to-black"} rounded-[2rem] relative overflow-hidden mb-6 group-hover:scale-[1.02] transition-transform duration-500 shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/5 group-hover:border-[#9CF08B]/30`}>
                        {prod.imageLink ? (
                          <img src={prod.imageLink} alt={prod.title} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                        ) : (
                          <>
                            <div className="absolute inset-0 bg-[#0A0E0B]/60 backdrop-blur-sm group-hover:bg-[#0A0E0B]/30 transition-colors duration-500" />
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-[#111]/80 backdrop-blur-md rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-700">
                              <IconComponent className={`w-10 h-10 ${prod.accent || "text-white"} drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]`} />
                            </div>
                          </>
                        )}
                      </div>

                      <div className="flex-1 flex flex-col px-1">
                        <h3 className="text-lg md:text-xl font-display font-semibold text-white mb-1.5 group-hover:text-[#9CF08B] transition-colors line-clamp-1">{prod.title}</h3>
                        <p className="text-zinc-400 text-xs md:text-sm font-medium mb-4 tracking-wide line-clamp-1">{prod.subtitle}</p>

                        <div className="flex items-center justify-between mb-6">
                          <div className="flex items-center gap-1">
                            {[1,2,3,4,5].map(star => (
                              <Star key={star} className="w-3.5 h-3.5 text-white/40 fill-white/40 group-hover:text-[#9CF08B] group-hover:fill-[#9CF08B] transition-colors" />
                            ))}
                          </div>
                          <span className="text-zinc-500 text-xs font-semibold">{prod.reviews}</span>
                        </div>

                        <button
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); addToCart(prod); }}
                          className="w-full mt-auto py-3.5 bg-transparent border border-white/20 hover:border-[#9CF08B] rounded-full flex items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden group/btn shadow-[0_4px_15px_rgba(156,240,139,0)] hover:shadow-[0_0_20px_rgba(156,240,139,0.2)] hover:bg-[#9CF08B]/5"
                        >
                          <span className="text-white text-sm font-bold group-hover:text-[#9CF08B] transition-colors duration-300 relative z-10 tracking-widest uppercase flex items-center gap-2">
                            {prod.price} <span className="opacity-40 text-white font-normal">|</span> <ShoppingCart className="w-4 h-4" /> QUICK ADD
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[100%] group-hover/btn:animate-shimmer" />
                        </button>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

        </main>

        <Footer />
        <style>{`
          @keyframes shimmer {
            100% { transform: translateX(100%); }
          }
          .animate-shimmer {
            animation: shimmer 1.5s infinite;
          }
        `}</style>
      </div>
    </>
  );
};

export default Store;
