import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";

import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Statistics from "./components/Statistics";
import Experience from "./components/Experience";
import Education from "./components/Education";

import Certifications from "./components/Certifications";
import Badges from "./components/Badges";

import CV from "./components/CV";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">

      {/* ============================= */}
      {/* INTERACTIONS GLOBALES */}
      {/* ============================= */}

      <ScrollProgress />
      <Navbar />

      {/* ============================= */}
      {/* CONTENU */}
      {/* ============================= */}

      <main>

        <Hero />

        <About />

        <Skills />

        <Projects />

        <Statistics />

        <Experience />

        <Education />

        <Certifications />

        <Badges />

        <CV />

        <Contact />

      </main>

      {/* ============================= */}
      {/* FOOTER */}
      {/* ============================= */}

      <Footer />

    </div>
  );
}

export default App;