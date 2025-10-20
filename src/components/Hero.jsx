import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center bg-gradient-to-br from-[#0D1117] to-[#111827] text-white px-4">
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl sm:text-7xl font-extrabold mb-4"
      >
        Hi, I’m <span className="text-[#00E0B0]">Sairose</span> 👋
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="text-2xl sm:text-3xl text-gray-300"
      >
        Full Stack Developer • Creator • Problem Solver
      </motion.p>

      <div className="mt-8 flex gap-6">
        <a
          href="#projects"
          className="px-6 py-3 bg-[#00E0B0] text-black rounded-lg font-semibold hover:bg-[#00c29b] transition-all"
        >
          View Projects
        </a>
        <a
          href="#contact"
          className="px-6 py-3 border border-[#00E0B0] rounded-lg hover:bg-[#00E0B0] hover:text-black transition-all"
        >
          Contact Me
        </a>
      </div>
    </section>
  );
}
