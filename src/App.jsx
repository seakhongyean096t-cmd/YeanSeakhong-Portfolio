import { LanguageProvider } from "./translations/LanguageContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./sections/Home";
import About from "./sections/About";
import Education from "./sections/Education";
import Skills from "./sections/Skills";
import Certificates from "./sections/Certificates";
import CV from "./sections/CV";
import Contact from "./sections/Contact";

// The whole website is one page made of sections stacked in order.
export default function App() {
  return (
    <LanguageProvider>
      <Navbar />
      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Certificates />
        <CV />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  );
}
