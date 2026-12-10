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
          .to(trilho, { x: () => -dist() })
          .fromTo(".barra", { scaleX: 0 }, { scaleX: 1 }, 0);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="tempo-t" className="relative overflow-hidden bg-cafe text-marfim motion-reduce:overflow-visible">
      <div className="flex h-svh flex-col justify-center py-[8vh] motion-reduce:h-auto motion-reduce:py-[14vh]">
        <div className="flex items-end justify-between gap-6 px-[5vw]">
          <h2 id="tempo-t" className="font-serif font-light leading-none" style={{ fontSize: "clamp(36px, 4.6vw, 80px)" }}>
            Nossa história
          </h2>
          <p aria-hidden className="text-[13px] tabular-nums tracking-[0.12em] text-marfim/60 motion-reduce:hidden">
            <span ref={ano} className="text-ouro">2015</span> — 2025
          </p>
        </div>

        <ol className="trilho mt-[6vh] flex w-max gap-[6vw] px-[5vw] motion-reduce:w-auto motion-reduce:flex-col motion-reduce:gap-16">
          {TEMPO.map((m) => (
            <li key={m.ano} className="w-[min(78vw,520px)] shrink-0">
              <p className="font-serif font-light leading-none text-ouro" style={{ fontSize: "clamp(56px, 7vw, 120px)" }}>
                {m.ano}
              </p>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={m.img} alt={m.alt} width={616} height={346} loading="lazy" className="mt-5 aspect-[616/346] w-full rounded-sm object-cover" />
              <h3 className="mt-5 font-serif text-[clamp(22px,2vw,30px)] font-light leading-tight">{m.titulo}</h3>
              <p className="mt-2 max-w-[44ch] text-[14px] leading-relaxed text-marfim/70">{m.texto}</p>
            </li>
          ))}
        </ol>

        <div aria-hidden className="mx-[5vw] mt-[6vh] h-px bg-marfim/15 motion-reduce:hidden">
          <div className="barra h-px origin-left bg-ouro" />
        </div>
      </div>
    </section>
  );
}
