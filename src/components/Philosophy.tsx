"use client";

import { motion } from "framer-motion";

const connectedParts = [
  "Orders",
  "Kitchen",
  "Inventory",
  "Management",
  "Owners",
];

export default function Philosophy() {
  return (
    <section className="bg-[#fafbff] py-24" id="about">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
              Digitory was built inside real restaurants.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-600">
              <p>Digitory didn&apos;t start in a software lab.</p>
              <p>
                It was built while working closely with restaurant teams —
                understanding the chaos that happens between the kitchen,
                service staff, managers and owners.
              </p>
              <p>
                Instead of building isolated tools, we created a complete
                restaurant operating system that keeps every part of the
                restaurant in sync.
              </p>
            </div>
          </motion.div>

          {/* Visual - Connected system */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#16213e] p-10 shadow-2xl">
              <div className="mb-6 text-center">
                <span className="text-sm font-medium uppercase tracking-wider text-gray-400">
                  Everything Connected
                </span>
              </div>
              <div className="flex flex-wrap justify-center gap-4">
                {connectedParts.map((part, i) => (
                  <motion.div
                    key={part}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="relative"
                  >
                    <div className="rounded-xl bg-white/10 px-6 py-3 text-center backdrop-blur-sm transition-all hover:bg-white/20">
                      <span className="text-sm font-semibold text-white">
                        {part}
                      </span>
                    </div>
                    {/* Connection lines */}
                    {i < connectedParts.length - 1 && (
                      <motion.div
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                        className="absolute -right-3 top-1/2 h-0.5 w-3 bg-[#e94560]"
                      />
                    )}
                  </motion.div>
                ))}
              </div>
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e94560]"
              >
                <span className="text-xs font-bold text-white">
                  Digitory
                </span>
              </motion.div>
              <p className="mt-4 text-center text-sm text-gray-400">
                Connected.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
