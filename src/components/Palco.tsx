"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { KROMO, KROMO_PRECO } from "@/data/kromo";
import { snapIndex } from "@/lib/snap";
import AtelieRail from "./AtelieRail";
import { lenisRef } from "./SmoothScroll";

// Pontos do Feitio, em % da caixa do sapato café (recorte 1600x800, sapato centralizado e apoiado na base).
const PONTOS = [
  { id: "elastico", x: 58, y: 47, titulo: "Elástico no lugar do cadarço", texto: "Calça e tira sem amarrar. É o detalhe que define o Kromo." },
  { id: "sola", x: 50, y: 88, titulo: "Solado em TR emborrachado", texto: "Conforto, flexibilidade e resistência ao desgaste." },
  { id: "couro", x: 34, y: 62, titulo: "Couro prime", texto: "Também em camurça prime, em cinco cores." },
];
const ZOOM = 2.1;
const CAFE = KROMO.findIndex((v) => v.id === "cafe");

export default function Palco() {
  const root = useRef<HTMLElement>(null);
  const shoes = useRef<(HTMLImageElement | null)[]>([]);
  const [active, setActive] = useState(CAFE);
  const camDrag = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const ui = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; start: number; on: boolean } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Estados iniciais das fases seguintes (no movimento reduzido tudo fica visível, empilhado).
        gsap.set(".tex", { clipPath: "circle(0% at 50% 52%)" });
        gsap.set(".tex-couro", { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set([".lab-camurca", ".lab-couro", ".lab-feitio", ".nota", ".au"], { yPercent: 140 });
        gsap.set(".cam", { scale: 1.5, autoAlpha: 0 });
        gsap.set(".ponto", { scale: 0 });

        const tl = gsap.timeline({
          defaults: { ease: "power3.inOut", duration: 1 },
          scrollTrigger: { trigger: root.current, pin: true, start: "top top", end: "+=900%", scrub: 1, invalidateOnRefresh: true },
        });

        // Abertura → os laterais saem pelas bordas, o marrom fica e cresce.
        tl.to(".hl", { yPercent: -140, stagger: 0.06, ease: "power3.in", duration: 0.6 })
          .to(".s-left", { xPercent: -160 }, 0)
          .to(".s-right", { xPercent: 160 }, 0)
          .to(".ghost", { opacity: 0, duration: 0.6 }, 0)
          // Matéria → o sapato cresce até a camurça virar a tela.
          .to(".s-center", { scale: 7, transformOrigin: "42% 50%", ease: "expo.in", duration: 1.2 }, 0.7)
          .to(".tex", { clipPath: "circle(80% at 50% 52%)", ease: "expo.inOut", duration: 1 }, 1.2)
          .set(".s-center", { autoAlpha: 0 }, 2.25) // já coberto pela textura; senão fica atrás das fases seguintes
          .to(".lab-camurca", { yPercent: 0, ease: "expo.out", duration: 0.6 }, 1.8)
          // A camurça dá lugar ao couro (varredura de baixo para cima).
          .to(".lab-camurca", { yPercent: -140, ease: "power3.in", duration: 0.4 }, 2.8)
          .to(".tex-couro", { clipPath: "inset(0% 0% 0% 0%)", ease: "expo.inOut", duration: 1 }, 2.8)
          .to(".lab-couro", { yPercent: 0, ease: "expo.out", duration: 0.6 }, 3.4)
          // O couro se contrai no próprio sapato de couro: começa o Feitio.
          .to(".lab-couro", { yPercent: -140, ease: "power3.in", duration: 0.4 }, 4.3)
          .to(".tex", { clipPath: "circle(0% at 50% 52%)", ease: "expo.inOut", duration: 1 }, 4.4)
          .to(".cam", { scale: 1, autoAlpha: 1, ease: "expo.out", duration: 1 }, 4.9)
          .to(".lab-feitio", { yPercent: 0, ease: "expo.out", duration: 0.6 }, 5.2);

        // Feitio → a câmera vai a cada ponto e volta.
        let t = 5.8;
        PONTOS.forEach((p, i) => {
          tl.to(".cam", { scale: ZOOM, xPercent: (50 - p.x) * ZOOM, yPercent: (50 - p.y) * ZOOM, duration: 0.9 }, t)
            .to(`.ponto-${i}`, { scale: 1, ease: "expo.out", duration: 0.5 }, t + 0.5)
            .to(`.nota-${i}`, { yPercent: 0, ease: "expo.out", duration: 0.6 }, t + 0.5)
            .to(`.nota-${i}`, { yPercent: -140, ease: "power3.in", duration: 0.4 }, t + 1.6);
          t += 1.9;
        });

        // Ateliê → a câmera recua e o mesmo sapato vira vitrine de cores.
        tl.to(".cam", { scale: 0.84, xPercent: 0, yPercent: -16, duration: 0.9 }, t)
          .to(".ponto", { scale: 0, duration: 0.4 }, t)
          .to(".lab-feitio", { yPercent: -140, ease: "power3.in", duration: 0.4 }, t)
          .to(".au", { yPercent: 0, ease: "expo.out", duration: 0.7, stagger: 0.06 }, t + 0.5)
          .to({}, { duration: 1.6 }); // pausa para interagir antes de soltar o pin

        // Arrasto e controles do Ateliê só existem na fase do Ateliê (fora dela não trocam cor nem recebem foco).
        const sync = () => {
          const on = tl.time() >= t;
          wrap.current!.style.pointerEvents = on ? "" : "none";
          ui.current!.inert = !on;
        };
        tl.eventCallback("onUpdate", sync);
        sync();
        return () => {
          wrap.current!.style.pointerEvents = "";
          ui.current!.inert = false;
        };
      });
    },
    { scope: root },
  );

  // Troca de cor: o mesmo objeto muda de material (crossfade só entre recortes alinhados).
  useEffect(() => {
    shoes.current.forEach((img, i) => {
      if (img) gsap.to(img, { opacity: i === active ? 1 : 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
    });
  }, [active]);

  const onDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, y: e.clientY, start: active, on: false };
  };
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    if (e.buttons === 0) return onUp(); // soltou fora da área sem ter virado arrasto
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    // Só vira arrasto depois de 8px e se for mais horizontal que vertical; senão o scroll da página segue.
    if (!d.on && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
      d.on = true;
      lenisRef.current?.stop(); // senão o syncTouch do Lenis rola o pin junto com o arrasto
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (!d.on) return;
    const step = Math.min(140, innerWidth / 8);
    setActive(snapIndex(dx, d.start, step, KROMO.length));
    gsap.set(camDrag.current, { x: dx * 0.15 });
  };
  const onUp = () => {
    if (drag.current?.on) {
      gsap.to(camDrag.current, { x: 0, duration: 0.6, ease: "expo.out" });
      lenisRef.current?.start();
    }
    drag.current = null;
  };

  const v = KROMO[active];
  const layer = "absolute inset-0 motion-reduce:relative motion-reduce:min-h-svh";

  return (
    <section ref={root} aria-label="Kromo: abertura, matéria, feitio e ateliê de cor" className="relative h-svh overflow-hidden bg-cafe motion-reduce:h-auto">
      {/* Abertura */}
      <div className={`${layer} flex flex-col items-center`}>
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-[46%] h-[70vh] w-screen -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(196,154,108,0.2),transparent)]" />
        <header className="relative z-20 flex w-full items-center justify-between px-[5vw] pt-6 text-[11px] uppercase tracking-[0.18em] sm:text-[12px]">
          <span className="text-marfim/60">Concept</span>
          <span className="pl-[0.4em] text-[15px] tracking-[0.4em]">NOHA</span>
          <a href="https://www.noha.store/" target="_blank" rel="noopener" className="text-marfim/60 transition-colors duration-200 hover:text-marfim">
            Loja ↗
          </a>
        </header>
        <p aria-hidden className="ghost pointer-events-none absolute top-[16vh] select-none font-serif font-light leading-none text-marfim/[0.05]" style={{ fontSize: "34vw" }}>
          NOHA
        </p>
        <div className="relative z-10 mt-[26vh] flex items-end justify-center sm:mt-[16vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/kromo/offwhite.webp" alt="Kromo em camurça prime offwhite" width={1600} height={800} className="s-left w-[48vw] max-w-[800px] translate-x-[30%] drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)] sm:w-[34vw] sm:translate-x-[10%]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/kromo/marrom.webp" alt="Kromo em camurça prime marrom" width={1600} height={800} className="s-center relative z-10 w-[70vw] max-w-[900px] drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)] sm:w-[42vw]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/kromo/cafe.webp" alt="Kromo em couro café" width={1600} height={800} className="s-right w-[48vw] max-w-[800px] -translate-x-[30%] drop-shadow-[0_40px_40px_rgba(0,0,0,0.5)] sm:w-[34vw] sm:-translate-x-[10%]" />
        </div>
        <h1 className="relative z-10 mt-[6vh] text-center font-serif sm:mt-[4vh] font-light leading-[0.95]" style={{ fontSize: "clamp(44px, 6.4vw, 112px)" }}>
          <span className="mask"><span className="hl block">Exclusividade</span></span>
          <span className="mask"><span className="hl block italic text-ouro">a cada passo.</span></span>
        </h1>
        <p className="mask relative z-10 mt-5 px-6 text-center text-[13px] text-marfim/60">
          <span className="hl block">Kromo. Couro café, camurça prime marrom e offwhite.</span>
        </p>
      </div>

      {/* Matéria */}
      <div className={`tex ${layer} motion-reduce:grid motion-reduce:grid-cols-1 sm:motion-reduce:grid-cols-2`}>
        <figure className="absolute inset-0 motion-reduce:relative motion-reduce:h-[70svh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/materia/camurca.webp" alt="Camurça prime marrom em close, com o logo NOHA" className="h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-cafe/80 via-transparent to-cafe/40" />
          <figcaption className="absolute bottom-[8vh] left-[5vw] font-serif font-light leading-none" style={{ fontSize: "clamp(48px, 9vw, 160px)" }}>
            <span className="mask"><span className="lab-camurca block">Camurça prime</span></span>
          </figcaption>
        </figure>
        <figure className="tex-couro absolute inset-0 motion-reduce:relative motion-reduce:h-[70svh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/materia/couro.webp" alt="Couro café em close" className="h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-cafe/80 via-transparent to-cafe/40" />
          <figcaption className="absolute bottom-[8vh] left-[5vw] font-serif font-light italic leading-none" style={{ fontSize: "clamp(48px, 9vw, 160px)" }}>
            <span className="mask"><span className="lab-couro block">Couro</span></span>
          </figcaption>
        </figure>
      </div>

      {/* Feitio + Ateliê: o mesmo sapato */}
      <div className={`${layer} pointer-events-none`}>
        <p className="absolute left-[5vw] top-[12vh] motion-reduce:relative motion-reduce:left-auto motion-reduce:top-auto motion-reduce:px-[5vw] motion-reduce:pt-24 text-[11px] uppercase tracking-[0.18em] text-marfim/60 sm:top-[10vh]">
          <span className="mask"><span className="lab-feitio block">Feitio</span></span>
        </p>

        <div
          ref={wrap}
          className="cam-wrap pointer-events-auto absolute left-1/2 top-[44%] w-[min(86vw,150svh)] max-w-[1100px] -translate-x-1/2 -translate-y-1/2 touch-pan-y select-none sm:w-[min(62vw,100svh)] [@media(max-height:500px)]:top-[30%] [@media(max-height:500px)]:w-[min(62vw,75svh)] motion-reduce:relative motion-reduce:left-auto motion-reduce:top-auto motion-reduce:mx-auto motion-reduce:my-12 motion-reduce:translate-x-0 motion-reduce:translate-y-0"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        >
          <div ref={camDrag}>
            <div className="cam relative aspect-[2/1]">
              {KROMO.map((k, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={k.id}
                  ref={(el) => { shoes.current[i] = el; }}
                  src={k.img}
                  alt={i === active ? `Kromo ${k.nome}, ${k.material}` : ""}
                  aria-hidden={i !== active}
                  draggable={false}
                  width={1600}
                  height={800}
                  className="absolute inset-0 h-full w-full drop-shadow-[0_40px_40px_rgba(0,0,0,0.55)]"
                  style={{ opacity: i === CAFE ? 1 : 0 }}
                />
              ))}
              {/* Luz que separa o preto do fundo escuro. */}
              <div aria-hidden className="pointer-events-none absolute inset-[-20%] -z-10 rounded-[50%] bg-[radial-gradient(closest-side,rgba(236,227,212,0.1),transparent)]" />
              {PONTOS.map((p, i) => (
                <span
                  key={p.id}
                  aria-hidden
                  className={`ponto ponto-${i} absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ouro bg-ouro/30`}
                  style={{ left: `${p.x}%`, top: `${p.y}%` }}
                />
              ))}
            </div>
          </div>
        </div>

        <ol className="absolute left-[5vw] top-[17vh] motion-reduce:relative motion-reduce:top-auto motion-reduce:left-auto motion-reduce:mx-[5vw] motion-reduce:space-y-6 sm:right-auto">
          {PONTOS.map((p, i) => (
            <li key={p.id} className="absolute left-0 top-0 w-[min(34ch,88vw)] motion-reduce:relative">
              <span className="mask">
                <span className={`nota nota-${i} block`}>
                  <span className="block font-serif text-[clamp(26px,3vw,44px)] font-light leading-tight">{p.titulo}</span>
                  <span className="mt-2 block text-[14px] text-marfim/65">{p.texto}</span>
                </span>
              </span>
            </li>
          ))}
        </ol>

        {/* Ateliê de cor */}
        <div ref={ui} className="pointer-events-auto absolute inset-x-[5vw] bottom-[6vh] flex flex-col items-center gap-5 [@media(max-height:500px)]:gap-2 motion-reduce:relative motion-reduce:inset-auto motion-reduce:py-16">
          <div className="mask text-center">
            <p className="au font-serif font-light leading-none" style={{ fontSize: "clamp(36px, 4.4vw, 72px)" }}>
              Kromo <span className="italic text-ouro">{v.nome}</span>
            </p>
          </div>
          <p className="mask text-[13px] text-marfim/65">
            <span className="au block" aria-live="polite">
              <span className="sr-only">Kromo {v.nome}: </span>
              {v.material === "couro" ? "Couro prime" : "Camurça prime"} · {KROMO_PRECO}
            </span>
          </p>
          <div className="mask p-1">
            <div className="au">
              <AtelieRail active={active} onChange={setActive} />
            </div>
          </div>
          <p className="mask -mt-2 text-[11px] [@media(max-height:500px)]:hidden! uppercase tracking-[0.18em] text-marfim/45">
            <span className="au block">Arraste o sapato ou escolha a cor</span>
          </p>
          <div className="mask">
            <div className="au">
            <a
              href={v.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 rounded-full bg-marfim px-6 py-3 text-[14px] font-medium text-cafe transition-[scale] duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ouro"
            >
              Ver na loja <span aria-hidden>↗</span>
            </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
