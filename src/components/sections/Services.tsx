"use client";

import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import AnimatedWrapper from "@/components/ui/AnimatedWrapper";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <SectionWrapper id="services">
      <AnimatedWrapper>
        <SectionHeading
          badge="Our Services"
          title="Everything You Need to Grow Online"
          description="We offer a full suite of digital marketing services designed to elevate your brand and drive measurable results."
        />
      </AnimatedWrapper>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <AnimatedWrapper key={service.title} delay={i * 0.1}>
            <Card className="group h-full">
              <div className="mb-4 inline-flex rounded-xl border border-dark-border bg-dark p-3 text-lime transition-colors duration-300 group-hover:bg-lime/10">
                <service.icon size={24} />
              </div>
              <h3 className="mb-2 font-heading text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                {service.description}
              </p>
            </Card>
          </AnimatedWrapper>
        ))}
      </div>
    </SectionWrapper>
  );
}
