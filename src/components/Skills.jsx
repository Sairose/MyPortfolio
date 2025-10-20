import { motion } from "framer-motion";
import React, { useContext } from "react";
import { Skill } from "../assets/assets";
import { ThemeContext } from "../context/ThemeContext";

export default function Skills() {
  const { dark } = useContext(ThemeContext);

  return (
    <section id="skills" className={`max-w-6xl mx-auto px-6 py-20 ${dark ? "text-zinc-200" : "text-zinc-900"}`}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-extrabold mb-8"
      >
        My <span className="text-[#00E0B0]">Skills</span>
      </motion.h2>

      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
      >
        {Skill.map((s, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 10 },
              show: { opacity: 1, y: 0, transition: { delay: i * 0.06 } }
            }}
            className={`p-4 rounded-xl border flex items-center justify-center text-center font-medium ${
              dark ? "bg-[#0f1720] border-zinc-700" : "bg-white border-zinc-200"
            } hover:scale-[1.03] transition-transform`}
          >
            <code className="font-mono">{s}</code>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
