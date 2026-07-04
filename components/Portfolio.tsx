"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_ITEMS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Icon from "./Icon";

interface PortfolioProps {
  id?: string;
}

export default function Portfolio({ id }: PortfolioProps) {
  return (
    <section id={id} className="py-24 relative overflow-hidden bg-card/5">
      {/* Background radial glow */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-primary text-xs md:text-sm font-semibold uppercase tracking-widest block mb-3 font-heading"
          >
            Our Work
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Projects We&apos;re <span className="gradient-text">Proud Of</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-muted text-base md:text-lg"
          >
            A sneak peek at some of the systems and applications we have designed and built.
          </motion.p>
        </div>

        {/* Portfolio Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PORTFOLIO_ITEMS.map((project, index) => (
            <motion.div
              key={project.title}
              variants={fadeUp}
              className="glass rounded-2xl overflow-hidden border border-white/5 bg-card/20 hover:border-primary/20 transition-all duration-300 group flex flex-col h-full"
            >
              {/* Image Placeholder with high premium vibes */}
              <div className="relative aspect-video bg-gradient-to-br from-card/80 to-background flex items-center justify-center p-6 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                
                {/* Diagonal subtle color stripe */}
                <div className="absolute -inset-10 bg-gradient-to-r from-primary/10 via-accent/5 to-transparent rotate-12 blur-md" />
                
                {/* Icon display in center */}
                <div className="relative z-10 w-14 h-14 rounded-full bg-background/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                  <Icon
                    name={
                      project.title.includes("ERP")
                        ? "LayoutDashboard"
                        : project.title.includes("Assessment")
                        ? "CheckCircle"
                        : "Cpu"
                    }
                    className="w-6 h-6"
                  />
                </div>

                {/* Coming Soon Overlay */}
                <div className="absolute top-3 right-3 px-2 py-1 rounded bg-accent/20 border border-accent/30 text-[10px] uppercase font-bold text-accent tracking-widest">
                  {project.tag}
                </div>
              </div>

              {/* Content details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <span className="text-[10px] text-primary uppercase font-bold tracking-widest font-heading mb-2 block">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2 font-heading">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-xs md:text-sm leading-relaxed mb-6 font-body">
                    {project.description}
                  </p>
                </div>

                {/* View Case Study action placeholder */}
                <div className="flex items-center gap-1.5 text-text-muted text-xs font-semibold uppercase tracking-wider group-hover:text-primary transition-colors duration-300">
                  Case Study
                  <span className="text-[10px] bg-white/5 border border-white/10 rounded px-1.5 py-0.5 text-text-muted group-hover:border-primary/20 group-hover:bg-primary/5 transition-colors">
                    Drafting
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Global info callout */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center text-xs md:text-sm text-text-muted"
        >
          We are currently drafting case studies for our deployed solutions. Check back shortly!
        </motion.div>

      </div>
    </section>
  );
}
