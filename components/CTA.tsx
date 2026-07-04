"use client";

import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { SOCIALS } from "@/lib/constants";
import Icon from "./Icon";

interface CTAProps {
  id?: string;
}

export default function CTA({ id }: CTAProps) {
  return (
    <section id={id} className="py-24 relative overflow-hidden bg-background">
      {/* Decorative Blur Blobs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-gradient-to-r from-primary/10 to-accent/10 blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="glass rounded-3xl p-10 md:p-16 border border-white/5 bg-card/15 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Subtle dot pattern inside card */}
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Heading */}
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 font-heading leading-tight">
              Ready to Build <br className="sm:hidden" />
              Something <span className="gradient-text">Great?</span>
            </h2>

            {/* Description */}
            <p className="text-text-muted text-base md:text-lg mb-10 leading-relaxed font-body">
              Let&apos;s collaborate to turn your vision into a production-grade product. Whether you need a web app, a custom ERP, or an AI workflow, we are here to execute.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`mailto:${SOCIALS.email}`}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold bg-primary text-white hover:opacity-90 transition-all duration-300 glow-primary flex items-center justify-center gap-2 group"
              >
                Book Free Consultation
                <Icon name="ArrowRight" className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href={`mailto:${SOCIALS.email}`}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-semibold border border-white/10 text-white hover:border-white/20 hover:bg-white/5 transition-all duration-300 flex items-center justify-center gap-2"
              >
                <Icon name="Mail" className="w-5 h-5" />
                hello@fiveorbit.tech
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
