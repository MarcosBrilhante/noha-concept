// 2/2: recorta e converte para public/img/<chave>.webp. Nunca amplia (withoutEnlargement).
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { PHOTOS } from "./assets.mjs";

for (const [k, p] of Object.entries(PHOTOS)) {
  let img = sharp(`assets-raw/photo/${k}`);
  if (p.crop) img = img.extract({ left: p.crop[0], top: p.crop[1], width: p.crop[2], height: p.crop[3] });
  const f = `public/img/${k}.webp`;
  fs.mkdirSync(path.dirname(f), { recursive: true });
  await img.resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 86 }).toFile(f);
}
console.log("public/img pronto");
