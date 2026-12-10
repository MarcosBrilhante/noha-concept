"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Campanha: foto real em tela cheia, tingida na paleta. Só a foto se move (leve parallax), o texto fica.
export default function Campanha() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(".foto", { yPercent: -8 }, { yPercent: 8, ease: "power3.inOut", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 } });
      });
    },
    { scope: root },
  );
  return (
    <section ref={root} aria-label="Campanha Venice" className="relative h-[85svh] overflow-hidden md:h-[50vw] md:max-h-[85svh]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/img/campanha/venice.webp" alt="Sandálias Venice nos pés, sobre areia" loading="lazy" className="foto absolute inset-0 h-[116%] w-full -translate-y-[8%] object-cover" />
      <div aria-hidden className="absolute inset-0 bg-cafe mix-blend-color opacity-35" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-cafe via-cafe/10 to-transparent" />
      <div className="absolute bottom-[8vh] left-[5vw] right-[5vw] flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-serif font-light leading-none" style={{ fontSize: "clamp(56px, 10vw, 180px)" }}>
          Venice<span className="text-ouro">.</span>
        </h2>
        <a href="https://www.noha.store/sandalia-masculina-venice-offwhite-003730-p5071" target="_blank" rel="noopener" className="rounded-full border border-marfim/40 px-6 py-3 text-[14px] transition-colors duration-200 hover:border-marfim hover:bg-marfim hover:text-cafe">
          Conhecer a sandália ↗
        </a>
      </div>
    </section>
  );
}
