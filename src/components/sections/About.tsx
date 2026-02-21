"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { stats } from "@/lib/data";

export default function About() {
  return (
    <SectionWrapper id="about" className="relative overflow-hidden">
      {/* Background accent */}
      <div className="pointer-events-none absolute right-0 top-1/2 h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-lime/3 blur-[150px]" />

      <div className="relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Left - Visual */}
        <AnimatedWrapper direction="left">
          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-3xl border border-dark-border bg-dark-card">
              <div className="flex h-full flex-col items-center justify-center p-8">
                <div className="mb-6 h-20 w-20 rounded-2xl bg-lime/10 flex items-center justify-center">
                  <span className="font-heading text-3xl font-bold text-lime">TV</span>
                </div>
                <h3 className="mb-2 text-center font-heading text-2xl font-bold text-foreground">
                  TrueVela
                </h3>
                <p className="text-center text-sm text-gray-400">
                  Crafting digital excellence since 2016
                </p>
                {/* Decorative grid */}
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {Array.from({ length: 9 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-16 w-16 rounded-xl border border-dark-border ${
                        i % 3 === 0 ? "bg-lime/5" : "bg-dark-card"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
            {/* Floating badge */}
            <div className="absolute -right-4 -bottom-4 rounded-2xl border border-dark-border bg-dark-card px-6 py-4 shadow-xl md:-right-8">
              <span className="block font-heading text-3xl font-bold text-lime">8+</span>
              <span className="text-xs text-gray-400">Years of Impact</span>
            </div>
          </div>
        </AnimatedWrapper>

        {/* Right - Content */}
        <AnimatedWrapper direction="right">
          <span className="mb-4 inline-block rounded-full border border-dark-border bg-dark-card px-4 py-1.5 text-xs font-medium tracking-wider text-lime uppercase">
            About Us
          </span>
          <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
            We Turn Vision Into{" "}
            <span className="text-lime">Digital Reality</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-gray-400">
            TrueVela is a results-driven digital marketing agency that combines
            creativity with data to deliver exceptional outcomes. We partner with
            ambitious brands to craft strategies that don&apos;t just look good — they
            perform.
          </p>
          <p className="mt-4 text-base leading-relaxed text-gray-400">
            Our team of strategists, creatives, and analysts work together to
            build campaigns that resonate with your audience and drive
            meaningful growth.
          </p>

          {/* Stats grid */}
          <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center lg:text-left">
                <span className="block font-heading text-2xl font-bold text-lime md:text-3xl">
                  {stat.value}
                </span>
                <span className="mt-1 block text-xs text-gray-500">{stat.label}</span>
              </div>
            ))}
          </div>
        </AnimatedWrapper>
      </div>
    </SectionWrapper>
  );
}
