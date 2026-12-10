// 2/3: remove o fundo dos perfis. Processo separado: a lib traz um sharp antigo que conflita com o do Next.
import { removeBackground } from "@imgly/background-removal-node";
import fs from "node:fs";
import path from "node:path";
import { CUTOUTS } from "./assets.mjs";

for (const k of Object.keys(CUTOUTS)) {
  const src = `assets-raw/png/${k}.png`, dest = `assets-raw/nobg/${k}.png`;
  if (fs.existsSync(dest)) continue;
  const blob = await removeBackground(new Blob([fs.readFileSync(src)], { type: "image/png" }), {
    model: "medium",
    output: { format: "image/png" },
  });
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, Buffer.from(await blob.arrayBuffer()));
  console.log("sem fundo:", k);
}
