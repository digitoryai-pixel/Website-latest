"use client";

import { motion } from "framer-motion";

export default function DemoCTA() {
  return (
    <section className="bg-[#fafbff] py-24" id="demo">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#1a1a2e] md:text-4xl">
            See how Digitory can simplify your restaurant operations.
          </h2>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <a
              href="#"
              className="group rounded-full bg-[#1a1a2e] px-8 py-4 text-base font-semibold text-white transition-all hover:bg-[#16213e] hover:shadow-xl hover:shadow-[#1a1a2e]/20"
            >
              Book a Demo
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#"
              className="rounded-full border-2 border-[#1a1a2e]/10 px-8 py-4 text-base font-semibold text-[#1a1a2e] transition-all hover:border-[#1a1a2e]/30 hover:bg-[#1a1a2e]/5"
            >
              Talk to Our Team
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
