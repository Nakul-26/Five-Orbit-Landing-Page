"use client";

import { motion } from "framer-motion";
import { SERVICES } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Icon from "./Icon";

interface ServicesProps {
  id?: string;
}

export default function Services({ id }: ServicesProps) {
  return (
    <section id={id} className="py-24 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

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
            What We Build
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Services Designed for <span className="gradient-text">Modern Businesses</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-text-muted text-base md:text-lg"
          >
            We develop high-performance software tailored to streamline operations, accelerate sales, and automate growth.
          </motion.p>
        </div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              whileHover={{ y: -6, borderColor: "rgba(59, 130, 246, 0.4)" }}
              className="glass rounded-2xl p-8 border border-white/5 bg-card/35 hover:bg-card/65 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300 shadow-sm">
                  <Icon name={service.icon} className="w-6 h-6" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 font-heading">
                  {service.title}
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6 font-body">
                  {service.description}
                </p>
              </div>

              {/* Action */}
              <div className="flex items-center gap-1 text-primary text-xs font-semibold uppercase tracking-wider group-hover:text-white transition-colors duration-300">
                Learn more
                <Icon name="ArrowRight" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
