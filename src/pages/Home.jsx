import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import Statistics from "../components/Statistics";
import Certifications from "../components/Certifications";
import CV from "../components/CV";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Statistics />
        <Certifications />
        <CV />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default Home;