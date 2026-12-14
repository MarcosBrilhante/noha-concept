"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Manifesto "O homem moderno" (texto da noha.store). A foto se revela enquanto a seção sobe.
export default function HomemModerno() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".hm-cortina", { y: (_, el: HTMLElement) => -el.offsetHeight, snap: { y: 1 }, ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 25%", scrub: 1, invalidateOnRefresh: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hm-t" className="grid gap-x-6 gap-y-12 px-[5vw] py-[12svh] md:grid-cols-12 md:items-center">
      <div className="relative overflow-hidden md:col-span-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/uso/walker.webp" alt="Loafer Walker em couro café, nos pés" width={1200} height={1200} loading="lazy" decoding="async" className="w-full" />
        {/* Cortina da cor do fundo: sobe e revela a foto (mais leve que animar clip-path). */}
        <div aria-hidden className="hm-cortina absolute inset-x-0 top-0 h-[30%] bg-fundo motion-reduce:hidden" />
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="text-nota uppercase tracking-[0.2em] text-bronze">Manifesto</p>
        <h2 id="hm-t" className="mt-6 font-serif text-titulo font-light leading-none">
          O homem moderno
        </h2>
        <p className="mt-8 max-w-[46ch] text-corpo leading-relaxed text-tinta/75">
          Entende que sua imagem é também uma forma de comunicação. Sabe que o que veste fala sobre quem ele é: suas escolhas, valores e aspirações.
        </p>
        <blockquote className="citacao mt-10 max-w-[24ch] font-serif text-sub italic leading-snug">
          Não se trata de seguir padrões, mas de criar os seus.
        </blockquote>
        <p className="mt-10 max-w-[46ch] text-corpo leading-relaxed text-tinta/75">
          Elegante sem esforço, confiante sem excessos, contemporâneo sem perder sua essência. É com ele em mente que a Noha existe.
        </p>
      </div>
    </section>
  );
}
