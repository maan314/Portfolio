export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  liveLink?: string;
  githubLink?: string;
  image?: string;
}

export const projectsData: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with payment integration, admin dashboard, and real-time inventory management.",
    techStack: ["Next.js", "TypeScript", "Sanity", "Stripe"],
    liveLink: "https://example.com",
    githubLink: "https://github.com/username/project1",
  },
  {
    id: 2,
    title: "AI Chat Application",
    description: "Real-time chat application powered by OpenAI API with context-aware responses and conversation history.",
    techStack: ["React", "OpenAI SDK", "Python", "Streamlit"],
    liveLink: "https://example.com",
    githubLink: "https://github.com/username/project2",
  },
  {
    id: 3,
    title: "Portfolio CMS",
    description: "Headless CMS-powered portfolio with dynamic content management and SEO optimization.",
    techStack: ["Next.js", "Sanity", "Tailwind CSS", "TypeScript"],
    liveLink: "https://example.com",
    githubLink: "https://github.com/username/project3",
  },
];

export interface Skill {
  name: string;
  icon: string;
  category: "frontend" | "backend" | "tools" | "ai";
}

export const skillsData: Skill[] = [
  // Frontend
  { name: "HTML", icon: "🌐", category: "frontend" },
  { name: "CSS", icon: "🎨", category: "frontend" },
  { name: "JavaScript", icon: "⚡", category: "frontend" },
  { name: "TypeScript", icon: "📘", category: "frontend" },
  { name: "React", icon: "⚛️", category: "frontend" },
  { name: "Next.js", icon: "▲", category: "frontend" },
  { name: "Tailwind CSS", icon: "🎨", category: "frontend" },
  { name: "Bootstrap", icon: "🅱️", category: "frontend" },

  // Backend
  { name: "Python", icon: "🐍", category: "backend" },
  { name: "TypeScript", icon: "📘", category: "backend" },
  { name: "Docker", icon: "🐳", category: "backend" },

  // Tools
  { name: "Git", icon: "🔧", category: "tools" },
  { name: "GitHub", icon: "🐙", category: "tools" },

  // AI & ML
  { name: "RAG", icon: "🤖", category: "ai" },
  { name: "Vercel AI SDK", icon: "🚀", category: "ai" },
  { name: "Supabase", icon: "⚡", category: "ai" },
];

export const statsData = [
  { label: "Years Experience", value: 2 },
  { label: "Projects Completed", value: 15 },
];

export const aboutText = `I'm a Full Stack Developer passionate about building modern web applications with cutting-edge technologies. Currently diving deep into Agentic AI and exploring how AI can transform user experiences. I love creating scalable, performant applications that solve real-world problems.`;

export const socialLinks = {
  linkedin: "https://linkedin.com/in/muhammad-usman",
  twitter: "https://twitter.com/username",
  github: "https://github.com/username",
};

export const resumeLink = "/resume.pdf";
