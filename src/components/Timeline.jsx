import { motion } from "framer-motion";
import React, { useContext } from "react";
import { Education } from "../assets/assets";
import { ThemeContext } from "../context/ThemeContext";

export default function Timeline() {
  const { dark } = useContext(ThemeContext);

  return (
    <section id="timeline" className={`max-w-4xl mx-auto px-6 py-20 ${dark ? "text-zinc-200" : "text-zinc-900"}`}>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-extrabold mb-8 text-center"
      >
        Education & Experience
      </motion.h2>

      <div className="relative before:content-[''] before:absolute before:left-1/2 before:w-[2px] before:bg-zinc-300 before:top-8 before:bottom-0">
        <div className="space-y-8">
          {Education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative w-full"
            >
              <div className={`md:w-1/2 ${idx % 2 === 0 ? "md:pr-8 md:ml-auto" : "md:pl-8 md:mr-auto"}`}>
                <div className={`p-4 rounded-xl border ${dark ? "bg-[#0f1720] border-zinc-700" : "bg-white border-zinc-200"}`}>
                  <h4 className="font-semibold text-lg">{edu.EduHead}</h4>
                  <p className="text-sm mt-1">{edu.Edudata}</p>
                </div>
              </div>

              <div className="absolute left-1/2 transform -translate-x-1/2 -mt-2">
                <div className="w-4 h-4 rounded-full bg-[#00E0B0] border-2 border-white" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
