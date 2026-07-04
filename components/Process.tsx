"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Icon from "./Icon";

interface ProcessProps {
  id?: string;
}

export default function Process({ id }: ProcessProps) {
  return (
    <section id={id} className="py-24 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-primary text-xs md:text-sm font-semibold uppercase tracking-widest block mb-3 font-heading"
          >
            Our Process
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            How We Build <span className="gradient-text">Your Vision</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-muted text-base md:text-lg"
          >
            A systematic, collaborative, and agile approach to delivering robust software in record time.
          </motion.p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Central Line (Desktop only) */}
          <div className="absolute left-[50%] top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/80 via-accent/50 to-transparent hidden md:block -translate-x-1/2" />

          {/* Steps */}
          <div className="flex flex-col gap-12 md:gap-24">
            {PROCESS_STEPS.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={step.title}
                  className={`flex flex-col md:flex-row items-center justify-between relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Step Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 50 : -50, y: 20 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full md:w-[45%] glass rounded-2xl p-8 border border-white/5 bg-card/25 hover:border-primary/30 transition-all duration-300 relative group"
                  >
                    {/* Floating Step Number */}
                    <div className="absolute -top-4 left-6 px-3 py-1 rounded-md bg-primary text-white text-xs font-bold font-heading uppercase tracking-widest shadow-lg">
                      Step {index + 1}
                    </div>

                    <div className="flex items-center gap-4 mb-4 mt-2">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                        <Icon name={step.icon} className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-primary text-[10px] uppercase font-bold tracking-wider font-heading">
                          {step.subtitle}
                        </span>
                        <h3 className="text-xl font-bold text-white font-heading">
                          {step.title}
                        </h3>
                      </div>
                    </div>

                    <p className="text-text-muted text-sm leading-relaxed font-body">
                      {step.description}
                    </p>
                  </motion.div>

                  {/* Central Node Badge */}
                  <div className="absolute left-[50%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      className="w-10 h-10 rounded-full bg-background border-4 border-primary shadow-lg flex items-center justify-center text-xs font-bold text-white"
                    >
                      {index + 1}
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column for layout */}
                  <div className="w-full md:w-[45%] hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
