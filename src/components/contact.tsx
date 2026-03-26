"use client";

import { useState } from "react";
import { socials } from "@/lib/data";
import { FadeIn, LineSweep } from "./motion";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-[120px] px-[clamp(1.5rem,5vw,5rem)]">
      <div className="max-w-[1100px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase mb-12">
            04 · contact
          </p>
        </FadeIn>

        <LineSweep className="mb-16" />

        <FadeIn>
          <div className="max-w-lg">
            <h2 className="font-sans font-light text-[clamp(1.75rem,4vw,2.5rem)] tracking-[-0.03em] text-text-primary mb-6">
              Vamos conversar
            </h2>
            <p className="font-sans font-light text-[16px] leading-[1.7] text-text-secondary mb-10">
              Aberto para projetos freelance, colaborações e conversas sobre
              legal tech. O melhor canal é o email.
            </p>

            <div className="space-y-4">
              <button
                onClick={copyEmail}
                className="group flex items-center gap-3 font-mono text-[13px] tracking-[0.02em] text-text-primary hover:text-text-secondary transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{socials.email}</span>
                <span
                  className={`text-[11px] text-text-tertiary transition-opacity ${
                    copied ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  {copied ? "copiado!" : "copiar"}
                </span>
              </button>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-mono text-[13px] tracking-[0.02em] text-text-primary hover:text-text-secondary transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12Z" />
                </svg>
                <span>GitHub</span>
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-mono text-[13px] tracking-[0.02em] text-text-primary hover:text-text-secondary transition-colors"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065Zm1.782 13.019H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
