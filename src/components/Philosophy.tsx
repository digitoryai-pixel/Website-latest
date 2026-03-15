"use client";

import { motion } from "framer-motion";

export default function Philosophy() {
  return (
    <section className="relative py-32" id="about">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
              Our Origin
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              Built on the floor of real restaurants. Not in a lab.
            </h2>
            <div className="mt-8 space-y-5 text-base leading-relaxed text-white/40">
              <p>
                Digitory wasn&apos;t conceived in a boardroom. It was born out of
                standing in kitchens during peak hours, watching orders get lost,
                watching talented chefs struggle with systems that fought against
                them instead of helping.
              </p>
              <p>
                We spent years working alongside restaurant teams — understanding
                the invisible friction between kitchen, service, managers, and
                owners. The miscommunication. The data gaps. The midnight
                fire-drills.
              </p>
              <p className="text-white/60">
                Instead of building another tool to add to the pile, we built
                one system that replaces the pile entirely.
              </p>
            </div>
          </motion.div>

          {/* Right - Visual system */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="relative rounded-2xl border border-white/[0.04] bg-gradient-to-br from-white/[0.02] to-transparent p-8 lg:p-10">
              {/* Connected nodes visualization */}
              <div className="grid grid-cols-3 gap-4">
                {[
                  "Orders",
                  "Kitchen",
                  "Inventory",
                  "Service",
                  "Reporting",
                  "Owners",
                ].map((node, i) => (
                  <motion.div
                    key={node}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex flex-col items-center gap-2"
                  >
                    <motion.div
                      animate={{
                        boxShadow: [
                          "0 0 0 rgba(232,105,42,0)",
                          "0 0 20px rgba(232,105,42,0.2)",
                          "0 0 0 rgba(232,105,42,0)",
                        ],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                      className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.03]"
                    >
                      <span className="text-[13px] font-semibold text-white/60">
                        {node.slice(0, 3)}
                      </span>
                    </motion.div>
                    <span className="text-[11px] text-white/30">{node}</span>
                  </motion.div>
                ))}
              </div>

              {/* Center connector */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8692A] shadow-lg shadow-[#E8692A]/30">
                  <span className="text-[9px] font-bold text-white">DGT</span>
                </div>
              </motion.div>
            </div>

            {/* Brand philosophy */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="mt-6 text-center"
            >
              <p className="text-[13px] font-medium text-white/25">
                One system. Every part connected. Zero gaps.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
