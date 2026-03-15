"use client";

import { motion } from "framer-motion";

const layers = [
  {
    number: "01",
    title: "Order Engine",
    subtitle: "Every order, one unified stream",
    items: ["Point of Sale", "QR Table Ordering", "Delivery Integration"],
    color: "#3B82F6",
  },
  {
    number: "02",
    title: "Kitchen Intelligence",
    subtitle: "Kitchen that thinks ahead",
    items: ["Live Kitchen Display", "Smart Cooking Timers", "Auto-Prioritization"],
    color: "#F59E0B",
  },
  {
    number: "03",
    title: "Inventory Control",
    subtitle: "Stock that manages itself",
    items: ["Recipe-Linked Tracking", "Auto Stock Deduction", "Purchase Alerts"],
    color: "#10B981",
  },
  {
    number: "04",
    title: "Owner Intelligence",
    subtitle: "Your restaurant in your pocket",
    items: ["Real-Time Dashboards", "Multi-Outlet View", "Operational Insights"],
    color: "#8B5CF6",
  },
];

export default function HowItWorks() {
  return (
    <section className="relative py-32" id="how-it-works">
      <div className="absolute top-0 left-0 right-0 glow-line" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
            The System
          </span>
          <h2 className="mt-4 max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
            Four layers. One unified system. Complete clarity.
          </h2>
        </motion.div>

        {/* Architecture layers */}
        <div className="relative">
          {/* Vertical connector line */}
          <div className="absolute left-8 top-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />

          <div className="space-y-6">
            {layers.map((layer, i) => (
              <motion.div
                key={layer.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative"
              >
                {/* Connector dot */}
                <div
                  className="absolute left-[29px] top-8 hidden h-3 w-3 rounded-full lg:block"
                  style={{
                    backgroundColor: layer.color,
                    boxShadow: `0 0 20px ${layer.color}40`,
                  }}
                />

                <div className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-8 transition-all duration-500 hover:border-white/[0.08] hover:bg-white/[0.02] lg:ml-20 lg:p-10">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
                    <div className="flex items-center gap-4">
                      <span
                        className="text-4xl font-black opacity-20"
                        style={{ color: layer.color }}
                      >
                        {layer.number}
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {layer.title}
                        </h3>
                        <p className="mt-1 text-sm text-white/30">
                          {layer.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 lg:ml-auto">
                      {layer.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/[0.06] bg-white/[0.03] px-4 py-2 text-[13px] font-medium text-white/50 transition-all group-hover:border-white/[0.1] group-hover:text-white/70"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex items-center justify-center gap-4"
        >
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-r from-transparent to-white/10" />
          <span className="text-[13px] font-medium text-white/30">
            Everything connected. Nothing falls through.
          </span>
          <div className="h-px flex-1 max-w-[100px] bg-gradient-to-l from-transparent to-white/10" />
        </motion.div>
      </div>
    </section>
  );
}
