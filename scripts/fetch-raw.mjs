// 1/3: baixa os originais do CDN para assets-raw/ (fora do git).
import fs from "node:fs";
import path from "node:path";
import { CDN, CUTOUTS, PHOTOS } from "./assets.mjs";

const jobs = [
  ...Object.entries(CUTOUTS).map(([k, src]) => [`assets-raw/cut/${k}.webp`, src]),
  ...Object.entries(PHOTOS).map(([k, p]) => [`assets-raw/photo/${k}.webp`, p.src]),
];
for (const [dest, src] of jobs) {
  if (fs.existsSync(dest)) continue;
  const res = await fetch(`${CDN}${src}.webp`);
  if (!res.ok) throw new Error(`${res.status} ${src}`);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
}
console.log(`raw: ${jobs.length} arquivos`);
