"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Button from "@/components/ui/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-20"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-lime/5 blur-[150px]" />
        <div className="absolute right-1/4 top-1/3 h-[400px] w-[400px] rounded-full bg-periwinkle/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-dark-border bg-dark-card px-4 py-2 text-xs font-medium text-gray-400">
            <span className="h-2 w-2 rounded-full bg-lime animate-pulse" />
            Digital Marketing Agency
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl"
        >
          We Build Brands That{" "}
          <span className="text-lime">Dominate</span> The Digital Space
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg"
        >
          TrueVela delivers data-driven marketing strategies that transform
          businesses. From SEO to social media, we craft campaigns that generate
          real, measurable results.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <Button href="#contact" size="lg">
            Start Your Project
            <ArrowRight size={18} />
          </Button>
          <Button href="#about" variant="secondary" size="lg">
            <Play size={16} />
            See Our Work
          </Button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500"
        >
          <span className="flex items-center gap-2">
            <span className="font-heading text-2xl font-bold text-foreground">200+</span>
            Projects Delivered
          </span>
          <span className="hidden h-4 w-px bg-dark-border sm:block" />
          <span className="flex items-center gap-2">
            <span className="font-heading text-2xl font-bold text-foreground">50+</span>
            Happy Clients
          </span>
          <span className="hidden h-4 w-px bg-dark-border sm:block" />
          <span className="flex items-center gap-2">
            <span className="font-heading text-2xl font-bold text-foreground">95%</span>
            Client Retention
          </span>
        </motion.div>
      </div>

      {/* Bottom gradient fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-32 w-full bg-gradient-to-t from-dark to-transparent" />
    </section>
  );
}
