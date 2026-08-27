import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";
import dynamic from "next/dynamic";

const Projects = dynamic(() => import("@/components/Projects").then(m => ({ default: m.Projects })), { ssr: true });
const Skills = dynamic(() => import("@/components/Skills").then(m => ({ default: m.Skills })), { ssr: true });
const About = dynamic(() => import("@/components/About").then(m => ({ default: m.About })), { ssr: true });
const Contact = dynamic(() => import("@/components/Contact").then(m => ({ default: m.Contact })), { ssr: true });

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
