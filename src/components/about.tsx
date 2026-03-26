"use client";

import { skills } from "@/lib/data";
import { FadeIn, LineSweep } from "./motion";

export function About() {
  return (
    <section id="about" className="py-[120px] px-[clamp(1.5rem,5vw,5rem)]">
      <div className="max-w-[1100px] mx-auto">
        <FadeIn>
          <p className="font-mono text-[11px] tracking-[0.06em] text-text-tertiary uppercase mb-12">
            02 · about
          </p>
        </FadeIn>

        <LineSweep className="mb-16" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <FadeIn>
            <div className="space-y-6">
              <p className="font-sans font-light text-[16px] leading-[1.7] text-text-secondary">
                Sou o Yago — estudante de Direito e desenvolvedor de software
                em Maringá, PR. Trabalho na interseção entre tecnologia e
                direito, criando ferramentas que simplificam processos jurídicos
                e tornam a prática legal mais acessível.
              </p>
              <p className="font-sans font-light text-[16px] leading-[1.7] text-text-secondary">
                Me interesso por legal tech, design de interfaces e arquitetura
                de software. Acredito que bons produtos nascem quando quem
                entende o problema também constrói a solução — por isso estudo
                os dois lados.
              </p>
              <p className="font-sans font-light text-[16px] leading-[1.7] text-text-secondary">
                Quando não estou codando ou lendo doutrina, provavelmente estou
                explorando design systems, ouvindo podcasts sobre produto ou
                tentando automatizar algo que não precisava ser automatizado.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="space-y-10">
              {Object.entries(skills).map(([area, items]) => (
                <div key={area}>
                  <h4 className="font-sans font-normal text-[14px] tracking-[-0.02em] text-text-primary mb-4">
                    {area}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((skill) => (
                      <span
                        key={skill}
                        className="font-mono text-[11px] tracking-[0.06em] text-text-secondary border-[0.5px] border-border rounded-lg px-3 py-1.5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
