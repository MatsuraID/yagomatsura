"use client";

import { projects } from "@/lib/data";
import { FadeIn, LineSweep, StaggerContainer, StaggerItem } from "./motion";

export function Work() {
  return (
    <section id="work" className="py-[120px] px-[clamp(1.5rem,5vw,5rem)]">
      <div className="max-w-[1100px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase mb-12">
            01 · work
          </p>
        </FadeIn>

        <LineSweep className="mb-16" />

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
            <StaggerItem key={project.id}>
              <a
                href={project.href}
                className="group block p-8 rounded-xl border-[0.5px] border-border bg-bg-primary hover:border-text-tertiary transition-all duration-300 hover:scale-[1.01]"
              >
                <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase mb-4">
                  {project.category}
                </p>

                <h3 className="font-sans font-normal text-[24px] tracking-[-0.02em] text-text-primary mb-3">
                  {project.title}
                </h3>

                <p className="font-sans font-light text-[14px] leading-[1.7] text-text-secondary mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary border-[0.5px] border-border rounded-lg px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <span className="font-sans text-[13px] text-text-secondary group-hover:text-text-primary transition-colors inline-flex items-center gap-1">
                  Ver
                  <span
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    →
                  </span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
