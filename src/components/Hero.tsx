"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute inset-0">
        {/* Radial gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,105,42,0.08)_0%,transparent_70%)]" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        {/* Floating orbs */}
        <motion.div
          animate={{ y: [0, -30, 0], x: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[15%] top-[20%] h-[300px] w-[300px] rounded-full bg-[#E8692A]/5 blur-[100px]"
        />
        <motion.div
          animate={{ y: [0, 20, 0], x: [0, -20, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-[20%] left-[10%] h-[200px] w-[200px] rounded-full bg-[#1E2D4F]/50 blur-[80px]"
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 mx-auto max-w-7xl px-6 py-32 lg:px-8"
      >
        <div className="mx-auto max-w-4xl text-center">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-8 flex items-center justify-center gap-3"
          >
            <div className="h-px w-8 bg-[#E8692A]/50" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
              The Restaurant Operating System
            </span>
            <div className="h-px w-8 bg-[#E8692A]/50" />
          </motion.div>

          {/* Main headline - THE DREAM, not the product */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-white"
          >
            Imagine leaving your
            <br />
            restaurant at{" "}
            <span className="relative inline-block">
              <span className="text-gradient-orange">7 pm</span>
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 1.2 }}
                className="absolute -bottom-1 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#E8692A] to-transparent"
              />
            </span>
            <br />
            <span className="text-white/40">
              knowing everything runs perfectly.
            </span>
          </motion.h1>

          {/* Sub text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/40 md:text-xl"
          >
            Digitory unifies your entire restaurant operation — orders, kitchen,
            inventory, insights — into one intelligent system. So you run the
            business, not the chaos.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#demo"
              className="group relative overflow-hidden rounded-full bg-[#E8692A] px-10 py-4 text-[15px] font-semibold text-white transition-all duration-500 hover:shadow-2xl hover:shadow-[#E8692A]/30"
            >
              <span className="relative z-10">
                Get Your Operations Audit
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#E8692A] to-[#F28C5A] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </a>
            <a
              href="#how-it-works"
              className="group flex items-center gap-2 rounded-full border border-white/10 px-10 py-4 text-[15px] font-medium text-white/60 transition-all duration-300 hover:border-white/20 hover:text-white"
            >
              See How It Works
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
          </motion.div>

          {/* Trust line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-16 flex items-center justify-center gap-6"
          >
            <span className="text-[13px] text-white/25">
              Powering operations for
            </span>
            <div className="flex gap-6">
              {["BygBrewski", "Toit", "Pumphouse", "Bier Library"].map(
                (name) => (
                  <span
                    key={name}
                    className="text-[13px] font-semibold text-white/20 transition-colors hover:text-white/50"
                  >
                    {name}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/20">
            Scroll
          </span>
          <div className="h-8 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
