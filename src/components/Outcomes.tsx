"use client";

import { motion } from "framer-motion";

const outcomes = [
  {
    title: "Faster kitchen operations",
    description: "Orders move smoothly between service and kitchen.",
    metric: "Streamlined",
    icon: "⚡",
  },
  {
    title: "Reduced inventory leakage",
    description: "Recipes and stock stay under control.",
    metric: "Controlled",
    icon: "📦",
  },
  {
    title: "Clear operational visibility",
    description: "Owners see exactly what's happening in every outlet.",
    metric: "Real-time",
    icon: "👁️",
  },
  {
    title: "Less dependence on individuals",
    description: "Systems run the restaurant — not people alone.",
    metric: "Systematic",
    icon: "🔄",
  },
];

export default function Outcomes() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
            What restaurants experience after implementing Digitory
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((outcome, i) => (
            <motion.div
              key={outcome.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group text-center"
            >
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fafbff] text-3xl transition-all group-hover:scale-110 group-hover:shadow-lg">
                {outcome.icon}
              </div>
              <span className="mb-2 inline-block text-xs font-bold uppercase tracking-wider text-[#e94560]">
                {outcome.metric}
              </span>
              <h3 className="text-lg font-bold text-[#1a1a2e]">
                {outcome.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                {outcome.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
