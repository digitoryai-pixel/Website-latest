"use client";

import { motion } from "framer-motion";

const types = [
  {
    title: "Multi-outlet restaurant brands",
    description: "Need centralized operational visibility.",
    icon: "🏢",
  },
  {
    title: "Breweries and pubs",
    description: "High-volume service operations.",
    icon: "🍺",
  },
  {
    title: "QSR chains",
    description: "Speed and consistency across outlets.",
    icon: "🍔",
  },
  {
    title: "Growing restaurant groups",
    description: "Scaling without operational chaos.",
    icon: "📈",
  },
];

export default function RestaurantTypes() {
  return (
    <section className="bg-[#fafbff] py-24" id="restaurants">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
            Digitory works best for
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {types.map((type, i) => (
            <motion.div
              key={type.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group rounded-2xl border border-gray-100 bg-white p-8 text-center transition-all hover:border-[#1a1a2e]/20 hover:shadow-lg"
            >
              <span className="mb-4 inline-block text-4xl">{type.icon}</span>
              <h3 className="text-lg font-bold text-[#1a1a2e]">
                {type.title}
              </h3>
              <p className="mt-2 text-sm text-gray-500">{type.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
