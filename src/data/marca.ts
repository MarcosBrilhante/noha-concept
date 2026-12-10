// Tudo aqui vem da noha.store (página "Sobre a Noha" e vitrine). Não inventar fatos.

export type Marco = { ano: string; titulo: string; texto: string; img: string; alt: string };

export const TEMPO: Marco[] = [
  { ano: "2015", titulo: "O famoso “Galinheiro”", texto: "Ainda sem loja, chegam a Recife os primeiros pares. Os sócios guardam os produtos numa antiga sala onde eram criados passarinhos.", img: "/img/tempo/2015.webp", alt: "Caixas de sapato empilhadas na primeira sala da Noha" },
  { ano: "2016", titulo: "O convite", texto: "O RioMar Recife convida a Noha para abrir sua primeira loja em shopping. No primeiro mês, vira a marca de calçados masculinos que mais vende no mall.", img: "/img/tempo/2016.webp", alt: "Interior da primeira loja Noha no RioMar Recife" },
  { ano: "2017", titulo: "Primeira loja fora do estado", texto: "Em abril, a Noha chega ao Midway Mall, em Natal (RN). Primeiro passo da expansão nacional.", img: "/img/tempo/2017.webp", alt: "Os sócios da Noha" },
  { ano: "2018", titulo: "A primeira franquia", texto: "Abre a franquia de Teresina (PI), que com um ano de funcionamento alcança 3.000 vendas.", img: "/img/tempo/2018.webp", alt: "Recorte de jornal: DNA da Noha Shoes para franqueados" },
  { ano: "2019", titulo: "Novos limites", texto: "Endeavor e BrMalls elegem a Noha uma das 15 varejistas com maior potencial de crescimento do país.", img: "/img/tempo/2019.webp", alt: "Recorte de notícia: DNA pernambucano em destaque no cenário varejista nacional" },
  { ano: "2020", titulo: "Dois dígitos", texto: "A Noha passa de 10 lojas pelo Brasil.", img: "/img/tempo/2020.webp", alt: "Interior de loja Noha" },
  { ano: "2021", titulo: "Chegamos ao Sul", texto: "Primeiras lojas na região Sul, em Balneário Camboriú e Joinville (SC).", img: "/img/tempo/2021.webp", alt: "Fachada de loja Noha" },
  { ano: "2024", titulo: "Progresso constante", texto: "A quarta loja em Recife e a primeira em parceria com a marca CIAO.", img: "/img/tempo/2024.webp", alt: "Fachada da loja Ciao e Noha" },
  { ano: "2025", titulo: "Criando possibilidades", texto: "20 lojas pelo país, em 12 estados.", img: "/img/tempo/2025.webp", alt: "Equipe da Noha" },
];

export type Peca = { nome: string; linha: string; preco: string; img: string; w: number; h: number; alt: string; url: string };

const L = "https://www.noha.store/";
export const COLECAO: Peca[] = [
  { nome: "Kromo", linha: "Couro prime café e camurça prime", preco: "R$ 699,90", img: "/img/campanha/kromo-par.webp", w: 720, h: 720, alt: "Par de Kromo, couro café e camurça bege, na luz da janela", url: `${L}tenis-masculino-kromo-em-couro-prime-cafe-003721-p4983` },
  { nome: "N10", linha: "Novas cores: oliva e preto", preco: "R$ 859,90", img: "/img/campanha/n10.webp", w: 1240, h: 1080, alt: "Tênis N10 oliva e preto", url: `${L}tenis-masculino-n10-oliva-003736-p5086` },
  { nome: "Zenith", linha: "Camurça premium, solado Vibram", preco: "R$ 959,90", img: "/img/campanha/zenith.webp", w: 1120, h: 400, alt: "Solado Vibram do Zenith preto sobre pedras", url: `${L}tenis-masculino-zenith-em-camurca-premium-preto-003715-p4952` },
  { nome: "Venice", linha: "Sandália", preco: "R$ 299,90", img: "/img/campanha/venice.webp", w: 1920, h: 760, alt: "Sandálias Venice nos pés, sobre a areia", url: `${L}sandalia-masculina-venice-offwhite-003730-p5071` },
];
