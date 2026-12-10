"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Manifesto "O homem moderno" (texto da noha.store). A foto se revela enquanto a seção sobe.
export default function HomemModerno() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".hm-foto", { clipPath: "inset(30% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power3.out", scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 25%", scrub: 1 } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hm-t" className="grid gap-12 px-[5vw] py-[12vh] md:grid-cols-12 md:items-center">
      <div className="hm-foto overflow-hidden rounded-sm md:col-span-5">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/uso/walker.webp" alt="Loafer Walker em couro café, nos pés" width={1200} height={1200} loading="lazy" className="w-full" />
      </div>
      <div className="md:col-span-6 md:col-start-7">
        <p className="text-[11px] uppercase tracking-[0.2em] text-bronze">Manifesto</p>
        <h2 id="hm-t" className="mt-6 font-serif font-light leading-none" style={{ fontSize: "clamp(40px, 5vw, 88px)" }}>
          O homem moderno
        </h2>
        <p className="mt-8 max-w-[46ch] text-[15px] leading-relaxed text-tinta/75">
          Entende que sua imagem é também uma forma de comunicação. Sabe que o que veste fala sobre quem ele é: suas escolhas, valores e aspirações.
        </p>
        <blockquote className="mt-10 border-l border-bronze/60 pl-6 font-serif font-light italic leading-snug text-tinta" style={{ fontSize: "clamp(24px, 2.4vw, 38px)" }}>
          Não se trata de seguir padrões, mas de criar os seus.
        </blockquote>
        <p className="mt-10 max-w-[46ch] text-[15px] leading-relaxed text-tinta/75">
          Elegante sem esforço, confiante sem excessos, contemporâneo sem perder sua essência. É com ele em mente que a Noha existe.
        </p>
      </div>
    </section>
  );
}
