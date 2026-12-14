"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const FRASE = "Incomodados com a repetição e a falta de inovação no mercado de sapatos masculinos, decidimos criar uma proposta diferente.";

// A Noha: a frase de origem acende palavra por palavra no ritmo da leitura (a rolagem é o leitor).
export default function Origem() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".w", { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "power3.out", scrollTrigger: { trigger: ".frase", start: "top 78%", end: "bottom 42%", scrub: 1 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="historia" aria-labelledby="origem-t" className="px-[5vw] py-[12svh]">
      <h2 id="origem-t" className="text-nota uppercase tracking-[0.2em] text-bronze">A Noha</h2>
      <p className="frase mt-8 max-w-[24ch] font-serif text-titulo font-light leading-[1.1]">
        {FRASE.split(" ").map((w, i) => (
          <span key={i} className="w">{w} </span>
        ))}
      </p>
      <div className="mt-[10svh] grid gap-x-6 gap-y-10 text-corpo leading-relaxed text-tinta/75 md:grid-cols-12 md:items-end">
        <figure className="md:col-span-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/tempo/2015.webp" alt="Caixas de sapato empilhadas na primeira sala da Noha, em Recife" width={616} height={346} loading="lazy" decoding="async" className="w-full max-w-[616px]" />
          <figcaption className="mt-3 text-nota uppercase tracking-[0.16em] text-tinta/70">2015 · O “Galinheiro”</figcaption>
        </figure>
        <div className="grid gap-x-6 gap-y-6 md:col-span-6 lg:grid-cols-2">
        <p>
          Nascemos com os pés no mundo. De uma viagem surgiu a vontade de provocar uma revolução na forma como o homem brasileiro constrói a própria imagem, com calçados e acessórios de design autoral.
        </p>
        <p>
          Inspirados no modo italiano de usar a moda a seu favor, assinamos produtos fabricados no Brasil, com design, personalidade e qualidade internacional. Tudo começou em Recife, numa sala onde se criavam passarinhos.
        </p>
        </div>
      </div>
    </section>
  );
}
