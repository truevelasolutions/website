"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";

const faqs = [
  {
    question: "What sets Truevela apart from other digital marketing agencies?",
    answer:
      "We prioritize a personalized approach, combining strategic insights with creativity. Our dedicated team is committed to understanding your business and delivering customized solutions that drive tangible results.",
  },
  {
    question: "What services does Truevela offer?",
    answer:
      "We offer a comprehensive suite of digital marketing services including SEO optimization, social media marketing, content creation, email marketing, web development, analytics, and brand strategy.",
  },
  {
    question:
      "How long does it take to see results from digital marketing efforts?",
    answer:
      "Results vary depending on the strategy and channels used. SEO typically takes 3-6 months to show significant results, while paid advertising and social media campaigns can generate results within weeks. We set clear expectations and provide regular progress reports.",
  },
  {
    question: "How can digital marketing benefit my business?",
    answer:
      "Digital marketing increases your online visibility, drives targeted traffic, generates qualified leads, and ultimately boosts revenue. It allows you to reach your ideal audience where they spend their time and measure every aspect of your campaigns.",
  },
  {
    question: "Do you work with businesses of all sizes?",
    answer:
      "Yes, we work with startups, small businesses, and established enterprises alike. Our strategies are tailored to your specific goals, budget, and industry, ensuring every client gets the attention and results they deserve.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="px-4 py-20 md:px-8 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left - Heading */}
          <AnimatedWrapper direction="left">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-foreground" />
                <div className="h-3 w-3 rounded-full bg-gray-400" />
                <span className="ml-2 text-sm font-medium text-foreground">
                  Digital marketing FAQ
                </span>
              </div>

              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
                Find Answer You Needs
              </h2>

              <p className="mt-6 max-w-md text-base leading-relaxed text-gray-500">
                As a leading digital marketing agency, we are dedicated to
                providing comprehensive educational resources and answering
                frequently asked questions to help our clients.
              </p>

              <div className="mt-8 flex items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-cream transition-all duration-300 hover:bg-gray-800"
                >
                  More questions
                </a>
                <a
                  href="#contact"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-cream"
                >
                  <ArrowUpRight size={16} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-gray-500"
                >
                  Contact us
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </AnimatedWrapper>

          {/* Right - Accordion */}
          <AnimatedWrapper direction="right">
            <div className="flex flex-col">
              {faqs.map((faq, i) => {
                const isOpen = openIndex === i;

                return (
                  <div
                    key={i}
                    className="border-b border-gray-300/60"
                  >
                    <button
                      onClick={() => setOpenIndex(isOpen ? -1 : i)}
                      className="flex w-full items-start justify-between gap-4 py-6 text-left md:py-8"
                    >
                      <h3
                        className={`font-heading text-lg font-semibold leading-snug transition-colors duration-200 md:text-xl ${
                          isOpen ? "text-foreground" : "text-foreground"
                        }`}
                      >
                        {faq.question}
                      </h3>
                      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gray-300">
                        {isOpen ? (
                          <Minus size={14} className="text-foreground" />
                        ) : (
                          <Plus size={14} className="text-foreground" />
                        )}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.35,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 text-base leading-relaxed text-gray-500 md:pb-8">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
