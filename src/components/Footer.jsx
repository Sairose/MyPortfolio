import { motion } from "framer-motion";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function Footer() {
  const { dark } = useContext(ThemeContext);

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`w-full py-8 mt-12 border-t ${dark ? "border-zinc-800 text-zinc-400" : "border-zinc-200 text-zinc-700"}`}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>© {new Date().getFullYear()} Sairose — Full Stack Developer</div>
        <div className="flex gap-4">
          <a href="https://github.com/Sairose" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
          <a href="https://www.linkedin.com/in/sairose-shrestha-162bb6299/" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
      </div>
    </motion.footer>
  );
}
