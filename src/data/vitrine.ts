// Produtos e lojas reais da noha.store (vitrine da home e página "Onde encontrar", dez/2026).

export type Produto = { id: string; nome: string; tipo: string; detalhe: string; preco: string; url: string };
const L = "https://www.noha.store/";

export const VITRINE: Produto[] = [
  { id: "hype-preto", nome: "Hype", tipo: "Tênis", detalhe: "Couro premium preto", preco: "R$ 699,90", url: `${L}tenis-masculino-hype-em-couro-premium-preto-003339-p1956` },
  { id: "stivale-branco", nome: "Stivale", tipo: "Tênis", detalhe: "Couro premium branco", preco: "R$ 659,90", url: `${L}tenis-masculino-stivale-em-couro-premium-branco-003162-p989` },
  { id: "kromo-marrom", nome: "Kromo", tipo: "Tênis", detalhe: "Camurça prime marrom", preco: "R$ 699,90", url: `${L}tenis-masculino-kromo-em-camurca-prime-marrom-003641-p4316` },
  { id: "bellucci-marfim", nome: "Bellucci", tipo: "Tênis", detalhe: "Couro premium marfim", preco: "R$ 699,90", url: `${L}tenis-masculino-bellucci-em-couro-premium-marfim-003313-p1721` },
  { id: "gran-ravello-cafe", nome: "Gran Ravello", tipo: "Slip on", detalhe: "Couro floater café", preco: "R$ 599,90", url: `${L}sapato-masculino-slip-on-gran-ravello-em-couro-floater-cafe-003617-p4190` },
  { id: "gallardo-cafe", nome: "Gallardo Massimo", tipo: "Slip on", detalhe: "Couro premium café", preco: "R$ 699,90", url: `${L}sapato-masculino-slip-on-gallardo-massimo-em-couro-premium-cafe-003378-p2208` },
  { id: "enrico-marrom", nome: "Enrico", tipo: "Loafer", detalhe: "Social marrom", preco: "R$ 679,90", url: `${L}sapato-masculino-social-loafer-enrico-marrom-001223-p1918` },
  { id: "paolo-marrom", nome: "Paolo", tipo: "Loafer", detalhe: "Couro premium marrom", preco: "R$ 919,90", url: `${L}sapato-social-loafer-em-couro-premium-paolo-marrom-003317-p1761` },
  { id: "velutto-preto", nome: "Velutto", tipo: "Loafer", detalhe: "Camurça premium preto", preco: "R$ 899,90", url: `${L}sapato-masculino-loafer-em-camurca-premium-velutto-preto-003537-p3721` },
  { id: "malta-offwhite", nome: "Malta", tipo: "Sandália", detalhe: "Offwhite", preco: "R$ 239,90", url: `${L}sandalia-masculina-malta-offwhite-003637-p4267` },
  { id: "venice-azul", nome: "Venice", tipo: "Sandália", detalhe: "Azul", preco: "R$ 299,90", url: `${L}sandalia-masculina-venice-azul-003731-p5070` },
  { id: "pacco-caramel", nome: "Pacco Turttle", tipo: "Óculos", detalhe: "Caramel", preco: "R$ 529,90", url: `${L}oculos-de-sol-pacco-turttle-caramel-003566-p3814` },
];

export const img = (p: Produto) => `/img/vitrine/${p.id}.webp`;

export type Loja = { uf: string; cidade: string; nome: string };
export const LOJAS: Loja[] = [
  { uf: "PE", cidade: "Recife", nome: "Shopping RioMar Recife" },
  { uf: "PE", cidade: "Recife", nome: "Shopping Recife" },
  { uf: "PE", cidade: "Recife", nome: "Plaza Shopping Casa Forte" },
  { uf: "PE", cidade: "Recife", nome: "Noha Conselheiro" },
  { uf: "PE", cidade: "Recife", nome: "Noha Rosa e Silva" },
  { uf: "PE", cidade: "Caruaru", nome: "Caruaru Shopping" },
  { uf: "PE", cidade: "Petrolina", nome: "River Shopping" },
  { uf: "PB", cidade: "João Pessoa", nome: "Shopping Manaíra" },
  { uf: "PB", cidade: "Campina Grande", nome: "Noha Campina Grande" },
  { uf: "RN", cidade: "Natal", nome: "Midway Mall" },
  { uf: "PI", cidade: "Teresina", nome: "Shopping Rio Poty" },
  { uf: "CE", cidade: "Fortaleza", nome: "Iguatemi Fortaleza" },
  { uf: "AL", cidade: "Maceió", nome: "Parque Shopping Maceió" },
  { uf: "SE", cidade: "Aracaju", nome: "RioMar Aracaju" },
  { uf: "BA", cidade: "Salvador", nome: "Shopping da Bahia" },
  { uf: "GO", cidade: "Goiânia", nome: "Goiânia Shopping" },
  { uf: "SP", cidade: "São Paulo", nome: "Shopping Villa Lobos" },
  { uf: "SP", cidade: "São Paulo", nome: "Plaza Sul Shopping" },
  { uf: "SP", cidade: "São Paulo", nome: "Continental Shopping" },
  { uf: "SC", cidade: "Balneário Camboriú", nome: "Balneário Shopping" },
];
