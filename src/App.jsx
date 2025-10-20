import { motion } from "framer-motion";
import React, { useContext } from "react";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function InnerApp() {
  const { dark } = useContext(ThemeContext);

  return (
    <div className={`${dark ? "bg-[#0B0F15] text-zinc-100" : "bg-gray-50 text-zinc-900"} min-h-screen transition-colors`}>
      <Navbar />
      <main className="pt-20">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <InnerApp />
    </ThemeProvider>
  );
}
