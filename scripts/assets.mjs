// Manifesto de imagens: de onde vem cada uma e o que vira em public/img.
export const CDN = "https://dbbz5elabx274.cloudfront.net/Custom/Content/";
const TEMA = "https://d2db3bp4kz4c0r.cloudfront.net/Custom/Content/Themes/Noha2025/assets/imgs/";
const B = "Banners/12/";

// src = caminho no CDN (webp) ou url completa. crop = [left, top, width, height] no original:
// os banners têm texto impresso, então cada recorte fica só na parte limpa da foto.
export const PHOTOS = {
  "campanha/kromo": { src: `${B}123_banner639310567565030373`, crop: [460, 0, 900, 1080] },
  "campanha/kromo-par": { src: `${B}123_banner639310567565030373`, crop: [580, 240, 720, 720] },
  "campanha/zenith": { src: `${B}124_banner639250930837461978`, crop: [500, 575, 1120, 400] },
  "campanha/n10": { src: `${B}121_banner639316811884374976`, crop: [0, 0, 1240, 1080] },
  "campanha/venice": { src: `${B}122_banner639303528504617047`, crop: [0, 0, 1920, 760] },
  // Vitrine: foto de listagem de cada produto (a que a própria loja usa no card).
  ...Object.fromEntries(
    [
      ["hype-preto", "Products/19/56/1956_hype-black-tenis-003339_m10_638754086233360297"],
      ["stivale-branco", "Products/09/89/0989_stivale-branco-tenis-003162_m9_638846445667808804"],
      ["kromo-marrom", "Products/43/16/4316_kromo-003641_m7_639122829111720961"],
      ["bellucci-marfim", "Products/17/21/1721_bellucci-marfim-tenis-003313_m8_638838584490926458"],
      ["gran-ravello-cafe", "Products/41/90/4190_gran-ravello-cafe-slip-on-003617_m5_639172894468569405"],
      ["gallardo-cafe", "Products/22/08/2208_gallardo-massimo-cafe-slip-on-003378_m10_638838555948728427"],
      ["enrico-marrom", "Products/19/18/1918_enrico-marrom-social-001223_m6_638838653641239075"],
      ["paolo-marrom", "Products/17/61/1761_paolo-marrom-social-003317_m6_638838664160013486"],
      ["velutto-preto", "Products/37/21/3721_velluto-003537_m6_638899170395026823"],
      ["malta-offwhite", "Products/42/67/4267_malta-offwhite-sandalia-003637_m4_639150479893809340"],
      ["venice-azul", "Products/50/70/5070_sandalia-masculina-venice-azul-003731_m5_639301829766941509"],
      ["pacco-caramel", "Products/38/14/3814_pacco-003566_m1_638948378641841526"],
    ].map(([k, src]) => [`vitrine/${k}`, { src }]),
  ),
  "uso/zenith": { src: "Products/49/42/4942_zenith-003714_m3_639250898918821201" },
  "uso/gallardo": { src: "Products/33/92/3392_gallardo-massimo-cinza-s-branca-slip-on-003499_m7_639167729510646953" },
  "uso/venice": { src: "Products/50/71/5071_venice-003730_m2_639293117106747500" },
  "uso/kromo-marrom": { src: "Products/43/16/4316_kromo-003641_m3_639122829028665307" },
  "uso/walker": { src: "Products/49/72/4972_walker-003713_m2_639263605971043534" },
  ...Object.fromEntries(
    ["2015.png", "2016.png", "2017.png", "2018.png", "2019.png", "2020.jpg", "2021-2.png", "2024.png", "2025.png"].map((f) => [
      `tempo/${f.slice(0, 4)}`,
      { url: `${TEMA}linha-do-tempo-${f}` },
    ]),
  ),
};
