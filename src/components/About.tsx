"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export const About = () => {
  const highlights = [
    "4+ Years of Experience",
    "100+ Projects Completed",
    "Creative Storytelling",
    "Advanced Post-Production",
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center"
        >
          {/* Image Side */}
          <div className="w-full lg:w-1/2 relative">
            <div className="relative aspect-[4/5] w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-3xl transform rotate-6 opacity-50 blur-lg" />
              <div className="absolute inset-0 glass rounded-3xl border border-white/10 overflow-hidden bg-[#1a1d2d]">
                {/* To use your own photo, place it in the 'public' folder and change src to "/your-photo-name.jpg" */}
                <img
                  src="/photo/yashu.png"
                  alt="Yashavanth K"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <h3 className="text-primary font-medium tracking-widest text-sm mb-2 uppercase">
              About Me
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Passion</span> & Creativity
            </h2>
            <p className="text-muted text-lg mb-6 leading-relaxed">
              Hello! I'm a passionate creative professional specializing in video editing, photo manipulation, and digital content creation. I thrive on turning abstract ideas into compelling visual narratives that resonate with audiences.
            </p>
            <p className="text-muted text-lg mb-8 leading-relaxed">
              With a keen eye for detail and a deep understanding of modern aesthetics, I strive to deliver premium content that elevates brands and tells unique stories.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2 className="text-secondary w-5 h-5" />
                  <span className="text-white font-medium">{item}</span>
                </div>
              ))}
            </div>

            <a
              href="#portfolio"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-all font-medium"
            >
              Discover My Journey
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
