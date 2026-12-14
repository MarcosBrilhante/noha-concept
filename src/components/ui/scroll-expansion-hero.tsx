"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Adaptado de 21st.dev "scroll-expansion-hero": mesma API, mas no padrão do projeto.
// Em vez de prender o wheel/touch e chamar window.scrollTo (quebra o Lenis), a seção é fixada
// por ScrollTrigger e a rolagem conduz a expansão. A mídia já fica no tamanho final e é recortada
// (clip-path) de uma janela 300x400 até a tela: anima sem layout e sem ampliar a imagem.

interface ScrollExpandMediaProps {
  mediaType?: "video" | "image";
  mediaSrc: string;
  posterSrc?: string;
  bgImageSrc?: string;
  title?: string;
  date?: string;
  scrollToExpand?: string;
  children?: ReactNode;
  /** Até 8 imagens em volta da janela; a mídia que abre empurra cada uma para fora da tela (só em md+). */
  gallery?: { src: string; alt?: string }[];
}

// Posições (% da tela) em volta da janela central 300x400, e para onde cada uma é empurrada.
const SLOTS = [
  { l: 5, t: 12 }, { l: 21, t: 34 }, { l: 6, t: 60 }, { l: 23, t: 74 },
  { l: 66, t: 9 }, { l: 82, t: 30 }, { l: 67, t: 58 }, { l: 83, t: 74 },
];

const YT = "autoplay=1&mute=1&loop=1&controls=0&showinfo=0&rel=0&disablekb=1&modestbranding=1";
const youtubeSrc = (s: string) =>
  s.includes("embed") ? `${s}${s.includes("?") ? "&" : "?"}${YT}` : `${s.replace("watch?v=", "embed/")}?${YT}&playlist=${s.split("v=")[1]}`;

export default function ScrollExpandMedia({
  mediaType = "video",
  mediaSrc,
  posterSrc,
  bgImageSrc,
  title,
  date,
  scrollToExpand,
  children,
  gallery = [],
}: ScrollExpandMediaProps) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const media = root.current!.querySelector<HTMLElement>(".sem-media")!;
        const janela = () => {
          const x = Math.max(0, (media.offsetWidth - 300) / 2), y = Math.max(0, (media.offsetHeight - 400) / 2);
          return `inset(${y}px ${x}px ${y}px ${x}px round 16px)`;
        };
        gsap
          .timeline({
            defaults: { ease: "power3.inOut" },
            scrollTrigger: { trigger: ".sem-stage", pin: true, start: "top top", end: "+=150%", scrub: 1, invalidateOnRefresh: true },
          })
          .fromTo(media, { clipPath: janela }, { clipPath: "inset(0px 0px 0px 0px round 16px)" }, 0)
          .fromTo(".sem-overlay", { opacity: 1 }, { opacity: 0.25 }, 0)
          .to(".sem-bg", { opacity: 0 }, 0)
          .to(".sem-l", { x: () => -innerWidth }, 0)
          .to(".sem-r", { x: () => innerWidth }, 0)
          .to(".sem-g", {
            x: (i) => (SLOTS[i].l + 6 - 50) * innerWidth * 0.02,
            y: (i) => (SLOTS[i].t + 9 - 50) * innerHeight * 0.02,
            duration: 0.7,
          }, 0);
      });
    },
    { scope: root, dependencies: [mediaType, mediaSrc] },
  );

  const [first = "", ...rest] = (title ?? "").split(" ");
  // Duas camadas na mesma posição: a escura no palco e a clara dentro da janela, recortada junto com a foto.
  const texto = (
    <>
      {title && (
        <h2 className="font-serif text-titulo font-light leading-none">
          <span className="sem-l block">{first}</span>
          <span className="sem-r block italic">{rest.join(" ")}</span>
        </h2>
      )}
      {date && <p className="sem-l mt-6 px-6 text-nota font-medium">{date}</p>}
      {scrollToExpand && <p className="sem-r text-nota font-medium motion-reduce:hidden">{scrollToExpand}</p>}
    </>
  );
  const camada = "absolute left-1/2 top-1/2 flex w-[95vw] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2 text-center";

  return (
    <div ref={root} className="overflow-x-hidden">
      <section className="sem-stage relative h-svh overflow-hidden bg-fundo">
        {bgImageSrc && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={bgImageSrc} alt="" aria-hidden className="sem-bg absolute inset-0 h-full w-full object-cover" />
        )}
        {bgImageSrc && <div aria-hidden className="sem-bg absolute inset-0 bg-black/10" />}

        <div className={`${camada} text-tinta`}>{texto}</div>

        {gallery.slice(0, 8).map((g, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={g.src}
            src={g.src}
            alt={g.alt ?? ""}
            aria-hidden={!g.alt}
            className="sem-g absolute hidden aspect-square w-[12vw] max-w-[220px] rounded-xl object-cover shadow-[0_18px_36px_-8px_rgb(94_58_26/0.28)] md:block motion-reduce:!hidden"
            style={{ left: `${SLOTS[i].l}%`, top: `${SLOTS[i].t}%` }}
          />
        ))}

        <div className="sem-media absolute left-1/2 top-1/2 h-[min(760px,85svh)] w-[min(1550px,95vw)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-cafe">
          {mediaType === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={mediaSrc} fetchPriority="high" alt={title || "Mídia"} className="h-full w-full object-cover will-change-transform" />
          ) : mediaSrc.includes("youtube.com") ? (
            <iframe
              src={youtubeSrc(mediaSrc)}
              title={title || "Vídeo"}
              className="pointer-events-none h-full w-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            />
          ) : (
            <video src={mediaSrc} poster={posterSrc} autoPlay muted loop playsInline preload="auto" disablePictureInPicture disableRemotePlayback className="pointer-events-none h-full w-full object-cover" />
          )}
          <div aria-hidden className="sem-overlay absolute inset-0 bg-cafe/65" />
          <div aria-hidden className={`${camada} text-marfim`}>{texto}</div>
        </div>
      </section>

      {children && <section className="px-[5vw] py-[12svh]">{children}</section>}
    </div>
  );
}
