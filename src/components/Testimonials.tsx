"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";

const DEFAULT_FEEDBACKS = [
  {
    id: "1",
    name: "Sarah Johnson",
    role: "Marketing Director",
    content: "Absolutely incredible work! The attention to detail and creative vision exceeded our expectations.",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Sarah",
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Startup Founder",
    content: "Yashas delivered the project ahead of schedule and the quality was outstanding. Highly recommend!",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Michael",
  },
  {
    id: "3",
    name: "Emma Davis",
    role: "Content Creator",
    content: "The video edits were so engaging and perfectly matched my brand's vibe. Will definitely work together again.",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=Emma",
  }
];

export const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [feedbacks, setFeedbacks] = useState<any[]>(DEFAULT_FEEDBACKS);

  useEffect(() => {
    const q = query(collection(db, "feedbacks"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      if (!querySnapshot.empty) {
        const fetchedFeedbacks = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setFeedbacks(fetchedFeedbacks);
      }
    }, (error) => {
      console.error("Error fetching feedbacks:", error);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (feedbacks.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % feedbacks.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [feedbacks.length]);

  const next = () => setCurrent((prev) => (prev + 1) % feedbacks.length);
  const prev = () => setCurrent((prev) => (prev - 1 + feedbacks.length) % feedbacks.length);

  if (feedbacks.length === 0) {
    return null;
  }

  return (
    <section className="py-24 relative overflow-hidden bg-black/40">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-widest text-sm mb-2 uppercase"
          >
            Testimonials
          </motion.h3>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Client Feedback
          </motion.h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="relative min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-full glass p-8 md:p-12 rounded-3xl border border-white/10 text-center relative"
              >
                <Quote className="absolute top-6 left-6 text-white/5 w-24 h-24" />
                
                <p className="text-xl md:text-2xl text-white font-light leading-relaxed mb-8 relative z-10">
                  "{feedbacks[current].content}"
                </p>
                
                <div className="flex items-center justify-center gap-4 relative z-10">
                  <img
                    src={feedbacks[current].avatar}
                    alt={feedbacks[current].name}
                    className="w-14 h-14 rounded-full border-2 border-primary"
                  />
                  <div className="text-left">
                    <h5 className="text-white font-bold text-lg">{feedbacks[current].name}</h5>
                    <span className="text-primary text-sm">{feedbacks[current].role}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              suppressHydrationWarning
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 hover:text-primary transition-colors border border-white/10"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              suppressHydrationWarning
              className="w-12 h-12 rounded-full glass flex items-center justify-center text-white hover:bg-white/10 hover:text-primary transition-colors border border-white/10"
            >
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
