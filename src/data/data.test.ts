import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { KROMO } from "./kromo";
import { COLECAO } from "./colecao";
import { BENEFICIOS } from "./beneficios";

const loja = (u: string) => u.startsWith("https://www.noha.store/");
const existe = (img: string) => fs.existsSync(`public${img}`);

describe("dados", () => {
  it("Kromo: 6 versões, ids únicos, links da loja e imagens existentes", () => {
    expect(KROMO).toHaveLength(6);
    expect(new Set(KROMO.map((v) => v.id)).size).toBe(6);
    for (const v of KROMO) {
      expect(loja(v.url), v.id).toBe(true);
      expect(existe(v.img), v.img).toBe(true);
    }
  });

  it("Coleção: exatamente uma peça por categoria", () => {
    expect(COLECAO.map((p) => p.categoria).sort()).toEqual(["Loafer", "Sandália", "Slip on", "Tênis"]);
    for (const p of COLECAO) {
      expect(loja(p.url), p.nome).toBe(true);
      expect(existe(p.img) && existe(p.uso), p.nome).toBe(true);
      expect(p.preco).toMatch(/^R\$ \d{3},\d{2}$/);
    }
  });

  it("Benefícios: só os reais", () => {
    expect(BENEFICIOS).toHaveLength(3);
  });
});
