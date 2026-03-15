"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const partnershipStages = [
  {
    number: "01",
    title: "We Listen First",
    content:
      "Before any system goes live, we spend time understanding how your restaurant actually operates. The workflows, the peak-hour pressure, the communication gaps between kitchen and service, the way managers handle inventory. We don't assume — we learn.",
  },
  {
    number: "02",
    title: "We Build Around Your Operations",
    content:
      "Digitory isn't a one-size-fits-all template. We configure the system to match your kitchen flow, your menu structure, your reporting needs. Every restaurant is different — the system should reflect that.",
  },
  {
    number: "03",
    title: "We Stay Through the Transition",
    content:
      "Implementation isn't just installation. We work alongside your team during the critical first weeks — training staff, adjusting workflows, ensuring the system becomes second nature. We don't hand off and disappear.",
  },
  {
    number: "04",
    title: "We Evolve Together",
    content:
      "As your restaurant grows — new outlets, new menus, new challenges — Digitory grows with you. We continuously refine the system based on real operational feedback, not just feature requests.",
  },
];

const principles = [
  {
    title: "Systems over software",
    description:
      "We build operational systems, not just software tools. The difference matters when your restaurant is serving 500 covers on a Friday night.",
  },
  {
    title: "Clarity over complexity",
    description:
      "Every screen, every report, every workflow is designed to reduce confusion — not add to it. If it doesn't make operations clearer, it doesn't belong.",
  },
  {
    title: "Partnership over transactions",
    description:
      "We measure success by how smoothly your restaurant runs — not by how many features you use. Your operational freedom is our metric.",
  },
];

export default function PartnershipPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a1a2e] to-[#0f0f23] pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="mb-6 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-gray-300">
              Our Approach
            </span>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
              The Digitory Partnership
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-400">
              We don&apos;t sell software and move on. We partner with restaurant
              teams to build operational systems that actually work — on the
              ground, during service, every single day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Problem We Saw */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-[#1a1a2e]">
              The problem we kept seeing
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-gray-600">
              <p>
                Restaurant after restaurant, the same story. Talented owners
                and chefs spending their energy on operational firefighting
                instead of what they do best — creating incredible food and
                experiences.
              </p>
              <p>
                They&apos;d buy a POS system. Then an inventory tool. Then a
                reporting dashboard. Then a kitchen display. None of these
                systems talked to each other. None of them were built for how
                restaurants actually operate.
              </p>
              <p>
                The technology was supposed to simplify things. Instead, it
                created new layers of complexity.
              </p>
              <p className="text-xl font-semibold text-[#1a1a2e]">
                We decided to build something different.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partnership Stages */}
      <section className="bg-[#fafbff] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center text-3xl font-bold text-[#1a1a2e] md:text-4xl"
          >
            How we work with every restaurant
          </motion.h2>

          <div className="mx-auto mt-16 max-w-4xl space-y-12">
            {partnershipStages.map((stage, i) => (
              <motion.div
                key={stage.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-8"
              >
                <div className="shrink-0">
                  <span className="text-5xl font-black text-[#1a1a2e]/10">
                    {stage.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#1a1a2e]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-lg leading-relaxed text-gray-600">
                    {stage.content}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center text-3xl font-bold text-[#1a1a2e] md:text-4xl"
          >
            What we believe
          </motion.h2>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {principles.map((principle, i) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-2xl border border-gray-100 p-8"
              >
                <h3 className="text-xl font-bold text-[#1a1a2e]">
                  {principle.title}
                </h3>
                <p className="mt-4 leading-relaxed text-gray-600">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="bg-[#1a1a2e] py-24">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Ready to run your restaurant differently?
            </h2>
            <p className="mt-6 text-lg text-gray-400">
              Let&apos;s talk about your operations. No pitch decks, no feature
              demos. Just a conversation about how your restaurant runs and
              how it could run better.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="/#demo"
                className="group rounded-full bg-white px-8 py-4 text-base font-semibold text-[#1a1a2e] transition-all hover:shadow-xl"
              >
                Book a Consultation
                <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="/"
                className="rounded-full border-2 border-white/20 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white/40"
              >
                Back to Home
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
