"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { features } from "@/lib/data";

export default function Features() {
  return (
    <SectionWrapper id="features" className="relative">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[400px] w-[400px] rounded-full bg-periwinkle/5 blur-[120px]" />

      <AnimatedWrapper>
        <SectionHeading
          badge="Why TrueVela"
          title="Built for Results, Designed to Scale"
          description="We combine strategic thinking with cutting-edge tools to deliver marketing that moves the needle."
        />
      </AnimatedWrapper>

      <div className="grid gap-6 md:grid-cols-2">
        {features.map((feature, i) => (
          <AnimatedWrapper
            key={feature.title}
            delay={i * 0.12}
            direction={i % 2 === 0 ? "left" : "right"}
          >
            <div className="group flex gap-5 rounded-2xl border border-dark-border bg-dark-card p-6 transition-all duration-300 hover:border-gray-600 md:p-8">
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime/10 text-lime transition-colors group-hover:bg-lime/20">
                  <feature.icon size={24} />
                </div>
              </div>
              <div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  {feature.description}
                </p>
              </div>
            </div>
          </AnimatedWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
