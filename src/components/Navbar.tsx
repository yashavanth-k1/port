"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Portfolio", href: "#portfolio" },
  { name: "Services", href: "#services" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-black/80 backdrop-blur-md border-b border-white/10 py-4 shadow-lg" : "bg-gradient-to-b from-black/80 via-black/40 to-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 lg:px-12 flex justify-between items-center">
        <a href="#home" className="text-[30px] md:text-[36px] font-bold text-white tracking-tighter">
          Yashas<span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden min-[850px]:flex items-center space-x-3 lg:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-base font-medium text-muted hover:text-white transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
          <a
            href="https://setsy.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex px-4 md:px-6 py-2 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-background transition-all font-medium text-sm md:text-base whitespace-nowrap"
          >
            Visit setsy.com
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="min-[850px]:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="min-[850px]:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="min-[850px]:hidden fixed top-0 right-0 w-[30%] min-w-[150px] h-screen bg-background/90 border-l border-white/10 shadow-2xl z-50 flex flex-col pt-24 px-6"
            >
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-6 right-4 sm:right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col items-start space-y-8 mt-8">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setMobileMenuOpen(false);
                      setTimeout(() => {
                        document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                      }, 300);
                    }}
                    className="text-lg font-bold text-muted hover:text-white hover:translate-x-2 transition-all"
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
