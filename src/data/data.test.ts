import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { TEMPO, COLECAO } from "./marca";
import { BENEFICIOS } from "./beneficios";

const existe = (img: string) => fs.existsSync(`public${img}`);

describe("dados", () => {
  it("Linha do tempo: anos em ordem, 2015 a 2025, imagens existentes", () => {
    const anos = TEMPO.map((m) => Number(m.ano));
    expect(anos[0]).toBe(2015);
    expect(anos.at(-1)).toBe(2025);
    expect([...anos].sort()).toEqual(anos);
    for (const m of TEMPO) expect(existe(m.img), m.ano).toBe(true);
  });

  it("Coleção: links da loja, preço no formato, imagens existentes", () => {
    for (const p of COLECAO) {
      expect(p.url.startsWith("https://www.noha.store/"), p.nome).toBe(true);
      expect(p.preco).toMatch(/^R\$ \d{3},\d{2}$/);
      expect(existe(p.img), p.nome).toBe(true);
    }
  });

  it("Benefícios: só os reais", () => {
    expect(BENEFICIOS).toHaveLength(3);
  });
});

import { VITRINE, LOJAS, img } from "./vitrine";

describe("vitrine e lojas", () => {
  it("Vitrine: ids únicos, imagem existente, link da loja, preço formatado", () => {
    expect(new Set(VITRINE.map((p) => p.id)).size).toBe(VITRINE.length);
    for (const p of VITRINE) {
      expect(existe(img(p)), p.id).toBe(true);
      expect(p.url.startsWith("https://www.noha.store/"), p.id).toBe(true);
      expect(p.preco).toMatch(/^R\$ \d{3},\d{2}$/);
    }
  });
  it("Lojas: as 20 da página Onde encontrar", () => {
    expect(LOJAS).toHaveLength(20);
  });
});
