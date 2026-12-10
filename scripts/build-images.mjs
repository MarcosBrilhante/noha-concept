// 3/3 (e preparo do 2): `--png` converte os perfis para png; sem flag, gera public/img.
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { CUTOUTS, PHOTOS, CUT_W, CUT_H } from "./assets.mjs";

const out = (f) => (fs.mkdirSync(path.dirname(f), { recursive: true }), f);

if (process.argv.includes("--png")) {
  for (const k of Object.keys(CUTOUTS)) await sharp(`assets-raw/cut/${k}.webp`).png().toFile(out(`assets-raw/png/${k}.png`));
} else {
  for (const k of Object.keys(CUTOUTS)) {
    // Endurece a máscara: o modelo deixa um borrão semitransparente em solados brancos.
    const src = sharp(`assets-raw/nobg/${k}.png`);
    const alpha = await src.clone().extractChannel(3).threshold(128).blur(0.6).raw().toBuffer();
    const { data, info } = await src.clone().ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    for (let i = 0; i < alpha.length; i++) data[i * 4 + 3] = alpha[i];
    const hard = await sharp(data, { raw: info }).png().toBuffer();
    const trimmed = await sharp(hard).trim({ threshold: 1 }).toBuffer();
    const shoe = await sharp(trimmed).resize({ width: Math.round(CUT_W * 0.85), height: CUT_H - 40, fit: "inside" }).toBuffer();
    const { width, height } = await sharp(shoe).metadata();
    await sharp({ create: { width: CUT_W, height: CUT_H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
      .composite([{ input: shoe, left: Math.round((CUT_W - width) / 2), top: CUT_H - 20 - height }])
      .webp({ quality: 88, alphaQuality: 100 })
      .toFile(out(`public/img/${k}.webp`));
  }
  for (const [k, p] of Object.entries(PHOTOS)) {
    let img = sharp(`assets-raw/photo/${k}.webp`);
    if (p.crop) img = img.extract({ left: p.crop[0], top: p.crop[1], width: p.crop[2], height: p.crop[3] });
    await img.resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 82 }).toFile(out(`public/img/${k}.webp`));
  }
  console.log("public/img pronto");
}
