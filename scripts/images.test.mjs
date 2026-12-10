import { describe, it, expect } from "vitest";
import sharp from "sharp";
import fs from "node:fs";
import { PHOTOS } from "./assets.mjs";

describe("fotos", () => {
  for (const [k, p] of Object.entries(PHOTOS)) {
    it(`${k}: existe e tem o tamanho do recorte (sem ampliar)`, async () => {
      expect(fs.existsSync(`public/img/${k}.webp`)).toBe(true);
      const { width } = await sharp(`public/img/${k}.webp`).metadata();
      if (p.crop) expect(width).toBe(Math.min(p.crop[2], 1920));
      expect(width).toBeGreaterThanOrEqual(600);
    });
  }
});
