import { Instagram, Linkedin, Twitter, Github, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050A06] py-10 px-4 md:px-8">
      {/* Outer rounded card container to perfectly match the reference layout */}
      <div className="container mx-auto max-w-7xl bg-[#0A0E0B]/80 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-14 lg:p-20 relative overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
        
        {/* Subtle background glow for dark theme ambiance */}
        <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-[#9CF08B]/5 rounded-full blur-[150px] pointer-events-none" />

        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-8 mb-16 relative z-10">
          
          {/* Left Column (Brand + Description + Socials) */}
          <div className="max-w-sm flex flex-col gap-6">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-4 group">
              <div className="w-12 h-12 bg-black border border-white/10 rounded-2xl flex items-center justify-center shadow-lg group-hover:border-[#9CF08B]/50 transition-colors duration-500">
                <div className="grid grid-cols-2 gap-1 w-6 h-6">
                   <div className="bg-[#9CF08B] rounded-tl-[4px] rounded-br-[2px] shadow-[0_0_8px_#9CF08B]" />
                   <div className="bg-white rounded-tr-[4px] rounded-bl-[2px]" />
                   <div className="bg-white rounded-bl-[4px] rounded-tr-[2px]" />
                   <div className="bg-[#9CF08B] rounded-br-[4px] rounded-tl-[2px] shadow-[0_0_8px_#9CF08B]" />
                </div>
              </div>
              <span className="text-2xl font-display font-semibold text-white tracking-wide group-hover:text-[#9CF08B] transition-colors">EpiqU</span>
            </Link>

            <p className="text-zinc-400 text-sm leading-relaxed mt-2 font-medium">
              EpiqU empowers modern teams to transform raw data and user intent into clear, compelling digital brand strategies — making growth easier to share, understand, and scale.
            </p>

            <div className="flex items-center gap-5 mt-4">
              <a href="#" className="text-zinc-500 hover:text-[#9CF08B] hover:-translate-y-1 transition-all"><Twitter className="w-5 h-5 fill-current" /></a>
              <a href="#" className="text-zinc-500 hover:text-[#9CF08B] hover:-translate-y-1 transition-all"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-zinc-500 hover:text-[#9CF08B] hover:-translate-y-1 transition-all"><Linkedin className="w-5 h-5 fill-current" /></a>
              <a href="#" className="text-zinc-500 hover:text-[#9CF08B] hover:-translate-y-1 transition-all"><Github className="w-5 h-5 fill-current" /></a>
            </div>
          </div>

          {/* Right Columns (Links Grid exactly matching reference) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-16 lg:gap-24">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-5">
              <h4 className="text-white font-medium mb-1">Product</h4>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Features</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Pricing</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Integrations</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Changelog</a>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-5">
              <h4 className="text-white font-medium mb-1">Resources</h4>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Documentation</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Tutorials</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Blog</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Support</a>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-5">
              <h4 className="text-white font-medium mb-1">Company</h4>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">About</a>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Careers</a>
              <Link to="/contact" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Contact</Link>
              <a href="#" className="text-zinc-400 hover:text-[#9CF08B] text-sm transition-colors font-medium">Partners</a>
            </div>

          </div>
        </div>

        {/* Bottom Divider & Links Layout */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
          <p className="text-zinc-500 text-sm font-medium text-center md:text-left">
            © {currentYear} EpiqU. All rights reserved. Built with <Heart className="inline w-3 h-3 text-[#9CF08B] fill-[#9CF08B] mx-0.5" />.
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-8">
            <Link to="/privacy-policy" className="text-zinc-500 hover:text-white text-sm font-medium underline underline-offset-[5px] decoration-white/20 hover:decoration-white transition-all">Privacy Policy</Link>
            <Link to="/terms-conditions" className="text-zinc-500 hover:text-white text-sm font-medium underline underline-offset-[5px] decoration-white/20 hover:decoration-white transition-all">Terms & Conditions</Link>
            <Link to="/refund-policy" className="text-zinc-500 hover:text-white text-sm font-medium underline underline-offset-[5px] decoration-white/20 hover:decoration-white transition-all">Refund Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;