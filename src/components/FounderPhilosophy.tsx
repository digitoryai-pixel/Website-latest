"use client";

import { motion } from "framer-motion";

export default function FounderPhilosophy() {
  return (
    <section className="bg-white py-24" id="insights">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
              Why Digitory Exists
            </h2>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-gray-600">
              <p>Restaurants are incredibly complex businesses.</p>
              <p>
                Owners should focus on creating great food and great experiences
                — not constantly firefighting operational problems.
              </p>
              <p className="text-xl font-semibold text-[#1a1a2e]">
                Digitory exists to remove that operational burden through systems
                that simply work.
              </p>
            </div>

            {/* Brand philosophy line */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-12 rounded-2xl bg-gradient-to-r from-[#1a1a2e] to-[#16213e] p-8"
            >
              <p className="text-center text-xl font-bold text-white md:text-2xl">
                Digitory replaces operational chaos with operational clarity.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
