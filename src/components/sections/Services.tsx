"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";

const services = [
  { title: "Community management", color: "from-periwinkle/40 to-periwinkle/20" },
  { title: "Social strategy", color: "from-lime/30 to-lime/10" },
  { title: "Influencer partnerships", color: "from-gray-500 to-gray-400" },
  { title: "Content creation", color: "from-periwinkle/40 to-periwinkle/20" },
  { title: "SEO optimization", color: "from-lime/30 to-lime/10" },
  { title: "Analytics & insights", color: "from-gray-500 to-gray-400" },
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (sectionRef.current) {
      const rect = sectionRef.current.getBoundingClientRect();
      setCursorPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  return (
    <section id="services" className="px-4 py-20 md:px-8 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Label */}
        <AnimatedWrapper>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-foreground" />
            <div className="h-3 w-3 rounded-full bg-gray-400" />
            <span className="ml-2 text-sm font-medium text-foreground">
              Our Services
            </span>
          </div>
        </AnimatedWrapper>

        {/* Heading */}
        <AnimatedWrapper delay={0.1}>
          <h2 className="mb-16 max-w-lg font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
            Services We Provide to Our Clients
          </h2>
        </AnimatedWrapper>

        {/* Service list */}
        <div
          ref={sectionRef}
          className="relative flex flex-col"
          onMouseMove={handleMouseMove}
        >
          {/* Custom cursor */}
          <AnimatePresence>
            {hoveredIndex !== null && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ duration: 0.2 }}
                className="pointer-events-none absolute z-50 hidden md:flex"
                style={{
                  left: cursorPos.x,
                  top: cursorPos.y,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-lime shadow-lg">
                  <ArrowUpRight size={20} className="text-foreground" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {services.map((service, i) => (
            <AnimatedWrapper key={service.title} delay={i * 0.06}>
              <a
                href="#"
                className="group relative block border-t border-gray-300/60 md:cursor-none"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative flex items-center py-6 md:py-8">
                  {/* Hover thumbnail - slides in from left */}
                  <div className="relative hidden shrink-0 md:block">
                    <AnimatePresence>
                      {hoveredIndex === i && (
                        <motion.div
                          initial={{ opacity: 0, width: 0, marginRight: 0 }}
                          animate={{ opacity: 1, width: 100, marginRight: 20 }}
                          exit={{ opacity: 0, width: 0, marginRight: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div
                            className={`h-[100px] w-[100px] rounded-2xl bg-gradient-to-br ${service.color}`}
                          >
                            <div className="flex h-full items-center justify-center">
                              <span className="font-heading text-sm font-bold text-white/60">
                                TV
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Service title */}
                  <h3
                    className={`flex-1 font-heading text-3xl font-medium transition-colors duration-300 sm:text-4xl md:text-5xl lg:text-6xl ${
                      hoveredIndex !== null && hoveredIndex !== i
                        ? "text-gray-300"
                        : "text-foreground"
                    }`}
                  >
                    {service.title}
                  </h3>
                </div>
              </a>
            </AnimatedWrapper>
          ))}
          {/* Bottom border */}
          <div className="border-t border-gray-300/60" />
        </div>
      </div>
    </section>
  );
}
