/*
 * Логотип ULY DALA (от заказчика, 27.11.2026): белый знак на зелёном → маски на прозрачном фоне.
 *   assets-src/brand/logo-green.png (1000×1000, знак — белый на #485C2D)
 *   → public/assets/brand/logo-mark.png  — горы и солнце (маска; цвет задаёт CSS: currentColor)
 *   → public/assets/brand/logo-text.png  — надпись ULY-DALA (маска)
 *   → src/app/icon.png, src/app/apple-icon.png — иконки вкладки и экрана «Домой»
 * Запуск: node scripts/brand-logo.mjs
 */
import { mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const SRC = `${ROOT}assets-src/brand/logo-green.png`;
const OUT = `${ROOT}public/assets/brand/`;
mkdirSync(OUT, { recursive: true });

// Белое на зелёном → альфа по яркости (зелёный фон ≈ 85, белый — 255): мягкие края сохраняются.
const { data, info } = await sharp(SRC).greyscale().raw().toBuffer({ resolveWithObject: true });
const BG = 85;
const alpha = Buffer.alloc(info.width * info.height);
for (let i = 0; i < alpha.length; i++)
  alpha[i] = Math.max(0, Math.min(255, Math.round(((data[i] - BG) / (255 - BG)) * 255)));
const white = await sharp({
  create: { width: info.width, height: info.height, channels: 3, background: "#ffffff" },
})
  .joinChannel(alpha, { raw: { width: info.width, height: info.height, channels: 1 } })
  .png()
  .toBuffer();

// Границы знака и надписи найдены по строкам с белыми пикселями (+ поле 4 px).
const MARK = { left: 141, top: 237, width: 667, height: 362 };
const TEXT = { left: 145, top: 656, width: 713, height: 107 };

await sharp(white)
  .extract(MARK)
  .resize({ height: 160 })
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}logo-mark.png`);
await sharp(white)
  .extract(TEXT)
  .resize({ height: 64 })
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}logo-text.png`);

// Иконки: знак на зелёном квадрате (как в соцсетях).
for (const [file, size] of [
  ["icon.png", 512],
  ["apple-icon.png", 180],
]) {
  const pad = Math.round(size * 0.14);
  const mark = await sharp(white)
    .extract(MARK)
    .resize({ width: size - pad * 2 })
    .toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: "#485c2d" } })
    .composite([{ input: mark, gravity: "center" }])
    .png({ compressionLevel: 9 })
    .toFile(`${ROOT}src/app/${file}`);
}
console.log("  логотип → public/assets/brand/, src/app/icon.png, apple-icon.png");
