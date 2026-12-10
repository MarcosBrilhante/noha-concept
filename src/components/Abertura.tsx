"use client";

import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";
import { lenisRef } from "./SmoothScroll";
import { VITRINE, img } from "@/data/vitrine";

// Oito peças da vitrine em volta da janela: a campanha abre e empurra o catálogo para fora.
const GALERIA = ["hype-preto", "kromo-marrom", "enrico-marrom", "malta-offwhite", "stivale-branco", "gran-ravello-cafe", "pacco-caramel", "paolo-marrom"].map((id) => {
  const p = VITRINE.find((v) => v.id === id)!;
  return { src: img(p) };
});

// Abertura: a foto de campanha abre de uma janela até a tela enquanto o slogan se separa; depois vem o manifesto.
export default function Abertura() {
  return (
    <div className="relative">
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-[5vw] pt-6 text-[11px] uppercase tracking-[0.18em] sm:text-[12px]">
        <span className="text-tinta/70">Concept</span>
        <span className="pl-[0.4em] text-[15px] tracking-[0.4em]">NOHA</span>
        <a href="https://www.noha.store/" target="_blank" rel="noopener" className="text-tinta/70 transition-colors duration-200 hover:text-tinta">
          Loja ↗
        </a>
      </header>

      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/img/campanha/venice.webp"
        title="Exclusividade a cada passo."
        date="Calçados masculinos · Recife, desde 2015"
        scrollToExpand="Role para entrar"
        textBlend
        gallery={GALERIA}
      >
        <div className="mx-auto grid w-full max-w-[1300px] gap-12 pt-[8vh] md:grid-cols-12 md:items-center">
          <div className="md:col-span-6">
          <h1 className="font-serif font-light leading-[1.02]" style={{ fontSize: "clamp(44px, 5.6vw, 100px)" }}>
            Nossos pés sabem aonde queremos <span className="italic text-bronze">chegar.</span>
          </h1>
          <p className="mt-8 max-w-[44ch] text-[15px] leading-relaxed text-tinta/70">
            E nos guiam, passo a passo, na direção dos nossos sonhos. A Noha nasceu para transformar a moda masculina com elegância e autenticidade.
          </p>
          <a
            href="#historia"
            onClick={(e) => {
              if (!lenisRef.current) return;
              e.preventDefault();
              lenisRef.current.scrollTo("#historia", { duration: 1.6 });
            }}
            className="mt-10 inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.18em] text-tinta/80 transition-colors duration-200 hover:text-tinta"
          >
            Nossa história <span aria-hidden className="text-bronze">↓</span>
          </a>
          </div>
          <div className="grid grid-cols-2 gap-4 md:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/uso/kromo-marrom.webp" alt="Kromo em camurça marrom, nos pés" width={1200} height={1200} loading="lazy" className="w-full rounded-sm" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/img/uso/zenith.webp" alt="Zenith em camurça bege, sendo calçado" width={1200} height={1200} loading="lazy" className="mt-16 w-full rounded-sm" />
          </div>
        </div>
      </ScrollExpandMedia>
    </div>
  );
}
