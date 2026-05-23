"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Phone, MapPin, Send, MessageCircle } from "lucide-react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Strategic Branding",
    message: "",
    website_url: "", // Honeypot field
  });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const { executeRecaptcha } = useGoogleReCaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    if (!executeRecaptcha) {
      setStatus("error");
      setErrorMsg("Security verification pending. Please try again in a moment.");
      return;
    }

    try {
      const token = await executeRecaptcha("contact_page");

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, token }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "Strategic Branding", message: "", website_url: "" });
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  };

  return (
    <>
      <div className="min-h-screen relative overflow-hidden flex flex-col">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#0041c1]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-[#0041c1]/5 rounded-full blur-[150px] pointer-events-none" />

        <Navbar />

        <main className="pt-40 pb-24 relative z-10 flex-1">
          <div className="container mx-auto px-6 max-w-7xl">

            <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
              <span className="inline-block px-4 py-1.5 bg-[#0041c1]/10 border border-[#0041c1]/30 text-[#0041c1] rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                Contact Us
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-medium text-white tracking-tight leading-[1.1] mb-6">
                Let's Build Something <br className="hidden md:block" /> Extraordinary
              </h1>
              <p className="text-lg text-zinc-400 font-medium">
                Got a vision? We've got the technical expertise to make it a reality.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

              {/* Contact Information */}
              <div className="space-y-8 animate-fade-in delay-100">
                <div className="bg-[#060b18]/80 backdrop-blur-3xl border border-white/5 p-10 rounded-[2.5rem] shadow-2xl relative group overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#0041c1]/5 rounded-full blur-[40px] pointer-events-none" />
                  <h3 className="text-2xl font-display font-medium text-white mb-8">Reach Out Directly</h3>

                  <div className="space-y-6">
                    <div className="flex items-center gap-5 p-2 rounded-2xl transition-colors">
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1">Email Us</p>
                        <p className="text-white font-medium text-lg">hello@epiqu.in</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 p-2 rounded-2xl transition-colors">
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1">Call Us</p>
                        <p className="text-white font-medium text-lg">+1 (234) 567-890</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 p-2 rounded-2xl">
                      <div>
                        <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-1">Office</p>
                        <p className="text-white font-medium text-lg">Digital Hub, Innovation District</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 flex gap-3">
                    <div className="w-10 h-10 rounded-lg bg-zinc-800/60 flex items-center justify-center text-zinc-400">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-zinc-800/60 flex items-center justify-center text-zinc-400">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="animate-fade-in delay-200">
                <div className="bg-[#060b18] border border-white/5 p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
                  <h3 className="text-2xl font-display font-medium text-white mb-8">Send Us a Message</h3>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Honeypot field (invisible to humans) */}
                    <div className="absolute opacity-0 -left-[9999px] h-0 w-0" aria-hidden="true">
                      <label htmlFor="website_url">Website</label>
                      <input
                        type="text"
                        id="website_url"
                        name="website_url"
                        tabIndex={-1}
                        value={formData.website_url}
                        onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                        autoComplete="off"
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.1em] ml-1">Full Name</label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full bg-[#0a1628] border-none rounded-2xl py-4 px-6 text-white outline-none focus:ring-1 focus:ring-[#0041c1]/30 transition-all shadow-inner"
                          placeholder="John Doe"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.1em] ml-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full bg-[#0a1628] border-none rounded-2xl py-4 px-6 text-white outline-none focus:ring-1 focus:ring-[#0041c1]/30 transition-all shadow-inner"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.1em] ml-1">Subject</label>
                      <div className="relative">
                        <select
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          className="w-full bg-[#0a1628] border-none rounded-2xl py-4 px-6 text-white outline-none focus:ring-1 focus:ring-[#0041c1]/30 transition-all appearance-none shadow-inner"
                        >
                          <option className="bg-[#0a1628]">Strategic Branding</option>
                          <option className="bg-[#0a1628]">Web Development</option>
                          <option className="bg-[#0a1628]">Marketing Growth</option>
                          <option className="bg-[#0a1628]">Video Production</option>
                          <option className="bg-[#0a1628]">Paid Advertising</option>
                          <option className="bg-[#0a1628]">Custom Software</option>
                          <option className="bg-[#0a1628]">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.1em] ml-1">Message</label>
                      <textarea
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#0a1628] border-none rounded-2xl py-4 px-6 text-white outline-none focus:ring-1 focus:ring-[#0041c1]/30 transition-all min-h-[150px] resize-none shadow-inner"
                        placeholder="How can we help you win?"
                      />
                    </div>

                    {/* Status Messages */}
                    {status === "success" && (
                      <div className="bg-green-500/10 border border-green-500/30 text-green-400 rounded-2xl p-4 text-sm text-center">
                        Message sent successfully! We'll get back to you soon.
                      </div>
                    )}
                    {status === "error" && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-400 rounded-2xl p-4 text-sm text-center">
                        {errorMsg}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full bg-[#0041c1] text-white font-bold text-lg py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-[#0033a0] transition-all transform active:scale-[0.98] shadow-[0_10px_30px_rgba(0,65,193,0.2)] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {status === "sending" ? "Sending..." : "Send Message"}
                      <Send className="w-5 h-5 ml-1" />
                    </button>
                  </form>
                </div>
              </div>

            </div>

          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
