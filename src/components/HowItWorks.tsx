"use client";

import { motion } from "framer-motion";
import GlowCard from "./GlowCard";

const bentoItems = [
  {
    title: "Point of Sale",
    description: "Fast, intuitive billing that your staff masters in minutes.",
    span: "sm:col-span-1",
    color: "#3B82F6",
    layer: "Order Engine",
  },
  {
    title: "QR Table Ordering",
    description:
      "Guests order directly from their table. Orders flow straight to the kitchen.",
    span: "sm:col-span-1",
    color: "#3B82F6",
    layer: "Order Engine",
  },
  {
    title: "Kitchen Display System",
    description:
      "Every order, every station, every timer — all visible at a glance. No more shouting across the kitchen.",
    span: "sm:col-span-2",
    color: "#F59E0B",
    layer: "Kitchen Intelligence",
  },
  {
    title: "Recipe-Linked Inventory",
    description:
      "Every dish sold automatically deducts ingredients. Stock levels update in real-time across all outlets.",
    span: "sm:col-span-2",
    color: "#10B981",
    layer: "Inventory Control",
  },
  {
    title: "Smart Purchase Alerts",
    description: "Know what to reorder before you run out. Never again 86 a dish mid-service.",
    span: "sm:col-span-1",
    color: "#10B981",
    layer: "Inventory Control",
  },
  {
    title: "Owner Dashboard",
    description:
      "Real-time sales, outlet comparison, operational health — all on your phone. Complete visibility, complete control.",
    span: "sm:col-span-1",
    color: "#8B5CF6",
    layer: "Owner Intelligence",
  },
  {
    title: "Delivery Integration",
    description: "Swiggy, Zomato, direct — all orders in one stream.",
    span: "sm:col-span-1",
    color: "#3B82F6",
    layer: "Order Engine",
  },
  {
    title: "Multi-Outlet Reporting",
    description:
      "Compare outlets, track trends, spot problems — before they become crises.",
    span: "sm:col-span-1",
    color: "#8B5CF6",
    layer: "Owner Intelligence",
  },
];

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HowItWorks() {
  return (
    <section className="relative py-32" id="how-it-works">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            The System
          </span>
          <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            Everything your restaurant needs.
            <br />
            <span className="text-white/30">Nothing it doesn&apos;t.</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {bentoItems.map((bentoItem) => (
            <motion.div
              key={bentoItem.title}
              variants={item}
              className={bentoItem.span}
            >
              <GlowCard
                className="h-full"
                glowColor={`${bentoItem.color}20`}
              >
                <div className="p-6 lg:p-8">
                  <div className="mb-3 flex items-center gap-2">
                    <div
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: bentoItem.color }}
                    />
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.2em]"
                      style={{ color: `${bentoItem.color}99` }}
                    >
                      {bentoItem.layer}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">
                    {bentoItem.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/35">
                    {bentoItem.description}
                  </p>
                </div>
              </GlowCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom connector */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex items-center justify-center gap-4"
        >
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-white/10" />
          <span className="rounded-full border border-white/[0.06] bg-white/[0.02] px-5 py-2 text-[12px] font-semibold text-white/30">
            All connected · Zero gaps · One system
          </span>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-white/10" />
        </motion.div>
      </div>
    </section>
  );
}
