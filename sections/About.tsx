"use client";

import { motion } from "framer-motion";
import { aboutText } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="section-spacing">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl lg:text-[90px] font-bold mb-12 leading-none">
            About <span className="accent-orange">Me</span>
          </h2>

          <p className="text-xl md:text-2xl text-muted leading-relaxed">
            {aboutText}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
