"use client";

import { posts } from "@/lib/data";
import { FadeIn, LineSweep, StaggerContainer, StaggerItem } from "./motion";

export function Writing() {
  return (
    <section id="writing" className="py-[120px] px-[clamp(1.5rem,5vw,5rem)]">
      <div className="max-w-[1100px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase mb-12">
            03 · writing
          </p>
        </FadeIn>

        <LineSweep className="mb-16" />

        <StaggerContainer className="space-y-0 divide-y divide-border">
          {posts.map((post, i) => (
            <StaggerItem key={i}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 py-6">
                <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase shrink-0 w-24">
                  {post.date}
                </p>
                <h3 className="font-sans font-normal text-[16px] tracking-[-0.02em] text-text-primary flex-1">
                  {post.title}
                </h3>
                <span className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary border-[0.5px] border-border rounded-lg px-3 py-1 w-fit">
                  {post.category}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
