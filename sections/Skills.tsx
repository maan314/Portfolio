"use client";

import { motion } from "framer-motion";
import { skillsData } from "@/data/portfolio";

export default function Skills() {
  const categories = {
    frontend: "Frontend",
    backend: "Backend",
    tools: "Tools",
    ai: "AI & ML",
  };

  return (
    <section id="skills" className="section-spacing">
      <div className="container-custom">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-[90px] font-bold mb-20 leading-none"
        >
          My <span className="accent-lime">Skills</span>
        </motion.h2>

        <div className="space-y-16">
          {Object.entries(categories).map(([key, label], categoryIndex) => {
            const categorySkills = skillsData.filter(skill => skill.category === key);

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <h3 className="text-2xl md:text-3xl font-semibold mb-8 text-muted">{label}</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {categorySkills.map((skill, index) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white/5 border border-white/10 p-6 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-pointer"
                    >
                      <div className="text-4xl mb-3">{skill.icon}</div>
                      <p className="font-medium text-white">{skill.name}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
