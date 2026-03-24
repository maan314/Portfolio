"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin, Github, Twitter, Mail } from "lucide-react";

export default function Sidebar() {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full md:w-[320px] lg:w-[380px] rounded-3xl bg-sidebar p-4 md:p-6 lg:p-8 flex flex-col md:self-start"
    >
      {/* Profile Image */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-6 flex-shrink-0">
        <Image
          src="/profile.jpeg"
          alt="Muhammad Usman"
          fill
          className="object-cover object-center"
          priority
          sizes="380px"
        />
      </div>

      {/* Name & Title */}
      <div className="mb-4 md:mb-6 pr-2">
        <h2 className="text-xl md:text-2xl font-bold text-black mb-2">Muhammad Usman</h2>
        <p className="text-xs md:text-sm text-grey leading-relaxed">
          Full Stack Developer passionate about building modern web applications and exploring Agentic AI
        </p>
      </div>

      {/* Social Icons */}
      <div className="flex gap-3 md:gap-4 mb-6 md:mb-8">
        <a
          href="https://www.linkedin.com/in/muhammad-usman-93b673215/"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-black flex items-center justify-center hover:bg-orange transition-colors flex-shrink-0"
        >
          <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </a>
        <a
          href="https://github.com/maan314"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-black flex items-center justify-center hover:bg-orange transition-colors flex-shrink-0"
        >
          <Github className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </a>
        <a
          href="https://x.com/us_man314"
          target="_blank"
          rel="noopener noreferrer"
          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-black flex items-center justify-center hover:bg-orange transition-colors flex-shrink-0"
        >
          <Twitter className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </a>
        <a
          href="mailto:usmanqaisrani110@gmail.com"
          className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-black flex items-center justify-center hover:bg-orange transition-colors flex-shrink-0"
        >
          <Mail className="w-4 h-4 md:w-5 md:h-5 text-white" />
        </a>
      </div>

      {/* Decorative Curve */}
      <div className="mt-6">
        <svg
          width="100%"
          height="80"
          viewBox="0 0 200 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 70 Q 50 10, 100 40 T 190 70"
            stroke="#ff6a2b"
            strokeWidth="2"
            strokeDasharray="4 4"
            fill="none"
          />
        </svg>
      </div>
    </motion.aside>
  );
}
