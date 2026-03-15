"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const chaosItems = [
  { icon: "📋", label: "Paper KOTs piling up" },
  { icon: "📱", label: "WhatsApp reports from managers" },
  { icon: "📊", label: "Excel inventory tracking" },
  { icon: "🔥", label: "Kitchen shouting matches" },
  { icon: "😰", label: "Midnight calls about stock" },
  { icon: "🤷", label: "No idea what sold today" },
];

const clarityItems = [
  { icon: "→", label: "Order placed → Kitchen notified instantly" },
  { icon: "→", label: "Stock deducted automatically per recipe" },
  { icon: "→", label: "Real-time dashboard on your phone" },
  { icon: "→", label: "Purchase alerts before stock runs out" },
  { icon: "→", label: "Every outlet, one unified view" },
  { icon: "→", label: "Complete clarity, zero guesswork" },
];

export default function ChaosToClarity() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const lineWidth = useTransform(scrollYProgress, [0.2, 0.5], ["0%", "100%"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-32">
      {/* Section header */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            The Transformation
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">
            From firefighting to freedom.
          </h2>

          {/* Animated divider line */}
          <div className="mx-auto mt-8 h-px w-full max-w-xs overflow-hidden bg-white/5">
            <motion.div
              style={{ width: lineWidth }}
              className="h-full bg-gradient-to-r from-[#E8692A] to-[#F28C5A]"
            />
          </div>
        </motion.div>

        {/* Split comparison */}
        <div className="mt-20 grid gap-6 lg:grid-cols-2">
          {/* CHAOS side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl border border-white/[0.04] bg-gradient-to-br from-red-950/20 to-[#0a0f1a] p-8 lg:p-10"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-red-500/60" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-red-400/60">
                Without Digitory
              </span>
            </div>

            <h3 className="mb-8 text-xl font-semibold text-white/60">
              A typical day looks like this
            </h3>

            <div className="space-y-4">
              {chaosItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-center gap-4 rounded-xl bg-white/[0.02] px-5 py-3"
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-[15px] text-white/40">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-[13px] text-white/20 italic">
              &ldquo;This is how most restaurants operate every single day.&rdquo;
            </p>
          </motion.div>

          {/* CLARITY side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl border border-[#E8692A]/10 bg-gradient-to-br from-[#E8692A]/5 to-[#0a0f1a] p-8 lg:p-10"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-[#E8692A]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E8692A]/80">
                With Digitory
              </span>
            </div>

            <h3 className="mb-8 text-xl font-semibold text-white">
              Your day transforms into this
            </h3>

            <div className="space-y-4">
              {clarityItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="flex items-center gap-4 rounded-xl bg-[#E8692A]/[0.04] px-5 py-3"
                >
                  <span className="text-[#E8692A] font-mono text-sm font-bold">
                    {item.icon}
                  </span>
                  <span className="text-[15px] text-white/70">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-[13px] text-[#E8692A]/60 italic">
              &ldquo;Digitory turns restaurant operations into a system.&rdquo;
            </p>
          </motion.div>
        </div>

        {/* Bottom CTA statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="mx-auto max-w-2xl text-2xl font-semibold leading-snug text-white md:text-3xl">
            Restaurants run better when{" "}
            <span className="text-gradient-orange">systems</span> run the
            operations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
