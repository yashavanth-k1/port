"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export const Contact = () => {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;

    // Validate that the email ends with @gmail.com
    if (!email.toLowerCase().endsWith("@gmail.com")) {
      setStatus("error");
      setMessage("Please use a valid @gmail.com email address to contact me.");
      setTimeout(() => {
        if (status !== "success") { // only reset if we didn't succeed in the meantime
          setStatus("idle");
          setMessage("");
        }
      }, 5000);
      return;
    }

    // NOTE: To make this work, go to https://web3forms.com/, enter your email (yashuit41@gmail.com), 
    // get your Access Key, and replace "YOUR_ACCESS_KEY_HERE" with it.
    formData.append("access_key", "85cfebc4-3f28-4f40-8177-476553c371a2");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        setMessage("Thank you! Your message has been sent successfully.");
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus("error");
        setMessage(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Failed to send message. Please check your internet connection.");
    }

    // Reset status after 5 seconds
    setTimeout(() => {
      setStatus("idle");
      setMessage("");
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-medium tracking-widest text-sm mb-2 uppercase"
          >
            Get In Touch
          </motion.h3>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold text-white"
          >
            Let's Work Together
          </motion.h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="w-full lg:w-1/3 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-4 sm:p-8 rounded-3xl border border-white/5 flex flex-col items-center text-center lg:items-start lg:text-left gap-6 lg:gap-8 h-full"
            >
              <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">Contact Information</h3>

              <div className="flex flex-row justify-between w-full lg:flex-col gap-2 sm:gap-4 lg:gap-8">
                <div className="flex flex-col items-center lg:flex-row lg:items-start gap-2 lg:gap-4 flex-1">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-4 h-4 lg:w-6 lg:h-6" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm lg:text-base font-bold mb-0.5 lg:mb-1">Email</h4>
                    <a href="mailto:yashuit41@gmail.com" className="text-muted text-xs sm:text-sm lg:text-base hover:text-primary transition-colors block break-all">Yashuit41@gmail.com</a>
                  </div>
                </div>

                <div className="flex flex-col items-center lg:flex-row lg:items-start gap-2 lg:gap-4 flex-1">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-4 h-4 lg:w-6 lg:h-6" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm lg:text-base font-bold mb-0.5 lg:mb-1">Phone</h4>
                    <a href="tel:+91 77606 680594" className="text-muted text-xs sm:text-sm lg:text-base hover:text-primary transition-colors block break-all">+91 77606 80594</a>
                  </div>
                </div>

                <div className="flex flex-col items-center lg:flex-row lg:items-start gap-2 lg:gap-4 flex-1">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-4 h-4 lg:w-6 lg:h-6" />
                  </div>
                  <div>
                    <h4 className="text-white text-sm lg:text-base font-bold mb-0.5 lg:mb-1">Location</h4>
                    <p className="text-muted text-xs sm:text-sm lg:text-base leading-tight">Banglore, India <br className="hidden lg:block" />Available Worldwide</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3">
            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              onSubmit={handleSubmit}
              className="glass p-8 rounded-3xl border border-white/5 space-y-6 relative overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-white/70">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    suppressHydrationWarning
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="yashasraju"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-white/70">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    suppressHydrationWarning
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="yashasraju@gmail.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-white/70">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  suppressHydrationWarning
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-white/70">Message</label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  suppressHydrationWarning
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {/* Form Feedback Messages */}
              {status === "success" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-green-400 bg-green-400/10 p-3 rounded-lg">
                  <CheckCircle2 size={18} />
                  <p className="text-sm">{message}</p>
                </motion.div>
              )}
              {status === "error" && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2 text-red-400 bg-red-400/10 p-3 rounded-lg">
                  <AlertCircle size={18} />
                  <p className="text-sm">{message}</p>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                suppressHydrationWarning
                className="w-full group px-8 py-4 rounded-xl bg-primary text-background font-bold flex items-center justify-center gap-2 hover:bg-white transition-all disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending..." : "Send Message"}
                {status !== "loading" && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
              </button>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
};
