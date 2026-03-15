"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const chaosItems = [
  {
    title: "Order Confusion",
    items: [
      "Paper KOTs",
      "POS tickets",
      "Waiters shouting",
      "Kitchen overload",
    ],
  },
  {
    title: "Inventory Chaos",
    items: [
      "Manual stock entries",
      "Missing ingredients",
      "Stock mismatch",
      "End-of-day confusion",
    ],
  },
  {
    title: "Owner Stress",
    items: [
      "Calls from managers",
      "No real-time visibility",
      "Daily firefighting",
      "Dependence on staff updates",
    ],
  },
];

const clarityItems = [
  {
    title: "Order Flow",
    items: [
      "Order placed",
      "Kitchen display",
      "Cooking timer",
      "Order ready",
    ],
  },
  {
    title: "Inventory Control",
    items: [
      "Recipe linked inventory",
      "Automatic stock deduction",
      "Purchase alerts",
    ],
  },
  {
    title: "Owner Visibility",
    items: [
      "Live sales dashboard",
      "Outlet comparison",
      "Operational insights",
    ],
  },
];

export default function ChaosToClarity() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const chaosOpacity = useTransform(scrollYProgress, [0.1, 0.4], [1, 0]);
  const clarityOpacity = useTransform(scrollYProgress, [0.3, 0.5], [0, 1]);
  const dividerX = useTransform(scrollYProgress, [0.1, 0.5], ["50%", "0%"]);

  return (
    <section ref={sectionRef} className="relative overflow-hidden py-24">
      {/* Micro headline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto max-w-7xl px-6 text-center lg:px-8"
      >
        <p className="mb-4 text-base font-medium text-[#e94560]">
          Running a restaurant is hard. Running the operations shouldn&apos;t be.
        </p>
        <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
          From daily chaos to operational clarity.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
          Restaurants shouldn&apos;t run on constant firefighting. Digitory replaces
          scattered systems and manual coordination with a structured
          operational backbone.
        </p>
      </motion.div>

      {/* Split screen */}
      <div className="mx-auto mt-16 max-w-7xl px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Chaos Side */}
          <motion.div
            style={{ opacity: chaosOpacity }}
            className="relative rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0f0f23] p-8 text-white lg:p-12"
          >
            <div className="absolute right-4 top-4 rounded-full bg-red-500/20 px-3 py-1 text-xs font-medium text-red-300">
              Before Digitory
            </div>
            <div className="space-y-8">
              {chaosItems.map((group, i) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <h4 className="mb-3 text-lg font-bold text-red-400">
                    {group.title}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-gray-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 border-t border-white/10 pt-6 text-sm text-gray-400 italic">
              &quot;Most restaurants operate like this every day.&quot;
            </p>
          </motion.div>

          {/* Clarity Side */}
          <motion.div
            style={{ opacity: clarityOpacity }}
            className="relative rounded-3xl border border-gray-100 bg-white p-8 shadow-xl lg:p-12"
          >
            <div className="absolute right-4 top-4 rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
              With Digitory
            </div>
            <div className="space-y-8">
              {clarityItems.map((group, i) => (
                <motion.div
                  key={group.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.15 }}
                >
                  <h4 className="mb-3 text-lg font-bold text-[#1a1a2e]">
                    {group.title}
                  </h4>
                  <div className="flex flex-col gap-2">
                    {group.items.map((item, j) => (
                      <div key={item} className="flex items-center gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-xs font-bold text-green-600">
                          {j + 1}
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          {item}
                        </span>
                        {j < group.items.length - 1 && (
                          <span className="text-gray-300">↓</span>
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            <p className="mt-8 border-t border-gray-100 pt-6 text-sm text-[#1a1a2e] italic">
              &quot;Digitory turns restaurant operations into a system.&quot;
            </p>
          </motion.div>
        </div>
      </div>

      {/* Final message */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mx-auto mt-20 max-w-4xl px-6 text-center"
      >
        <h3 className="text-2xl font-bold text-[#1a1a2e] md:text-3xl lg:text-4xl">
          Restaurants run better when systems run the operations.
        </h3>
        <p className="mt-4 text-lg text-gray-600">
          Digitory brings together ordering, kitchen coordination, inventory
          control and reporting into one seamless system.
        </p>
        <a
          href="#how-it-works"
          className="mt-8 inline-block rounded-full bg-[#1a1a2e] px-8 py-4 font-semibold text-white transition-all hover:bg-[#16213e] hover:shadow-xl"
        >
          See How Digitory Works →
        </a>
      </motion.div>
    </section>
  );
}
