import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import Display from "./components/Display";
import Gallery from "./components/Gallery";
import Sensors from "./components/Sensors";
import Spaces from "./components/Spaces";
import Canvas from "./components/Canvas";
import Specs from "./components/Specs";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <NavBar />

      <main>
        <Hero />
        <Display />
        <Gallery />
        <Sensors />
        <Spaces />
        <Canvas />
        <Specs />
      </main>

      <Footer />
    </>
  );
}