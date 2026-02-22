"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";

const teamAvatars = ["AJ", "SK", "RP", "MT"];

export default function About() {
  return (
    <section id="about" className="px-4 py-20 md:px-8 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Label */}
        <AnimatedWrapper>
          <div className="mb-8 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-foreground" />
            <div className="h-3 w-3 rounded-full bg-gray-400" />
            <span className="ml-2 text-sm font-medium text-foreground">
              Who are we?
            </span>
          </div>
        </AnimatedWrapper>

        {/* Large statement */}
        <AnimatedWrapper delay={0.1}>
          <p className="max-w-5xl font-heading text-2xl font-medium leading-snug text-foreground sm:text-3xl md:text-4xl lg:text-[2.75rem] lg:leading-[1.3]">
            We&apos;re a dynamic digital marketing agency committed to making
            your business thrive. Whether you&apos;re a seasoned player in the
            digital landscape or just stepping into it, we have the expertise
            and strategies to propel your brand.
          </p>
        </AnimatedWrapper>

        {/* CTA links */}
        <AnimatedWrapper delay={0.2}>
          <div className="mt-10 flex items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-cream transition-all duration-300 hover:bg-gray-800"
            >
              About Truevela
            </a>
            <a
              href="#contact"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-cream"
            >
              <ArrowUpRight size={16} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-gray-500"
            >
              Meet the Team
              <ArrowUpRight size={14} />
            </a>
          </div>
        </AnimatedWrapper>

        {/* Two-column cards */}
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {/* Left - Stats dark card */}
          <AnimatedWrapper delay={0.15}>
            <div className="flex h-full flex-col justify-between rounded-3xl bg-foreground p-8 md:p-10">
              <div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="font-heading text-6xl font-bold text-cream md:text-7xl lg:text-8xl">
                    200
                    <span className="text-lime">+</span>
                  </span>
                </motion.div>
                <p className="mt-3 text-base text-gray-400">
                  Projects finished with superb results
                </p>
              </div>

              {/* Avatar stack */}
              <div className="mt-10 flex items-center">
                <div className="flex -space-x-3">
                  {teamAvatars.map((initials, i) => (
                    <div
                      key={initials}
                      className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground bg-gray-700 font-heading text-xs font-bold text-cream"
                      style={{ zIndex: teamAvatars.length - i }}
                    >
                      {initials}
                    </div>
                  ))}
                </div>
                <div className="ml-1 flex h-12 w-12 items-center justify-center rounded-full border-2 border-foreground bg-lime text-foreground">
                  <span className="text-lg font-bold">+</span>
                </div>
              </div>
            </div>
          </AnimatedWrapper>

          {/* Right - How We Work card */}
          <AnimatedWrapper delay={0.25}>
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl bg-gray-200 md:min-h-[400px]">
              {/* Background pattern */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-300/50 to-gray-200" />

              {/* Overlay content */}
              <div className="relative flex h-full flex-col items-center justify-center p-8">
                <span className="font-heading text-3xl font-bold uppercase tracking-wider text-foreground/80 md:text-4xl lg:text-5xl">
                  HOW WE WORK
                </span>
              </div>

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 rounded-2xl bg-white/90 px-5 py-4 shadow-lg backdrop-blur-md sm:left-auto sm:right-6 sm:max-w-xs">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gray-200">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="ml-0.5"
                  >
                    <path
                      d="M4 2L14 8L4 14V2Z"
                      fill="currentColor"
                      className="text-foreground"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-foreground">
                    Hear from Our Team
                  </p>
                  <p className="text-xs text-gray-500">
                    Co-Founder of Truevela
                  </p>
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        </div>
      </div>
    </section>
  );
}
