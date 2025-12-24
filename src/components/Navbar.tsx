import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      {/* Desktop Navigation - Pill Shape */}
      <div className="hidden md:flex items-center gap-8 bg-secondary/90 backdrop-blur-xl rounded-full px-6 py-3 border border-border/50">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-foreground rounded-sm" />
            <div className="w-2 h-2 bg-foreground rounded-sm" />
          </div>
          <span className="font-display font-semibold text-lg text-foreground">EpiqU</span>
          <span className="text-xs text-muted-foreground">Digital services</span>
        </a>

        {/* Nav Links */}
        <a
          href="#services"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Projects
        </a>
        <a
          href="#contact"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Contact Us
        </a>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex items-center gap-4 bg-secondary/90 backdrop-blur-xl rounded-full px-4 py-3 border border-border/50">
          <a href="/" className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-foreground rounded-sm" />
              <div className="w-2 h-2 bg-foreground rounded-sm" />
            </div>
            <span className="font-display font-semibold text-foreground">EpiqU</span>
          </a>
          <button
            className="p-1 text-foreground"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-secondary/95 backdrop-blur-xl rounded-2xl p-4 border border-border/50">
            <div className="flex flex-col gap-3">
              <a
                href="#services"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
