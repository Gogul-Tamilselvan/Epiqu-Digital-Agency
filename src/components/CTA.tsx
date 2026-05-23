"use client";

import { Mail, MessageCircle, ArrowRight, User, Send, CheckCircle2, ChevronDown } from "lucide-react";
import { useState } from "react";
import { EpicButton } from "./ui/EpicButton";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

const CTA = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "Web Development",
    message: "",
    website_url: ""
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { executeRecaptcha } = useGoogleReCaptcha();

  const services = [
    "Web Development",
    "Video Production & UGC",
    "Branding & Strategy",
    "Custom Software"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!executeRecaptcha) return;
    setIsSubmitting(true);
    
    try {
      const token = await executeRecaptcha("cta_form");
      
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          ...formData, 
          subject: formData.service, 
          token 
        }),
      });

      setIsSubmitted(true);
      setFormData({ name: "", email: "", service: "Web Development", message: "", website_url: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden bg-transparent">
      <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-7xl">
        
        {/* The Massive Floating Glass Card */}
        <div className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/10 rounded-[2.5rem] md:rounded-[4rem] overflow-hidden shadow-[0_32px_128px_rgba(0,0,0,0.4)] flex flex-col lg:flex-row items-stretch group">
          
          {/* Internal Glowing Orbs triggering on card hover */}
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#0041c1]/10 rounded-full blur-[120px] pointer-events-none group-hover:bg-[#0041c1]/20 transition-colors duration-[2s]" />
          <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#0041c1]/5 rounded-full blur-[120px] pointer-events-none group-hover:-translate-y-20 group-hover:translate-x-20 transition-transform duration-[3s] ease-out" />
          
          {/* Left Column: Content & Direct Contact */}
          <div className="flex-1 p-8 md:p-16 lg:p-20 relative z-10 border-b lg:border-b-0 lg:border-r border-white/5 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-2.5 h-2.5 rounded-full bg-[#0041c1] shadow-[0_0_10px_#0041c1]" />
              <span className="text-zinc-300 font-mono text-[10px] uppercase tracking-[0.5em]">
                GET IN TOUCH
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium text-white tracking-tight leading-[1.1] mb-8 max-w-xl">
              Let’s Scale Your <br className="hidden md:block"/> Business Together
            </h2>

            <p className="text-zinc-300 text-lg mb-12 max-w-md leading-relaxed font-medium">
              Ready to stop playing small and start building something legendary? Our team is ready the moment you are.
            </p>

            <div className="flex flex-col gap-4 mt-auto">
              <a href="https://wa.me/yournumber" target="_blank" rel="noopener noreferrer" className="group/link flex items-center gap-5 p-4 bg-white/5 hover:bg-[#0041c1]/10 border border-white/5 hover:border-[#0041c1]/30 rounded-2xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#0041c1]/20 flex items-center justify-center text-[#0041c1] group-hover/link:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-semibold tracking-tight">WhatsApp Us</span>
                  <span className="text-zinc-400 text-xs font-medium">Chat with our experts instantly</span>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-600 ml-auto group-hover/link:translate-x-1 group-hover/link:text-[#0041c1] transition-all" />
              </a>

              <a href="mailto:hello@epiqu.com" className="group/link flex items-center gap-5 p-4 bg-white/5 hover:bg-[#0041c1]/10 border border-white/5 hover:border-[#0041c1]/30 rounded-2xl transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-white group-hover/link:scale-110 transition-transform">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex flex-col">
                  <span className="text-white font-semibold tracking-tight">Email Inquiries</span>
                  <span className="text-zinc-400 text-xs font-medium">hello@epiqu.com</span>
                </div>
                <ArrowRight className="w-5 h-5 text-zinc-600 ml-auto group-hover/link:translate-x-1 group-hover/link:text-white transition-all" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="flex-1 p-8 md:p-16 lg:p-20 relative z-10 bg-white/[0.02] backdrop-blur-xl flex flex-col justify-center">
            {isSubmitted ? (
              <div className="flex flex-col items-center text-center animate-fade-in">
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-6 scale-110">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-display font-bold text-white mb-4">Message Sent!</h3>
                <p className="text-zinc-400 mb-8">Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-[#0041c1] font-bold text-sm hover:underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  {/* Honeypot field (invisible to humans) */}
                  <div className="absolute opacity-0 -left-[9999px] h-0 w-0" aria-hidden="true">
                    <label htmlFor="website_url_cta">Website</label>
                    <input
                      type="text"
                      id="website_url_cta"
                      name="website_url_cta"
                      tabIndex={-1}
                      value={formData.website_url}
                      onChange={(e) => setFormData({ ...formData, website_url: e.target.value })}
                      autoComplete="off"
                    />
                  </div>
                  <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-widest ml-1">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-[#0041c1] transition-colors" />
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      className="w-full bg-white/[0.06] border border-white/15 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#0041c1]/50 focus:bg-[#0041c1]/5 transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-widest ml-1">Email Address</label>
                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-[#0041c1] transition-colors" />
                    <input 
                      type="email" 
                      required
                      placeholder="john@company.com"
                      className="w-full bg-white/[0.06] border border-white/15 rounded-xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#0041c1]/50 focus:bg-[#0041c1]/5 transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2 relative">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-widest ml-1">Service Required</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-full bg-white/[0.06] border border-white/15 rounded-xl py-4 px-4 text-white text-left focus:outline-none focus:border-[#0041c1]/50 focus:bg-[#0041c1]/5 transition-all flex items-center justify-between group"
                    >
                      <span className={formData.service ? "text-white" : "text-zinc-600"}>
                        {formData.service || "Select a service"}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    {isDropdownOpen && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-[#020817]/90 backdrop-blur-2xl border border-white/10 rounded-xl overflow-hidden z-50 shadow-2xl animate-fade-in">
                        {services.map((service) => (
                          <div
                            key={service}
                            onClick={() => {
                              setFormData({ ...formData, service });
                              setIsDropdownOpen(false);
                            }}
                            className={`px-4 py-3 text-sm cursor-pointer transition-colors ${
                              formData.service === service 
                                ? "bg-[#0041c1] text-white" 
                                : "text-zinc-400 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            {service}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-300 uppercase tracking-widest ml-1">Project Details</label>
                  <textarea 
                    placeholder="Tell us about your project goals..."
                    className="w-full bg-white/[0.06] border border-white/15 rounded-xl py-4 px-4 text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#0041c1]/50 focus:bg-[#0041c1]/5 transition-all min-h-[120px] resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  />
                </div>

                <EpicButton type="submit" disabled={isSubmitting} className="w-full justify-center py-6 mt-2 disabled:opacity-70">
                  {isSubmitting ? "Sending..." : "Send Message"}
                </EpicButton>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
