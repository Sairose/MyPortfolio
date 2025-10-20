import { motion } from "framer-motion";
import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import { IoMdMoon, IoMdSunny } from "react-icons/io";

export default function DarkLightToggle() {
  const { dark, toggleTheme } = useContext(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="flex items-center gap-2 p-1 rounded-full focus:outline-none"
    >
      <motion.div
        initial={{ scale: 0.95 }}
        whileTap={{ scale: 0.9 }}
        className={`flex items-center gap-2 px-2 py-1 rounded-full border ${
          dark ? "border-black bg-white/10" : "border-[#00E0B0] bg-white"
        }`}
      >
        <div className="w-10 h-6 relative rounded-full p-[2px] border-2">
          <div
            className={`absolute top-0 bottom-0 left-0 w-5 h-5 rounded-full shadow-sm transform transition-transform ${
              dark ? "translate-x-[110%] bg-zinc-900" : "translate-x-0 bg-white"
            }`}
          />
        </div>
        {dark ? <IoMdMoon className="w-5 h-5 text-zinc-200" /> : <IoMdSunny className="w-5 h-5 text-yellow-500" />}
      </motion.div>
    </button>
  );
}
