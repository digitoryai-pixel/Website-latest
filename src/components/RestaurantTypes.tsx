"use client";

import { motion } from "framer-motion";

const types = [
  {
    title: "Multi-Outlet Brands",
    description:
      "Centralized visibility across every outlet. One dashboard, complete control, zero guesswork.",
    ideal: "5+ outlets needing operational consistency",
  },
  {
    title: "Breweries & Pubs",
    description:
      "High-volume operations with complex menus. Streamline the chaos of a packed Friday night.",
    ideal: "High-volume, experience-driven venues",
  },
  {
    title: "QSR Chains",
    description:
      "Speed, consistency, and replication across locations. Every outlet operates like your best outlet.",
    ideal: "Speed-first operations at scale",
  },
  {
    title: "Growing Groups",
    description:
      "Scale from 2 to 20 outlets without the operational growing pains. Systems that grow with you.",
    ideal: "Ambitious brands ready to scale",
  },
];

export default function RestaurantTypes() {
  return (
    <section className="relative py-32">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            Built For
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
            Restaurants that refuse to settle for chaos.
          </h2>
        </motion.div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2">
          {types.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl border border-white/[0.04] bg-white/[0.01] p-8 transition-all duration-500 hover:border-[#E8692A]/10 hover:bg-white/[0.02] lg:p-10"
            >
              <div>
                <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#E8692A]">
                  {type.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/40">
                  {type.description}
                </p>
              </div>
              <div className="mt-6 rounded-lg bg-white/[0.02] px-4 py-2">
                <span className="text-[12px] font-medium text-white/25">
                  Ideal for: {type.ideal}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
