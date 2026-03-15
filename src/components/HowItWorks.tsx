"use client";

import { motion } from "framer-motion";

const layers = [
  {
    number: "01",
    title: "Order Engine",
    color: "from-blue-500/10 to-blue-500/5",
    borderColor: "border-blue-200",
    numberColor: "text-blue-500",
    items: ["POS", "QR Ordering", "Delivery integrations"],
  },
  {
    number: "02",
    title: "Kitchen Intelligence",
    color: "from-orange-500/10 to-orange-500/5",
    borderColor: "border-orange-200",
    numberColor: "text-orange-500",
    items: ["Kitchen display system", "Cooking timers", "Order prioritization"],
  },
  {
    number: "03",
    title: "Inventory Control",
    color: "from-green-500/10 to-green-500/5",
    borderColor: "border-green-200",
    numberColor: "text-green-500",
    items: ["Inventory tracking", "Recipe management", "Purchase management"],
  },
  {
    number: "04",
    title: "Owner Visibility",
    color: "from-purple-500/10 to-purple-500/5",
    borderColor: "border-purple-200",
    numberColor: "text-purple-500",
    items: [
      "Real-time dashboards",
      "Outlet level reporting",
      "Operational insights",
    ],
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-white py-24" id="how-it-works">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
            One system. Complete operational clarity.
          </h2>
        </motion.div>

        {/* System Architecture */}
        <div className="mx-auto mt-16 max-w-4xl space-y-6">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`rounded-2xl border ${layer.borderColor} bg-gradient-to-r ${layer.color} p-6 transition-all hover:shadow-lg lg:p-8`}
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                <div className="flex items-center gap-4">
                  <span
                    className={`text-3xl font-black ${layer.numberColor} opacity-50`}
                  >
                    {layer.number}
                  </span>
                  <h3 className="text-xl font-bold text-[#1a1a2e]">
                    {layer.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3 sm:ml-auto">
                  {layer.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-gray-700 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Connector visualization */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center py-4"
          >
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#1a1a2e]/20 to-transparent" />
            <span className="mx-4 rounded-full bg-[#1a1a2e] px-4 py-2 text-xs font-bold text-white">
              All Connected
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#1a1a2e]/20 to-transparent" />
          </motion.div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-8 max-w-2xl text-center text-lg font-medium text-gray-600"
        >
          Everything works together as one system —{" "}
          <span className="text-[#1a1a2e]">not disconnected tools.</span>
        </motion.p>
      </div>
    </section>
  );
}
