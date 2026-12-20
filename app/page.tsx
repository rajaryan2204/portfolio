import CustomCursor from "./components/CustomCursor";
import OrbitGame from "./components/OrbitGame";
import Opening from "./components/Opening";
import Navbar from "./components/Navbar";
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
    <>
      <Opening />
      <div
        id="portfolio-page"
        className="min-h-dvh flex flex-col bg-background text-foreground"
      >
        <a href="#hero" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <CustomCursor />
        <OrbitGame />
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
    </>
  );
}
