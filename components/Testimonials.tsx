"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Icon from "./Icon";

export default function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      {/* Backdrop decorative orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        {/* Header */}
        <div className="max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-primary text-xs md:text-sm font-semibold uppercase tracking-widest block mb-3 font-heading"
          >
            Client Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Trusted by <span className="gradient-text">Growing Teams</span>
          </motion.h2>
        </div>

        {/* Placeholder Testimony Box */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="glass rounded-3xl p-8 md:p-12 border border-white/5 bg-card/20 glow-primary max-w-2xl mx-auto relative group"
        >
          {/* Quote Mark Decoration */}
          <span className="absolute top-6 left-8 text-white/5 text-8xl font-serif select-none pointer-events-none">
            &ldquo;
          </span>

          {/* Stars */}
          <div className="flex justify-center gap-1.5 mb-6 text-primary">
            {[...Array(5)].map((_, i) => (
              <Icon key={i} name="Star" className="w-5 h-5 fill-primary" />
            ))}
          </div>

          {/* Text */}
          <blockquote className="text-white text-base md:text-lg italic font-medium leading-relaxed mb-6 font-body">
            &ldquo;We&apos;ve just launched FiveOrbit and are actively in talks with our first clients. Testimonials from our early project cycles will appear here shortly!&rdquo;
          </blockquote>

          {/* Author */}
          <cite className="not-italic text-sm font-bold text-white block mb-6 font-heading">
            — The FiveOrbit Team
          </cite>

          {/* Call to action */}
          <div className="inline-block">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary/10 border border-primary/20 text-xs md:text-sm font-semibold text-primary hover:bg-primary hover:text-white transition-all duration-300"
            >
              Become Our Founding Client
              <Icon name="ArrowRight" className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
