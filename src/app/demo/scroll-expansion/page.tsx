import ScrollExpandMedia from "@/components/ui/scroll-expansion-hero";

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
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-[clamp(28px,3vw,44px)] font-light">Nascemos com os pés no mundo.</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-marfim/75">
            De uma viagem surgiu a vontade de provocar uma revolução na forma como o homem brasileiro constrói a própria imagem, com calçados e acessórios de design autoral.
          </p>
        </div>
      </ScrollExpandMedia>
    </main>
  );
}
