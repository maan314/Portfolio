"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="pt-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Large Heading */}
        <div className="relative mb-8">
          <h1 className="text-[100px] font-black leading-none tracking-tight">
            FULL STACK
          </h1>
          <h1 className="text-[100px] font-black leading-none tracking-tight relative">
            <span className="relative z-10">DEVELOPER</span>
            <span className="absolute inset-0 text-grey opacity-20 blur-sm">
              DEVELOPER
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-6"
        >
          <h2 className="text-3xl font-bold text-orange mb-2">
            Agentic AI Builder
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg text-grey max-w-2xl mb-16 leading-relaxed"
        >
          Building scalable web apps & autonomous AI agents
        </motion.p>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex gap-12"
        >
          <div>
            <div className="text-5xl font-bold text-orange mb-2">+46</div>
            <div className="text-sm text-grey uppercase tracking-wider">
              Projects Completed
            </div>
          </div>
          <div>
            <div className="text-5xl font-bold text-orange mb-2">+15</div>
            <div className="text-sm text-grey uppercase tracking-wider">
              Technologies
            </div>
          </div>
          <div>
            <div className="text-5xl font-bold text-orange mb-2">+1</div>
            <div className="text-sm text-grey uppercase tracking-wider">
              AI Agents
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
