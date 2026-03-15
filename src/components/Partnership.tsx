"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GlowCard from "./GlowCard";

const differentiators = [
  {
    number: "01",
    title: "Ground-Level Implementation",
    description:
      "We don't just install software. We embed ourselves in your operation — observing workflows, understanding bottlenecks, configuring systems to match how your restaurant actually runs.",
    highlight: "Avg. implementation: 2 weeks of hands-on work",
  },
  {
    number: "02",
    title: "Operational Discipline",
    description:
      "Digitory structures workflows that reduce confusion and staff dependency. When your best manager takes a day off, the restaurant doesn't skip a beat.",
    highlight: "Systems run the restaurant, not individuals",
  },
  {
    number: "03",
    title: "Continuous Evolution",
    description:
      "As you open new outlets, add menus, or scale operations — Digitory grows with you. We actively refine the system based on your evolving needs.",
    highlight: "Your growth is our roadmap",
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

export default function Partnership() {
  return (
    <section className="relative py-32">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(232,105,42,0.05)_0%,transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            Not a Vendor. A Partner.
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
            We succeed only when
            <br />
            <span className="text-gradient-orange">
              your restaurant runs itself.
            </span>
          </h2>
          <p className="mt-6 text-lg text-white/40">
            Most companies sell you software and disappear. We stay, implement,
            refine, and evolve — until your operations run with clockwork
            precision.
          </p>
        </motion.div>

        {/* Cards with GlowCard */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="mt-20 grid gap-6 lg:grid-cols-3"
        >
          {differentiators.map((card) => (
            <motion.div key={card.number} variants={item}>
              <GlowCard className="h-full">
                <div className="p-8 lg:p-10">
                  <span className="text-[11px] font-semibold text-[#E8692A]/40">
                    {card.number}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-white/40">
                    {card.description}
                  </p>
                  <div className="mt-6 rounded-lg bg-[#E8692A]/[0.04] px-4 py-2">
                    <span className="text-[13px] font-medium text-[#E8692A]/70">
                      {card.highlight}
                    </span>
                  </div>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Link to partnership page */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <Link
            href="/partnership"
            className="group inline-flex items-center gap-2 text-[15px] font-medium text-white/40 transition-colors hover:text-[#E8692A]"
          >
            Read the full partnership story
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
