// 1/2: baixa os originais para assets-raw/ (fora do git).
import fs from "node:fs";
import path from "node:path";
import { CDN, PHOTOS } from "./assets.mjs";

for (const [k, p] of Object.entries(PHOTOS)) {
  const dest = `assets-raw/photo/${k}`;
  if (fs.existsSync(dest)) continue;
  const res = await fetch(p.url ?? `${CDN}${p.src}.webp`);
  if (!res.ok) throw new Error(`${res.status} ${k}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}
console.log(`raw: ${Object.keys(PHOTOS).length} arquivos`);
