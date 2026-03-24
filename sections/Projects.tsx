"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { projectsData } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section-spacing">
      <div className="container-custom">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl lg:text-[90px] font-bold mb-20 leading-none"
        >
          Featured <span className="accent-orange">Projects</span>
        </motion.h2>

        <div className="space-y-12">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 hover:bg-white/10 transition-all duration-300 cursor-pointer"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                <div className="flex-1">
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">
                    {project.title}
                  </h3>

                  <p className="text-lg md:text-xl text-muted mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-4 py-2 text-sm bg-white/5 border border-white/20 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-6">
                    {project.liveLink && (
                      <motion.a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-lg hover:accent-lime transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        <ExternalLink size={20} />
                        Live Demo
                      </motion.a>
                    )}

                    {project.githubLink && (
                      <motion.a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-lg text-muted hover:text-white transition-colors"
                        whileHover={{ x: 5 }}
                      >
                        <Github size={20} />
                        View Code
                      </motion.a>
                    )}
                  </div>
                </div>

                {/* Project Number */}
                <div className="text-8xl md:text-9xl font-bold text-white/5">
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
