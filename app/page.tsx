import Sidebar from "@/components/Sidebar";
import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <div className="flex min-h-screen gap-4 md:gap-6 lg:gap-8 p-4 md:p-6 max-w-[1600px] mx-auto flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 space-y-16 md:space-y-24 overflow-y-auto w-full md:w-0 pb-12">
        <Hero />
        <FeatureCards />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}
