"use client";

import { useState } from "react";
import { Search, CheckCircle, Clock, Mail, Loader2, X, ShoppingBag } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useOrderTracking } from "@/hooks/useOrderTracking";

const STATUS_CONFIG = {
  pending_fulfillment: {
    label: "Processing",
    description: "Payment confirmed. We're preparing your product links.",
    icon: Clock,
    color: "#fbbf24",
    bg: "bg-yellow-500/10 border-yellow-500/20",
  },
  fulfilled: {
    label: "Delivered",
    description: "Your product links have been sent to your email. Check your inbox (and spam folder).",
    icon: CheckCircle,
    color: "#0041c1",
    bg: "bg-[#0041c1]/10 border-[#0041c1]/20",
  },
};

export const OrderTracker = () => {
  const [input, setInput] = useState("");
  const { trackOrder, result, loading, error, searched, reset } = useOrderTracking();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    trackOrder(input);
  };

  const status = result?.status && STATUS_CONFIG[result.status as keyof typeof STATUS_CONFIG]
    ? STATUS_CONFIG[result.status as keyof typeof STATUS_CONFIG]
    : STATUS_CONFIG.pending_fulfillment;

  return (
    <div className="relative container mx-auto max-w-2xl px-4 py-12">
      {/* Search Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 mb-8 animate-fade-in">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            id="tracking-input"
            placeholder="Enter Tracking ID (e.g. EPIQU-XXXXXX)"
            value={input}
            onChange={e => {
              setInput(e.target.value);
              if (searched) reset();
            }}
            className="bg-[#111] border-white/10 text-white placeholder-zinc-600 pl-11 h-12 rounded-xl text-sm font-mono focus:border-[#0041c1]/50 transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-6 h-12 bg-[#0041c1] text-black font-bold rounded-xl hover:bg-white transition-colors disabled:opacity-50 flex items-center gap-2 shrink-0 text-sm shadow-[0_0_20px_rgba(0, 65, 193,0.2)]"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "Track"}
        </button>
      </form>

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-5 flex items-start gap-4 animate-fade-in shadow-xl">
          <div className="p-1.5 bg-red-500/20 rounded-lg shrink-0">
            <X className="w-4 h-4 text-red-400" />
          </div>
          <div>
            <p className="text-red-300 font-semibold text-sm">Order Not Found</p>
            <p className="text-red-400/70 text-xs mt-1">{error}</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && !loading && (() => {
        const StatusIcon = status.icon;
        return (
          <div className={`border rounded-2xl p-6 animate-fade-in shadow-2xl ${status.bg}`}>
            {/* Status Header */}
            <div className="flex items-center gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: `${status.color}20`, border: `1px solid ${status.color}30` }}>
                <StatusIcon className="w-6 h-6" style={{ color: status.color }} />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest mb-0.5" style={{ color: status.color }}>
                  {status.label}
                </p>
                <h3 className="text-white font-semibold text-base tracking-tight">Order #{result.trackingId || result.id.slice(0, 8).toUpperCase()}</h3>
              </div>
            </div>

            <p className="text-zinc-300 text-xs mb-5 leading-relaxed bg-black/40 rounded-xl p-4 border border-white/5">
              {status.description}
            </p>

            {/* Order Details */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <Mail className="w-3.5 h-3.5" />
                <span>Delivery: <strong className="text-white">{result.customerEmail}</strong></span>
              </div>

              <div className="pt-3 border-t border-white/10">
                <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">Purchased Items</p>
                <div className="space-y-2">
                  {result.items?.map((item, i) => (
                    <div key={i} className="flex justify-between items-center bg-black/40 rounded-lg px-3 py-2 border border-white/5">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-3 h-3 text-zinc-500" />
                        <span className="text-white text-[13px] font-medium">{item.productTitle}</span>
                      </div>
                      <span className="text-zinc-400 text-[11px] font-mono">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-white/10">
                <span className="text-zinc-500 text-[13px]">Total Amount Paid</span>
                <span className="font-bold text-[#0041c1] text-base">₹{result.totalAmount?.toLocaleString("en-IN")}</span>
              </div>
            </div>

            {result.status !== "fulfilled" && (
              <div className="mt-5 bg-yellow-500/5 border border-yellow-500/10 rounded-xl p-3.5 text-xs text-yellow-200/60 text-center">
                ⏳ <strong>Delivery Window:</strong> 2–6 hours on business days
              </div>
            )}
          </div>
        );
      })()}

      {!searched && !loading && (
        <div className="text-center text-zinc-600 text-[11px] uppercase tracking-wider font-medium opacity-60">
          Enter your Tracking ID sent to your email
        </div>
      )}
    </div>
  );
};
