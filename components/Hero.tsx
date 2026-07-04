"use client";

import { motion } from "framer-motion";
import { BRAND_TAGLINE, BRAND_SUBTEXT } from "@/lib/constants";
import { fadeUp } from "@/lib/animations";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-grid-pattern">
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-primary/10 blur-[80px] md:blur-[120px] animate-blob" />
      <div className="absolute top-1/3 right-1/4 translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-accent/10 blur-[80px] md:blur-[120px] animate-blob [animation-delay:3s]" />
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-primary/5 blur-[80px] md:blur-[120px] animate-blob [animation-delay:6s]" />

      <div className="max-w-5xl mx-auto px-6 text-center z-10 relative">
        {/* Badge */}
        <motion.div
          custom={{ delay: 0.1 }}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-white/10 text-xs md:text-sm text-text-muted mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Trusted by Startups, Businesses & Growing Teams
        </motion.div>

        {/* Heading */}
        <motion.h1
          custom={{ delay: 0.2 }}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-heading text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
        >
          Building Software That <br />
          Helps <span className="gradient-text">Businesses Grow.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          custom={{ delay: 0.3 }}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg md:text-xl text-text-muted max-w-3xl mx-auto mb-10 leading-relaxed font-body"
        >
          {BRAND_SUBTEXT}
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={{ delay: 0.4 }}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold bg-primary text-white hover:opacity-90 transition-all duration-300 glow-primary flex items-center justify-center gap-2 group"
          >
            Book Free Consultation
            <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold border border-white/10 text-white hover:border-white/20 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
          >
            View Services
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5, y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="hidden md:flex flex-col items-center justify-center gap-2 text-text-muted text-xs cursor-pointer hover:opacity-100 transition-opacity"
          onClick={() => {
            document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          Scroll to explore
          <span className="w-5 h-8 border-2 border-text-muted rounded-full flex justify-center p-1">
            <span className="w-1.5 h-1.5 bg-text-muted rounded-full animate-bounce" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
