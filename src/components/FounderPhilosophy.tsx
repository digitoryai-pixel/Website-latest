"use client";

import { motion } from "framer-motion";

export default function FounderPhilosophy() {
  return (
    <section className="relative overflow-hidden py-32" id="insights">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,105,42,0.04)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            Why We Exist
          </span>

          <div className="mt-8 space-y-8">
            <p className="text-2xl font-light leading-relaxed text-white/50 md:text-3xl">
              Restaurants are among the most complex businesses on earth.
            </p>
            <p className="text-2xl font-light leading-relaxed text-white/50 md:text-3xl">
              Owners should spend their energy creating{" "}
              <span className="text-white">incredible food</span> and{" "}
              <span className="text-white">unforgettable experiences</span> —
            </p>
            <p className="text-2xl font-light leading-relaxed text-white/50 md:text-3xl">
              not drowning in operational firefighting.
            </p>
          </div>

          {/* Brand line */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-16"
          >
            <div className="mx-auto mb-8 h-px w-16 bg-gradient-to-r from-transparent via-[#E8692A] to-transparent" />
            <p className="text-xl font-semibold text-white md:text-2xl">
              Digitory replaces{" "}
              <span className="text-white/30 line-through decoration-white/10">
                operational chaos
              </span>{" "}
              with{" "}
              <span className="text-gradient-orange">operational clarity.</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
