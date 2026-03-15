"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const stages = [
  {
    number: "01",
    title: "Deep Listening",
    content:
      "Before a single line of configuration, we immerse ourselves in your restaurant. We stand in your kitchen during peak service. We watch your staff communicate. We map every workflow — from the moment an order is placed to the moment a plate reaches the table. We don't assume we know your business. We learn it.",
    duration: "Week 1-2",
  },
  {
    number: "02",
    title: "Custom Architecture",
    content:
      "Every restaurant has its own rhythm. Your kitchen operates differently from the one down the street. Digitory is configured to match YOUR operation — your menu structure, your kitchen stations, your inventory logic, your reporting needs. This isn't a template. It's your system.",
    duration: "Week 2-3",
  },
  {
    number: "03",
    title: "Embedded Transition",
    content:
      "We don't hand off and disappear. During the critical first weeks of going live, our team works alongside yours — training every role, adjusting workflows in real-time, catching edge cases before they become problems. We stay until the system becomes invisible — just part of how your restaurant runs.",
    duration: "Week 3-6",
  },
  {
    number: "04",
    title: "Continuous Refinement",
    content:
      "Operations change. Menus evolve. You open new outlets. Seasons shift demand patterns. Digitory evolves with you. We actively review your operational data, suggest optimizations, and refine the system. This isn't a one-time sale. It's an ongoing partnership.",
    duration: "Ongoing",
  },
];

const principles = [
  {
    title: "Systems over software",
    description:
      "A tool just sits there. A system actively orchestrates operations. We don't build tools — we build the operational backbone that holds your restaurant together when 200 covers walk in on a Saturday night.",
  },
  {
    title: "Clarity over complexity",
    description:
      "Every screen in Digitory exists to eliminate confusion, not add to it. If a feature doesn't make operations clearer and faster, it doesn't ship. Simplicity isn't a compromise — it's the entire philosophy.",
  },
  {
    title: "Partnership over transactions",
    description:
      "We don't count features used or upsell modules. We measure one thing: does your restaurant run smoother this month than last month? Your operational freedom is our only metric.",
  },
];

export default function PartnershipPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(232,105,42,0.08)_0%,transparent_60%)]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-4xl px-6 py-32 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.23, 1, 0.32, 1] }}
          >
            <div className="mb-8 flex items-center justify-center gap-3">
              <div className="h-px w-8 bg-[#E8692A]/50" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
                Our Approach
              </span>
              <div className="h-px w-8 bg-[#E8692A]/50" />
            </div>

            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.03em] text-white">
              We don&apos;t install software.
              <br />
              <span className="text-white/30">
                We rebuild how your restaurant operates.
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/40 md:text-xl">
              This is the story of how we work with every restaurant. No pitch
              decks. No feature demos. Just a deep commitment to making your
              operation run like clockwork.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Problem We Saw */}
      <section className="relative py-32">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
              The Origin
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              The pattern we couldn&apos;t ignore.
            </h2>
            <div className="mt-8 space-y-6 text-lg leading-relaxed text-white/40">
              <p>
                Restaurant after restaurant, we saw the same story repeat
                itself. Brilliant owners and passionate chefs — people who
                should be creating extraordinary dining experiences — were
                instead spending their best hours on operational firefighting.
              </p>
              <p>
                They&apos;d buy a POS system. Then bolt on an inventory tool. Add a
                kitchen display. Subscribe to a reporting dashboard. Five
                different vendors, five different logins, five different support
                numbers — and none of these systems shared a single data point.
              </p>
              <p>
                The technology that was supposed to simplify their lives had
                created an entirely new layer of complexity.
              </p>
              <p className="text-xl font-semibold text-white">
                We decided to build something fundamentally different.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Partnership Stages */}
      <section className="relative py-32">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
              The Process
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              How every partnership begins.
            </h2>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 hidden w-px bg-gradient-to-b from-transparent via-white/10 to-transparent lg:block" />

            <div className="space-y-12">
              {stages.map((stage, i) => (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="relative"
                >
                  <div
                    className="absolute left-[29px] top-8 hidden h-3 w-3 rounded-full bg-[#E8692A] lg:block"
                    style={{
                      boxShadow: "0 0 20px rgba(232,105,42,0.4)",
                    }}
                  />

                  <div className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-8 lg:ml-20 lg:p-10">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
                      <div className="shrink-0">
                        <span className="text-5xl font-black text-white/5">
                          {stage.number}
                        </span>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          <h3 className="text-2xl font-bold text-white">
                            {stage.title}
                          </h3>
                          <span className="rounded-full bg-[#E8692A]/10 px-3 py-1 text-[11px] font-medium text-[#E8692A]/70">
                            {stage.duration}
                          </span>
                        </div>
                        <p className="mt-4 text-base leading-relaxed text-white/40">
                          {stage.content}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="relative py-32">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-20 max-w-3xl text-center"
          >
            <span className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E8692A]">
              What We Believe
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
              Three principles that guide everything we build.
            </h2>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-3">
            {principles.map((principle, i) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-8 lg:p-10"
              >
                <h3 className="text-xl font-bold text-white">
                  {principle.title}
                </h3>
                <p className="mt-4 text-[15px] leading-relaxed text-white/40">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="relative py-32">
        <div className="absolute top-0 left-0 right-0 glow-line" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,105,42,0.06)_0%,transparent_70%)]" />

        <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Ready to run your restaurant{" "}
              <span className="text-gradient-orange">differently?</span>
            </h2>
            <p className="mt-6 text-lg text-white/40">
              Let&apos;s start with a conversation. Tell us how your restaurant
              operates today — and we&apos;ll show you how it could operate
              tomorrow.
            </p>

            <div className="mt-12 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href="/#demo"
                className="group relative overflow-hidden rounded-full bg-[#E8692A] px-10 py-4 text-[15px] font-semibold text-white transition-all duration-500 hover:shadow-2xl hover:shadow-[#E8692A]/30"
              >
                <span className="relative z-10">Start the Conversation</span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#E8692A] to-[#F28C5A] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </a>
              <a
                href="/"
                className="rounded-full border border-white/10 px-10 py-4 text-[15px] font-medium text-white/50 transition-all hover:border-white/20 hover:text-white"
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
