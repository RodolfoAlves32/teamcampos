/**
 * Gera versões WebP responsivas das fotos originais em /public/img.
 * Os arquivos originais são mantidos intactos.
 *
 * Uso: npm run optimize:images
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const PUBLIC = path.resolve("public");
const OUT = path.join(PUBLIC, "img");

/** [arquivo original, nome de saída, larguras] */
const JOBS = [
  ["assets/inicial_page.png", "hero", [960, 1672]],
  ["assets/treinador_image.png", "treinador", [720, 1254]],
  ["assets/logocampos.png", "logo", [96, 256, 640]],
  ["assets/gui1.png", "gui1", [612]],
  ["assets/gui2.png", "gui2", [612]],
  ["equipe/equipe1.jpeg", "equipe1", [640, 1170]],
  ["equipe/equipe2.jpeg", "equipe2", [640, 1170]],
  ["equipe/equipe3.jpeg", "equipe3", [640, 1170]],
  ["estados-unidos/EUA1.PNG", "eua1", [535]],
  ["estados-unidos/EUA2.jpeg", "eua2", [640, 1125]],
  ["estados-unidos/EUA3.jpeg", "eua3", [640, 1125]],
  ["seminarios/Cesar.jpeg", "cesar", [640, 1170]],
  ["seminarios/buakaw.jpeg", "buakaw", [640, 1170]],
  ["seminarios/guilhermekong.jpeg", "kong", [640, 1170]],
  ["tailandia/thay1.png", "thai1", [960, 1800]],
  ["tailandia/thay2.jpeg", "thai2", [640, 1125]],
];

await mkdir(OUT, { recursive: true });

for (const [src, name, widths] of JOBS) {
  for (const w of widths) {
    const file = path.join(OUT, `${name}-${w}.webp`);
    let img = sharp(path.join(PUBLIC, src)).rotate();
    if (name === "logo") img = sharp(await img.trim().toBuffer());
    const info = await img
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: name === "logo" ? 90 : 78, effort: 5 })
      .toFile(file);
    console.log(`${name}-${w}.webp  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(0)}KB`);
  }
}

// Favicon / ícones a partir do brasão original
await sharp(path.join(PUBLIC, "assets/logocampos.png"))
  .trim()
  .resize(64, 64, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toFile(path.join(PUBLIC, "favicon.png"));
await sharp(path.join(PUBLIC, "assets/logocampos.png"))
  .trim()
  .resize(180, 180, { fit: "contain", background: { r: 10, g: 10, b: 10, alpha: 1 } })
  .png()
  .toFile(path.join(PUBLIC, "apple-touch-icon.png"));
console.log("favicon.png / apple-touch-icon.png");
