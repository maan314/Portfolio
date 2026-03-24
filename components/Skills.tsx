"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Palette,
  Database,
  Zap,
  Brain,
  GitBranch,
} from "lucide-react";

const skillCategories = [
  {
    category: "Frontend",
    skills: ["HTML", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
    icon: Palette,
    color: "from-blue-500 to-cyan-500",
  },
  {
    category: "Backend",
    skills: ["Python", "Node.js", "Express", "REST APIs", "Database Design"],
    icon: Database,
    color: "from-purple-500 to-pink-500",
  },
  {
    category: "Tools & DevOps",
    skills: ["Git", "GitHub", "Docker", "VS Code", "Postman"],
    icon: GitBranch,
    color: "from-orange-500 to-red-500",
  },
  {
    category: "AI & ML",
    skills: ["OpenAI SDK", "Agentic AI", "Machine Learning", "Streamlit"],
    icon: Brain,
    color: "from-green-500 to-emerald-500",
  },
  {
    category: "UI Libraries",
    skills: ["Shadcn UI", "Framer Motion", "Lucide Icons"],
    icon: Zap,
    color: "from-yellow-500 to-orange-500",
  },
  {
    category: "CMS & Data",
    skills: ["Sanity", "Content Management", "Data Integration"],
    icon: Code2,
    color: "from-indigo-500 to-blue-500",
  },
];

export default function Skills() {
  return (
    <section>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 md:mb-12 lg:mb-16"
      >
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-2">
          SKILLS & EXPERTISE
        </h2>
        <div className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-grey opacity-20">
          SKILLS & EXPERTISE
        </div>
      </motion.div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, index) => {
          const IconComponent = category.icon;
          return (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              {/* Card Content */}
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all hover:scale-[1.02] hover:shadow-2xl">
                {/* Icon with 3D effect */}
                <div className="mb-4 relative">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Category Title */}
                <h3 className="text-xl font-bold mb-4 group-hover:text-orange transition-colors">
                  {category.category}
                </h3>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs bg-white/10 hover:bg-orange/20 text-grey hover:text-orange px-3 py-1 rounded-full transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
