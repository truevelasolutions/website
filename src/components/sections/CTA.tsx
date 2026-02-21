"use client";

import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import Button from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden px-4 py-20 md:px-8 md:py-32">
      {/* Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/8 blur-[150px]" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <AnimatedWrapper>
          <span className="mb-4 inline-block rounded-full border border-dark-border bg-dark-card px-4 py-1.5 text-xs font-medium tracking-wider text-lime uppercase">
            Let&apos;s Work Together
          </span>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.1}>
          <h2 className="mt-6 font-heading text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Ready to <span className="text-lime">Elevate</span> Your Brand?
          </h2>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
            Let&apos;s discuss how TrueVela can help you achieve your digital
            marketing goals. Get in touch and let&apos;s build something remarkable.
          </p>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button href="mailto:hello@truevela.com" size="lg">
              Get in Touch
              <ArrowRight size={18} />
            </Button>
            <Button href="#services" variant="secondary" size="lg">
              Explore Services
            </Button>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
