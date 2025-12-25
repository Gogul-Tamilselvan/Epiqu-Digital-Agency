import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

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
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-md">
      {/* Desktop Navigation - Pill Shape */}
      <div className="hidden md:flex items-center justify-between bg-secondary/90 backdrop-blur-xl rounded-full px-6 py-3 border border-border/50">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
            <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
          </div>
          <span className="font-display font-semibold text-base text-foreground">EpiqU</span>
          <span className="text-[10px] text-muted-foreground hidden lg:inline">Digital services</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-8">
          <Link
            to="/our-clients"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Our Clients
          </Link>
          <button
            onClick={handleContactClick}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-secondary/90 backdrop-blur-xl rounded-full px-4 py-3 border border-border/50">
          <Link to="/" className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
              <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
            </div>
            <span className="font-display font-semibold text-sm text-foreground">EpiqU</span>
          </Link>
          <button
            className="p-1.5 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-secondary/95 backdrop-blur-xl rounded-2xl p-4 border border-border/50">
            <div className="flex flex-col gap-2">
              <Link
                to="/our-clients"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Our Clients
              </Link>
              <button
                onClick={handleContactClick}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2 text-left"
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
