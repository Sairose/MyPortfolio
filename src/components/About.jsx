import { motion } from "framer-motion";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function About() {
  const { dark } = useContext(ThemeContext);

  return (
    <section id="about" className={`max-w-6xl mx-auto px-6 py-20 ${dark ? "text-zinc-200" : "text-zinc-900"}`}>
      <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center"
      >
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            About <span className="text-[#00E0B0]">Me</span>
          </h2>
          <p className="text-lg leading-relaxed">
            I am a Full Stack Web Developer passionate about turning ideas into reliable, maintainable code.
            I enjoy learning new technologies and solving problems — from building polished user interfaces to designing robust backend services.
            I work primarily with JavaScript, React, Node.js, Express, and MongoDB.
          </p>
          <p className="text-lg leading-relaxed">
            Motivated, curious, and team-oriented — I love collaborating and shipping production-ready features.
          </p>
        </div>

        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className={`p-6 rounded-2xl border ${
            dark ? "bg-[#0f1720]/50 border-zinc-700" : "bg-white border-zinc-200"
          }`}
        >
          <h3 className="text-xl font-semibold mb-2">Quick Facts</h3>
          <ul className="text-lg space-y-2">
            <li>📍 Kathmandu, Nepal</li>
            <li>🎓 BCA — Ambition College</li>
            <li>💻 Full Stack (MERN)</li>
            <li>🔭 Always learning: new libs, patterns, and tools</li>
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
