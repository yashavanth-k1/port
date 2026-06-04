"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function VideoEditingFolder() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState<{ id: number, title: string, url: string } | null>(null);

  // Since you are only using 3 videos, you DO NOT need Firebase or Cloudinary!
  // Just drop your 3 video files directly into the "public" folder of your project,
  // and type their filenames below (e.g., "/my-car-video.mp4").

  const categories = [
    {
      title: "Car Montages",
      videos: [
        { id: 1, title: "My Best Car Edit", url: "/car videos/bmw 223.mp4" },
        { id: 2, title: "Cinematic Reel", url: "/car videos/112.mp4" },
        { id: 3, title: "Cinematic Reel", url: "/car videos/blacky112.mp4" },
      ]
    },

    {
      title: "Portrait Edits",
      videos: [
        { id: 1, title: "Cinematic Reel", url: "/my videos/0203(3).mp4" },
        { id: 2, title: "Cinematic Reel", url: "/my videos/0204(1).mp4" },
        { id: 3, title: "Cinematic Reel", url: "/my videos/0207(1).mp4" },
        { id: 4, title: "Cinematic Reel", url: "/my videos/0315(1).mp4" },
      ]
    },
  ];

  const categoryNames = ["All", ...categories.map(c => c.title)];

  const displayedVideos = activeCategory === "All"
    ? categories.flatMap(c => c.videos)
    : categories.find(c => c.title === activeCategory)?.videos || [];

  return (
    <div className="min-h-screen bg-background py-24">
      <div className="container mx-auto px-6 md:px-12">
        <Link href="/#portfolio" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors mb-12">
          <ChevronLeft className="w-5 h-5" />
          Back to Portfolio
        </Link>

        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Video Editing Showcase</h1>
          <p className="text-muted text-lg max-w-2xl">
            A curated selection of my absolute best video edits across different styles.
          </p>
        </div>

        {/* Clickable Category Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categoryNames.map(name => (
            <button
              key={name}
              onClick={() => setActiveCategory(name)}
              className={`px-6 py-2 rounded-full transition-all ${activeCategory === name
                ? "bg-primary text-background font-bold"
                : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
                }`}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Videos Grid */}
        <div className="columns-1 md:columns-3 gap-6 space-y-6">
          {displayedVideos.map((video, index) => (
            <div key={video.url} className="break-inside-avoid glass p-3 rounded-[2rem] border border-white/10 hover:border-primary/50 transition-colors group">

              <div className="w-full rounded-2xl overflow-hidden bg-black/50 mb-3 relative cursor-pointer" onClick={() => setSelectedVideo(video)}>
                <video
                  className="w-full h-auto rounded-2xl transition-transform duration-500 group-hover:scale-105"
                  src={video.url}
                  controls={false} // Disable controls here to let them just click it to open
                  playsInline
                  preload="metadata"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 text-white px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm">Play Video</span>
                </div>
              </div>

              <h3 className="text-lg font-bold text-white px-2 mb-2 group-hover:text-primary transition-colors">{video.title}</h3>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/80 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the video itself
              className="relative max-w-5xl w-full max-h-full flex flex-col items-center justify-center"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute -top-12 right-0 sm:-right-12 sm:top-0 w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-primary transition-colors hover:scale-110 z-50"
              >
                <X className="w-5 h-5" />
              </button>

              <video
                src={selectedVideo.url}
                controls
                autoPlay
                playsInline
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl border border-white/10 bg-black"
              />
              <h3 className="text-white text-xl font-bold mt-4">{selectedVideo.title}</h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
