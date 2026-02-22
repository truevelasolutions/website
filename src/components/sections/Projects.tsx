"use client";

import { ArrowUpRight } from "lucide-react";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";

const projects = [
  {
    title: "Social Media Marketing",
    subtitle: "Social Media Influencer Campaign",
    date: "26 Mar 2024",
    color: "from-periwinkle/30 to-periwinkle/10",
    accent: "bg-periwinkle/20",
  },
  {
    title: "SEO Optimization",
    subtitle: "Enterprise Search Ranking Strategy",
    date: "14 Jan 2024",
    color: "from-lime/30 to-lime/10",
    accent: "bg-lime/20",
  },
  {
    title: "Brand Identity Design",
    subtitle: "Complete Brand Refresh & Guidelines",
    date: "08 Nov 2023",
    color: "from-gray-300/50 to-gray-200/30",
    accent: "bg-gray-200",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-4 py-20 md:px-8 md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl">
        {/* Label */}
        <AnimatedWrapper>
          <div className="mb-4 flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-foreground" />
            <div className="h-3 w-3 rounded-full bg-gray-400" />
            <span className="ml-2 text-sm font-medium text-foreground">
              Our Work
            </span>
          </div>
        </AnimatedWrapper>

        {/* Heading */}
        <AnimatedWrapper delay={0.1}>
          <h2 className="mb-12 max-w-md font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl lg:text-5xl">
            Showcasing Our Success Stories
          </h2>
        </AnimatedWrapper>

        {/* Project list */}
        <div className="flex flex-col">
          {projects.map((project, i) => (
            <AnimatedWrapper key={project.title} delay={i * 0.1}>
              <div className="border-t border-gray-300/60">
                <div className="grid items-center gap-8 py-10 md:grid-cols-2 md:gap-12 lg:gap-20">
                  {/* Left - Info */}
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-foreground md:text-2xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-500">
                      {project.subtitle}
                    </p>
                    <p className="mt-3 text-sm text-gray-400">{project.date}</p>
                    <a
                      href="#"
                      className="mt-6 inline-flex items-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-foreground transition-all duration-300 hover:border-foreground hover:bg-foreground hover:text-cream"
                    >
                      About project
                      <ArrowUpRight size={14} />
                    </a>
                  </div>

                  {/* Right - Visual */}
                  <div
                    className={`aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br ${project.color}`}
                  >
                    <div className="flex h-full items-center justify-center">
                      <div
                        className={`flex h-20 w-20 items-center justify-center rounded-2xl ${project.accent}`}
                      >
                        <span className="font-heading text-2xl font-bold text-foreground/60">
                          TV
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedWrapper>
          ))}
          {/* Bottom border */}
          <div className="border-t border-gray-300/60" />
        </div>
      </div>
    </section>
  );
}
