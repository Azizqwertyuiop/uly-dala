/*
 * Отзывы — скриншоты от заказчика (30.11.2026).
 *   assets-src/photos/reviews/NN.jpg — оригиналы (в git не попадают)
 *   → public/assets/photos/reviews/NN.jpg — только само сообщение с отзывом
 *   → src/content/review-shots.json — порядок и размеры
 * Обрезка обязательна: номера телефонов, имена контактов и строка состояния телефона
 * НЕ публикуются (персональные данные, CLAUDE.md, раздел 14). EXIF не публикуется.
 * Запуск: npm run assets:reviews
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const SRC = join(ROOT, "assets-src/photos/reviews");
const OUT = join(ROOT, "public/assets/photos/reviews");

// Рамки — в пикселях оригинала: только текст отзыва.
const SHOTS = [
  { file: "01.jpg", crop: { left: 108, top: 452, width: 472, height: 398 } },
  { file: "02.jpg", crop: { left: 108, top: 414, width: 482, height: 472 } },
  { file: "03.jpg", crop: { left: 128, top: 330, width: 522, height: 750 } },
  { file: "04.jpg", crop: { left: 30, top: 578, width: 548, height: 664 } },
  { file: "05.jpg", crop: { left: 30, top: 740, width: 548, height: 690 } },
];

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const items = [];
for (const [i, { file, crop }] of SHOTS.entries()) {
  const name = String(i + 1).padStart(2, "0");
  const info = await sharp(join(SRC, file))
    .extract(crop)
    .resize({ width: 900, withoutEnlargement: true })
    .jpeg({ quality: 84, mozjpeg: true, progressive: true })
    .toFile(join(OUT, `${name}.jpg`));
  items.push({ name, width: info.width, height: info.height });
  console.log(`  ${file} → ${name} (${info.width}×${info.height})`);
}
writeFileSync(join(ROOT, "src/content/review-shots.json"), JSON.stringify(items, null, 2) + "\n");
