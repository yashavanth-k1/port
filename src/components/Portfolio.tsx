"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Play, Image as ImageIcon, Palette } from "lucide-react";

import Link from "next/link";

const YoutubeIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z" />
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
  </svg>
);

const projects = [
  { id: 1, title: "Video Editing Showcase", category: "Video Editing", img: "/portfolio/121.jpeg", link: "/video-editing" },
  { id: 2, title: "Photo Editing Showcase", category: "Photo Editing", img: "/portfolio/1121.jpeg", link: "/photo-editing" },
  { id: 3, title: "YouTube Channel", category: "Content Creation", img: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600", link: "https://youtube.com" },
  { id: 4, title: "Graphic Design Portfolio", category: "Graphic Design", img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600", link: "/graphic-design" },
];

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-24 relative bg-black/50 backdrop-blur-xl border-t border-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/50 pointer-events-none" />
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h3 className="text-primary font-medium tracking-widest text-sm mb-2 uppercase">
            Showcase
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
            My Portfolio
          </h2>
        </div>

        <motion.div layout className="grid grid-cols-2 gap-4 md:gap-6">
          <AnimatePresence>
            {projects.map((project) => {
              const isExternal = project.link.startsWith("http");
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="group relative aspect-square md:aspect-video rounded-xl md:rounded-2xl overflow-hidden cursor-pointer bg-white/5"
                >
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 md:p-6">
                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-secondary text-[10px] md:text-xs font-bold uppercase tracking-wider mb-1 md:mb-2 block leading-none">
                        {project.category}
                      </span>
                      <h4 className="text-sm sm:text-base md:text-xl font-bold text-white mb-2 leading-tight">{project.title}</h4>
                      <div className="flex gap-2 md:gap-3">
                        {isExternal ? (
                          <a href={project.link} target="_blank" rel="noopener noreferrer" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center text-background hover:scale-110 transition-transform">
                            {project.category === "Content Creation" ? <YoutubeIcon className="w-4 h-4 md:w-[18px] md:h-[18px]" /> : <ExternalLink className="w-4 h-4 md:w-[18px] md:h-[18px]" />}
                          </a>
                        ) : (
                          <Link href={project.link} className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-primary flex items-center justify-center text-background hover:scale-110 transition-transform">
                            {project.category === "Video Editing" ? (
                              <Play className="w-4 h-4 md:w-[18px] md:h-[18px] ml-0.5 md:ml-1" />
                            ) : project.category === "Photo Editing" ? (
                              <ImageIcon className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                            ) : project.category === "Graphic Design" ? (
                              <Palette className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                            ) : (
                              <ExternalLink className="w-4 h-4 md:w-[18px] md:h-[18px]" />
                            )}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
