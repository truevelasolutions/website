"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { testimonials } from "@/lib/data";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" className="bg-white">
      <AnimatedWrapper>
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          description="Don't just take our word for it. Here's what our partners have to say about working with Truevela."
        />
      </AnimatedWrapper>

      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <AnimatedWrapper key={t.name} delay={i * 0.1}>
            <div className="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-cream/50 p-6 transition-all duration-300 hover:border-gray-300 hover:shadow-lg hover:shadow-gray-200/50 md:p-8">
              <div>
                <Quote
                  size={32}
                  className="mb-4 text-gray-300 transition-colors group-hover:text-gray-400"
                />
                <p className="text-base leading-relaxed text-gray-600">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4 border-t border-gray-200 pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground font-heading text-sm font-bold text-cream">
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
