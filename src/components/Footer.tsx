import { Instagram, Linkedin, Twitter, Github, Heart } from "lucide-react";
import Link from "next/link";;

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-transparent py-16 px-4 md:px-8 relative overflow-hidden">
      {/* Outer rounded card container */}
      <div className="container mx-auto max-w-[1550px] bg-[#030712]/80 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] md:rounded-[3rem] p-8 md:p-14 lg:p-16 relative overflow-hidden shadow-[0_32px_128px_rgba(0,0,0,0.6)]">
        
        {/* Cinematic background glows to match site theme */}
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-[#0041c1]/10 rounded-full blur-[120px] pointer-events-none opacity-60" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-[#0041c1]/10 rounded-full blur-[120px] pointer-events-none opacity-60" />

        <div className="flex flex-col lg:flex-row justify-between gap-16 lg:gap-8 mb-20 relative z-10">
          
          {/* Left Column (Brand + Description + Socials) */}
          <div className="max-w-md flex flex-col gap-8">
            
            {/* Logo */}
            <Link href="/" className="flex items-center gap-4 group w-fit">
              <div className="w-14 h-14 bg-black border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl group-hover:border-[#0041c1]/50 transition-all duration-500 group-hover:scale-105">
                <div className="grid grid-cols-2 gap-1.5 w-7 h-7">
                   <div className="bg-[#0041c1] rounded-tl-[5px] rounded-br-[3px] shadow-[0_0_12px_rgba(0,65,193,0.8)]" />
                   <div className="bg-white rounded-tr-[5px] rounded-bl-[3px]" />
                   <div className="bg-white rounded-bl-[5px] rounded-tr-[3px]" />
                   <div className="bg-[#0041c1] rounded-br-[5px] rounded-tl-[3px] shadow-[0_0_12px_rgba(0,65,193,0.8)]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-display font-bold text-white tracking-tight group-hover:text-[#0041c1] transition-colors">EpiqU</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#0041c1] font-bold">Growth Hub</span>
              </div>
            </Link>

            <p className="text-zinc-400 text-base leading-relaxed font-medium max-w-[360px]">
              We craft high-performance digital experiences that help modern brands grow faster, scale smarter, and lead their industries.
            </p>

            <div className="flex items-center gap-6">
              {[
                { Icon: Twitter, href: "#", label: "Twitter" },
                { Icon: Instagram, href: "#", label: "Instagram" },
                { Icon: Linkedin, href: "#", label: "LinkedIn" },
                { Icon: Github, href: "#", label: "GitHub" }
              ].map(({ Icon, href, label }, idx) => (
                <a 
                  key={idx}
                  href={href}
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/5 bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-[#0041c1] hover:border-[#0041c1] transition-all duration-300 transform hover:-translate-y-1"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Columns (Links Grid) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-20 lg:gap-24">
            
            {/* Column 1 */}
            <div className="flex flex-col gap-6">
              <h4 className="text-white text-lg font-semibold mb-2">Explore</h4>
              <Link href="/" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Home</Link>
              <Link href="/our-clients" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Clients</Link>
              <Link href="/blog" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Stories</Link>
              <Link href="/contact" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Contact</Link>
            </div>

            {/* Column 2 */}
            <div className="flex flex-col gap-6">
              <h4 className="text-white text-lg font-semibold mb-2">Services</h4>
              <span className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium cursor-pointer">Design & UI/UX</span>
              <span className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium cursor-pointer">Web Development</span>
              <span className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium cursor-pointer">Brand Identity</span>
              <span className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium cursor-pointer">SEO & Strategy</span>
            </div>

            {/* Column 3 */}
            <div className="flex flex-col gap-6">
              <h4 className="text-white text-lg font-semibold mb-2">Support</h4>
              <Link href="/privacy-policy" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Privacy Policy</Link>
              <Link href="/terms-conditions" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Terms of Use</Link>
              <Link href="/refund-policy" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Refund Policy</Link>
              <a href="mailto:hello@epiqu.com" className="text-zinc-400 hover:text-[#0041c1] text-sm transition-colors font-medium">Email Us</a>
            </div>

          </div>
        </div>

        {/* Bottom Divider & Links Layout */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
          <div className="flex items-center gap-3">
            <p className="text-zinc-500 text-sm font-medium">
              © {currentYear} EpiqU Hub.
            </p>
            <div className="w-1 h-1 bg-zinc-800 rounded-full hidden md:block" />
            <p className="text-zinc-500 text-sm font-medium hidden md:block">
              Built with <Heart className="inline w-3 h-3 text-[#0041c1] fill-[#0041c1] mx-0.5" /> in London
            </p>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-zinc-400 uppercase tracking-wider">All Systems Operational</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;