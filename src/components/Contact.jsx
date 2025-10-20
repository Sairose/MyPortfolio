import { motion } from "framer-motion";
import React, { useContext, useState } from "react";
import { ReachOut } from "../assets/assets";
import { ThemeContext } from "../context/ThemeContext";

export default function Contact() {
  const { dark } = useContext(ThemeContext);
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    // Placeholder: integrate EmailJS or your backend here.
    // Simulate send
    setTimeout(() => {
      setSending(false);
      setDone(true);
      setTimeout(() => setDone(false), 3000);
    }, 900);
  };

  return (
    <section id="contact" className={`max-w-6xl mx-auto px-6 py-20 ${dark ? "text-zinc-200" : "text-zinc-900"}`}>
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-extrabold mb-8"
      >
        Get in <span className="text-[#00E0B0]">Touch</span>
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`p-6 rounded-2xl border ${dark ? "bg-[#0f1720] border-zinc-700" : "bg-white border-zinc-200"}`}
        >
          <div className="flex flex-col gap-4">
            <input className="p-3 rounded-md border" placeholder="Your name" required />
            <input className="p-3 rounded-md border" type="email" placeholder="Email" required />
            <textarea className="p-3 rounded-md border min-h-[120px]" placeholder="Message" required />
            <button
              type="submit"
              disabled={sending}
              className="mt-2 px-4 py-2 rounded-md bg-[#00E0B0] text-black font-semibold"
            >
              {sending ? "Sending..." : "Send Message"}
            </button>

            {done && <div className="text-sm text-green-400 mt-2">Message sent — thank you!</div>}
          </div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`p-6 rounded-2xl border ${dark ? "bg-[#0f1720] border-zinc-700" : "bg-white border-zinc-200"}`}
        >
          <h3 className="text-xl font-semibold mb-4">Contact Info</h3>

          <div className="space-y-4">
            {ReachOut.map((r, i) => (
              <div key={i} className="p-3 rounded-md border">
                <h4 className="font-medium">{r.heading}</h4>
                <p className="text-sm text-zinc-400">{r.data}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
