"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl">
      {/* Desktop Navigation - Pill Shape Glassmorphism */}
      <div className="hidden md:flex items-center justify-between bg-black/40 backdrop-blur-2xl rounded-full pl-1 pr-8 py-1 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
        {/* Logo */}
        <Link href="/" className="flex items-center group">
          <Image
            src="/logo.png"
            alt="EpiqU Logo"
            width={72}
            height={72}
            className="rounded-full"
          />
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-5 lg:gap-8">
          <Link
            href="/portfolio"
            className="text-sm font-medium text-zinc-200 hover:text-white transition-colors"
          >
            Portfolio
          </Link>
          <Link
            href="/our-clients"
            className="text-sm font-medium text-zinc-200 hover:text-white transition-colors"
          >
            Clients
          </Link>
          <Link
            href="/blog"
            className="text-sm font-medium text-zinc-200 hover:text-white transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/contact"
            className="text-sm font-medium text-zinc-200 hover:text-white transition-colors"
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="md:hidden">
        <div className="flex items-center justify-between bg-black/40 backdrop-blur-2xl rounded-full pl-1 pr-6 py-1 border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="EpiqU Logo"
              width={60}
              height={60}
              className="rounded-full"
            />
          </Link>
          <div className="flex items-center gap-4">
            <button
              className="p-1.5 text-white -mr-1"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        {isOpen && (
          <div className="absolute top-full mt-2 left-0 right-0 bg-[#030712]/95 backdrop-blur-3xl rounded-2xl p-4 border border-white/10 shadow-2xl">
            <div className="flex flex-col gap-2">
              <Link
                href="/portfolio"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 px-2 rounded-lg hover:bg-white/5"
                onClick={() => setIsOpen(false)}
              >
                Portfolio
              </Link>
              <Link
                href="/our-clients"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 px-2 rounded-lg hover:bg-white/5"
                onClick={() => setIsOpen(false)}
              >
                Clients
              </Link>
              <Link
                href="/blog"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 px-2 rounded-lg hover:bg-white/5"
                onClick={() => setIsOpen(false)}
              >
                Blog
              </Link>
              <Link
                href="/contact"
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors py-2 px-2 text-left rounded-lg hover:bg-white/5"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
