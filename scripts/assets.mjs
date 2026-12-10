// Manifesto de imagens: de onde vem cada uma (CDN da Noha) e o que vira em public/img.
export const CDN = "https://dbbz5elabx274.cloudfront.net/Custom/Content/";

// Perfis laterais que viram recorte transparente (1600x800, alinhados pela base).
export const CUTOUTS = {
  "kromo/cinza": "Products/35/88/3588_kromo-003531_m4_638869884707815850",
  "kromo/marrom": "Products/43/16/4316_kromo-003641_m7_639122829111720961",
  "kromo/bege": "Products/49/82/4982_kromo-003722_m2_639298353666741277",
  "kromo/preto": "Products/35/98/3598_kromo-preto-tenis-003532_m8_638998579646297054",
  "kromo/offwhite": "Products/33/11/3311_kromo-003490_m2_638781440952822815",
  "kromo/cafe": "Products/49/83/4983_kromo-003721_m3_639298342041172818",
  "colecao/zenith": "Products/49/42/4942_zenith-003714_m1_639250893431240213",
  "colecao/gallardo": "Products/33/92/3392_gallardo-massimo-cinza-s-branca-slip-on-003499_m6_638998577739431460",
  "colecao/walker": "Products/49/72/4972_sapato-social-casual-masculino-loafer-em-couro-premium-cafe-walker-003713_m4_639267966223465904",
  "colecao/venice": "Products/50/71/5071_sandalia-masculina-venice-offwhite-003730_m7_639301827147341764",
};

// Fotos que só são redimensionadas para webp. crop = [left, top, width, height] no original.
export const PHOTOS = {
  "materia/couro": { src: "Products/49/83/4983_kromo-003721_m1_639298341913242250" },
  "materia/camurca": { src: "Products/43/16/4316_kromo-003641_m5_639122829071320395" },
  "feitio/elastico": { src: "Products/33/11/3311_kromo-003490_m1_638781440104373571" },
  "feitio/sola": { src: "Products/35/88/3588_kromo-003531_m1_638869884420799087" },
  "uso/kromo-marrom": { src: "Products/43/16/4316_kromo-003641_m3_639122829028665307" },
  "uso/zenith": { src: "Products/49/42/4942_zenith-003714_m3_639250898918821201" },
  "uso/gallardo": { src: "Products/33/92/3392_gallardo-massimo-cinza-s-branca-slip-on-003499_m7_639167729510646953" },
  "uso/walker": { src: "Products/49/72/4972_walker-003713_m2_639263605971043534" },
  "uso/venice": { src: "Products/50/71/5071_venice-003730_m2_639293117106747500" },
  // Banner da campanha tem texto impresso embaixo: corta só a faixa de cima.
  "campanha/venice": { src: "Banners/12/122_banner639303528504617047", crop: [0, 0, 1920, 760] },
};

export const CUT_W = 1600, CUT_H = 800;
