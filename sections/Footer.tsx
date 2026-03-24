"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Twitter } from "lucide-react";
import { socialLinks } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="py-20 border-t border-white/10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <p className="text-lg text-muted">
              © 2026 Muhammad Usman
            </p>
          </div>

          <div className="flex gap-6">
            <motion.a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="text-muted hover:text-white transition-colors"
            >
              <Github size={24} />
            </motion.a>

            <motion.a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="text-muted hover:text-white transition-colors"
            >
              <Linkedin size={24} />
            </motion.a>

            <motion.a
              href={socialLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.2, y: -5 }}
              className="text-muted hover:text-white transition-colors"
            >
              <Twitter size={24} />
            </motion.a>
          </div>
        </div>
      </div>
    </footer>
  );
}
