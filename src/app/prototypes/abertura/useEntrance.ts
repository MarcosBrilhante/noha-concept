"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Entrada única: linhas sobem da máscara (.l), o sapato chega por último (.shoe), metadados por fim (.meta).
export function useEntrance() {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(".l", { yPercent: 140, duration: 1.2, stagger: 0.09 })
          .from(".shoe", { xPercent: 18, opacity: 0, duration: 1.6, stagger: 0.14 }, 0.35)
          .from(".meta", { yPercent: 140, duration: 0.9, stagger: 0.05 }, 0.9);
      });
    },
    { scope },
  );
  return scope;
}
