"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";

const accordionItems = [
  {
    title: "Data-Driven Decisions",
    description:
      "We leverage advanced analytics and real-time data to craft strategies that maximize your ROI and keep you ahead of the competition.",
    bg: "bg-periwinkle/40",
    bgExpanded: "bg-periwinkle/50",
  },
  {
    title: "Multi-Channel Expertise",
    description:
      "From SEO to paid ads, social media to email — we orchestrate seamless campaigns across every channel your audience lives on.",
    bg: "bg-gray-200",
    bgExpanded: "bg-gray-200",
  },
  {
    title: "Social Media Mastery",
    description:
      "Build a powerful social presence with scroll-stopping content, community management, and growth strategies that convert followers into customers.",
    bg: "bg-lime/50",
    bgExpanded: "bg-lime/60",
  },
  {
    title: "Exceptional Client Support",
    description:
      "At Truevela, you're not just a client; you're a partner. We're committed to providing exceptional support and clear communication every step of the way, building a relationship that fosters success.",
    bg: "bg-dark",
    bgExpanded: "bg-dark",
    dark: true,
  },
];

const brands = ["NATUSKA", "EXEO", "UN", "SAONA", "ORBIX"];

export default function Hero() {
  const [openIndex, setOpenIndex] = useState(3);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-cream"
    >
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-28 md:px-8 md:pt-32 lg:pt-36">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Decorative circles */}
            <div className="mb-8 flex items-center gap-1">
              <div className="h-8 w-8 rounded-full bg-dark" />
              <div className="h-8 w-8 rounded-full bg-gray-400" />
            </div>

            {/* Headline */}
            <h1 className="font-heading text-4xl font-bold leading-[1.1] tracking-tight text-dark sm:text-5xl lg:text-[3.5rem] xl:text-[3.75rem]">
              The Digital Marketing Agency For Higher ROI
            </h1>

            {/* Subtext */}
            <p className="mt-6 max-w-md text-base leading-relaxed text-gray-500">
              Choose success with our digital marketing agency, dedicated to
              delivering higher ROI that propels your business to new heights.
            </p>

            {/* CTA Buttons */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-medium text-cream transition-all duration-300 hover:bg-gray-800"
              >
                Try it now
              </a>
              <a
                href="#contact"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gray-400/50 text-dark transition-all duration-300 hover:border-dark hover:bg-dark hover:text-cream"
              >
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-gray-400/50 px-6 py-3 text-sm font-medium text-dark transition-all duration-300 hover:border-dark"
              >
                Explore more
              </a>
            </div>

            {/* Trust / Brand logos */}
            <div className="mt-14 border-t border-gray-400/20 pt-8">
              <p className="mb-5 max-w-[140px] text-sm font-semibold leading-snug text-dark">
                Trusted by the world&apos;s biggest brands
              </p>
              <div className="flex items-center gap-8">
                {brands.map((brand) => (
                  <span
                    key={brand}
                    className="font-heading text-base font-bold tracking-wide text-gray-500 transition-colors hover:text-dark"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - Accordion Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3"
          >
            {accordionItems.map((item, index) => {
              const isOpen = openIndex === index;
              const isDark = item.dark;

              return (
                <motion.div
                  key={item.title}
                  layout
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className={`cursor-pointer rounded-2xl px-7 transition-colors duration-300 ${
                    isOpen ? item.bgExpanded : item.bg
                  }`}
                >
                  {/* Header row */}
                  <div className="flex items-center justify-between py-5">
                    <h3
                      className={`font-heading text-lg font-semibold md:text-xl ${
                        isDark ? "text-cream" : "text-dark"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border ${
                        isDark
                          ? "border-gray-600 text-cream"
                          : "border-gray-400/50 text-dark"
                      }`}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </div>

                  {/* Expandable content */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p
                          className={`pb-4 text-sm leading-relaxed ${
                            isDark ? "text-gray-400" : "text-gray-500"
                          }`}
                        >
                          {item.description}
                        </p>
                        <a
                          href="#services"
                          onClick={(e) => e.stopPropagation()}
                          className={`mb-5 inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors ${
                            isDark
                              ? "border-gray-600 text-cream hover:bg-cream/10"
                              : "border-gray-400/50 text-dark hover:bg-dark/5"
                          }`}
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
