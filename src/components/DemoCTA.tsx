"use client";

import { motion } from "framer-motion";

export default function DemoCTA() {
  return (
    <section className="relative py-32" id="demo">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-white/[0.06] bg-gradient-to-br from-[#E8692A]/10 via-[#0a0f1a] to-[#1E2D4F]/20 p-12 md:p-20"
        >
          {/* Background effects */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute right-0 top-0 h-[300px] w-[300px] rounded-full bg-[#E8692A]/10 blur-[100px]" />
            <div className="absolute bottom-0 left-0 h-[200px] w-[200px] rounded-full bg-[#1E2D4F]/30 blur-[80px]" />
          </div>

          <div className="relative mx-auto max-w-2xl text-center">
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
              Start Here
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
              Ready to see what operational clarity feels like?
            </h2>
            <p className="mt-6 text-lg text-white/40">
              No sales pitch. No feature dump. Just a conversation about how
              your restaurant operates — and how it could operate better.
            </p>

            <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="#"
                className="group relative overflow-hidden rounded-full bg-[#E8692A] px-10 py-4 text-[15px] font-semibold text-white transition-all duration-500 hover:shadow-2xl hover:shadow-[#E8692A]/30"
              >
                <span className="relative z-10">Book a Demo</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#E8692A] to-[#F28C5A] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </a>
              <a
                href="#"
                className="group flex items-center justify-center gap-2 rounded-full border border-white/10 px-10 py-4 text-[15px] font-medium text-white/60 transition-all duration-300 hover:border-white/20 hover:text-white"
              >
                Talk to Our Team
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
              </a>
            </div>

            {/* Trust note */}
            <p className="mt-8 text-[13px] text-white/20">
              Free operations consultation · No commitment · 30-minute session
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
