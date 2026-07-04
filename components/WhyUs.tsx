"use client";

import { motion } from "framer-motion";
import { WHY_US_ITEMS } from "@/lib/constants";
import { fadeUp, staggerContainer } from "@/lib/animations";
import Icon from "./Icon";

interface WhyUsProps {
  id?: string;
}

export default function WhyUs({ id }: WhyUsProps) {
  return (
    <section id={id} className="py-24 relative overflow-hidden bg-card/10">
      {/* Background blur blobs */}
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] rounded-full bg-accent/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Description Column */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-primary text-xs md:text-sm font-semibold uppercase tracking-widest block mb-3 font-heading"
            >
              Why FiveOrbit
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 leading-tight"
            >
              Engineered for <span className="gradient-text">Scale & Performance</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-text-muted text-base md:text-lg mb-8 leading-relaxed font-body"
            >
              We don&apos;t just build templates. We architect enterprise-grade systems with clean code, robust security, and seamless user experiences that help businesses operate efficiently.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-primary font-semibold hover:text-white hover:translate-x-1 transition-all duration-300 group"
              >
                Let&apos;s build something great
                <Icon name="ArrowRight" className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          {/* Right Grid Column */}
          <div className="lg:col-span-7">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              {WHY_US_ITEMS.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  className="glass rounded-xl p-6 border border-white/5 bg-card/25 flex items-start gap-4 hover:border-accent/35 transition-all duration-300 hover:bg-card/45"
                >
                  {/* Icon Checkmark or Custom */}
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5">
                    <Icon name={item.icon} className="w-5 h-5" />
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-base font-bold text-white mb-1.5 font-heading">
                      {item.title}
                    </h3>
                    <p className="text-text-muted text-xs md:text-sm leading-relaxed font-body">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
