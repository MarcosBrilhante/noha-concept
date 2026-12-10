export type KromoVariant = {
  id: string;
  nome: string;
  material: "camurça prime" | "couro";
  hex: string;
  img: string;
  url: string;
};

const L = "https://www.noha.store/";

// Ordem do trilho de cores no Ateliê. Preço igual em todas: R$ 699,90.
export const KROMO: KromoVariant[] = [
  { id: "cinza", nome: "Cinza", material: "camurça prime", hex: "#7d7771", img: "/img/kromo/cinza.webp", url: `${L}tenis-masculino-kromo-em-camurca-prime-cinza-003531-p3588` },
  { id: "marrom", nome: "Marrom", material: "camurça prime", hex: "#9a6232", img: "/img/kromo/marrom.webp", url: `${L}tenis-masculino-kromo-em-camurca-prime-marrom-003641-p4316` },
  { id: "bege", nome: "Bege", material: "camurça prime", hex: "#c9c2b6", img: "/img/kromo/bege.webp", url: `${L}tenis-masculino-kromo-em-camurca-prime-bege-003722-p4982` },
  { id: "preto", nome: "Preto", material: "camurça prime", hex: "#1c1b1a", img: "/img/kromo/preto.webp", url: `${L}kromo-preto-tenis-003532-p3598` },
  { id: "offwhite", nome: "Offwhite", material: "camurça prime", hex: "#e6e1d6", img: "/img/kromo/offwhite.webp", url: `${L}tenis-masculino-kromo-em-camurca-prime-offwhite-003490-p3311` },
  { id: "cafe", nome: "Café", material: "couro", hex: "#4a2a20", img: "/img/kromo/cafe.webp", url: `${L}tenis-masculino-kromo-em-couro-prime-cafe-003721-p4983` },
];

export const KROMO_PRECO = "R$ 699,90";
