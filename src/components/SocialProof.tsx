"use client";

import { motion } from "framer-motion";

const logos = [
  "BygBrewski",
  "Toit",
  "Pumphouse",
  "Bier Library",
];

export default function SocialProof() {
  return (
    <section className="border-y border-gray-100 bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="mb-8 text-sm font-medium uppercase tracking-wider text-gray-400">
            Trusted by some of the busiest restaurants and breweries
          </p>

          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {logos.map((logo, i) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center"
              >
                <div className="rounded-lg bg-gray-50 px-6 py-3 transition-colors hover:bg-gray-100">
                  <span className="text-lg font-bold text-gray-400 transition-colors hover:text-[#1a1a2e]">
                    {logo}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-8 text-sm text-gray-400"
          >
            <span className="font-semibold text-[#1a1a2e]">18,00,000+</span>{" "}
            diners interact with restaurants powered by Digitory
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
