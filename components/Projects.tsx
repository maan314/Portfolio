"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaBrain, FaRobot, FaShoppingCart, FaCar, FaGraduationCap, FaUniversity } from "react-icons/fa";

const projects = [
  {
    id: 1,
    title: "AI-Powered Task Management To-Do App",
    description: "A modern full-stack task management app enhanced with an integrated AI agent. Beyond basic CRUD operations, it provides context-aware suggestions and productivity guidance. Built with secure authentication, real database storage, and server-side AI processing using Cohere/OpenAI APIs for scalable, production-ready performance.",
    link: "https://hackathon-ii-phase-iii-nine.vercel.app/",
    icon: FaBrain,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 2,
    title: "🤖 Physical AI & Humanoid Robotics",
    description: "A full-stack monorepo project bridging digital AI with physical robotic systems. It combines a Docusaurus-based technical platform with an AI/robotics backend and integrates a RAG-powered chatbot for intelligent, context-aware interaction.",
    link: "https://hackathon-1-physical-ai-dun.vercel.app/",
    icon: FaRobot,
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: 3,
    title: "E-Commerce Shop.co",
    description: "A modern full-stack clothing store built with Next.js, featuring dynamic product listings, cart functionality, and a seamless user experience with responsive design.",
    link: "https://shop-co-hackathon-3.vercel.app/#signin",
    icon: FaShoppingCart,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 4,
    title: "PakWheels Clone App",
    description: "A car marketplace inspired by PakWheels, allowing users to browse, list, and manage vehicle listings with a clean UI and responsive design.",
    link: "https://assignment-pak-wheels-web.vercel.app/",
    icon: FaCar,
    color: "from-orange-500 to-red-500",
  },
  {
    id: 5,
    title: "CLI Student Management System",
    description: "A command-line based student management system built to handle student records, including adding, updating, and viewing data efficiently through an interactive CLI interface.",
    link: "https://github.com/maan314/Cli-student-management-system",
    icon: FaGraduationCap,
    color: "from-indigo-500 to-purple-500",
  },
  {
    id: 6,
    title: "CLI ATM System",
    description: "A command-line based ATM system that simulates basic banking operations such as balance inquiry, deposits, withdrawals, and secure user interactions.",
    link: "https://github.com/maan314/Cli-student-management-system",
    icon: FaUniversity,
    color: "from-yellow-500 to-orange-500",
  },
];

export default function Projects() {
  return (
    <section>
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-8 md:mb-12"
      >
        <h2 className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight mb-2">
          RECENT PROJECTS
        </h2>
        <div className="text-3xl md:text-5xl lg:text-6xl font-black uppercase tracking-tight text-grey opacity-20">
          RECENT PROJECTS
        </div>
      </motion.div>

      {/* Projects List */}
      <div className="space-y-4 md:space-y-6">
        {projects.map((project, index) => {
          const IconComponent = project.icon;
          return (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-white/5 rounded-xl md:rounded-2xl p-4 md:p-6 flex items-center gap-4 md:gap-6 hover:bg-white/10 transition-all cursor-pointer block h-[140px] md:h-[160px]"
            >
              {/* Icon Thumbnail */}
              <div className={`relative w-14 h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 rounded-lg md:rounded-xl overflow-hidden bg-gradient-to-br ${project.color} flex-shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                <IconComponent className="text-2xl md:text-3xl lg:text-4xl text-white" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0 flex flex-col justify-center overflow-hidden">
                <h3 className="text-base md:text-lg lg:text-xl font-bold mb-1 md:mb-2 group-hover:text-orange transition-colors truncate">
                  {project.title}
                </h3>
                <p className="text-grey text-xs md:text-sm line-clamp-2 min-h-[3em]">{project.description}</p>
              </div>

              {/* Arrow */}
              <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 rounded-full bg-orange flex items-center justify-center group-hover:scale-110 transition-transform flex-shrink-0">
                <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 text-white" />
              </div>
            </motion.a>
          );
        })}
      </div>
    </section>
  );
}
