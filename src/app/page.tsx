import Hero from "./components/Hero";
import CoreExpertise from "./components/CoreExpertise";
import Stats from "./components/Stats";
import About from "./components/About";
import ProjectsGrid from "./components/ProjectsGrid";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Interests from "./components/Interests";
import ContactFooter from "./components/ContactFooter";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <CoreExpertise />
      <Stats />
      <About />
      <ProjectsGrid />
      <Skills />
      <Education />
      <Interests />
      <ContactFooter />
    </main>
  );
}
