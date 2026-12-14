import type { Metadata } from "next";
import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

export const metadata: Metadata = { title: "Demo: hero de expansão", robots: { index: false } };

// Demo do hero de expansão com as fotos da Noha (a campanha Venice tem 1920px: expande sem ampliar).
export default function Demo() {
  return (
    <main>
      <ScrollExpandMedia
        mediaType="image"
        mediaSrc="/img/campanha/venice.webp"
        title="Exclusividade a cada passo."
        date="Noha · Recife, desde 2015"
        scrollToExpand="Role para expandir"
      >
        <div className="max-w-3xl">
          <h2 className="font-serif text-titulo font-light leading-[1.02]">Nascemos com os pés no mundo.</h2>
          <p className="mt-6 text-corpo leading-relaxed text-tinta/75">
            De uma viagem surgiu a vontade de provocar uma revolução na forma como o homem brasileiro constrói a própria imagem, com calçados e acessórios de design autoral.
          </p>
        </div>
      </ScrollExpandMedia>
    </main>
  );
}
