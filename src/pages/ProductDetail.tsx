import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Product } from "@/hooks/useProducts";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowLeft, ShoppingCart, ShieldCheck, CheckCircle2, Box, ArrowRight } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { CartDrawer } from "@/components/CartDrawer";
import { useCart } from "@/context/CartContext";
import * as Icons from "lucide-react";

const getIcon = (iconName: string) => {
  const IconComponent = (Icons as any)[iconName] || Icons.Box;
  return IconComponent;
};

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) addToCart(product);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0E0B] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#9CF08B] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0A0E0B] flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-4xl text-white font-display mb-4">Product Not Found</h1>
        <p className="text-zinc-500 mb-8">The item you're looking for doesn't exist.</p>
        <Link to="/store" className="px-6 py-3 bg-[#9CF08B] text-black font-semibold rounded-full hover:bg-white transition-colors">
          Return to Store
        </Link>
      </div>
    );
  }

  const IconComponent = getIcon(product.iconName || "Box");

  return (
    <>
      <Helmet>
        <title>{product.title} | EpiqU Digital Store</title>
        <meta name="description" content={product.subtitle} />
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] relative overflow-hidden flex flex-col">
        {/* Glow ambients */}
        <div className="absolute -top-32 -right-32 w-[800px] h-[800px] bg-[#9CF08B]/5 rounded-full blur-[200px] pointer-events-none" />
        <Navbar />

        <main className="pt-40 pb-24 relative z-10 flex-1">
          <div className="container mx-auto px-6 max-w-7xl">
            
            {/* Back Link */}
            <Link to="/store" className="inline-flex items-center gap-2 text-zinc-400 hover:text-[#9CF08B] transition-colors font-medium text-sm mb-8">
              <ArrowLeft className="w-4 h-4" /> Back to Store Catalog
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
               
               {/* Left Column: Product Visual/Icon and Demo Embed */}
               <div className="lg:col-span-7 space-y-8">
                  {/* Embedded Website Viewer */}
                  {product.demoUrl ? (
                     <div className="w-full aspect-[4/3] bg-black/50 border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative group">
                        <div className="absolute top-0 left-0 w-full h-10 bg-black/80 backdrop-blur-md border-b border-white/10 flex items-center px-4 gap-2 z-10">
                           <div className="flex gap-1.5">
                              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                              <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                           </div>
                           <div className="mx-auto px-4 py-1 rounded-md bg-white/5 border border-white/5 text-[10px] text-zinc-400 font-mono flex items-center gap-2">
                              {product.demoUrl}
                           </div>
                        </div>
                        <iframe 
                           src={product.demoUrl} 
                           className="w-full h-full pt-10 bg-white"
                           title={`${product.title} Live Preview`}
                           sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                        />
                        <div className="absolute inset-0 border border-[#9CF08B]/0 group-hover:border-[#9CF08B]/30 rounded-3xl transition-colors duration-500 pointer-events-none z-20" />
                     </div>
                  ) : (
                     <div className={`w-full aspect-video bg-gradient-to-br ${product.color || "from-zinc-800 to-black"} rounded-3xl relative overflow-hidden shadow-[0_8px_32px_rgba(0,0,0,0.3)] border border-white/5`}>
                        {product.imageLink ? (
                           <img src={product.imageLink} alt={product.title} className="w-full h-full object-cover opacity-90" />
                        ) : (
                           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-[#111]/80 backdrop-blur-md rounded-3xl border border-white/10 flex items-center justify-center shadow-2xl">
                              <IconComponent className={`w-14 h-14 ${product.accent || "text-white"}`} />
                           </div>
                        )}
                        <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-xs font-bold uppercase tracking-wider text-white">Live Preview Not Available</div>
                     </div>
                  )}

                  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl">
                     <h2 className="text-2xl font-display font-medium text-white mb-4">Product Description</h2>
                     <div className="prose prose-invert prose-p:text-zinc-400 prose-p:leading-relaxed">
                        <p>{product.description || "No extensive description provided for this premium asset."}</p>
                     </div>
                  </div>
               </div>

               {/* Right Column: Checkout & Details */}
               <div className="lg:col-span-5 sticky top-32 space-y-8">
                  <div className="bg-[#111]/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl">
                     <div className="mb-6">
                        <h1 className="text-3xl lg:text-4xl font-display font-medium text-white mb-2 leading-tight">
                           {product.title}
                        </h1>
                        <p className="text-lg text-[#9CF08B] font-medium tracking-wide">
                           {product.subtitle}
                        </p>
                     </div>
                     
                     <div className="flex items-end gap-4 mb-8 pb-8 border-b border-white/10">
                        <span className="text-5xl font-display font-semibold text-white tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
                           {product.price}
                        </span>
                        <span className="text-zinc-500 font-medium mb-1.5 flex items-center gap-1.5">
                           <CheckCircle2 className="w-4 h-4 text-[#9CF08B]" /> One-time payment
                        </span>
                     </div>

                     <div className="space-y-4 mb-8">
                        <div className="flex items-center gap-3 text-sm text-zinc-300">
                           <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#9CF08B]"><CheckCircle2 className="w-4 h-4" /></div>
                           Lifetime Access to all future updates
                        </div>
                        <div className="flex items-center gap-3 text-sm text-zinc-300">
                           <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#9CF08B]"><CheckCircle2 className="w-4 h-4" /></div>
                           Commercial use license included
                        </div>
                        <div className="flex items-center gap-3 text-sm text-zinc-300">
                           <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#9CF08B]"><CheckCircle2 className="w-4 h-4" /></div>
                           Instant digital delivery via email
                        </div>
                     </div>

                     <CartDrawer>
                        <button 
                           onClick={handleAddToCart}
                           className="w-full py-5 bg-[#9CF08B] hover:bg-white text-[#050A06] rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_0_20px_rgba(156,240,139,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] group overflow-hidden relative"
                        >
                           <span className="relative z-10 flex items-center gap-3 text-lg">
                              Add to Checkout <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                           </span>
                           <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[100%] group-hover:animate-shimmer" />
                        </button>
                     </CartDrawer>

                     <div className="mt-6 flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
                        <ShieldCheck className="w-4 h-4 text-[#9CF08B]/70" />
                        Secured Checkout Setup
                     </div>
                  </div>
               </div>
               
            </div>
            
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
}
