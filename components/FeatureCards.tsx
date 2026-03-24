"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function FeatureCards() {
  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full">
      {/* Orange Card - Web Development */}
      <motion.a
        href="https://panaversity.org/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-[#f97316] rounded-[24px] p-[24px] relative overflow-hidden group cursor-pointer hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)]"
      >
        <div className="flex flex-col justify-between">
          <h3 className="text-2xl font-bold text-[#000]">
            Modern Web
            <br />
            Development
          </h3>
          <motion.div
            whileHover={{ x: 4, y: -4 }}
            transition={{ duration: 0.3 }}
            className="flex justify-end"
          >
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-[#000]" />
            </div>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.a>

      {/* Green Card - AI & ML */}
      <motion.a
        href="https://agentfactory.panaversity.org/"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-[#b9ff2c] rounded-[24px] p-[24px] relative overflow-hidden group cursor-pointer hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)]"
      >
        <div className="flex flex-col justify-between">
          <h3 className="text-2xl font-bold text-[#000]">
            AI & Machine
            <br />
            Learning
          </h3>
          <motion.div
            whileHover={{ x: 4, y: -4 }}
            transition={{ duration: 0.3 }}
            className="flex justify-end"
          >
            <div className="w-10 h-10 rounded-full bg-black/10 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-[#000]" />
            </div>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.a>

      {/* CV View Card */}
      <motion.a
        href="/Muhammad Usman.pdf"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-[24px] p-[24px] relative overflow-hidden group cursor-pointer hover:scale-[1.03] transition-all duration-300 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)]"
      >
        <div className="flex flex-col justify-between">
          <h3 className="text-2xl font-bold text-white">
            See My
            <br />
            Resume
          </h3>
          <motion.div
            whileHover={{ x: 4, y: -4 }}
            transition={{ duration: 0.3 }}
            className="flex justify-end"
          >
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </div>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </motion.a>
    </section>
  );
}
