"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { KROMO } from "@/data/kromo";

// Trilho de cores. O indicador é uma faixa recortada (clip-path) cujas bordas andam em tempos diferentes:
// a borda que vai na frente chega antes e a de trás alcança depois, então o indicador estica e encolhe (ref. oneshape).
export default function AtelieRail({ active, onChange }: { active: number; onChange: (i: number) => void }) {
  const rail = useRef<HTMLDivElement>(null);
  const ind = useRef<HTMLSpanElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const prev = useRef(active);

  // Os botões mudam de tamanho no breakpoint sm: remede sem animar.
  useLayoutEffect(() => {
    const r = rail.current;
    if (!r) return;
    const ro = new ResizeObserver(() => {
      const b = btns.current[prev.current];
      if (b && ind.current) gsap.set(ind.current, { "--l": `${b.offsetLeft}px`, "--r": `${r.offsetWidth - b.offsetLeft - b.offsetWidth}px` });
    });
    ro.observe(r);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const r = rail.current, el = ind.current, b = btns.current[active];
    if (!r || !el || !b) return;
    const l = b.offsetLeft, rr = r.offsetWidth - b.offsetLeft - b.offsetWidth;
    const forward = active > prev.current;
    const first = prev.current === active; // primeira medição: sem animação
    prev.current = active;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (first || reduce) return void gsap.set(el, { "--l": `${l}px`, "--r": `${rr}px` });
    gsap.to(el, { "--l": `${l}px`, duration: forward ? 0.55 : 0.32, ease: "expo.out", overwrite: "auto" });
    gsap.to(el, { "--r": `${rr}px`, duration: forward ? 0.32 : 0.55, ease: "expo.out", overwrite: "auto" });
  }, [active]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      const i = e.key === "Home" ? 0 : KROMO.length - 1;
      onChange(i);
      return void btns.current[i]?.focus();
    }
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const next = (active + d + KROMO.length) % KROMO.length;
    onChange(next);
    btns.current[next]?.focus();
  };

  return (
    <div ref={rail} role="radiogroup" aria-label="Cor do Kromo" onKeyDown={onKey} className="relative flex gap-1 rounded-full bg-marfim/[0.06] p-1">
      <span
        ref={ind}
        aria-hidden
        className="pointer-events-none absolute inset-1 rounded-full bg-marfim/[0.12]"
        style={{ clipPath: "inset(0 var(--r, 100%) 0 var(--l, 0) round 999px)" }}
      />
      {KROMO.map((v, i) => (
        <button
          key={v.id}
          ref={(el) => { btns.current[i] = el; }}
          role="radio"
          aria-checked={i === active}
          aria-label={`${v.nome}, ${v.material}`}
          tabIndex={i === active ? 0 : -1}
          onClick={() => onChange(i)}
          className="relative grid h-10 w-10 place-items-center rounded-full transition-transform duration-150 active:scale-[0.94] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ouro sm:h-11 sm:w-11"
        >
          <span className="h-4 w-4 rounded-full ring-1 ring-marfim/25" style={{ background: v.hex }} />
        </button>
      ))}
    </div>
  );
}
