"use client";

import { motion } from "framer-motion";

const workflowSteps = [
  { label: "Customer Order", icon: "📋" },
  { label: "Kitchen Display", icon: "🍳" },
  { label: "Inventory Deduction", icon: "📦" },
  { label: "Live Reporting", icon: "📊" },
  { label: "Owner Dashboard", icon: "🎯" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#fafbff] via-white to-[#f0f4ff] pt-20">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-[#e94560]/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-[#1a1a2e]/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-16 px-6 py-20 lg:flex-row lg:gap-12 lg:px-8 lg:py-32">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="mb-6 inline-block rounded-full bg-[#1a1a2e]/5 px-4 py-1.5 text-sm font-medium text-[#1a1a2e]">
              Restaurant Operating System
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl font-bold leading-tight tracking-tight text-[#1a1a2e] md:text-5xl lg:text-6xl"
          >
            Running a restaurant shouldn&apos;t feel like{" "}
            <span className="relative">
              <span className="relative z-10">fighting fires</span>
              <span className="absolute bottom-2 left-0 -z-0 h-3 w-full bg-[#e94560]/20" />
            </span>{" "}
            all day.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 lg:text-xl"
          >
            Digitory partners with restaurants to simplify operations, remove
            chaos, and give owners complete control — through a unified
            operating system built for modern hospitality.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href="#demo"
              className="group rounded-full bg-[#1a1a2e] px-8 py-4 text-center text-base font-semibold text-white transition-all hover:bg-[#16213e] hover:shadow-xl hover:shadow-[#1a1a2e]/20"
            >
              Book an Operations Consultation
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border-2 border-[#1a1a2e]/10 px-8 py-4 text-center text-base font-semibold text-[#1a1a2e] transition-all hover:border-[#1a1a2e]/30 hover:bg-[#1a1a2e]/5"
            >
              See How Digitory Works
            </a>
          </motion.div>
        </div>

        {/* Right - Animated Workflow */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative flex-1"
        >
          <div className="relative mx-auto max-w-md">
            {/* Central hub */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#16213e] shadow-2xl shadow-[#1a1a2e]/30"
              >
                <span className="text-lg font-bold text-white">Digitory</span>
              </motion.div>
            </div>

            {/* Workflow steps */}
            <div className="flex flex-col items-center gap-3 py-8">
              {workflowSteps.map((step, i) => (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.15 }}
                  className="group relative"
                >
                  <div className="flex items-center gap-4 rounded-2xl bg-white px-6 py-4 shadow-lg shadow-gray-200/50 transition-all hover:shadow-xl">
                    <span className="text-2xl">{step.icon}</span>
                    <span className="text-sm font-semibold text-[#1a1a2e]">
                      {step.label}
                    </span>
                    <motion.div
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.3,
                      }}
                      className="ml-auto h-2 w-2 rounded-full bg-green-400"
                    />
                  </div>
                  {/* Connector line */}
                  {i < workflowSteps.length - 1 && (
                    <motion.div
                      initial={{ scaleY: 0 }}
                      animate={{ scaleY: 1 }}
                      transition={{ delay: 0.8 + i * 0.15 }}
                      className="mx-auto h-3 w-0.5 bg-gradient-to-b from-[#1a1a2e]/30 to-transparent"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
