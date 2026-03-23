import { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { CartDrawer } from "./CartDrawer";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount } = useCart();

  const handleContactClick = () => {
    if (location.pathname === "/") {
      // Already on home page, just scroll
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      // Navigate to home then scroll
      navigate("/#contact");
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-[600px]">
      {/* Desktop Navigation - Pill Shape Glassmorphism */}
      <div className="hidden md:flex items-center justify-between bg-black/30 backdrop-blur-xl rounded-full px-6 py-3.5 border border-white/10 shadow-2xl">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 mr-0.5">
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
          </div>
          <span className="font-display font-bold text-base text-white">EpiqU</span>
          <span className="text-[11px] text-zinc-400 font-medium tracking-wide hidden lg:inline mt-0.5 ml-1">Digital services</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-5 lg:gap-8">
          <Link
            to="/store"
            className="text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors"
          >
            Store
          </Link>
          <Link
            to="/blog"
            className="text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors"
          >
            Blog
          </Link>
          <Link
            to="/our-clients"
            className="text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors"
          >
            Clients
          </Link>
          <button
            onClick={handleContactClick}
            className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Contact Us
          </button>
          {/* Cart Icon Desktop */}
          <CartDrawer>
            <button className="text-zinc-400 hover:text-[#9CF08B] transition-colors relative cursor-pointer outline-none">
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 bg-[#9CF08B] rounded-full flex items-center justify-center text-[8px] font-bold text-[#050A06]">
                  {itemCount}
                </span>
              )}
            </button>
          </CartDrawer>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-black/30 backdrop-blur-xl rounded-full px-5 py-3 border border-white/10 shadow-2xl">
          <Link to="/" className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
              <div className="w-1.5 h-1.5 bg-white rounded-full" />
            </div>
            <span className="font-display font-bold text-sm text-white">EpiqU</span>
          </Link>
          <div className="flex items-center gap-4">
             {/* Cart Icon Mobile */}
            <CartDrawer>
              <button className="text-zinc-400 hover:text-[#9CF08B] transition-colors relative mt-1 outline-none">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#9CF08B] rounded-full flex items-center justify-center text-[7px] font-bold text-[#050A06]">
                    {itemCount}
                  </span>
                )}
              </button>
            </CartDrawer>
            <button
              className="p-1.5 text-white -mr-1"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-black/40 backdrop-blur-xl rounded-2xl p-4 border border-white/10 shadow-2xl">
            <div className="flex flex-col gap-2">
              <Link
                to="/store"
                className="text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors py-2 px-2 rounded-lg hover:bg-[#9CF08B]/5"
                onClick={() => setIsOpen(false)}
              >
                Store
              </Link>
              <Link
                to="/blog"
                className="text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors py-2 px-2 rounded-lg hover:bg-[#9CF08B]/5"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <Link
                to="/our-clients"
                className="text-sm font-medium text-zinc-400 hover:text-[#9CF08B] transition-colors py-2 px-2 rounded-lg hover:bg-[#9CF08B]/5"
                onClick={() => setIsOpen(false)}
              >
                Our Clients
              </Link>
              <button
                onClick={handleContactClick}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 px-2 text-left rounded-lg hover:bg-white/5"
              >
                Contact Us
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
