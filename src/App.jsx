import Footer from "./sections/Footer";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Education from "./sections/Education";
import Certifications from "./sections/Certifications";
import Skills from "./sections/Skills";
import Interests from "./sections/Interests";
import LogoShowcase from "./sections/LogoShowcase";
import FeatureCards from "./sections/FeatureCards";
import Navbar from "./components/NavBar";

const App = () => (
  <>
    <Navbar />
    <Hero />
    <Projects />
    <Education />
    <Certifications />
    <Skills />
    <Interests />
    <LogoShowcase />
    <FeatureCards />
    <Experience />
    <Contact />
    <Footer />
  </>
);

export default App;
