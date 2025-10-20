import { motion } from "framer-motion";
import React, { useContext } from "react";
import { MyProjectData } from "../assets/assets";
import { ThemeContext } from "../context/ThemeContext";

export default function Projects() {
  const { dark } = useContext(ThemeContext);

  return (
    <section id="projects" className={`max-w-6xl mx-auto px-6 py-20 ${dark ? "text-zinc-200" : "text-zinc-900"}`}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-extrabold mb-8"
      >
        Featured <span className="text-[#00E0B0]">Projects</span>
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        {MyProjectData.map((p, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.08 }}
            className={`rounded-2xl p-6 border hover:shadow-lg transition-shadow ${
              dark ? "bg-[#0f1720] border-zinc-700" : "bg-white border-zinc-200"
            }`}
          >
            <h3 className="text-2xl font-semibold mb-2">{p.project}</h3>
            <p className="mb-4 leading-relaxed">{p.description}</p>
            <div className="flex gap-4 items-center">
              <a
                href={p.codeLink}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-md bg-[#00E0B0] text-black font-semibold"
              >
                Live / Code
              </a>
              <div className="text-sm text-zinc-400">MERN • UI • Real-time</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
