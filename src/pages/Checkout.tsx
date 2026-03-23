import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle2, ShieldCheck, Mail, ArrowLeft, Loader2, ExternalLink, Copy, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { db } from "@/lib/firebase";
import { doc, updateDoc, increment, collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useCurrency } from "@/hooks/useCurrency";
import emailjs from "@emailjs/browser";

const PAYPAL_ME_LINK = "https://www.paypal.com/paypalme/gogultamilselvan";

// Generate a unique tracking ID like EPIQU-A1B2C3D4
const generateTrackingId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let id = "EPIQU-";
  for (let i = 0; i < 8; i++) id += chars[Math.floor(Math.random() * chars.length)];
  return id;
};

// Send confirmation email via EmailJS
const sendConfirmationEmail = async (params: {
  to_email: string;
  tracking_id: string;
  items: string;
  total: string;
  payment_method: string;
}) => {
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        to_email: params.to_email,
        to_name: params.to_email.split("@")[0],
        tracking_id: params.tracking_id,
        items: params.items,
        total: params.total,
        payment_method: params.payment_method,
        store_url: window.location.origin + "/store",
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    console.log("Confirmation email sent to:", params.to_email);
  } catch (err) {
    console.warn("EmailJS send failed:", err);
  }
};

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { currency, formatPrice, parseToINR } = useCurrency();

  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"razorpay" | "paypal">("razorpay");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMethod, setSuccessMethod] = useState<"razorpay" | "paypal">("razorpay");
  const [trackingId, setTrackingId] = useState("");
  const [copied, setCopied] = useState(false);

  const copyTracking = () => {
    navigator.clipboard.writeText(trackingId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const logOrder = async (paymentId: string, method: string): Promise<string> => {
    const tid = generateTrackingId();
    const snapshot = [...cart];
    const emailSnapshot = email;

    try {
      await addDoc(collection(db, "orders"), {
        customerEmail: emailSnapshot,
        trackingId: tid,
        items: snapshot.map(item => ({
          productId: item.product.id,
          productTitle: item.product.title,
          price: item.product.price,
          quantity: item.quantity
        })),
        totalAmount: subtotal,
        razorpayPaymentId: paymentId,
        paymentMethod: method,
        status: "pending_fulfillment",
        createdAt: serverTimestamp()
      });

      // Increment download counters
      snapshot.forEach(item =>
        updateDoc(doc(db, "products", item.product.id), {
          downloads: increment(item.quantity)
        }).catch(() => {})
      );
    } catch (err: any) {
      console.warn("Firestore log failed (payment succeeded):", err.message);
      console.warn("Manual delivery email:", emailSnapshot, "Tracking:", tid);
    }

    // Send confirmation email with tracking ID
    await sendConfirmationEmail({
      to_email: emailSnapshot,
      tracking_id: tid,
      items: snapshot.map(i => `${i.product.title} (x${i.quantity})`).join(", "),
      total: `₹${subtotal.toLocaleString("en-IN")}`,
      payment_method: method === "paypal" ? "PayPal" : "Razorpay",
    });

    return tid;
  };

  const loadRazorpay = () =>
    new Promise<boolean>(resolve => {
      if ((window as any).Razorpay) { resolve(true); return; }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  const handleRazorpay = async () => {
    setIsProcessing(true);
    try {
      const loaded = await loadRazorpay();
      if (!loaded) {
        toast({ title: "SDK Failed", description: "Razorpay SDK failed to load. Check your connection.", variant: "destructive" });
        setIsProcessing(false);
        return;
      }

      const cartSnapshot = [...cart];
      const emailSnapshot = email;

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_SUeuOC3hy6ifw3",
        amount: Math.round(subtotal * 100),
        currency: "INR",
        name: "EpiqU Digital Solutions",
        description: cartSnapshot.map(i => i.product.title).join(", "),
        handler: async (response: any) => {
          setIsProcessing(true);
          const tid = await logOrder(response.razorpay_payment_id || "rzp_" + Date.now(), "razorpay");
          setTrackingId(tid);
          setSuccessMethod("razorpay");
          setIsSuccess(true);
          clearCart();
          toast({ title: "Payment Successful! 🎉", description: `Tracking ID: ${tid} — Check your email!` });
          setIsProcessing(false);
        },
        prefill: { email: emailSnapshot },
        theme: { color: "#9CF08B" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", (res: any) => {
        toast({ title: "Payment Failed", description: res.error.description, variant: "destructive" });
        setIsProcessing(false);
      });
      rzp.open();
    } catch (err: any) {
      toast({ title: "Checkout Error", description: err.message || "Something went wrong.", variant: "destructive" });
      setIsProcessing(false);
    }
  };

  const handlePayPal = async () => {
    if (!email) {
      toast({ title: "Email required", description: "Enter your email first.", variant: "destructive" });
      return;
    }
    setIsProcessing(true);
    const tid = await logOrder("paypal_pending_" + Date.now(), "paypal");
    setTrackingId(tid);

    const usdAmount = (subtotal * 0.012).toFixed(2);
    window.open(`${PAYPAL_ME_LINK}/${usdAmount}USD`, "_blank");

    setSuccessMethod("paypal");
    setIsSuccess(true);
    clearCart();
    toast({ title: "Redirecting to PayPal 🔵", description: `Your tracking ID: ${tid}` });
    setIsProcessing(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast({ title: "Email required", variant: "destructive" });
      return;
    }
    if (paymentMethod === "razorpay") handleRazorpay();
    else handlePayPal();
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="min-h-screen bg-[#0A0E0B] flex flex-col">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-40">
          <h1 className="text-4xl text-white font-display mb-4">Your cart is empty</h1>
          <p className="text-zinc-500 mb-8">Add products to proceed to checkout.</p>
          <button onClick={() => navigate("/store")} className="px-6 py-3 bg-[#9CF08B] text-black font-semibold rounded-full hover:bg-white transition-colors">
            Return to Store
          </button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Checkout | EpiqU Secure Payment</title>
      </Helmet>

      <div className="min-h-screen bg-[#0A0E0B] flex flex-col">
        <Navbar />

        <main className="flex-1 pt-40 pb-24 relative">
          <div className="container mx-auto px-6 max-w-4xl">

            {isSuccess ? (
              <div className="bg-[#111]/80 backdrop-blur-xl border border-[#9CF08B]/30 p-10 rounded-3xl text-center max-w-2xl mx-auto shadow-2xl animate-fade-in relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#9CF08B]/10 rounded-full blur-[100px] pointer-events-none" />
                <div className="w-20 h-20 bg-[#9CF08B]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-[#9CF08B]" />
                </div>
                <h1 className="text-4xl font-display font-medium text-white mb-3">
                  {successMethod === "paypal" ? "Payment Initiated! 🔵" : "Payment Successful! 🎉"}
                </h1>
                <p className="text-zinc-400 mb-6 leading-relaxed">
                  A confirmation email with your <strong>tracking ID</strong> has been sent to <strong className="text-white">{email}</strong>. 
                  Our team will manually deliver your product links within a few hours.
                </p>

                {/* Tracking ID display */}
                <div className="bg-black/40 border border-[#9CF08B]/30 rounded-2xl p-5 mb-6">
                  <p className="text-zinc-400 text-xs uppercase tracking-widest mb-2">Your Tracking ID</p>
                  <div className="flex items-center justify-center gap-3">
                    <span className="font-mono text-2xl font-bold text-[#9CF08B] tracking-widest">{trackingId}</span>
                    <button onClick={copyTracking} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                      {copied ? <Check className="w-4 h-4 text-[#9CF08B]" /> : <Copy className="w-4 h-4 text-zinc-400" />}
                    </button>
                  </div>
                  <p className="text-zinc-600 text-xs mt-2">Use this ID in the store's Order Tracking section</p>
                </div>

                {successMethod === "paypal" && (
                  <a
                    href={`${PAYPAL_ME_LINK}/${(subtotal * 0.012).toFixed(2)}USD`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 mb-4 bg-[#003087] text-white font-bold rounded-xl hover:bg-[#001f5b] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" /> Open PayPal Again
                  </a>
                )}

                <div className="flex gap-3 justify-center mt-2 flex-wrap">
                  <button
                    onClick={() => navigate("/store#track")}
                    className="px-6 py-3 bg-[#9CF08B]/10 border border-[#9CF08B]/30 text-[#9CF08B] font-semibold rounded-full hover:bg-[#9CF08B]/20 transition-colors"
                  >
                    Track My Order
                  </button>
                  <button onClick={() => navigate("/store")} className="px-6 py-3 border border-white/20 text-white font-semibold rounded-full hover:bg-white/5 transition-colors inline-flex items-center gap-2">
                    <ArrowLeft className="w-4 h-4" /> Back to Store
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Left: Order Summary */}
                <div>
                  <h2 className="text-2xl font-display font-medium text-white mb-6">Order Summary</h2>
                  <div className="space-y-4 bg-[#111]/50 p-6 rounded-2xl border border-white/5">
                    {cart.map(item => {
                      const inr = parseToINR(item.product.price) * item.quantity;
                      return (
                        <div key={item.product.id} className="flex justify-between items-center text-sm">
                          <div>
                            <p className="text-white font-medium">{item.product.title}</p>
                            <p className="text-zinc-500">Qty: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-white font-mono">{formatPrice(inr)}</p>
                            {currency.code !== "INR" && (
                              <p className="text-zinc-600 text-xs">₹{inr.toLocaleString("en-IN")}</p>
                            )}
                          </div>
                        </div>
                      );
                    })}
                    <div className="border-t border-white/10 pt-4 mt-4 flex justify-between items-center">
                      <span className="text-zinc-400">Total</span>
                      <div className="text-right">
                        <p className="text-2xl font-display text-[#9CF08B] font-semibold">
                          {currency.loading ? "..." : formatPrice(subtotal)}
                        </p>
                        {currency.code !== "INR" && (
                          <p className="text-zinc-500 text-xs">₹{subtotal.toLocaleString("en-IN")} INR</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {!currency.loading && (
                    <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500 bg-white/3 border border-white/5 rounded-xl px-4 py-2.5">
                      <span>🌍</span>
                      <span>Prices in <strong className="text-zinc-300">{currency.code}</strong> based on your location.</span>
                    </div>
                  )}
                </div>

                {/* Right: Checkout Form */}
                <div className="bg-[#111]/80 backdrop-blur-xl p-8 rounded-3xl border border-white/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#9CF08B]/50 to-transparent" />
                  <h2 className="text-2xl font-display font-medium text-white mb-2">Secure Checkout</h2>
                  <p className="text-sm text-zinc-400 mb-6">A tracking ID will be emailed to you after payment.</p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Email */}
                    <div className="space-y-2">
                      <label className="text-white text-sm font-medium">Delivery Email</label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <Input
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={email}
                          onChange={e => setEmail(e.target.value)}
                          className="bg-black/40 border-white/10 text-white pl-10 h-12 rounded-xl"
                        />
                      </div>
                    </div>

                    {/* Payment Method Toggle */}
                    <div className="space-y-2">
                      <label className="text-white text-sm font-medium">Payment Method</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("razorpay")}
                          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all ${
                            paymentMethod === "razorpay"
                              ? "border-[#9CF08B] bg-[#9CF08B]/10"
                              : "border-white/10 bg-black/20 hover:border-white/30"
                          }`}
                        >
                          <img src="https://razorpay.com/favicon.png" alt="" className="w-5 h-5 rounded"
                            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }} />
                          <span className={`text-xs font-bold ${paymentMethod === "razorpay" ? "text-[#9CF08B]" : "text-zinc-400"}`}>Razorpay</span>
                          <span className="text-[9px] text-zinc-600">Cards · UPI · Net</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("paypal")}
                          className={`p-4 rounded-xl border-2 flex flex-col items-center gap-1.5 transition-all ${
                            paymentMethod === "paypal"
                              ? "border-[#009CDE] bg-[#003087]/20"
                              : "border-white/10 bg-black/20 hover:border-white/30"
                          }`}
                        >
                          <div className="w-5 h-5 rounded bg-[#003087] flex items-center justify-center text-[10px] font-black text-white">P</div>
                          <span className={`text-xs font-bold ${paymentMethod === "paypal" ? "text-[#009CDE]" : "text-zinc-400"}`}>PayPal</span>
                          <span className="text-[9px] text-zinc-600">Global · Secure</span>
                        </button>
                      </div>
                    </div>

                    {paymentMethod === "paypal" && (
                      <div className="bg-[#003087]/10 border border-[#009CDE]/20 rounded-xl px-4 py-3 text-xs text-[#7bb8f5]">
                        You'll be redirected to PayPal. After payment, check your email for the tracking ID.
                      </div>
                    )}

                    {/* Submit */}
                    {paymentMethod === "razorpay" ? (
                      <button type="submit" disabled={isProcessing}
                        className="w-full py-4 bg-[#9CF08B] text-black font-bold rounded-xl hover:bg-white transition-all disabled:opacity-50 flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(156,240,139,0.2)]">
                        {isProcessing
                          ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</>
                          : `Pay ${currency.loading ? "..." : formatPrice(subtotal)} via Razorpay`}
                      </button>
                    ) : (
                      <button type="submit" disabled={isProcessing}
                        className="w-full py-4 bg-[#003087] hover:bg-[#001f5b] text-white font-bold rounded-xl transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                        {isProcessing ? <Loader2 className="w-5 h-5 animate-spin" /> : <ExternalLink className="w-4 h-4" />}
                        {isProcessing ? "Preparing..." : "Pay via PayPal"}
                      </button>
                    )}

                    <div className="flex items-center justify-center gap-2 text-xs text-zinc-500 pt-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {paymentMethod === "razorpay" ? "Secured by Razorpay" : "Secured by PayPal"}
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
