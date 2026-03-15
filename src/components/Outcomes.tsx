"use client";

import { motion } from "framer-motion";

const outcomes = [
  {
    before: "Kitchen backed up every Friday",
    after: "Peak hours handled with zero confusion",
    icon: "⚡",
  },
  {
    before: "₹2L+ monthly inventory shrinkage",
    after: "Recipe-linked tracking, every gram accounted",
    icon: "📦",
  },
  {
    before: "Owners calling managers 10x a day",
    after: "Real-time dashboard, complete visibility",
    icon: "📊",
  },
  {
    before: "Restaurant breaks when key staff leave",
    after: "Systems run operations, not individuals",
    icon: "🔄",
  },
  {
    before: "New outlet = 3 months of chaos",
    after: "Replicate operations in days, not months",
    icon: "🚀",
  },
  {
    before: "Guessing what sells, what doesn't",
    after: "Data-driven menu and pricing decisions",
    icon: "🎯",
  },
];

export default function Outcomes() {
  return (
    <section className="relative py-32" id="results">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            Real Results
          </span>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            What changes when your restaurant has an operating system.
          </h2>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {outcomes.map((outcome, i) => (
            <motion.div
              key={outcome.after}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-2xl border border-white/[0.04] bg-white/[0.01] p-6 transition-all duration-500 hover:border-[#E8692A]/10 hover:bg-white/[0.02]"
            >
              <span className="text-2xl">{outcome.icon}</span>

              {/* Before */}
              <div className="mt-4">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-400/40">
                  Before
                </span>
                <p className="mt-1 text-sm text-white/25 line-through decoration-white/10">
                  {outcome.before}
                </p>
              </div>

              {/* After */}
              <div className="mt-3">
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E8692A]/60">
                  After
                </span>
                <p className="mt-1 text-[15px] font-medium text-white/70">
                  {outcome.after}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
