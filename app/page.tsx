import Navbar from "./components/Navbar";
import CinematicIntro3D from "./components/CinematicIntro3D";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import About from "./components/About";
import Currently from "./components/Currently";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import Journey from "./components/Journey";
import GithubActivity from "./components/GithubActivity";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <CinematicIntro3D />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Projects />
        <About />
        <Currently />
        <Skills />
        <Certifications />
        <Journey />
        <GithubActivity />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
