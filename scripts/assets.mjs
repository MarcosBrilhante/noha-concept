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
  "uso/walker": { src: "Products/49/72/4972_walker-003713_m2_639263605971043534" },
  ...Object.fromEntries(
    ["2015.png", "2016.png", "2017.png", "2018.png", "2019.png", "2020.jpg", "2021-2.png", "2024.png", "2025.png"].map((f) => [
      `tempo/${f.slice(0, 4)}`,
      { url: `${TEMA}linha-do-tempo-${f}` },
    ]),
  ),
};
