"use client";

import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { ArrowUpRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="px-4 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-foreground px-6 py-16 text-center md:px-16 md:py-24">
        <AnimatedWrapper>
          <span className="mb-4 inline-block rounded-full border border-gray-700 px-4 py-1.5 text-xs font-medium tracking-wider text-gray-400 uppercase">
            Let&apos;s Work Together
          </span>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.1}>
          <h2 className="mt-6 font-heading text-3xl font-bold leading-tight text-cream sm:text-4xl md:text-5xl">
            Ready to <span className="text-lime">Elevate</span> Your Brand?
          </h2>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.2}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-gray-400 md:text-lg">
            Let&apos;s discuss how Truevela can help you achieve your digital
            marketing goals. Get in touch and let&apos;s build something
            remarkable.
          </p>
        </AnimatedWrapper>

        <AnimatedWrapper delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <a
              href="mailto:hello@truevela.com"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-8 py-4 text-base font-semibold text-dark transition-colors hover:bg-lime-dark"
            >
              Get in Touch
              <ArrowUpRight size={18} />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-gray-700 px-8 py-4 text-base font-medium text-cream transition-colors hover:border-gray-500"
            >
              Explore Services
            </a>
          </div>
        </AnimatedWrapper>
      </div>
    </section>
  );
}
