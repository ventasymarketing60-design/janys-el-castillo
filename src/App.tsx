import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Essence } from "./components/Essence";
import { Menu } from "./components/Menu";
import { Specialties } from "./components/Specialties";
import { Gallery } from "./components/Gallery";
import { Location } from "./components/Location";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <>
      <a href="#contenido" className="skip-link">Saltar al contenido</a>
      <Navbar />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Essence />
        <Menu />
        <Specialties />
        <Gallery />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
