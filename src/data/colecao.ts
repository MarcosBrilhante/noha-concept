export type Peca = {
  categoria: "Tênis" | "Slip on" | "Loafer" | "Sandália";
  nome: string;
  material: string;
  preco: string;
  img: string;
  uso: string;
  url: string;
};

const L = "https://www.noha.store/";

export const COLECAO: Peca[] = [
  { categoria: "Tênis", nome: "Zenith", material: "Camurça premium bege", preco: "R$ 959,90", img: "/img/colecao/zenith.webp", uso: "/img/uso/zenith.webp", url: `${L}tenis-masculino-zenith-em-camurca-premium-bege-003714-p4942` },
  { categoria: "Slip on", nome: "Gallardo Massimo", material: "Camurça prime cinza, sola branca", preco: "R$ 699,90", img: "/img/colecao/gallardo.webp", uso: "/img/uso/gallardo.webp", url: `${L}sapato-masculino-slip-on-em-camurca-prime-cinza-sola-branca-gallardo-massimo-003499-p3392` },
  { categoria: "Loafer", nome: "Walker", material: "Couro premium café", preco: "R$ 879,90", img: "/img/colecao/walker.webp", uso: "/img/uso/walker.webp", url: `${L}sapato-social-casual-masculino-loafer-em-couro-premium-cafe-walker-003713-p4972` },
  { categoria: "Sandália", nome: "Venice", material: "Offwhite", preco: "R$ 299,90", img: "/img/colecao/venice.webp", uso: "/img/uso/venice.webp", url: `${L}sandalia-masculina-venice-offwhite-003730-p5071` },
];
