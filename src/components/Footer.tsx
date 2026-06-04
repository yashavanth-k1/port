"use client";

import { ArrowUp } from "lucide-react";

const socialIcons = [
  {
    name: "Instagram",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
    ),
  },
  {
    name: "Twitter",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
    ),
  },
  {
    name: "Linkedin",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
    ),
  },
  {
    name: "Youtube",
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.1 8.4 2 10.2 2 12s.1 3.6.5 4.9c.7 2.4 2.6 4.3 5 5 1.4.4 4.5.6 7.5.6s6.1-.2 7.5-.6c2.4-.7 4.3-2.6 5-5 .4-1.3.5-3.1.5-4.9s-.1-3.6-.5-4.9c-.7-2.4-2.6-4.3-5-5-1.4-.4-4.5-.6-7.5-.6s-6.1.2-7.5.6c-2.4.7-4.3 2.6-5 5z"/><path d="m10 15 5-3-5-3v6z"/></svg>
    ),
  },
];

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-background border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          
          <div className="text-center md:text-left">
            <a href="#home" className="text-3xl font-bold text-white tracking-tighter mb-4 inline-block">
              CREATIVE<span className="text-primary">.</span>
            </a>
            <p className="text-muted max-w-xs">
              Transforming ideas into visually compelling stories and premium digital experiences.
            </p>
          </div>

          <div className="flex gap-4">
            {socialIcons.map((social, i) => (
              <a
                key={i}
                href="#"
                className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-primary hover:text-background transition-all"
                aria-label={social.name}
              >
                {social.svg}
              </a>
            ))}
          </div>

          <div>
            <button
              onClick={scrollToTop}
              suppressHydrationWarning
              className="group w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 hover:bg-primary hover:text-background transition-all"
            >
              <ArrowUp className="group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} Creative. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
