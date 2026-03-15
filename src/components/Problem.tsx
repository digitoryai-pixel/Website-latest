"use client";

import { motion } from "framer-motion";

const painPoints = [
  {
    number: "01",
    title: "You're the last one to know",
    description:
      "Inventory ran out, kitchen is backed up, a customer walked out — and you hear about it from a WhatsApp message at midnight.",
    stat: "73%",
    statLabel: "of owners learn about issues after they happen",
  },
  {
    number: "02",
    title: "Your systems don't talk to each other",
    description:
      "POS says one thing, inventory shows another, kitchen is doing a third. You spend hours reconciling instead of growing.",
    stat: "5+",
    statLabel: "disconnected tools in an average restaurant",
  },
  {
    number: "03",
    title: "Growth makes everything harder",
    description:
      "Every new outlet multiplies the chaos. What worked for one location completely breaks down at three.",
    stat: "2x",
    statLabel: "operational complexity with each new outlet",
  },
];

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Problem() {
  return (
    <section className="relative py-32" id="solutions">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            The Reality
          </span>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            You didn&apos;t open a restaurant to manage spreadsheets.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/40">
            Yet that&apos;s where most of your energy goes.
          </p>
        </motion.div>

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
        >
          {painPoints.map((point) => (
            <motion.div
              key={point.number}
              variants={item}
              className="group border-b border-white/[0.04] py-12 first:border-t"
            >
              <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-16">
                <span className="text-[13px] font-medium text-white/15">
                  {point.number}
                </span>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold text-white transition-colors group-hover:text-[#E8692A] md:text-3xl">
                    {point.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-white/40">
                    {point.description}
                  </p>
                </div>
                <div className="shrink-0 lg:text-right">
                  <div className="text-4xl font-bold text-gradient-orange">
                    {point.stat}
                  </div>
                  <p className="mt-1 text-[13px] text-white/30">
                    {point.statLabel}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
