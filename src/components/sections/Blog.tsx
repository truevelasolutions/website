"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";

const blogs = [
  {
    date: "Oct 5, 2024",
    title: "Building Trust Online: The Role of Web Design in Establishing Credibility.",
    excerpt:
      "A cohesive brand experience across all touchpoints will enhance brand recall and build trust with your audience.",
  },
  {
    date: "Jan 5, 2025",
    title: "Future-Proofing Your Website: Design Trends to Embrace in 2025.",
    excerpt:
      "An intuitive website navigation system is like a roadmap that guides users through your digital space.",
  },
  {
    date: "Oct 2, 2024",
    title: "Beyond Aesthetics: The Functional Elements of Modern UI",
    excerpt:
      "Compress images and use appropriate formats to maintain a quick loading time.",
  },
  {
    date: "Sep 15, 2024",
    title: "The Power of SEO: How Search Rankings Drive Business Growth",
    excerpt:
      "Organic search remains one of the most powerful channels for sustainable growth and brand visibility.",
  },
  {
    date: "Aug 20, 2024",
    title: "Social Media Strategy: Building Communities That Convert",
    excerpt:
      "Authentic engagement and consistent value delivery are the cornerstones of a thriving social media presence.",
  },
  {
    date: "Jul 10, 2024",
    title: "Content Marketing in 2025: What Actually Works",
    excerpt:
      "Quality over quantity remains king. Learn what content strategies are driving real results this year.",
  },
];

const VISIBLE = 3;
const GAP = 16; // gap-4 = 16px

function BlogCard({ blog }: { blog: (typeof blogs)[number] }) {
  return (
    <div className="group flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-gray-50 p-6">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-1">
            <div className="h-2.5 w-2.5 rounded-full bg-foreground" />
            <div className="h-2.5 w-2.5 rounded-full bg-foreground" />
          </div>
          <span className="text-xs text-gray-400">{blog.date}</span>
        </div>

        <h3 className="font-heading text-lg font-semibold leading-snug text-foreground">
          {blog.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          {blog.excerpt}
        </p>
      </div>

      <div className="mt-6 flex justify-end">
        <a
          href="#"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-cream transition-all duration-300 hover:bg-gray-800"
        >
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}

export default function Blog() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const maxIndex = blogs.length - VISIBLE;

  const canGoLeft = currentIndex > 0;
  const canGoRight = currentIndex < maxIndex;

  const goLeft = () => {
    if (canGoLeft) setCurrentIndex((prev) => prev - 1);
  };

  const goRight = () => {
    if (canGoRight) setCurrentIndex((prev) => prev + 1);
  };

  return (
    <section id="blog" className="px-4 py-20 md:px-8 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">
          {/* Left - Heading */}
          <AnimatedWrapper direction="left" className="shrink-0 lg:w-[260px]">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-foreground" />
                <div className="h-3 w-3 rounded-full bg-gray-400" />
                <span className="ml-2 text-sm font-medium text-foreground">
                  Latest Blog
                </span>
              </div>

              <h2 className="mt-4 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl">
                Stay up to Date with the Latest News
              </h2>

              <div className="mt-8">
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-cream transition-all duration-300 hover:bg-gray-800"
                >
                  View all blog
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </AnimatedWrapper>

          {/* Right - Blog carousel */}
          <div className="relative min-w-0 flex-1">
            {/* Navigation arrows */}
            <button
              onClick={goLeft}
              disabled={!canGoLeft}
              className={`absolute -left-5 top-1/2 z-10 hidden -translate-y-1/2 lg:flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                canGoLeft
                  ? "border-gray-300 bg-white text-foreground hover:bg-foreground hover:text-cream"
                  : "border-gray-200 text-gray-300 cursor-not-allowed"
              }`}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={goRight}
              disabled={!canGoRight}
              className={`absolute -right-5 top-1/2 z-10 hidden -translate-y-1/2 lg:flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                canGoRight
                  ? "border-gray-300 bg-white text-foreground hover:bg-foreground hover:text-cream"
                  : "border-gray-200 text-gray-300 cursor-not-allowed"
              }`}
            >
              <ChevronRight size={18} />
            </button>

            {/* Sliding track */}
            <div className="overflow-hidden">
              <motion.div
                className="flex"
                animate={{
                  x: `calc(-${currentIndex} * (100% / ${VISIBLE} + ${GAP}px * ${VISIBLE - 1} / ${VISIBLE}))`,
                }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{ gap: GAP }}
              >
                {blogs.map((blog) => (
                  <div
                    key={blog.title}
                    className="shrink-0"
                    style={{ width: `calc((100% - ${GAP * (VISIBLE - 1)}px) / ${VISIBLE})` }}
                  >
                    <BlogCard blog={blog} />
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Mobile navigation */}
            <div className="mt-6 flex items-center justify-center gap-3 lg:hidden">
              <button
                onClick={goLeft}
                disabled={!canGoLeft}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                  canGoLeft
                    ? "border-gray-300 text-foreground"
                    : "border-gray-200 text-gray-300"
                }`}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={goRight}
                disabled={!canGoRight}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all ${
                  canGoRight
                    ? "border-gray-300 text-foreground"
                    : "border-gray-200 text-gray-300"
                }`}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
