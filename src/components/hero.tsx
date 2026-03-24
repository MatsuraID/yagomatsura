"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WordReveal } from "./motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex items-center justify-center min-h-[100dvh] px-[clamp(1.5rem,5vw,5rem)]">
      <div className="max-w-[1100px] w-full text-center">
        <motion.img
          src="/images/portrait.png"
          alt="Illustration of Yago Matsura"
          width={72}
          height={72}
          className="mx-auto w-[72px] h-[72px] object-contain mix-blend-multiply dark:invert dark:mix-blend-screen mb-6"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0 }}
        />

        <motion.p
          className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase mb-8"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          yagomatsura.dev · 2025
        </motion.p>

        <WordReveal
          text="Yago Matsura / Dev & Law"
          className="font-sans font-light text-[clamp(2.5rem,6vw,4rem)] leading-[1.1] tracking-[-0.03em] text-text-primary"
          delay={0.3}
        />

        <motion.p
          className="font-sans font-light text-[14px] text-text-secondary mt-6 max-w-md mx-auto leading-relaxed"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
        >
          Building at the intersection of software and law.
          <br />
          Based in Maringá, BR.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.8 }}
          className="mt-10"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 bg-text-primary text-bg-primary px-6 py-3 rounded-lg font-sans text-[13px] font-normal hover:opacity-80 transition-opacity"
          >
            Ver projetos
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.3, duration: 0.5 }}
      >
        <motion.div
          animate={prefersReducedMotion ? {} : { y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 rounded-full border border-border flex items-start justify-center p-1"
        >
          <div className="w-[3px] h-[6px] rounded-full bg-text-tertiary" />
        </motion.div>
      </motion.div>
    </section>
  );
}
