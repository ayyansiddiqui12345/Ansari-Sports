import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Sports from "./components/Sports/Sports";
import Equipment from "./components/Equipment/Equipment";
import Order from "./components/Order/Order";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

import "./App.css";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Sports />
        <Equipment />
        <Order />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;