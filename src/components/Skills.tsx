"use client";

import { motion } from "framer-motion";
import { Video, Image as ImageIcon, PenTool, Share2, Palette, MonitorPlay, Film, Sparkles } from "lucide-react";

const skillsData = [
  { name: "Video Editing", level: 95, icon: Video },
  { name: "Photo Editing", level: 90, icon: ImageIcon },
  { name: "Content Creation", level: 85, icon: PenTool },
  { name: "Social Media", level: 88, icon: Share2 },
  { name: "Graphic Design", level: 80, icon: Palette },
  { name: "Thumbnail Design", level: 92, icon: MonitorPlay },
  { name: "Motion Graphics", level: 75, icon: Film },
  { name: "Storytelling", level: 90, icon: Sparkles },
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-black/20">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-widest text-sm mb-2 uppercase"
          >
            Expertise
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            My Creative Skills
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-6">
          {skillsData.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass rounded-xl md:rounded-2xl border border-white/5 hover:border-primary/50 transition-all group relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                {/* Desktop Layout */}
                <div className="hidden md:block p-6">
                  <div className="flex items-center justify-between mb-4 relative z-10">
                    <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="text-muted group-hover:text-primary transition-colors w-6 h-6" />
                    </div>
                    <span className="text-xl font-bold text-white">{skill.level}%</span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-white mb-3 relative z-10">{skill.name}</h4>
                  
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden relative z-10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                      className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                    />
                  </div>
                </div>

                {/* Mobile Layout (Square, 2 in a row) */}
                <div className="md:hidden aspect-square flex flex-col items-center justify-center p-3 relative z-10">
                   <div className="flex flex-col items-center justify-center transition-all duration-300 group-hover:opacity-0 group-hover:scale-50 absolute inset-0 px-2">
                     <Icon className="w-8 h-8 sm:w-10 sm:h-10 text-muted mb-2 group-hover:text-primary transition-colors" />
                     <span className="text-sm sm:text-base text-center font-bold text-white leading-tight">{skill.name}</span>
                   </div>
                   <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                     <span className="text-3xl sm:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{skill.level}%</span>
                   </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
