import { motion } from "framer-motion";
import React, { useContext } from "react";
import DarkLightToggle from "./DarkLightToggle";
import { ThemeContext } from "../context/ThemeContext";

export default function Navbar() {
  const { dark } = useContext(ThemeContext);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`w-full fixed top-0 left-0 z-50 backdrop-blur-md transition-colors ${
        dark ? "bg-black/40" : "bg-white/60"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl sm:text-2xl font-extrabold tracking-wide">
          <a href="#hero" className={`inline-block ${dark ? "text-white" : "text-zinc-900"}`}>
            <span className="text-[#00E0B0]">S</span>AIROSE
          </a>
        </div>

        <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-6 text-sm">
            <li><a href="#about" className={`hover:underline ${dark? "text-zinc-200":"text-zinc-800"}`}>About</a></li>
            <li><a href="#skills" className={`hover:underline ${dark? "text-zinc-200":"text-zinc-800"}`}>Skills</a></li>
            <li><a href="#projects" className={`hover:underline ${dark? "text-zinc-200":"text-zinc-800"}`}>Projects</a></li>
            <li><a href="#contact" className={`hover:underline ${dark? "text-zinc-200":"text-zinc-800"}`}>Contact</a></li>
          </ul>

          <DarkLightToggle />
        </div>
      </div>
    </motion.nav>
  );
}
