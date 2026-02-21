"use client";

import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { brands } from "@/lib/data";

export default function Brands() {
  const duplicated = [...brands, ...brands];

  return (
    <section className="overflow-hidden border-y border-dark-border bg-dark-card py-12">
      <AnimatedWrapper>
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-widest text-gray-500">
          Trusted by innovative brands
        </p>
      </AnimatedWrapper>

      <div className="relative">
        {/* Fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-dark-card to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-dark-card to-transparent" />

        <div className="flex animate-marquee gap-16">
          {duplicated.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="shrink-0 font-heading text-xl font-bold text-gray-600 transition-colors hover:text-gray-400 whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
