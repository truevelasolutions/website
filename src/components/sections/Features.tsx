"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { features } from "@/lib/data";

export default function Features() {
  return (
    <SectionWrapper id="features">
      <AnimatedWrapper>
        <SectionHeading
          badge="Why Truevela"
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
            <div className="group flex gap-5 rounded-2xl border border-gray-200 bg-white p-6 transition-all duration-300 hover:border-gray-300 hover:shadow-lg hover:shadow-gray-200/50 md:p-8">
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream text-foreground transition-colors group-hover:bg-lime/20">
                  <feature.icon size={24} />
                </div>
              </div>
              <div>
                <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-500">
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
