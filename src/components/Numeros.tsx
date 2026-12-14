"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

const NUMS = [
  { n: 20, rotulo: "lojas pelo Brasil" },
  { n: 12, rotulo: "estados" },
  { n: 15, rotulo: "Entre as 15 varejistas com maior potencial de crescimento do país, segundo Endeavor e BrMalls (2019)" },
];

// Em números: cada número conta até o valor real quando a faixa entra na tela (uma vez).
export default function Numeros() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".num").forEach((el, i) => {
          const o = { v: 0 };
          gsap.to(o, {
            v: NUMS[i].n,
            duration: 1.8,
            delay: i * 0.12,
            ease: "expo.out",
            onUpdate: () => void (el.textContent = String(Math.round(o.v))),
            scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
          });
          el.textContent = "0";
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="A Noha em números" className="mx-[5vw] border-y border-tinta/15 py-[10svh]">
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-4 md:[&>li:last-child]:col-span-2">
        {NUMS.map((x) => (
          <li key={x.rotulo}>
            <p className="num font-serif text-numero font-light leading-none tabular-nums text-bronze">
              {x.n}
            </p>
            <p className="mt-4 max-w-[30ch] text-corpo leading-relaxed text-tinta/70">{x.rotulo}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
