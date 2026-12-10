import { describe, it, expect } from "vitest";
import sharp from "sharp";
import fs from "node:fs";
import { CUTOUTS, PHOTOS, CUT_W, CUT_H } from "./assets.mjs";

describe("recortes", () => {
  for (const k of Object.keys(CUTOUTS)) {
    it(`${k}: ${CUT_W}x${CUT_H}, com alpha e canto transparente`, async () => {
      const img = sharp(`public/img/${k}.webp`);
      const { width, height, hasAlpha } = await img.metadata();
      expect([width, height, hasAlpha]).toEqual([CUT_W, CUT_H, true]);
      const { data } = await img.extract({ left: 0, top: 0, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
      expect(data[3]).toBe(0);
    });
  }
});

describe("fotos", () => {
  it("todas existem", () => {
    for (const k of Object.keys(PHOTOS)) expect(fs.existsSync(`public/img/${k}.webp`), k).toBe(true);
  });
});
