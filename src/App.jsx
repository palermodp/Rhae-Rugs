import Hero from "./sections/pages/Hero";
import Gallery from "./sections/pages/Gallery";
import About from "./sections/pages/About";
import Luzu from "./sections/pages/Luzu";
import CTA from "./sections/pages/CTA";
import Footer from "./sections/pages/Footer";
import WhatsappButton from "./components/WhatsappButton";

function App() {
  return (
    <>
      <Hero />
      <Gallery />
      <About />
      <Luzu />
      <CTA />
      <Footer />
      <WhatsappButton />
    </>
  );
}

export default App;