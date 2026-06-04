"use client";

import { motion } from "framer-motion";
import { Clapperboard, Crop, Palette, Sparkles, MonitorPlay } from "lucide-react";

const services = [
  {
    title: "Professional Video Editing",
    description: "High-end video editing with advanced color grading, motion graphics, and sound design to make your content stand out.",
    icon: Clapperboard,
  },
  {
    title: "Creative Photo Editing",
    description: "Professional retouching, surreal manipulations, and striking color enhancements for your photography.",
    icon: Crop,
  },
  {
    title: "Ad Creation",
    description: "High-converting ad creatives and strategy tailored for your brand's unique voice and target audience.",
    icon: Sparkles,
  },
  {
    title: "Thumbnail Design",
    description: "Click-through-rate optimized, eye-catching thumbnails designed specifically for YouTube and other platforms.",
    icon: MonitorPlay,
  },
];

export const Services = () => {
  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-widest text-sm mb-2 uppercase"
          >
            What I Do
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Premium Services
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-3xl glass border border-white/5 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(0,212,255,0.15)] transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300 shadow-[0_0_0_rgba(0,212,255,0)] group-hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] relative">
                  <Icon className="w-8 h-8 text-white group-hover:text-primary transition-colors" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-4">{service.title}</h4>
                <p className="text-muted leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
