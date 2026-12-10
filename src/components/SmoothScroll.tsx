"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap, ScrollTrigger } from "@/lib/gsap";

// Instância única, exposta para quem precisa pausar o scroll (arrasto do Ateliê).
export const lenisRef: { current: Lenis | null } = { current: null };

// The app's single Lenis instance, driven by GSAP's ticker so ScrollTrigger stays in sync.
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Página narrativa: recarregar no meio de um pin deixaria o palco num estado intermediário.
    history.scrollRestoration = "manual";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // syncTouch: Lenis also owns touch scroll. Without it, mobile scroll is native (compositor thread) while
    // ScrollTrigger pins/scrubs on the main thread a frame behind, so pinned sections visibly jump on phones.
    // Touch-only option: wheel/desktop behaviour is unchanged.
    const lenis = new Lenis({ autoRaf: false, smoothWheel: !reduce, syncTouch: !reduce });

    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true, force: true });
    lenis.on("scroll", ScrollTrigger.update);
    // Só em dev: permite que testes de navegador rolem por lenis.scrollTo.
    if (process.env.NODE_ENV !== "production") (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return children;
}
