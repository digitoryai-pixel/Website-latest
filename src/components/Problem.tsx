"use client";

import { motion } from "framer-motion";

const problems = [
  {
    title: "Kitchen confusion",
    description: "Orders delayed and tickets misplaced.",
    icon: "🔥",
  },
  {
    title: "Inventory leakage",
    description: "Stock mismatch and uncontrolled wastage.",
    icon: "📉",
  },
  {
    title: "Multiple disconnected systems",
    description: "POS, inventory and reporting don't talk to each other.",
    icon: "🔌",
  },
  {
    title: "No visibility for owners",
    description: "Owners rely on staff instead of real-time insights.",
    icon: "👁️",
  },
  {
    title: "Peak hour chaos",
    description: "No structured order flow.",
    icon: "⏰",
  },
  {
    title: "Manual processes everywhere",
    description: "Excel sheets, WhatsApp reports and guesswork.",
    icon: "📝",
  },
];

export default function Problem() {
  return (
    <section className="bg-[#fafbff] py-24" id="solutions">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
            Restaurant operations become chaotic as you grow.
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Most restaurants start simple. But as operations scale, systems
            break down.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:border-[#e94560]/20 hover:shadow-lg"
            >
              <span className="mb-4 inline-block text-3xl">{problem.icon}</span>
              <h3 className="text-lg font-bold text-[#1a1a2e]">
                {problem.title}
              </h3>
              <p className="mt-2 text-gray-500">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-2xl text-center text-lg font-medium text-[#1a1a2e]"
        >
          Most restaurants try to fix this with more software.{" "}
          <span className="text-[#e94560]">
            The real solution is better operational systems.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
