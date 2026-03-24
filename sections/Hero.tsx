"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-16 md:py-24 lg:py-32 flex items-center section-spacing">
      <div className="container-custom w-full px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 md:space-y-6 w-full lg:w-auto"
          >
            <div className="space-y-2 md:space-y-3 text-center lg:text-left">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-sm md:text-base lg:text-lg text-muted font-light"
              >
                Hi, I'm
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl md:text-5xl lg:text-6xl xl:text-[80px] font-bold leading-tight md:leading-tight tracking-tight"
              >
                Muhammad
                <br />
                <span className="accent-lime">Usman</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm md:text-base lg:text-lg text-muted leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              Full Stack Developer | Learning Agentic AI
            </motion.p>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              onClick={scrollToProjects}
              className="mt-4 md:mt-6 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-[#c5ff41] transition-all duration-300 text-sm md:text-base mx-auto lg:mx-0"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View My Work
            </motion.button>
          </motion.div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="relative w-full max-w-[300px] md:max-w-[350px] lg:max-w-[450px] xl:max-w-[500px] mx-auto lg:mx-0"
          >
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative w-full aspect-square"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#c5ff41]/20 to-[#f46c38]/20 rounded-3xl blur-3xl" />
              <div className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10">
                <Image
                  src="/profile.jpeg"
                  alt="Muhammad Usman"
                  fill
                  className="object-cover object-center"
                  priority
                  sizes="(max-width: 768px) 90vw, (max-width: 1024px) 50vw, 500px"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
