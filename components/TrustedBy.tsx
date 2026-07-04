"use client";

import { motion } from "framer-motion";
import { TRUSTED_TYPES } from "@/lib/constants";
import { fadeIn } from "@/lib/animations";

export default function TrustedBy() {
  // Triple the list to ensure there's enough content to scroll seamlessly
  const marqueeItems = [...TRUSTED_TYPES, ...TRUSTED_TYPES, ...TRUSTED_TYPES];

  return (
    <section className="py-12 border-y border-white/5 bg-background/30 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 mb-4 text-center">
        <p className="text-xs uppercase tracking-widest text-text-muted font-heading font-semibold">
          Partnering with teams across fields
        </p>
      </div>

      {/* Marquee Wrapper */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative flex overflow-x-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]"
      >
        <div className="flex gap-8 py-2 animate-marquee whitespace-nowrap">
          {marqueeItems.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="px-6 py-3 rounded-full border border-white/5 bg-card/45 text-white/80 hover:text-white hover:border-primary/30 hover:bg-card/85 transition-all duration-300 text-sm font-medium tracking-wide shadow-sm flex items-center gap-2 select-none"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
              {item}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
