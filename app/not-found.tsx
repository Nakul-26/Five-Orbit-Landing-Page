"use client";

import { motion } from "framer-motion";
import Icon from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-grid-pattern">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-primary/10 blur-[80px] animate-pulse" />

      <div className="relative z-10 max-w-md">
        {/* Animated Icon */}
        <motion.div
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mx-auto mb-8 shadow-lg"
        >
          <Icon name="Globe" className="w-10 h-10" />
        </motion.div>

        {/* Heading */}
        <h1 className="text-6xl font-bold text-white mb-4 font-heading tracking-tight">
          404
        </h1>
        <h2 className="text-xl font-bold text-white mb-4 font-heading">
          Lost in Orbit
        </h2>

        {/* Text */}
        <p className="text-text-muted text-sm md:text-base leading-relaxed mb-8 font-body">
          The page you are looking for has either drifted out of orbit or was never mapped.
        </p>

        {/* Return Button */}
        <a
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-semibold hover:opacity-90 transition-all glow-primary"
        >
          <Icon name="ArrowRight" className="w-4 h-4 rotate-180" />
          Back to Home
        </a>
      </div>
    </div>
  );
}
