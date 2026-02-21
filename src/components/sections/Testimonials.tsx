"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { testimonials } from "@/lib/data";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials">
      <AnimatedWrapper>
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          description="Don't just take our word for it. Here's what our partners have to say about working with TrueVela."
        />
      </AnimatedWrapper>

      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <AnimatedWrapper key={t.name} delay={i * 0.1}>
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-dark-border bg-dark-card p-6 transition-all duration-300 hover:border-gray-600 md:p-8">
              <div>
                <Quote
                  size={32}
                  className="mb-4 text-lime/30 transition-colors group-hover:text-lime/50"
                />
                <p className="text-base leading-relaxed text-gray-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4 border-t border-dark-border pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime/10 font-heading text-sm font-bold text-lime">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-heading text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          </AnimatedWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
