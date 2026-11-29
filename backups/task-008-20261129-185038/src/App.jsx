import Header from "./components/layout/Header";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Menu from "./components/sections/Menu";
import Gallery from "./components/sections/Gallery";
import Reservations from "./components/sections/Reservations";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";

import "./styles/header.css";
import "./styles/hero.css";
import "./styles/site-sections.css";
import PremiumEffects from "./components/PremiumEffects";

function App() {
  return (
    <>
      <Header />
      <PremiumEffects />
      <main>
        <div id="home">
          <Hero />
        </div>
        <About />
        <Menu />
        <Gallery />
        <Reservations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

