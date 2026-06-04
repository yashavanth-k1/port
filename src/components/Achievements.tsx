"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Star, Users, PlaySquare } from "lucide-react";

const Counter = ({ from = 0, to, duration = 2 }: { from?: number, to: number, duration?: number }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let startTimestamp: number | null = null;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
};

const timelineData = [
  { year: "2024", title: "top ranker In DCET", description: "i got 745 rank and i got admision in RVCE." },
  { year: "2025", title: "10k Subscribers", description: "Reached a major milestone on YouTube." },
  { year: "2026", title: "Freelance Excellence", description: "Completed 50+ successful video projects." },
];

export const Achievements = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h3 className="text-primary font-medium tracking-widest text-sm mb-2 uppercase">
            Milestones
          </h3>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Achievements & Journey
          </h2>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
          {[
            { icon: PlaySquare, count: 10, label: "Projects Completed", suffix: "+" },
            { icon: Award, count: 100, label: "Videos Edited", suffix: "+" },
            { icon: Users, count: 5, label: "Happy Clients", suffix: "+" },
            { icon: Star, count: 0, label: "Awards Won", suffix: "" },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center border border-white/5"
              >
                <Icon className="text-primary w-8 h-8 mb-4" />
                <div className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center">
                  <Counter to={stat.count} />
                  <span className="text-primary">{stat.suffix}</span>
                </div>
                <div className="text-sm text-muted uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto relative">
          <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary/50 via-secondary/50 to-transparent md:-translate-x-1/2" />

          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`relative flex items-center justify-between w-full mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                }`}
            >
              <div className="hidden md:block w-5/12" />

              {/* Circle */}
              <div className="absolute left-[7px] md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary md:-translate-x-1/2 z-10 shadow-[0_0_10px_rgba(0,212,255,0.5)]" />

              {/* Connector line for desktop */}
              <div
                className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-[calc(8.333%)] h-[2px] bg-primary/30 z-0 ${index % 2 === 0 ? "right-1/2" : "left-1/2"
                  }`}
              />

              <div className="w-full pl-12 md:pl-0 md:w-5/12 z-10">
                <div className="glass p-6 rounded-2xl border border-white/10 hover:border-primary/50 transition-colors">
                  <span className="text-secondary font-bold text-lg mb-2 block">{item.year}</span>
                  <h4 className="text-xl font-semibold text-white mb-2">{item.title}</h4>
                  <p className="text-muted">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
