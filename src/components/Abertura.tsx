"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { lenisRef } from "./SmoothScroll";

// Abertura: a foto de campanha se revela uma vez e o manifesto sobe linha a linha. Depois disso, nada se mexe.
export default function Abertura() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .fromTo(".intro-foto", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8 })
          .fromTo(".intro-l", { y: 0, yPercent: 110 }, { yPercent: 0, duration: 1.4, stagger: 0.09 }, 0.4)
          .fromTo(".intro-sub", { autoAlpha: 0 }, { autoAlpha: 1, duration: 1.2, ease: "power3.out" }, 1.1);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative grid min-h-svh grid-cols-1 md:grid-cols-12">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-[5vw] pt-6 text-[11px] uppercase tracking-[0.18em] sm:text-[12px]">
        <span className="text-marfim/70">Concept</span>
        <span className="pl-[0.4em] text-[15px] tracking-[0.4em]">NOHA</span>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="text-marfim/70 transition-colors duration-200 hover:text-marfim">
          Loja ↗
        </a>
      </header>

      <div className="order-2 flex flex-col justify-end px-[5vw] pb-[10vh] pt-12 md:order-1 md:col-span-6 md:pt-[20vh]">
        <p className="text-[11px] uppercase tracking-[0.2em] text-ouro">Calçados masculinos · Recife, desde 2015</p>
        <h1 className="mt-6 font-serif font-light leading-[1.02]" style={{ fontSize: "clamp(44px, 5.6vw, 100px)" }}>
          <span className="mask"><span className="intro-l block">Nossos pés sabem</span></span>
          <span className="mask"><span className="intro-l block">aonde queremos</span></span>
          <span className="mask"><span className="intro-l block italic text-ouro">chegar.</span></span>
        </h1>
        <div className="intro-sub">
          <p className="mt-8 max-w-[40ch] text-[15px] leading-relaxed text-marfim/70">
            E nos guiam, passo a passo, na direção dos nossos sonhos. A Noha nasceu para transformar a moda masculina com elegância e autenticidade.
          </p>
          <a
            href="#historia"
            onClick={(e) => {
              if (!lenisRef.current) return;
              e.preventDefault();
              lenisRef.current.scrollTo("#historia", { duration: 1.6 });
            }}
            className="mt-10 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-marfim/80 transition-colors duration-200 hover:text-marfim"
          >
            Nossa história <span aria-hidden className="text-ouro">↓</span>
          </a>
        </div>
      </div>

      <div className="intro-foto relative order-1 h-[58svh] md:order-2 md:col-span-6 md:h-auto">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/campanha/kromo.webp" alt="Par de Kromo, couro café e camurça bege, sob a luz de uma janela" width={900} height={1080} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-cafe/70 via-transparent to-cafe/50 md:bg-gradient-to-r md:from-cafe/40 md:to-transparent" />
      </div>
    </section>
  );
}
