"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { TEMPO } from "@/data/marca";

// Linha do tempo: o único trecho fixo da página. A rolagem vertical anda pelos anos na horizontal.
export default function LinhaDoTempo() {
  const root = useRef<HTMLElement>(null);
  const ano = useRef<HTMLSpanElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const trilho = root.current!.querySelector<HTMLElement>(".trilho")!;
        const dist = () => Math.max(0, trilho.scrollWidth - innerWidth);
        gsap
          .timeline({
            defaults: { ease: "power3.inOut" },
            scrollTrigger: {
              trigger: root.current,
              pin: true,
              start: "top top",
              end: () => `+=${dist()}`,
              scrub: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                ano.current!.textContent = TEMPO[Math.round(self.progress * (TEMPO.length - 1))].ano;
              },
            },
          })
          // Pixel inteiro: borda fracionada faz a GPU compilar um shader no meio da rolagem (1 quadro de ~50ms).
          .to(trilho, { x: () => -dist(), snap: { x: 1 } })
          .fromTo(".barra", { x: () => -innerWidth * 0.9 }, { x: 0, snap: { x: 1 } }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="tempo-t" className="relative overflow-hidden bg-cafe text-marfim motion-reduce:overflow-visible">
      <div className="flex h-svh flex-col justify-center py-[8svh] motion-reduce:h-auto motion-reduce:py-[14svh]">
        <div className="flex items-end justify-between gap-6 px-[5vw]">
          <h2 id="tempo-t" className="font-serif text-titulo font-light leading-none">
            Nossa história
          </h2>
          <p aria-hidden className="text-nota tabular-nums tracking-[0.12em] text-marfim/70 motion-reduce:hidden">
            <span ref={ano} className="text-ouro">2015</span> a 2025
          </p>
        </div>

        <ol className="trilho mt-[6svh] flex w-max gap-[6vw] px-[5vw] motion-reduce:w-auto motion-reduce:flex-col motion-reduce:gap-16">
          {TEMPO.map((m) => (
            <li key={m.ano} className="w-[min(78vw,520px)] shrink-0">
              <p className="font-serif text-numero font-light leading-none text-ouro">
                {m.ano}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.img} alt={m.alt} width={616} height={346} fetchPriority="low" decoding="async" className="mt-5 aspect-[616/346] w-full object-cover" />
              <h3 className="mt-5 font-serif text-sub leading-tight">{m.titulo}</h3>
              <p className="mt-2 max-w-[44ch] text-corpo leading-relaxed text-marfim/70">{m.texto}</p>
            </li>
          ))}
        </ol>

        <div aria-hidden className="mx-[5vw] mt-[6svh] h-px overflow-hidden bg-marfim/15 motion-reduce:hidden">
          <div className="barra h-px bg-ouro" />
        </div>
      </div>
    </section>
  );
}
