"use client";

import { ShoppingCart, X, Plus, Minus, CreditCard, ArrowRight, ShieldCheck } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";;

export const CartDrawer = ({ children }: { children: React.ReactNode }) => {
  const { cart, removeFromCart, updateQuantity, subtotal, itemCount } = useCart();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      
      {/* Drawer Container styled specifically for the EpiqU dark glass theme */}
      <SheetContent className="w-full sm:max-w-md bg-[#0A0E0B]/95 backdrop-blur-2xl border-l border-white/5 p-0 flex flex-col shadow-[-10px_0_40px_rgba(0,0,0,0.5)] z-[100]">
        
        {/* Header */}
        <SheetHeader className="p-6 border-b border-white/5 relative bg-black/20">
          <SheetTitle className="text-xl font-display font-semibold text-white flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#0041c1]/10 border border-[#0041c1]/30 flex items-center justify-center">
              <ShoppingCart className="w-5 h-5 text-[#0041c1]" />
            </div>
            Your Cart
            {itemCount > 0 && <span className="ml-1 bg-[#0041c1] text-[#ffffff] text-[10px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider animate-pulse">{itemCount} Items</span>}
          </SheetTitle>
        </SheetHeader>

        {/* Scrollable Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 scrollbar-hide">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 py-12 text-center">
               <ShoppingCart className="w-12 h-12 text-zinc-700 mb-4" />
               <p className="text-white font-medium mb-2">Your cart is empty</p>
               <p className="text-zinc-500 text-sm">Looks like you haven't added anything yet.</p>
            </div>
          ) : cart.map((item) => (
            <div key={item.product.id} className="flex gap-4 p-3 rounded-[1.5rem] bg-black/40 border border-white/5 hover:border-[#0041c1]/30 hover:bg-white/5 transition-all duration-300 group shadow-lg">
              
              {/* Product Thumbnail */}
              <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${item.product.color || "from-zinc-800 to-black"} border border-white/5 flex items-center justify-center shrink-0 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-300`}>
                 {item.product.imageLink ? (
                   <img src={item.product.imageLink} alt={item.product.title} className="w-full h-full object-cover" />
                 ) : (
                   <>
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300" />
                     <div className="w-10 h-10 rounded-xl bg-black/50 border border-white/10 backdrop-blur-sm shadow-inner relative z-10 flex items-center justify-center">
                       {/* Abstract placeholder using initial */}
                       <span className="text-white text-xs font-bold">{item.product.title.charAt(0)}</span>
                     </div>
                   </>
                 )}
              </div>
              
              {/* Product Details */}
              <div className="flex flex-col flex-1 py-1">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-medium text-sm leading-snug group-hover:text-[#0041c1] transition-colors pr-2">
                    {item.product.title}
                  </h4>
                  <button onClick={() => removeFromCart(item.product.id)} className="text-zinc-500 hover:text-red-400 transition-colors p-1 bg-white/5 rounded-md hover:bg-red-500/10">
                    <X className="w-3 h-3" />
                  </button>
                </div>
                
                <div className="flex items-end justify-between mt-auto">
                  <span className="text-white font-semibold font-display tracking-wide">{item.product.price}</span>
                  
                  {/* Quantity Selector */}
                  <div className="flex items-center gap-2 bg-black/60 rounded-lg p-1 border border-white/5">
                    <button onClick={() => updateQuantity(item.product.id, -1)} className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white/10 text-zinc-400 hover:text-white transition-colors">
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs text-white font-medium w-4 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product.id, 1)} className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-[#0041c1]/20 hover:text-[#0041c1] text-zinc-400 transition-colors">
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {cart.length > 0 && (
            <div className="mt-6 pt-6 border-t border-white/5">
              <div className="flex justify-between items-center mb-3">
                <span className="text-zinc-400 text-sm font-medium">Subtotal</span>
                <span className="text-white font-display font-medium">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-zinc-400 text-sm font-medium">Taxes</span>
                <span className="text-zinc-500 text-sm italic">Calculated at checkout</span>
              </div>
              
              <div className="flex justify-between items-end pt-5 border-t border-white/5 mb-8">
                <span className="text-white font-medium">Estimated Total</span>
                <span className="text-4xl font-display font-semibold text-[#0041c1] drop-shadow-[0_0_10px_rgba(0, 65, 193,0.3)]">
                  ${subtotal.toFixed(2)}
                </span>
              </div>

              <button 
                onClick={() => { setOpen(false); router.push("/checkout"); }}
                className="w-full py-4 bg-[#0041c1] hover:bg-white text-[#ffffff] rounded-2xl font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-[0_0_20px_rgba(0, 65, 193,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:-translate-y-1 group"
              >
                 <CreditCard className="w-5 h-5" />
                 Checkout Securely
                 <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-zinc-500 text-xs font-medium">
                 <ShieldCheck className="w-4 h-4 text-[#0041c1]/70" />
                 SSL Encrypted Payment
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
