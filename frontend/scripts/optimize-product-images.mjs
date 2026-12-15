import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const productsDirectory = path.resolve(scriptDirectory, "../public/products");
const optimizedDirectory = path.join(productsDirectory, "optimized");
await mkdir(optimizedDirectory, { recursive: true });

const sourceFiles = await readdir(productsDirectory, { withFileTypes: true });
const productImages = sourceFiles
  .filter((entry) => entry.isFile() && /\.jpe?g$/i.test(entry.name))
  .map((entry) => entry.name);

let generatedCount = 0;
for (const filename of productImages) {
  const sourcePath = path.join(productsDirectory, filename);
  const optimizedPath = path.join(optimizedDirectory, filename.replace(/\.jpe?g$/i, ".webp"));
  const sourceStats = await stat(sourcePath);
  const optimizedStats = await stat(optimizedPath).catch(() => null);
  if (optimizedStats && optimizedStats.mtimeMs >= sourceStats.mtimeMs) continue;

  await sharp(sourcePath)
    .rotate()
    .resize({ width: 480, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(optimizedPath);
  generatedCount += 1;
}

console.log(`Optimized ${generatedCount} product image${generatedCount === 1 ? "" : "s"}.`);
