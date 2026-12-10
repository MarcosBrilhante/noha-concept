"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { COLECAO } from "@/data/colecao";

// Coleção: uma peça por linha. Cada linha se desdobra (clip-path) conforme entra, como um mapa abrindo.
export default function Colecao() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".linha").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: 1 } },
          );
          gsap.fromTo(el.querySelector(".peca"), { yPercent: 18 }, { yPercent: 0, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%", end: "top 35%", scrub: 1 } });
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="colecao-titulo" className="px-[5vw] py-[18vh]">
      <header className="mb-[8vh] flex items-end justify-between gap-6 border-b border-marfim/15 pb-6">
        <h2 id="colecao-titulo" className="font-serif font-light leading-none" style={{ fontSize: "clamp(40px, 6vw, 104px)" }}>
          A coleção
        </h2>
        <p className="max-w-[30ch] text-right text-[13px] text-marfim/60">Uma peça de cada linha. O resto mora na loja.</p>
      </header>

      <ol className="divide-y divide-marfim/15">
        {COLECAO.map((p, i) => (
          <li key={p.nome} className="linha">
            <a
              href={p.url}
              target="_blank"
              rel="noopener"
              className="group grid grid-cols-1 items-center gap-6 py-10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ouro md:grid-cols-12 md:gap-8"
            >
              <span className="text-[12px] uppercase tracking-[0.18em] text-marfim/50 md:col-span-2">
                0{i + 1} · {p.categoria}
              </span>
              <span className="md:col-span-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.img} alt={`${p.nome}, ${p.material}`} width={1600} height={800} loading="lazy" className="peca w-full drop-shadow-[0_30px_30px_rgba(0,0,0,0.45)] transition-[translate] duration-300 ease-out group-hover:-translate-y-1" />
              </span>
              <span className="md:col-span-3">
                <span className="block font-serif text-[clamp(28px,3vw,48px)] font-light leading-tight">{p.nome}</span>
                <span className="mt-1 block text-[14px] text-marfim/60">{p.material}</span>
                <span className="mt-4 flex items-center gap-3 text-[14px]">
                  <span className="tabular-nums">{p.preco}</span>
                  <span aria-hidden className="text-ouro transition-transform duration-200 ease-out group-hover:translate-x-1">→</span>
                </span>
              </span>
              <span className="hidden overflow-hidden rounded-sm md:col-span-2 md:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.uso} alt="" loading="lazy" className="aspect-[3/4] w-full object-cover opacity-80 grayscale-[0.3] transition-[opacity,filter] duration-300 group-hover:opacity-100 group-hover:grayscale-0" />
              </span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
