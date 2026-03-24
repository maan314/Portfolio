"use client";

import { motion } from "framer-motion";
import { Linkedin, Twitter, Github } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { socialLinks } from "@/data/portfolio";

export default function Social() {
  const socials = [
    {
      name: "LinkedIn",
      icon: Linkedin,
      link: socialLinks.linkedin,
      color: "from-blue-600 to-blue-400",
    },
    {
      name: "Twitter",
      icon: Twitter,
      link: socialLinks.twitter,
      color: "from-sky-600 to-sky-400",
    },
    {
      name: "GitHub",
      icon: Github,
      link: socialLinks.github,
      color: "from-gray-600 to-gray-400",
    },
  ];

  return (
    <section id="social" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 to-slate-800" />

      <div className="container mx-auto px-4 relative z-10">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Let's <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">Connect</span>
          </h2>
        </FadeIn>

        <div className="max-w-4xl mx-auto flex justify-center gap-8 flex-wrap">
          {socials.map((social, index) => (
            <FadeIn key={social.name} delay={index * 0.1}>
              <motion.a
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                whileHover={{ scale: 1.1, rotateY: 180 }}
                transition={{ duration: 0.6 }}
                style={{
                  transformStyle: "preserve-3d",
                }}
              >
                <div
                  className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${social.color} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-shadow duration-300`}
                >
                  <social.icon size={40} className="text-white" />
                </div>
                <p className="text-center mt-3 font-semibold text-gray-300 group-hover:text-white transition-colors">
                  {social.name}
                </p>
              </motion.a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
