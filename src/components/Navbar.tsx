import { useState, useRef, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const serviceCategories = [
  { name: "Digital Marketing", href: "#services" },
  { name: "Influencer Marketing", href: "#services" },
  { name: "Branding", href: "#services" },
  { name: "Logo Design", href: "#services" },
  { name: "Web Development", href: "#services" },
  { name: "UGC Creation", href: "#services" },
  { name: "Video Editing", href: "#services" },
  { name: "Video Production", href: "#services" },
  { name: "Social Media", href: "#services" },
  { name: "Paid Advertising", href: "#services" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isMobileProjectsOpen, setIsMobileProjectsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsProjectsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-xl">
      {/* Desktop Navigation - Pill Shape */}
      <div className="hidden md:flex items-center justify-between bg-secondary/90 backdrop-blur-xl rounded-full px-5 py-2.5 border border-border/50">
        {/* Logo */}
        <a href="/" className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
            <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
          </div>
          <span className="font-display font-semibold text-base text-foreground">EpiqU</span>
          <span className="text-[10px] text-muted-foreground hidden lg:inline">Digital services</span>
        </a>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          {/* Projects Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsProjectsOpen(!isProjectsOpen)}
              className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Projects
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isProjectsOpen ? "rotate-180" : ""}`} />
            </button>

            {/* Dropdown Menu */}
            {isProjectsOpen && (
              <div className="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-48 bg-secondary/95 backdrop-blur-xl rounded-xl border border-border/50 py-2 shadow-lg">
                {serviceCategories.map((category) => (
                  <a
                    key={category.name}
                    href={category.href}
                    className="block px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/50 transition-colors"
                    onClick={() => setIsProjectsOpen(false)}
                  >
                    {category.name}
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href="#contact"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-secondary/90 backdrop-blur-xl rounded-full px-4 py-2.5 border border-border/50">
          <a href="/" className="flex items-center gap-1.5">
            <div className="flex items-center gap-0.5">
              <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
              <div className="w-1.5 h-1.5 bg-foreground rounded-sm" />
            </div>
            <span className="font-display font-semibold text-sm text-foreground">EpiqU</span>
          </a>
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
            <div className="flex flex-col gap-1">
              {/* Mobile Projects Accordion */}
              <button
                onClick={() => setIsMobileProjectsOpen(!isMobileProjectsOpen)}
                className="flex items-center justify-between text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              >
                Projects
                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileProjectsOpen ? "rotate-180" : ""}`} />
              </button>

              {isMobileProjectsOpen && (
                <div className="pl-4 flex flex-col gap-1 border-l border-border/50 ml-2 mb-2">
                  {serviceCategories.map((category) => (
                    <a
                      key={category.name}
                      href={category.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1.5"
                      onClick={() => {
                        setIsOpen(false);
                        setIsMobileProjectsOpen(false);
                      }}
                    >
                      {category.name}
                    </a>
                  ))}
                </div>
              )}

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
