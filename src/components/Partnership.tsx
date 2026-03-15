"use client";

import { motion } from "framer-motion";

const cards = [
  {
    title: "Ground-Level Implementation",
    description:
      "We work closely during setup to ensure systems actually match how the restaurant operates.",
    icon: "🤝",
  },
  {
    title: "Operational Discipline",
    description:
      "Digitory helps structure workflows that reduce confusion and staff dependency.",
    icon: "⚙️",
  },
  {
    title: "Continuous Evolution",
    description: "As restaurants grow, Digitory evolves with them.",
    icon: "🚀",
  },
];

export default function Partnership() {
  return (
    <section className="bg-[#1a1a2e] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
            We don&apos;t behave like software vendors.
          </h2>
          <p className="mt-3 text-2xl font-semibold text-[#e94560]">
            We work like operational partners.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all hover:border-[#e94560]/30 hover:bg-white/10"
            >
              <span className="mb-4 inline-block text-4xl">{card.icon}</span>
              <h3 className="text-xl font-bold text-white">{card.title}</h3>
              <p className="mt-3 leading-relaxed text-gray-400">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-16 max-w-xl text-center text-lg text-gray-300"
        >
          Our goal is simple —{" "}
          <span className="font-semibold text-white">
            give restaurant owners freedom and peace of mind.
          </span>
        </motion.p>
      </div>
    </section>
  );
}
